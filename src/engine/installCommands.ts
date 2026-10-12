// 不同操作系统的安装命令配置
export interface InstallCommand {
  name: string;
  description: string;
  commands: {
    macos?: {
      homebrew?: string;
      macports?: string;
      manual?: string;
    };
    linux?: {
      ubuntu?: string;
      debian?: string;
      centos?: string;
      fedora?: string;
      arch?: string;
      alpine?: string;
    };
    windows?: {
      chocolatey?: string;
      scoop?: string;
      winget?: string;
      manual?: string;
    };
  };
  officialUrl?: string;
  notes?: string;
}

export const installCommands: Record<string, InstallCommand> = {
  ffmpeg: {
    name: "FFmpeg",
    description: "强大的多媒体处理工具",
    commands: {
      macos: {
        homebrew: "brew install ffmpeg",
        macports: "sudo port install ffmpeg",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install ffmpeg",
        debian: "sudo apt update && sudo apt install ffmpeg",
        centos: "sudo yum install epel-release && sudo yum install ffmpeg",
        fedora: "sudo dnf install ffmpeg",
        arch: "sudo pacman -S ffmpeg",
        alpine: "sudo apk add ffmpeg",
      },
      windows: {
        chocolatey: "choco install ffmpeg",
        scoop: "scoop install ffmpeg",
        winget: "winget install Gyan.FFmpeg",
      },
    },
    officialUrl: "https://ffmpeg.org/download.html",
  },
  imagemagick: {
    name: "ImageMagick",
    description: "图像处理和转换工具",
    commands: {
      macos: {
        homebrew: "brew install imagemagick",
        macports: "sudo port install ImageMagick",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install imagemagick",
        debian: "sudo apt update && sudo apt install imagemagick",
        centos: "sudo yum install ImageMagick",
        fedora: "sudo dnf install ImageMagick",
        arch: "sudo pacman -S imagemagick",
        alpine: "sudo apk add imagemagick",
      },
      windows: {
        chocolatey: "choco install imagemagick",
        scoop: "scoop install imagemagick",
      },
    },
    officialUrl: "https://imagemagick.org/script/download.php",
  },
  graphicsmagick: {
    name: "GraphicsMagick",
    description: "ImageMagick的分支，专注于性能和稳定性",
    commands: {
      macos: {
        homebrew: "brew install graphicsmagick",
        macports: "sudo port install GraphicsMagick",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install graphicsmagick",
        debian: "sudo apt update && sudo apt install graphicsmagick",
        centos: "sudo yum install GraphicsMagick",
        fedora: "sudo dnf install GraphicsMagick",
        arch: "sudo pacman -S graphicsmagick",
        alpine: "sudo apk add graphicsmagick",
      },
      windows: {
        chocolatey: "choco install graphicsmagick",
      },
    },
    officialUrl: "http://www.graphicsmagick.org/download.html",
  },
  pandoc: {
    name: "Pandoc",
    description: "通用文档转换器",
    commands: {
      macos: {
        homebrew: "brew install pandoc",
        macports: "sudo port install pandoc",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install pandoc",
        debian: "sudo apt update && sudo apt install pandoc",
        centos: "sudo yum install pandoc",
        fedora: "sudo dnf install pandoc",
        arch: "sudo pacman -S pandoc",
        alpine: "sudo apk add pandoc",
      },
      windows: {
        chocolatey: "choco install pandoc",
        scoop: "scoop install pandoc",
        winget: "winget install JohnMacFarlane.Pandoc",
      },
    },
    officialUrl: "https://pandoc.org/installing.html",
  },
  libreoffice: {
    name: "LibreOffice",
    description: "开源办公套件",
    commands: {
      macos: {
        homebrew: "brew install --cask libreoffice",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install libreoffice",
        debian: "sudo apt update && sudo apt install libreoffice",
        centos: "sudo yum install libreoffice",
        fedora: "sudo dnf install libreoffice",
        arch: "sudo pacman -S libreoffice-fresh",
        alpine: "sudo apk add libreoffice",
      },
      windows: {
        chocolatey: "choco install libreoffice",
        scoop: "scoop install libreoffice",
        winget: "winget install TheDocumentFoundation.LibreOffice",
      },
    },
    officialUrl: "https://www.libreoffice.org/download/download/",
  },
  calibre: {
    name: "Calibre",
    description: "电子书管理和转换工具",
    commands: {
      macos: {
        homebrew: "brew install --cask calibre",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install calibre",
        debian: "sudo apt update && sudo apt install calibre",
        centos: "sudo yum install calibre",
        fedora: "sudo dnf install calibre",
        arch: "sudo pacman -S calibre",
        alpine: "sudo apk add calibre",
      },
      windows: {
        chocolatey: "choco install calibre",
        scoop: "scoop install calibre",
        winget: "winget install calibre.calibre",
      },
    },
    officialUrl: "https://calibre-ebook.com/download",
  },
  inkscape: {
    name: "Inkscape",
    description: "矢量图形编辑器",
    commands: {
      macos: {
        homebrew: "brew install --cask inkscape",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install inkscape",
        debian: "sudo apt update && sudo apt install inkscape",
        centos: "sudo yum install inkscape",
        fedora: "sudo dnf install inkscape",
        arch: "sudo pacman -S inkscape",
        alpine: "sudo apk add inkscape",
      },
      windows: {
        chocolatey: "choco install inkscape",
        scoop: "scoop install inkscape",
        winget: "winget install Inkscape.Inkscape",
      },
    },
    officialUrl: "https://inkscape.org/release/",
  },
  vips: {
    name: "VIPS",
    description: "高性能图像处理库",
    commands: {
      macos: {
        homebrew: "brew install vips",
        macports: "sudo port install vips",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install libvips-tools",
        debian: "sudo apt update && sudo apt install libvips-tools",
        centos: "sudo yum install vips-tools",
        fedora: "sudo dnf install vips-tools",
        arch: "sudo pacman -S libvips",
        alpine: "sudo apk add vips-tools",
      },
      windows: {
        manual: "从官网下载预编译版本",
      },
    },
    officialUrl: "https://www.libvips.org/install.html",
  },
  resvg: {
    name: "resvg",
    description: "SVG渲染库",
    commands: {
      macos: {
        homebrew: "brew install resvg",
      },
      linux: {
        ubuntu: "cargo install resvg",
        debian: "cargo install resvg",
        arch: "sudo pacman -S resvg",
      },
      windows: {
        manual: "cargo install resvg",
      },
    },
    officialUrl: "https://github.com/RazrFalcon/resvg",
    notes: "需要先安装 Rust 和 Cargo",
  },
  libheif: {
    name: "libheif",
    description: "HEIF/HEIC图像格式处理库",
    commands: {
      macos: {
        homebrew: "brew install libheif",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install libheif-examples",
        debian: "sudo apt update && sudo apt install libheif-examples",
        fedora: "sudo dnf install libheif-tools",
        arch: "sudo pacman -S libheif",
      },
      windows: {
        manual: "从官网下载预编译版本",
      },
    },
    officialUrl: "https://github.com/strukturag/libheif",
  },
  libjxl: {
    name: "libjxl",
    description: "JPEG XL图像格式处理库",
    commands: {
      macos: {
        homebrew: "brew install jpeg-xl",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install libjxl-tools",
        debian: "sudo apt update && sudo apt install libjxl-tools",
        arch: "sudo pacman -S libjxl",
      },
      windows: {
        manual: "从官网下载预编译版本",
      },
    },
    officialUrl: "https://github.com/libjxl/libjxl",
  },
  potrace: {
    name: "Potrace",
    description: "位图转矢量图工具",
    commands: {
      macos: {
        homebrew: "brew install potrace",
        macports: "sudo port install potrace",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install potrace",
        debian: "sudo apt update && sudo apt install potrace",
        centos: "sudo yum install potrace",
        fedora: "sudo dnf install potrace",
        arch: "sudo pacman -S potrace",
        alpine: "sudo apk add potrace",
      },
      windows: {
        manual: "从官网下载预编译版本",
      },
    },
    officialUrl: "http://potrace.sourceforge.net/",
  },
  assimp: {
    name: "Assimp",
    description: "3D模型导入库",
    commands: {
      macos: {
        homebrew: "brew install assimp",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install assimp-utils",
        debian: "sudo apt update && sudo apt install assimp-utils",
        fedora: "sudo dnf install assimp-tools",
        arch: "sudo pacman -S assimp",
      },
      windows: {
        manual: "从官网下载预编译版本",
      },
    },
    officialUrl: "https://github.com/assimp/assimp",
  },
  xelatex: {
    name: "XeLaTeX",
    description: "LaTeX排版系统",
    commands: {
      macos: {
        homebrew: "brew install --cask mactex",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install texlive-xetex",
        debian: "sudo apt update && sudo apt install texlive-xetex",
        centos: "sudo yum install texlive-xetex",
        fedora: "sudo dnf install texlive-xetex",
        arch: "sudo pacman -S texlive-xetex",
      },
      windows: {
        chocolatey: "choco install miktex",
        manual: "安装 MiKTeX 或 TeX Live",
      },
    },
    officialUrl: "https://www.latex-project.org/get/",
  },
  dvisvgm: {
    name: "dvisvgm",
    description: "DVI转SVG转换器",
    commands: {
      macos: {
        homebrew: "brew install dvisvgm",
      },
      linux: {
        ubuntu: "sudo apt update && sudo apt install dvisvgm",
        debian: "sudo apt update && sudo apt install dvisvgm",
        fedora: "sudo dnf install dvisvgm",
        arch: "sudo pacman -S dvisvgm",
      },
      windows: {
        manual: "通常包含在 TeX Live 或 MiKTeX 中",
      },
    },
    officialUrl: "https://dvisvgm.de/",
  },
  msgconvert: {
    name: "msgconvert",
    description: "Outlook MSG文件转换器",
    commands: {
      macos: {
        homebrew: "brew install msgconvert",
      },
      linux: {
        ubuntu:
          "sudo apt update && sudo apt install libemail-outlook-message-perl",
        debian:
          "sudo apt update && sudo apt install libemail-outlook-message-perl",
        fedora: "sudo dnf install perl-Email-Outlook-Message",
      },
      windows: {
        manual: "需要安装 Perl 和相关模块",
      },
    },
    officialUrl: "https://www.matijs.net/software/msgconv/",
    notes: "需要 Perl 环境",
  },
};

// 检测当前操作系统（Node 环境：基于 process.platform；保留浏览器分支以兼容原代码）
export function detectOS(): "macos" | "linux" | "windows" | "unknown" {
  if (typeof process !== "undefined" && process.platform) {
    if (process.platform === "darwin") return "macos";
    if (process.platform === "win32") return "windows";
    if (process.platform === "linux") return "linux";
  }
  return "unknown";
}

// 获取推荐的安装命令
export function getRecommendedInstallCommand(
  converterName: string
): string | null {
  const converter = installCommands[converterName];
  if (!converter) return null;

  const os = detectOS();

  switch (os) {
    case "macos":
      return (
        converter.commands.macos?.homebrew ||
        converter.commands.macos?.macports ||
        converter.commands.macos?.manual ||
        null
      );
    case "linux":
      return (
        converter.commands.linux?.ubuntu ||
        converter.commands.linux?.debian ||
        converter.commands.linux?.fedora ||
        converter.commands.linux?.arch ||
        null
      );
    case "windows":
      return (
        converter.commands.windows?.chocolatey ||
        converter.commands.windows?.scoop ||
        converter.commands.windows?.winget ||
        converter.commands.windows?.manual ||
        null
      );
    default:
      return null;
  }
}
