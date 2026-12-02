/**
 * 文件转换工具集（模型可直接调用）。
 *
 * 三个工具：
 *   1. convert_file       —— 核心：把本地文件从一种格式转换为另一种
 *   2. list_conversions   —— 查询支持矩阵（某格式可转成什么 / 全部格式概览）
 *   3. check_converters   —— 检测本机各转换器 CLI 是否可用（附版本）
 *
 * 设计要点：
 *   - 输入输出都是"文件路径"：模型先有文件（工作区/上传），转换后拿到新路径，
 *     可继续读写 —— 与 DSH 的文件沙箱模型一致，避免大文件走 base64；
 *   - 外部 CLI 通过注入的 execFile 包装执行：带超时（timeoutMs 配置）且
 *     随工具调用 exec.signal 中止而 kill 子进程，避免僵尸进程；
 *   - 不支持的格式对返回"可用目标列表"，帮助模型自我纠正；
 *   - 转换器缺失时给出安装提示（installCommands 里有各平台安装命令）。
 */

import { execFile as execFileOriginal, exec as execOriginal } from "child_process";
import { existsSync, statSync } from "fs";
import { extname, resolve } from "path";
import { promisify } from "util";
import { defineTool, type ToolRunContext } from "@deepseek-ai/dsh-tools";
import type { Context } from "@deepseek-ai/cordis";

import {
  mainConverter,
  getPossibleTargets,
  getAllSupportedFormats,
  initAllCategories,
} from "./engine/main.js";
import type { ExecFileFn } from "./engine/types.js";
import { installCommands } from "./engine/installCommands.js";
import { normalizeFiletype } from "./engine/normalizeFiletype.js";

/** 插件配置（见 index.ts 的 Config schema）。 */
export interface FileConverterConfig {
  /** 单文件大小上限（MB）。 */
  maxFileSizeMb: number;
  /** 外部 CLI 转换超时（毫秒）。 */
  timeoutMs: number;
}

/** 转换器 CLI 检测命令（移植自原项目 app/api/converters/route.ts）。 */
const converterChecks: Record<
  string,
  { command: string; expectedPattern?: RegExp; timeout?: number }
> = {
  ffmpeg: { command: "ffmpeg -version", expectedPattern: /ffmpeg version/i, timeout: 5000 },
  imagemagick: { command: "convert -version", expectedPattern: /ImageMagick/i, timeout: 5000 },
  graphicsmagick: { command: "gm version", expectedPattern: /GraphicsMagick/i, timeout: 5000 },
  pandoc: { command: "pandoc --version", expectedPattern: /pandoc/i, timeout: 5000 },
  libreoffice: { command: "libreoffice --version", expectedPattern: /LibreOffice/i, timeout: 10_000 },
  calibre: { command: "ebook-convert --version", expectedPattern: /ebook-convert/i, timeout: 5000 },
  inkscape: { command: "inkscape --version", expectedPattern: /Inkscape/i, timeout: 5000 },
  vips: { command: "vips --version", expectedPattern: /vips/i, timeout: 5000 },
  resvg: { command: "resvg --version", expectedPattern: /resvg/i, timeout: 5000 },
  libheif: { command: "heif-convert --version", expectedPattern: /heif-convert/i, timeout: 5000 },
  libjxl: { command: "cjxl --version", expectedPattern: /cjxl/i, timeout: 5000 },
  potrace: { command: "potrace --version", expectedPattern: /potrace/i, timeout: 5000 },
  assimp: { command: "assimp version", expectedPattern: /assimp/i, timeout: 5000 },
  xelatex: { command: "xelatex --version", expectedPattern: /XeTeX/i, timeout: 5000 },
  dvisvgm: { command: "dvisvgm --version", expectedPattern: /dvisvgm/i, timeout: 5000 },
  msgconvert: { command: "msgconvert --version", expectedPattern: /msgconvert/i, timeout: 5000 },
  markitdown: { command: "markitdown --version", expectedPattern: /markitdown/i, timeout: 5000 },
};

/**
 * 构造"超时 + 取消"的 execFile 包装，注入各转换器。
 *
 * 原转换器代码调用 execFile 时不传 options（无超时、不可中止）；
 * 这里补上：
 *   - timeout：超时自动 kill 子进程（execFile 的 options.timeout 语义）；
 *   - exec.signal：工具调用被取消时 kill 子进程。
 */
