/**
 * dsh-converter —— 入口。
 *
 * 将 next-converter（Next.js 文件格式转换网站）的转换引擎移植为 DSH 插件：
 *   1. 转换引擎（src/engine/）：registry（格式矩阵纯数据）+ 20 个转换器
 *      （调用外部 CLI：ffmpeg/pandoc/libreoffice/imagemagick/vips...）
 *      + mainConverter（自动选择转换器、Buffer/路径 I/O）；
 *   2. 模型工具（src/tools.ts）：convert_file / list_conversions / check_converters；
 *   3. 技能（src/skills.ts）：file-conversion。
 *
 * 与 Web 版的关键差异：
 *   - 输入输出为本地文件路径（而非 HTTP 上传 + OSS 存储）；
 *   - 外部 CLI 带超时与取消（exec.signal → kill 子进程）；
 *   - 转换器可用性检测作为工具暴露，模型可自行诊断。
 */

import z from "@deepseek-ai/schemastery";
import type { Context } from "@deepseek-ai/cordis";
import { applyFileConverterTools, type FileConverterConfig } from "./tools.js";
import { applyFileConverterSkill } from "./skills.js";

/** 插件名。 */
export const name = "dsh-converter";

/**
 * 静态依赖：工具注册表 + 技能注册表 + 系统提示词（引擎本身零第三方依赖，
 * 只用 Node 内置模块与外部 CLI）。
 */
export const inject = [
  "tools",
  "skills",
] as const;

/** 插件配置（profile 补丁层的 config 字段，见 README）。 */
export const Config = z.object({
  // 功能开关
  enableTools: z.boolean().default(true).description("注册 convert_file / list_conversions / check_converters 工具"),
  enableSkill: z.boolean().default(true).description("注册 file-conversion 技能"),
  // 转换行为
  maxFileSizeMb: z.natural().default(500).description("单文件大小上限（MB），与 Web 版 500MB 限制一致"),
  timeoutMs: z.natural().default(300_000).description("外部 CLI 转换超时（毫秒），默认 5 分钟"),
});

/** 运行时配置类型。 */
export type PluginConfig = {
  enableTools: boolean;
  enableSkill: boolean;
  maxFileSizeMb: number;
  timeoutMs: number;
};

export function apply(ctx: Context, config: PluginConfig): void {
  ctx.logger.info(
    "file-converter loaded (maxFileSizeMb=%d, timeoutMs=%d)",
    config.maxFileSizeMb,
    config.timeoutMs,
  );

  const toolConfig: FileConverterConfig = {
    maxFileSizeMb: config.maxFileSizeMb,
    timeoutMs: config.timeoutMs,
  };

  if (config.enableTools) applyFileConverterTools(ctx, toolConfig);
  if (config.enableSkill) applyFileConverterSkill(ctx);

  // 演示：监听工具注册变化（插件卸载时自动移除监听）。
  ctx.on("tools/change", () => {
    ctx.logger.debug("tools registry changed");
  });
}
