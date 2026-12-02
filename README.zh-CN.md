# dsh-converter

[English](README.md) | [**中文**](README.zh-CN.md)

DSH（DeepSeek Harness）的**文件格式转换插件**：提供一套转换引擎，并封装为**模型工具**。
引擎覆盖 **20 个转换器、1000+ 格式对**（图片/音视频/文档/电子书/3D/表格...），全部通过外部 CLI（ffmpeg、pandoc、libreoffice、imagemagick、vips、calibre...）或纯 JS 实现（vcf）执行。

## 1. 工具

| 工具               | 用途                                                                                                                                                                  |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `convert_file`     | 转换本地文件：`{ inputPath, to, from?, outputPath?, converter? }`。产物默认写到输入同目录（同名换扩展名）。不支持的格式对会返回可用目标列表，转换器缺失时返回安装命令 |
| `list_conversions` | 查询格式矩阵：给 `from` 返回该格式可转换的目标（按转换器分组）；不给则返回全部分类格式概览                                                                            |
| `check_converters` | 检测本机各转换器 CLI 是否可用（含版本号）                                                                                                                             |

## 2. 安装

### 从 npm / GitHub 安装

```bash
dsh plugin --profile web add dsh-converter                        # 从 npm 安装
dsh plugin --profile web add github:ai-tool-labs/dsh-converter    # 或 GitHub
# 桌面端：打开侧边栏「插件」面板 → 点击「添加插件」 → 输入框输入 "dsh-converter" → 点击安装
# 安装后重启 harness 生效（桌面端重启 App；Web 端重启 dsh web）
```

### 从源码构建安装（开发者）

```bash
# 1) 构建
pnpm install && pnpm --filter dsh-converter build

# 2) 安装进 profile（示例：web profile）
dsh plugin --profile web add /path/to/dsh-plugins/packages/dsh-converter
```

### 兼容性

| dsh-converter | DSH |
| ------------- | --- |
| `0.1.3+`      | `>= 0.2.2-rc.5, < 0.3.0` |
| `0.1.1`       | `0.2.1-alpha.1` – `0.2.2-rc.3` |

`0.1.0` 与 `0.1.2` 装不上：它们的 `cordis.patch.yml` 整份都是注释，解析结果是 `null`，而
profile 加载器只接受顶层 YAML 数组。两者已在 npm 上标记 deprecated；另外 pnpm 有发布冷却期，
刚发版时 `add dsh-converter` 可能仍选中旧版本，要确保装到新版请写死（`add dsh-converter@0.1.3`）。

从 `0.2.2-rc.3` 起，工具执行器是独立插件（`@deepseek-ai/dsh-tool-executor-native` 或 `-ptc`）；桌面端与 Web 端自带组合已挂载其一，无需额外配置。从 `0.2.2-rc.5` 起注册表会把每个工具结果校验为 **lossless JSON**，并通过定义里的 `output.render` 渲染内容，因此本插件的工具不会返回 `undefined` 字段。该版本中定义上的 `timeoutMs` 只是声明式约定——本插件在拉起外部 CLI 时自行执行 `timeoutMs`。

### 在 profile 中启用

装完即可用，不用再手工配置：本包自带 bundle 补丁（`cordis.patch.yml`，由
`dsh.bundle.patch` 声明），profile 启动时会把 `file-converter` 条目插进去。装好后重启一次
harness，三个工具就出现了。

改配置或禁用，靠 id 从自己的补丁层覆盖，不要改 `node_modules` 里那份（升级会被替换）：

```yaml
# <profile>/cordis.patch.yml —— 在 bundle 层之后追加
- id: file-converter
  config:
    maxFileSizeMb: 200      # 单文件上限（默认 500MB，与 Web 版一致）
    timeoutMs: 600000       # 外部 CLI 超时（默认 5 分钟）

# - id: file-converter
#   disabled: true
```

## 3. 使用示例

装好插件后**不需要记命令**——直接在会话里用自然语言说，模型会自动调用工具。以下示例均已在 macOS + Node 22 环境真实跑通。

### 3.1 基础转换：直接说「把 X 转成 Y」

> **你**：帮我把 `~/Downloads/notes.docx` 转成 PDF

模型调用 `convert_file`，工具返回：

```json
{
  "success": true,
  "outputPath": "/Users/me/Downloads/notes.pdf",
  "from": "docx",
  "to": "pdf",
  "converter": "libreoffice",
  "outputSize": 183742
}
```