function createExecFileWithTimeout(
  exec: ToolRunContext,
  timeoutMs: number,
): ExecFileFn {
  return (cmd, args, callback, options) => {
    // 4 参形式：execFile(cmd, args, options, callback) —— options 里加超时
    // 与 utf8 编码（保证 stdout/stderr 是 string，与 ExecFileFn 契约一致）。
    const child = execFileOriginal(cmd, args, { ...options, timeout: timeoutMs, encoding: "utf8" }, (err, stdout, stderr) => {
      if (exec.signal.aborted) {
        callback(
          Object.assign(new Error(`${cmd} was aborted by the caller`), { killed: true }),
          "",
          "",
        );
        return;
      }
      callback(err, stdout, stderr);
    });
    if (exec.signal.aborted) {
      child?.kill();
    } else {
      exec.signal.addEventListener("abort", () => child?.kill(), { once: true });
    }
    return child;
  };
}

/** 输出文件信息（供工具返回）。 */
interface OutputInfo {
  outputPath: string;
  outputSize: number;
}

/**
 * 解析输出路径：显式 outputPath > 输入同目录同名换扩展名。
 * 返回 undefined 表示输入路径无法推导（理论上不会发生，输入必有扩展名）。
 */
function resolveOutputPath(
  inputPath: string,
  convertTo: string,
  outputPath?: string,
): string | undefined {
  if (outputPath) return resolve(outputPath);
  const ext = extname(inputPath);
  const base = ext ? inputPath.slice(0, -ext.length) : inputPath;
  return `${base}.${convertTo}`;
}

/** 从扩展名推断格式，并校验输入文件存在、未超限。 */
function validateInput(inputPath: string, maxFileSizeMb: number): string {
  const resolved = resolve(inputPath);
  if (!existsSync(resolved)) {
    throw new Error(`input file not found: ${inputPath}`);
  }
  const size = statSync(resolved).size;
  const maxBytes = maxFileSizeMb * 1024 * 1024;
  if (size > maxBytes) {
    throw new Error(
      `input file is ${Math.round(size / 1024 / 1024)}MB, exceeding the ${maxFileSizeMb}MB limit`,
    );
  }
  const ext = extname(resolved).replace(".", "");
  if (!ext) {
    throw new Error(`cannot infer the input format from "${inputPath}" — pass "from" explicitly`);
  }
  return normalizeFiletype(ext);
}

/** 转换器缺失时的安装提示（取当前平台最常见的包管理器命令）。 */
function installHint(converterName: string): string {
  const info = installCommands[converterName];
  if (!info) return "";
  const commands: string[] = [];
  if (process.platform === "darwin") {
    const c = info.commands.macos;
    if (c?.homebrew) commands.push(c.homebrew);
  } else if (process.platform === "win32") {
    const c = info.commands.windows;
    if (c?.chocolatey) commands.push(c.chocolatey);
    if (c?.winget) commands.push(c.winget);
  } else {
    const c = info.commands.linux;
    if (c?.ubuntu) commands.push(c.ubuntu);
    if (c?.fedora) commands.push(c.fedora);
    if (c?.arch) commands.push(c.arch);
  }
  return commands.length > 0
    ? `Install with: ${commands.join(" | ")}${info.officialUrl ? ` (docs: ${info.officialUrl})` : ""}`
    : "";
}

