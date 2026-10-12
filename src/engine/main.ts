/**
 * 主转换器（从 next-converter 的 main.js 移植，转 TypeScript）。
 *
 * 职责：
 *   - 根据 from/to 格式自动选择转换器，或按 converterName 指定；
 *   - 支持文件路径输入/输出，以及 Buffer 输入/输出（保留原能力）；
 *   - 新增：execFileOverride 透传 —— DSH 插件用它注入"超时 + 取消"包装
 *     （外部 CLI 转换可能耗时很长，必须可超时、可随工具调用中止）。
 *
 * 其余逻辑与原项目保持一致（含返回语义：成功返回 "Done"/路径，失败返回
 * "Failed: ..." 字符串 —— 工具层负责把这些转成结构化结果）。
 */

import { existsSync, readFileSync, unlinkSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { normalizeFiletype } from "./normalizeFiletype.js";

// 从 registry 导入 properties 数据和工具函数（纯数据，无 Node.js 依赖）
import {
  converterProperties,
  getPossibleTargets,
  getAllTargets,
  getAllInputs,
  getInputsByConverter,
  getAllSupportedFormats,
  initAllCategories,
} from "./registry.js";

// 重新导出工具函数，保持向后兼容
export {
  getPossibleTargets,
  getAllTargets,
  getAllInputs,
  getInputsByConverter,
  getAllSupportedFormats,
  initAllCategories,
};

import type { ExecFileFn } from "./types.js";

// 导入各转换器的 convert 函数（依赖 child_process，仅服务端使用）
import { convert as convertassimp } from "./assimp.js";
import { convert as convertCalibre } from "./calibre.js";
import { convert as convertDasel } from "./dasel.js";
import { convert as convertDvisvgm } from "./dvisvgm.js";
import { convert as convertFFmpeg } from "./ffmpeg.js";
import { convert as convertGraphicsmagick } from "./graphicsmagick.js";
import { convert as convertImagemagick } from "./imagemagick.js";
import { convert as convertInkscape } from "./inkscape.js";
import { convert as convertLibheif } from "./libheif.js";
import { convert as convertLibjxl } from "./libjxl.js";
import { convert as convertLibreOffice } from "./libreoffice.js";
import { convert as convertMsgconvert } from "./msgconvert.js";
import { convert as convertPandoc } from "./pandoc.js";
import { convert as convertPotrace } from "./potrace.js";
import { convert as convertresvg } from "./resvg.js";
import { convert as convertImage } from "./vips.js";
import { convert as convertVtracer } from "./vtracer.js";
import { convert as convertxelatex } from "./xelatex.js";
import { convert as convertVcf } from "./vcf.js";
import { convert as convertMarkitdown } from "./markitdown.js";

// 转换器名称到 convert 函数的映射
const converterMap: Record<string, ConvertFn> = {
  assimp: convertassimp,
  calibre: convertCalibre,
  dasel: convertDasel,
  dvisvgm: convertDvisvgm,
  ffmpeg: convertFFmpeg,
  graphicsmagick: convertGraphicsmagick,
  imagemagick: convertImagemagick,
  inkscape: convertInkscape,
  libheif: convertLibheif,
  libjxl: convertLibjxl,
  libreoffice: convertLibreOffice,
  msgconvert: convertMsgconvert,
  pandoc: convertPandoc,
  potrace: convertPotrace,
  resvg: convertresvg,
  vips: convertImage,
  vtracer: convertVtracer,
  xelatex: convertxelatex,
  vcf: convertVcf,
  markitdown: convertMarkitdown,
};

/** 转换函数签名（options 透传，execFileOverride 可注入超时/取消包装）。 */
type ConvertFn = (
  filePath: string,
  fileType: string,
  convertTo: string,
  targetPath: string,
  options?: unknown,
  execFileOverride?: ExecFileFn
) => Promise<string>;

/** 每个转换器的 { properties（纯数据）, converter（执行函数） }。 */
interface ConverterEntry {
  properties: {
    from: Record<string, string[] | undefined>;
    to: Record<string, string[] | undefined>;
  };
  converter: ConvertFn | undefined;
}

// 基于 registry 数据构建带 converter 函数引用的完整 properties 对象
const properties: Record<string, ConverterEntry> = {};
for (const name of Object.keys(converterProperties)) {
  properties[name] = {
    properties: converterProperties[name],
    converter: converterMap[name],
  };
}

/** 批量文件转换处理函数（原项目保留；DSH 工具单文件路径走 mainConverter）。 */
export async function handleBatchConvert(
  files: { fileName: string; inputPath: string; outputPath: string }[],
  convertTo: string,
  converterName?: string
): Promise<string[]> {
  const results = [];
  for (const fileInfo of files) {
    const fileTypeOrig = fileInfo.fileName.split(".").pop() ?? "";
    const fileType = normalizeFiletype(fileTypeOrig);
    try {
      const result = await mainConverter(
        fileInfo.inputPath,
        fileType,
        convertTo,
        fileInfo.outputPath,
        {},
        converterName
      );
      const resultString = Buffer.isBuffer(result) ? "Done" : result;
      results.push(resultString);
    } catch (error) {
      console.error(`Failed to convert ${fileInfo.fileName}:`, error);
      results.push("Failed");
    }
  }
  return results;
}

/**
 * 主文件转换器。
 *
 * @param input - 输入文件路径或 Buffer。
 * @param fileTypeOriginal - 源格式（扩展名，如 "jpg"、"vcf"；会规范化）。
 * @param convertTo - 目标格式（扩展名；"Done" 语义见各转换器）。
 * @param output - 输出文件路径，或 "buffer"（返回 Buffer）。
 * @param options - 透传给转换器的选项。
 * @param converterName - 指定转换器名（如 "ffmpeg"）；缺省自动选择。
 * @param fileName - Buffer 输入时的文件名（用于推导输出名）。
 * @param execFileOverride - 可注入的 execFile 包装（超时/取消）；透传给转换器。
 * @returns 成功返回 "Done" / 输出路径，Buffer 输出返回 Buffer；失败返回 "Failed: ..."。
 */
export async function mainConverter(
  input: string | Buffer,
  fileTypeOriginal: string,
  convertTo: string,
  output: string,
  options: unknown,
  converterName?: string,
  fileName?: string,
  execFileOverride?: ExecFileFn
): Promise<string | Buffer> {
  const fileType = normalizeFiletype(fileTypeOriginal);
  const isBufferInput = Buffer.isBuffer(input);
  const inputFilePath = isBufferInput ? "" : input;
  const inputBuffer = isBufferInput ? input : null;
  const isBufferOutput = output === "buffer";
  const targetPath = isBufferOutput ? "" : output;

  let converterFunc: ConvertFn | undefined;

  if (converterName) {
    converterFunc = properties[converterName]?.converter;
  } else {
    for (const name in properties) {
      const converterObj = properties[name];
      if (!converterObj) break;
      for (const key in converterObj.properties.from) {
        if (
          converterObj?.properties?.from[key]?.includes(fileType) &&
          converterObj?.properties?.to[key]?.includes(convertTo)
        ) {
          converterFunc = converterObj.converter;
          break;
        }
      }
    }
  }

  if (!converterFunc) {
    console.log(
      `No available converter supports converting from ${fileType} to ${convertTo}.`
    );
    return "File type not supported";
  }

  try {
    const inputDesc = isBufferInput
      ? `Buffer(${fileName || "unknown"})`
      : inputFilePath;
    console.log(
      `Starting conversion: ${inputDesc} from ${fileType} to ${convertTo} using ${converterName}`
    );

    let result;
    if (isBufferInput || isBufferOutput) {
      result = await convertWithBuffer(
        converterFunc,
        inputBuffer || inputFilePath,
        fileType,
        convertTo,
        targetPath,
        options,
        fileName,
        execFileOverride
      );
    } else {
      result = await converterFunc(
        inputFilePath,
        fileType,
        convertTo,
        targetPath,
        options,
        execFileOverride
      );
    }

    console.log(
      `Converted ${inputDesc} from ${fileType} to ${convertTo} successfully using ${converterName}.`,
      typeof result === "string" ? result : "Buffer result"
    );

    if (Buffer.isBuffer(result)) return result;
    if (typeof result === "string") return result;
    return "Done";
  } catch (error) {
    const inputDesc = isBufferInput
      ? `Buffer(${fileName || "unknown"})`
      : inputFilePath;
    console.error(
      `Failed to convert ${inputDesc} from ${fileType} to ${convertTo} using ${converterName}.`,
      error
    );
    return `Failed: ${error}`;
  }
}

/**
 * 使用 Buffer 进行文件转换的辅助函数（临时文件方案）。
 */
async function convertWithBuffer(
  converterFunc: ConvertFn,
  input: string | Buffer,
  fileType: string,
  convertTo: string,
  targetPath: string,
  options: unknown,
  fileName?: string,
  execFileOverride?: ExecFileFn
): Promise<string | Buffer> {
  const tempDir = tmpdir();
  const timestamp = Date.now() + Math.random().toString(36).substring(2);
  const inputFileName = fileName || `temp_input_${timestamp}`;
  const outputFileName = `${inputFileName.replace(/\.[^/.]+$/, "")}.${convertTo}`;
  const tempInputPath = join(tempDir, `conv_in_${timestamp}_${inputFileName}`);
  const tempOutputPath = join(tempDir, `conv_out_${timestamp}_${outputFileName}`);

  let inputPathToClean = "";
  let outputPathToClean = "";

  try {
    let actualInputPath;
    if (Buffer.isBuffer(input)) {
      writeFileSync(tempInputPath, input);
      actualInputPath = tempInputPath;
      inputPathToClean = tempInputPath;
    } else {
      actualInputPath = input;
    }

    let actualOutputPath;
    if (targetPath) {
      actualOutputPath = targetPath;
    } else {
      actualOutputPath = tempOutputPath;
      outputPathToClean = tempOutputPath;
    }

    const result = await converterFunc(
      actualInputPath,
      fileType,
      convertTo,
      actualOutputPath,
      options,
      execFileOverride
    );

    if (!targetPath && existsSync(actualOutputPath)) {
      const outputBuffer = readFileSync(actualOutputPath);
      if (inputPathToClean && existsSync(inputPathToClean)) unlinkSync(inputPathToClean);
      if (outputPathToClean && existsSync(outputPathToClean)) unlinkSync(outputPathToClean);
      return outputBuffer;
    }

    if (inputPathToClean && existsSync(inputPathToClean)) unlinkSync(inputPathToClean);
    return result;
  } catch (error) {
    if (inputPathToClean && existsSync(inputPathToClean)) unlinkSync(inputPathToClean);
    if (outputPathToClean && existsSync(outputPathToClean)) unlinkSync(outputPathToClean);
    throw error;
  }
}
