/**
 * 技能：file-conversion —— 教模型如何正确使用文件转换工具。
 *
 * 技能按需加载：模型只有在需要转换文件时才读取正文。
 * 正文要点：工具分工、格式命名规范、失败时的排查步骤。
 */

import type { Context } from "@deepseek-ai/cordis";
import "@deepseek-ai/dsh-skill";

export function applyFileConverterSkill(ctx: Context): void {
  ctx.skills.register({
    name: "file-conversion",
    description: "Convert local files between 1000+ format pairs using the installed converter toolchain.",
    whenToUse: "当用户要求转换文件格式（图片/音视频/文档/电子书/3D 等），或需要查询支持哪些转换时。",
    source: "runtime",
    content: [
      "# File Conversion",
      "",
      "本机安装了 20 个转换器（ffmpeg、pandoc、libreoffice、imagemagick、vips、calibre 等），",
      "覆盖 1000+ 格式对。全部通过三个工具使用：",
      "",
      "## 工具分工",
      "- `convert_file`：执行转换。参数 `inputPath`（文件路径）、`to`（目标扩展名）、",
      "  可选 `from`（缺省从扩展名推断）、`outputPath`（缺省输出到输入同目录）、",
      "  `converter`（缺省自动选择）。",
      "- `list_conversions`：查询支持矩阵。给 `from` 返回可转换的目标格式列表；",
      "  不给则返回全部分类格式概览。",
      "- `check_converters`：检测各转换器 CLI 是否安装可用。",
      "",
      "## 使用规范",
      "1. 格式用扩展名书写（jpg/png/pdf/mp4/webp/docx/csv...），大小写不敏感，",
      "   常见别名会自动规范化（jfif→jpeg、md→markdown、tex→latex）。",
      "2. 不确定目标格式是否支持时，先 `list_conversions` 查询。",
      "3. 转换失败时：若提示转换器未安装，给出 `check_converters` 结果与安装命令；",
      "   若提示格式不支持，给出 `list_conversions` 的可用目标。",
      "4. 转换产物是磁盘上的新文件（默认输入同目录、同名换扩展名），",
      "   告知用户输出路径；不要试图读取整个二进制内容回传。",
      "5. 大文件（视频/PDF 转文档）耗时可能较长，失败重试前先确认输入与格式无误。",
    ].join("\n"),
  });
}