产物默认写到**输入文件同目录**（同名、换扩展名）。想指定输出位置就说出来：

> **你**：把 `~/Downloads/report.pdf` 转成 docx，输出到 `~/Documents/report.docx`

### 3.2 零依赖验证：vcf → csv（纯 JS，装完插件即可用）

> **你**：把这个 `contacts.vcf` 转成 CSV

输入 `contacts.vcf`：

```vcf
BEGIN:VCARD
VERSION:3.0
FN:Zhang San
TEL;TYPE=CELL:+8613800000000
EMAIL:zhangsan@example.com
END:VCARD
BEGIN:VCARD
VERSION:3.0
FN:Li Si
TEL;TYPE=WORK:+8613900000000
END:VCARD
```

得到的 `contacts.csv`：

```csv
Full Name,Phone,Email
"Zhang San","+8613800000000","zhangsan@example.com"
"Li Si","+8613900000000",""
```

**装完插件 30 秒内就能用它验证安装是否成功**——不需要安装任何外部 CLI。

### 3.3 音视频转换（需要 ffmpeg）

> **你**：把 `demo.wav` 转成 mp3

```json
{
  "success": true,
  "outputPath": "/tmp/dsh-demo/demo.mp3",
  "from": "wav",
  "to": "mp3",
  "converter": "ffmpeg",
  "outputSize": 8585
}
```

（1 秒 44100Hz 的 wav → mp3，实测 8585 字节，转换耗时 < 1s。）

### 3.4 查询格式矩阵：png 能转成什么？

> **你**：png 都能转成哪些格式？

模型调用 `list_conversions`（`from: "png"`），返回按转换器分组的目标：

```json
{
  "success": true,
  "from": "png",
  "targets": {
    "ffmpeg":         ["mp4", "webp", "jpg", "jpeg", "wav", ...],
    "imagemagick":    ["pdf", "webp", "jpg", "svg", "mkv", "mp4", ...],
    "vips":           ["webp", "jpeg", "avif", "heic", "tiff", ...],
    "inkscape":       ["pdf", "svg", "eps", "dxf", "emf", ...],
    "libjxl":         ["jxl"],
    "vtracer":        ["svg"]
  }
}
```

常见源格式的实际转换能力（节选，`→` 后是可以直达的常用目标）：

| 源格式 | 常用目标（需对应转换器） |
| ------ | ------------------------ |
| `docx` | `pdf` `html` `txt` `epub` `md`(markitdown) `mobi` `csv` |
| `png`  | `jpg` `webp` `pdf` `mp4` `svg` `avif` `heic` |
| `epub` | `pdf` `txt` `mobi` `azw3` `html` `fb2` |
| `wav`  | `mp3` `aac` `flac` `ogg` `m4a` |
| `mov`  | `mp4` `avi` `mkv` `webm` `gif` |
| `vcf`  | `csv`（纯 JS，零依赖） |

### 3.5 体检：本机装了哪些转换器？

> **你**：帮我检测一下本机可用的转换器

模型调用 `check_converters`，返回可用/不可用两栏（含版本号）：

```json
{
  "success": true,
  "available": [
    { "name": "ffmpeg", "version": "7.1" },
    { "name": "pandoc", "version": "3.1.12" }
  ],
  "unavailable": [
    { "name": "libreoffice", "error": "command not found" },
    { "name": "calibre", "error": "command not found" }
  ]
}
```

缺什么就按第 4 节的表格装什么，装好后重试即可。

### 3.6 失败自愈：模型自己纠错，不反复撞墙

**情况 A：格式对不支持** → 工具直接返回可用目标，模型换格式重试：

> **你**：把 `contacts.vcf` 转成 docx

```json
{
  "success": false,
  "error": "no converter supports vcf → docx",
  "from": "vcf",
  "to": "docx",
  "availableTargets": ["vcf"]
}
```

模型看到 `availableTargets: ["vcf"]`，会建议你先转成 csv 再处理。

**情况 B：转换器未安装** → 工具返回安装命令，模型告诉你怎么装：

> **你**：把 `novel.epub` 转成 mobi（但本机没装 calibre）

```json
{
  "success": false,
  "error": "Failed to convert novel.epub from epub to mobi using calibre.",
  "converter": "calibre",
  "message": "Install with: brew install --cask calibre (docs: https://calibre-ebook.com)"
}
```

