# dsh-converter

[**English**](README.md) | [中文](README.zh-CN.md)

A **file conversion plugin for DSH (DeepSeek Harness)**. It provides a conversion engine
that covers **20 tool chains / 1000+ format pairs**
(images / audio-video / documents / e-books / 3D / spreadsheets ...) and runs entirely through
external CLIs (`ffmpeg`, `pandoc`, `libreoffice`, `imagemagick`, `vips`, `calibre`, ...) or pure JS (`vcf`),
exposed to the model as tools.

DSH framework docs: <https://deepseek-harness.github.io/deepseek-harness/develop/basic/>

## 1. Tools

| Tool                | Purpose                                                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `convert_file`      | Convert a local file: `{ inputPath, to, from?, outputPath?, converter? }`. Output defaults to the input directory (same name, new extension). Unsupported pairs return the list of available targets; missing converter returns the install command |
| `list_conversions`  | Query the format matrix: pass `from` to get that format's convertible targets (grouped by converter); omit it for a full category overview             |
| `check_converters`  | Detect which converter CLIs are available on this machine (with version numbers)                                                                        |

## 2. Installation

### From npm / GitHub

```bash
dsh plugin --profile web add dsh-converter                        # install from npm
dsh plugin --profile web add github:ai-tool-labs/dsh-converter    # or from GitHub
# Desktop: open the "Plugins" panel in the sidebar → click "Add Plugin" → type "dsh-converter" → Install
# Restart harness after installing to take effect (Desktop: restart the App; Web: restart dsh web)
```

### From source (developer)

```bash
# 1) Build
pnpm install && pnpm --filter dsh-converter build

# 2) Install into a profile (example: web profile)
dsh plugin --profile web add /path/to/dsh-plugins/packages/dsh-converter
```

### Compatibility

| dsh-converter | DSH |
| ------------- | --- |
| `0.1.3+`      | `>= 0.2.2-rc.5, < 0.3.0` |
| `0.1.1`       | `0.2.1-alpha.1` – `0.2.2-rc.3` |

`0.1.0` and `0.1.2` cannot be installed — their `cordis.patch.yml` was entirely comments, which
parses to `null`, and the profile loader refuses anything that is not a top-level YAML array. Both
are deprecated on npm; `pnpm` also has a release-age cooldown, so `add dsh-converter` right after a
release may still pick an older version — pin it (`add dsh-converter@0.1.3`) to be sure.

Since `0.2.2-rc.3` the tool executor is a separate plugin (`@deepseek-ai/dsh-tool-executor-native` or `-ptc`); the stock Desktop and Web profiles already mount one, so nothing extra is required. From `0.2.2-rc.5` the registry validates every tool result as **lossless JSON** and renders content through the definition's `output.render`, so the tools here never return `undefined` fields. `timeoutMs` on a definition is declarative in this DSH version — the converter still enforces `timeoutMs` itself when spawning external CLIs.

### Enable in the profile

Nothing to do beyond installing — the package ships a bundle patch
(`cordis.patch.yml`, registered as `dsh.bundle.patch`) that inserts the `file-converter` entry
when the profile starts. Restart the harness once after installing and the three tools appear.

Config and disabling are done by id from your own patch layer, never by editing the copy under
`node_modules` (an upgrade replaces it):

```yaml
# <profile>/cordis.patch.yml — appended after the bundle layers
- id: file-converter
  config:
    maxFileSizeMb: 200      # per-file size limit (default 500MB, matches the Web version)
    timeoutMs: 600000       # external CLI timeout (default 5 minutes)

# - id: file-converter
#   disabled: true
```

## 3. Usage examples

Once installed, **you don't memorize commands** — just say what you want in natural language and the model calls the tools. All examples below were actually run on macOS + Node 22.

### 3.1 Basic conversion: just say "convert X to Y"

> **You**: Convert `~/Downloads/notes.docx` to PDF

The model calls `convert_file`, and the tool returns:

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

The output is written **next to the input file** (same name, new extension) by default. To control the location, just say so:

> **You**: Convert `~/Downloads/report.pdf` to docx, output to `~/Documents/report.docx`

### 3.2 Zero-dependency sanity check: vcf → csv (pure JS, works right after install)

> **You**: Convert this `contacts.vcf` to CSV

Input `contacts.vcf`:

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

Resulting `contacts.csv`:

```csv
Full Name,Phone,Email
"Zhang San","+8613800000000","zhangsan@example.com"
"Li Si","+8613900000000",""
```

**Use it to verify the install within 30 seconds** — no external CLI required.

### 3.3 Audio/video conversion (requires ffmpeg)

> **You**: Convert `demo.wav` to mp3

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

(1-second 44100Hz wav → mp3; measured 8585 bytes, conversion took < 1s.)

### 3.4 Query the format matrix: what can png become?

> **You**: What formats can png be converted to?

The model calls `list_conversions` with `from: "png"` and gets targets grouped by converter:

```json
{
  "success": true,
  "from": "png",
  "targets": {
    "ffmpeg":         ["mp4", "webp", "jpg", "jpeg", "wav", "..."],
    "imagemagick":    ["pdf", "webp", "jpg", "svg", "mkv", "mp4", "..."],
    "vips":           ["webp", "jpeg", "avif", "heic", "tiff", "..."],
    "inkscape":       ["pdf", "svg", "eps", "dxf", "emf", "..."],
    "libjxl":         ["jxl"],
    "vtracer":        ["svg"]
  }
}
```

Actual capabilities for popular source formats (excerpt; `→` lists common reachable targets):

