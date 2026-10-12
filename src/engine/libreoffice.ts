import { execFile as execFileOriginal } from "child_process";
import type { ExecFileFn } from "./types.js";

import { libreofficeProperties } from "./registry.js";

export const properties = libreofficeProperties;

type FileCategories = "text" | "calc";

const filters: Record<FileCategories, Record<string, string | null>> = {
  text: {
    "602": "T602Document",
    abw: "AbiWord",
    csv: "Text",
    doc: "MS Word 97",
    docm: "MS Word 2007 XML VBA",
    docx: "MS Word 2007 XML",
    dot: "MS Word 97 Vorlage",
    dotx: "MS Word 2007 XML Template",
    dotm: "MS Word 2007 XML Template",
    epub: "EPUB",
    fb2: "Fictionbook 2",
    fodt: "OpenDocument Text Flat XML",
    htm: "HTML (StarWriter)",
    html: "HTML (StarWriter)",
    hwp: "writer_MIZI_Hwp_97",
    mcw: "MacWrite",
    mw: "MacWrite",
    mwd: "Mariner_Write",
    lwp: "LotusWordPro",
    lrf: "BroadBand eBook",
    odt: "writer8",
    ott: "writer8_template",
    pages: "Apple Pages",
    pdf: "writer_pdf_import",
    psw: "PocketWord File",
    rtf: "Rich Text Format",
    sdw: "StarOffice_Writer",
    stw: "writer_StarOffice_XML_Writer_Template",
    sxw: "StarOffice XML (Writer)",
    tab: "Text",
    tsv: "Text",
    txt: "Text",
    wn: "WriteNow",
    wpd: "WordPerfect",
    // .wps 是 Microsoft Works 格式，不是 MS Word 97/.doc —— 强制使用
    // "MS Word 97" 过滤器会让 soffice 在遇到真正的 Works 文档时报
    // "source file could not be loaded"（源文件无法加载），即使不传
    // --infilter（让 LibreOffice 自动检测）也能正确转换同一文件。
    //
    // 这里在导入和导出两个方向上都刻意使用 null，而不仅是导入侧：
    // 该映射同时用于 --infilter（导入）和 --convert-to 后缀（导出）。
    // 导入时，null 让 LibreOffice 自动检测——它的 Works 导入过滤器
    // （MS_Works，基于 libwps）仅支持导入，因此本就只能通过自动检测到达。
    // 导出时，LibreOffice 根本没有 Works 导出过滤器；裸的
    // `--convert-to wps` 会回退到该扩展名的默认导出过滤器，即
    // "MS Word 97"——正是此前该映射锁定的过滤器，所以导出输出不变。
    wps: null,
    wpt: "MS Word 97 Vorlage",
    wri: "MS_Write",
    xhtml: "HTML (StarWriter)",
    xml: "OpenDocument Text Flat XML",
    zabw: "AbiWord",
  },
  calc: {},
};

const getFilters = (fileType: string, converto: string) => {
  if (converto === "pdf") {
    return [null, null];
  } else if (fileType in filters.text && converto in filters.text) {
    return [filters.text[fileType], filters.text[converto]];
  } else if (fileType in filters.calc && converto in filters.calc) {
    return [filters.calc[fileType], filters.calc[converto]];
  }
  return [null, null];
};

export function convert(
  filePath: string,
  fileType: string,
  convertTo: string,
  targetPath: string,
  options?: unknown,
  execFile: ExecFileFn = execFileOriginal
): Promise<string> {
  const outputPath =
    targetPath.split("/").slice(0, -1).join("/").replace("./", "") ??
    targetPath;

  // Build arguments array
  const args: string[] = [];
  args.push("--headless");
  const [inFilter, outFilter] = getFilters(fileType, convertTo);

  if (inFilter) {
    args.push(`--infilter=${inFilter}`);
  }

  if (outFilter) {
    args.push(
      "--convert-to",
      `${convertTo}:${outFilter}`,
      "--outdir",
      outputPath,
      filePath
    );
  } else {
    args.push("--convert-to", convertTo, "--outdir", outputPath, filePath);
  }

  return new Promise((resolve, reject) => {
    execFile("soffice", args, (error: any, stdout: any, stderr: any) => {
      if (error) {
        reject(`error: ${error}`);
      }

      if (stdout) {
        console.log(`stdout: ${stdout}`);
      }

      if (stderr) {
        console.error(`stderr: ${stderr}`);
      }

      resolve("Done");
    });
  });
}