装好 calibre 后再说一次即可。

**情况 C：转换超时** → 外部 CLI 超过 `timeoutMs`（默认 5 分钟）自动 kill，工具调用被取消时子进程立即终止，不留僵尸进程。

### 3.7 指定转换器

一般**不需要**指定——引擎自动选择。但可以强制：

> **你**：用 ffmpeg 把 `song.wav` 转成 mp3（`converter: "ffmpeg"`）
> **你**：用 pandoc 把 `notes.md` 转成 pdf（`converter: "pandoc"`）

## 4. 转换器安装

`check_converters` 会告诉你哪些缺失；各平台的安装命令：

| 转换器      | 用途             | macOS                             | Ubuntu                      | Windows                     |
| ----------- | ---------------- | --------------------------------- | --------------------------- | --------------------------- |
| ffmpeg      | 音视频/动图      | `brew install ffmpeg`             | `apt install ffmpeg`        | `choco install ffmpeg`      |
| pandoc      | 文档万能转换     | `brew install pandoc`             | `apt install pandoc`        | `choco install pandoc`      |
| libreoffice | Office/PDF 互转  | `brew install --cask libreoffice` | `apt install libreoffice`   | `choco install libreoffice` |
| imagemagick | 图像             | `brew install imagemagick`        | `apt install imagemagick`   | `choco install imagemagick` |
| vips        | 图像（高性能）   | `brew install vips`               | `apt install libvips-tools` | `choco install vips`        |
| calibre     | 电子书           | `brew install --cask calibre`     | `apt install calibre`       | `choco install calibre`     |
| inkscape    | 矢量图           | `brew install --cask inkscape`    | `apt install inkscape`      | `choco install inkscape`    |
| xelatex     | LaTeX → PDF      | `brew install --cask mactex`      | `apt install texlive-xetex` | 安装 MiKTeX                 |
| vcf         | 通讯录 vcf → csv | ✅ 纯 JS，无需安装                | ✅                          | ✅                          |

完整列表见 `src/engine/installCommands.ts`（含 20 个转换器的各平台安装命令）。

## 5. 架构

```
src/index.ts          —— 入口：Config / inject / apply
src/tools.ts          —— convert_file / list_conversions / check_converters
src/skills.ts         —— file-conversion 技能（教模型使用规范）
src/engine/           —— 移植的转换引擎（与原项目逻辑一致）
  ├── registry.ts           —— 格式矩阵纯数据 + 查询函数（无 Node 依赖）
  ├── fileTypeCategories.ts —— 扩展名 → 类别（纯数据）
  ├── normalizeFiletype.ts  —— 格式别名规范化（jfif→jpeg、md→markdown...）
  ├── main.ts               —— mainConverter：自动选择转换器 + 路径/Buffer I/O
  └── <converter>.ts        —— 20 个转换器（ffmpeg/pandoc/vips/vcf/...）
```

### 与 Web 版的关键差异

1. **文件 I/O**：输入输出都是本地路径（Web 版是 HTTP 上传 + OSS 存储）；
2. **超时与取消**：通过引擎预留的 `execFileOverride` 扩展点注入包装 ——
   外部 CLI 超时（`timeoutMs` 配置）自动 kill，且工具调用被取消
   （`exec.signal`）时立即终止子进程，不留僵尸进程；
3. **错误自愈**：不支持的格式对返回 `availableTargets`，转换器缺失返回
   安装命令 —— 模型可以自我纠正而不是反复失败；
4. **可诊断**：`check_converters` 把 CLI 可用性暴露给模型。

### 引擎说明

- 引擎用 TypeScript 编写，**零第三方依赖**（只用 Node 内置模块）：
  - 导入使用相对路径；
  - `main.ts` 是主转换器，暴露 `execFileOverride` 扩展点（用于超时/取消）；
  - `detectOS()` 用 Node 环境实现（而非浏览器 UA 检测）。
- 因引擎无运行时依赖，自包含且易于维护。

## 6. 开发

```bash
pnpm --filter dsh-converter typecheck   # 类型检查
pnpm --filter dsh-converter build       # tsc → build/
pnpm --filter dsh-converter smoke       # 冒烟测试：
                                                   #   vcf→csv（纯 JS）真实转换、
                                                   #   不支持格式的错误提示、
                                                   #   格式矩阵查询、卸载清理
```