| Source | Common targets (converter required) |
| ------ | ------------------------------------ |
| `docx` | `pdf` `html` `txt` `epub` `md`(markitdown) `mobi` `csv` |
| `png`  | `jpg` `webp` `pdf` `mp4` `svg` `avif` `heic` |
| `epub` | `pdf` `txt` `mobi` `azw3` `html` `fb2` |
| `wav`  | `mp3` `aac` `flac` `ogg` `m4a` |
| `mov`  | `mp4` `avi` `mkv` `webm` `gif` |
| `vcf`  | `csv` (pure JS, zero deps) |

### 3.5 Health check: which converters are on this machine?

> **You**: Check which converters are available on my machine

The model calls `check_converters` and gets an available/unavailable split (with versions):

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

Install whatever is missing using the table in section 4, then retry.

### 3.6 Self-healing failures: the model corrects itself instead of hitting the wall

**Case A: unsupported pair** → the tool returns available targets, the model retries with a different format:

> **You**: Convert `contacts.vcf` to docx

```json
{
  "success": false,
  "error": "no converter supports vcf → docx",
  "from": "vcf",
  "to": "docx",
  "availableTargets": ["vcf"]
}
```

Seeing `availableTargets: ["vcf"]`, the model suggests converting to csv first.

**Case B: converter not installed** → the tool returns the install command, the model tells you how to fix it:

> **You**: Convert `novel.epub` to mobi (calibre not installed)

```json
{
  "success": false,
  "error": "Failed to convert novel.epub from epub to mobi using calibre.",
  "converter": "calibre",
  "message": "Install with: brew install --cask calibre (docs: https://calibre-ebook.com)"
}
```

Install calibre and ask again.

**Case C: timeout** → external CLIs exceeding `timeoutMs` (default 5 min) are killed automatically; cancelling the tool call terminates the child process immediately — no zombies left behind.

### 3.7 Forcing a specific converter

Usually **not needed** — the engine auto-selects. But you can force one:

> **You**: Convert `song.wav` to mp3 **with ffmpeg** (`converter: "ffmpeg"`)
> **You**: Convert `notes.md` to pdf **with pandoc** (`converter: "pandoc"`)

## 4. Converter dependencies

`check_converters` tells you which converters are missing; install commands per platform:

| Converter   | Purpose                 | macOS                             | Ubuntu                       | Windows                  |
| ----------- | ----------------------- | --------------------------------- | ---------------------------- | ------------------------ |
| ffmpeg      | Audio / video / GIF     | `brew install ffmpeg`             | `apt install ffmpeg`         | `choco install ffmpeg`   |
| pandoc      | Universal doc conversion| `brew install pandoc`             | `apt install pandoc`         | `choco install pandoc`   |
| libreoffice | Office / PDF            | `brew install --cask libreoffice` | `apt install libreoffice`    | `choco install libreoffice` |
| imagemagick | Images                  | `brew install imagemagick`        | `apt install imagemagick`    | `choco install imagemagick` |
| vips        | Images (high-perf)      | `brew install vips`               | `apt install libvips-tools`  | `choco install vips`     |
| calibre     | E-books                 | `brew install --cask calibre`     | `apt install calibre`        | `choco install calibre`  |
| inkscape    | Vector graphics         | `brew install --cask inkscape`    | `apt install inkscape`       | `choco install inkscape` |
| xelatex     | LaTeX → PDF             | `brew install --cask mactex`      | `apt install texlive-xetex`  | install MiKTeX           |
| vcf         | Contacts vcf → csv      | ✅ pure JS, no install            | ✅                            | ✅                       |

See `src/engine/installCommands.ts` for the full list (all 20 tool chains, per-platform commands).

## 5. Architecture

```
src/index.ts          —— entry: Config / inject / apply
src/tools.ts          —— convert_file / list_conversions / check_converters
src/skills.ts         —— file-conversion skill (teaches the model how to use it)
src/engine/           —— ported conversion engine (logic identical to the original project)
  ├── registry.ts           —— format-matrix pure data + query functions (no Node deps)
  ├── fileTypeCategories.ts —— extension → category (pure data)
  ├── normalizeFiletype.ts  —— format alias normalization (jfif→jpeg, md→markdown, ...)
  ├── main.ts               —— mainConverter: auto-select converter + path/Buffer I/O
  └── <converter>.ts        —— 20 converters (ffmpeg/pandoc/vips/vcf/...)
```

### Key differences from the Web version

1. **File I/O**: input and output are local paths (the Web version uses HTTP upload + OSS storage);
2. **Timeout & cancellation**: injected through the engine's `execFileOverride` extension point —
   external CLI timeouts (`timeoutMs` config) auto-kill, and cancellation of the tool call
   (`exec.signal`) terminates the child process immediately without leaving zombies;
3. **Self-healing errors**: unsupported pairs return `availableTargets`, missing converters return
   install commands — the model can self-correct instead of failing repeatedly;
4. **Diagnosable**: `check_converters` exposes CLI availability to the model.

### Engine notes

- The engine is written in TypeScript with **zero third-party dependencies** (Node built-ins only):
  - imports use relative paths;
  - `main.ts` is the main converter and exposes an `execFileOverride` extension point (used for timeout / cancellation);
  - `detectOS()` is implemented for a Node environment (rather than browser UA detection).
- Because the engine has no runtime dependencies, it is self-contained and easy to maintain.

## 6. Development

```bash
pnpm --filter dsh-converter typecheck   # type check
pnpm --filter dsh-converter build       # tsc → build/
pnpm --filter dsh-converter smoke       # smoke test:
                                                   #   vcf→csv (pure JS) real conversion,
                                                   #   unsupported-format error hints,
                                                   #   format-matrix query, unload cleanup
```