export function applyFileConverterTools(ctx: Context, config: FileConverterConfig): void {
  // ============ 1) convert_file：核心转换工具 ============
  ctx.tools.register(defineTool({
    name: "convert_file",
    description: [
      "Convert a local file from one format to another using the installed converter toolchain.",
      "Supports 1000+ format pairs across 20 converters (video/audio/images/documents/3D/ebooks...).",
      "The converted file is written next to the input (same name, new extension) unless outputPath is given.",
      "Use list_conversions to check which target formats a source format supports, and",
      "check_converters to see which converters are installed.",
    ].join(" "),
    parameters: {
      inputPath: {
        type: "string",
        required: true,
        description: "Path to the input file to convert.",
      },
      to: {
        type: "string",
        required: true,
        description: "Target format extension, e.g. \"jpg\", \"pdf\", \"csv\", \"mp4\", \"webp\".",
      },
      from: {
        type: "string",
        description: "Source format extension. Defaults to the input file's extension.",
      },
      outputPath: {
        type: "string",
        description: "Explicit output path. Defaults to the input directory with the new extension.",
      },
      converter: {
        type: "string",
        description: "Force a specific converter (e.g. \"ffmpeg\", \"pandoc\", \"vcf\"). Defaults to auto-selection.",
      },
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          success: { type: "boolean", required: true },
          outputPath: { type: "string" },
          from: { type: "string" },
          to: { type: "string" },
          converter: { type: "string" },
          outputSize: { type: "integer" },
          message: { type: "string" },
          error: { type: "string" },
          availableTargets: { type: "json" },
        },
      },
      render: (_args, value) => [{
        type: "text",
        text: value.success
          ? `Converted ${value.from} → ${value.to} (via ${value.converter}) → ${value.outputPath}`
          : `Conversion failed: ${value.error ?? "unknown error"}`
            + (value.availableTargets
              ? `\nAvailable target formats for ${value.from}: ${JSON.stringify(value.availableTargets)}`
              : ""),
      }],
    },
    // 外部 CLI 转换可能很慢；超时由 timeoutMs 配置 + 工具级 timeoutMs 兜底。
    timeoutMs: Math.max(config.timeoutMs + 10_000, 60_000),
    isConcurrencySafe: () => false, // 外部 CLI 转换重资源，串行执行
    async execute(args, exec: ToolRunContext) {
      const from = validateInput(args.inputPath, config.maxFileSizeMb);
      const to = normalizeFiletype(args.to);
      const outputPath = resolveOutputPath(args.inputPath, to, args.outputPath);
      if (!outputPath) throw new Error("cannot derive an output path");

      // 预检：from → to 是否有转换器支持（自动选择模式下给模型可用目标）
      const possible = getPossibleTargets(from);
      const supported = Object.keys(possible).length > 0
        && Object.values(possible).some((converters) => (converters as string[]).includes(to));

      if (!supported) {
        return {
          success: false,
          error: `no converter supports ${from} → ${to}`,
          from,
          to,
          availableTargets: Object.keys(possible),
        };
      }

      // 注入超时 + 取消的 execFile 包装（vcf 等纯 JS 转换器不用它）。
      const execFile = createExecFileWithTimeout(exec, config.timeoutMs);

      // 记录转换结果；mainConverter 返回 "Done"/路径 或 "Failed: ..." 字符串。
      const result = await mainConverter(
        args.inputPath,
        from,
        to,
        outputPath,
        {},
        args.converter,
        undefined,
        execFile,
      );

      if (typeof result === "string" && result.startsWith("Failed")) {
        // 区分"转换器缺失"与"转换本身失败"，给出可操作的错误信息。
        const converter = args.converter ?? inferConverter(from, to);
        const hint = converter ? installHint(converter) : "";
        return {
          success: false,
          error: result.replace(/^Failed:\s*/, ""),
          ...hint ? { message: hint } : {},
          from,
          to,
          ...converter ? { converter } : {},
        };
      }
      if (typeof result === "string" && result === "File type not supported") {
        return {
          success: false,
          error: result,
          from,
          to,
          availableTargets: Object.keys(possible),
        };
      }

      // 校验输出文件确实生成了。
      if (!existsSync(outputPath)) {
        return {
          success: false,
          error: `converter reported success but no output file was created at ${outputPath}`,
          from,
          to,
          ...args.converter ? { converter: args.converter } : {},
        };
      }
      return {
        success: true,
        outputPath,
        from,
        to,
        converter: args.converter ?? inferConverter(from, to) ?? "auto",
        outputSize: statSync(outputPath).size,
        ...typeof result === "string" && result !== "Done" ? { message: result } : {},
      };
    },
  }));

  // ============ 2) list_conversions：格式矩阵查询 ============
  ctx.tools.register(defineTool({
    name: "list_conversions",
    description: [
      "List supported file conversions. With \"from\" given, returns every target format",
      "that source format can be converted to. Without arguments, returns all supported",
      "formats grouped by category (image/vector/document/audio/video/3d/ebook/other).",
    ].join(" "),
    parameters: {
      from: {
        type: "string",
        description: "Source format extension (e.g. \"png\", \"docx\"). Omit for the full catalog.",
      },
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          success: { type: "boolean", required: true },
          from: { type: "string" },
          targets: { type: "json" },
          categories: { type: "json" },
          totalFormats: { type: "integer" },
        },
      },
      render: (_args, value) => [{
        type: "text",
        text: value.targets
          ? `${value.from} can be converted to: ${JSON.stringify(value.targets)}`
          : `Supported formats (${value.totalFormats ?? 0}): ${JSON.stringify(value.categories)}`,
      }],
    },
    isConcurrencySafe: () => true, // 纯数据查询
    async execute(args) {
      if (args.from) {
        const from = normalizeFiletype(args.from);
        const targets = getPossibleTargets(from);
        return { success: true, from, targets };
      }
      const categories = getAllSupportedFormats();
      return {
        success: true,
        categories,
        totalFormats: Object.keys(initAllCategories()).length,
      };
    },
  }));

  // ============ 3) check_converters：转换器可用性检测 ============
  ctx.tools.register(defineTool({
    name: "check_converters",
    description: [
      "Check which converter CLIs are installed and usable on this machine.",
      "Use before convert_file when a conversion fails or when the target format",
      "needs a specific converter (ffmpeg, pandoc, libreoffice, imagemagick, ...).",
    ].join(" "),
    parameters: {},
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          success: { type: "boolean", required: true },
          available: { type: "json" },
          unavailable: { type: "json" },
        },
      },
      render: (_args, value) => {
        const lines: string[] = [];
        for (const c of (value.available ?? []) as { name: string; version?: string }[]) {
          lines.push(`- ${c.name}${c.version ? ` (${c.version})` : ""}`);
        }
        const unavailable = (value.unavailable ?? []) as { name: string; error?: string }[];
        if (unavailable.length > 0) {
          lines.push("not installed:");
          for (const c of unavailable) lines.push(`- ${c.name}${c.error ? ` — ${c.error}` : ""}`);
        }
        return [{ type: "text", text: lines.join("\n") }];
      },
    },
    isConcurrencySafe: () => true,
    async execute() {
      const execAsync = promisify(execOriginal);
      const results = await Promise.all(
        Object.entries(converterChecks).map(async ([name, check]) => {
          try {
            const { stdout, stderr } = await execAsync(check.command, {
              timeout: check.timeout ?? 5000,
              encoding: "utf8",
            });
            const output = stdout + stderr;
            if (check.expectedPattern && !check.expectedPattern.test(output)) {
              return { name, available: false, error: "command output did not match" };
            }
            const version = output.match(/version\s+([^\s\n,]+)/i)?.[1]
              ?? output.match(/v?(\d+\.\d+[.\d]*)/)?.[1];
            // 可选字段用条件展开：返回值必须是无损 JSON（不能含 undefined）。
            return {
              name,
              available: true,
              ...version === undefined ? {} : { version },
            };
          } catch (error) {
            const err = error as NodeJS.ErrnoException & { message: string };
            const errorMessage = err.code === "ENOENT" ? "command not found"
              : err.code === "ETIMEDOUT" ? "command timeout" : err.message;
            return { name, available: false, error: errorMessage };
          }
        }),
      );
      // 统一序列化形状：剔除可选字段的 undefined，保证无损 JSON。
      const serialize = (r: { name: string; available: boolean; version?: string; error?: string }) => ({
        name: r.name,
        available: r.available,
        ...r.version === undefined ? {} : { version: r.version },
        ...r.error === undefined ? {} : { error: r.error },
      });
      return {
        success: true,
        available: results.filter((r) => r.available).map(serialize),
        unavailable: results.filter((r) => !r.available).map(serialize),
      };
    },
  }));
}

/** 推断某个 from→to 组合实际会选中的转换器（与 mainConverter 的自动选择同逻辑）。 */
function inferConverter(from: string, to: string): string | undefined {
  const possible = getPossibleTargets(from);
  for (const [converter, targets] of Object.entries(possible)) {
    if ((targets as string[]).includes(to)) return converter;
  }
  return undefined;
}
