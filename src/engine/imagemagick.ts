import { execFile as execFileOriginal } from "child_process";
import type { ExecFileFn } from "./types.js";

// declare possible conversions
import { imagemagickProperties } from "./registry.js";

export const properties = imagemagickProperties;

export function convert(
  filePath: string,
  fileType: string,
  convertTo: string,
  targetPath: string,
  options?: unknown,
  execFile: ExecFileFn = execFileOriginal // to make it mockable
): Promise<string> {
  let outputArgs: string[] = [];
  let inputArgs: string[] = [];

  if (convertTo === "ico") {
    outputArgs = [
      "-define",
      "icon:auto-resize=256,128,64,48,32,16",
      "-background",
      "none",
    ];

    if (fileType === "svg") {
      // this might be a bit too much, but it works
      inputArgs = ["-background", "none", "-density", "512"];
    }
  }

  // Handle EMF files specifically to avoid LibreOffice delegate issues
  if (fileType === "emf") {
    // Use direct conversion without delegates for EMF files
    inputArgs.push("-define", "emf:delegate=false", "-density", "300");
    outputArgs.push("-background", "white", "-alpha", "remove");
  }

  // 应用 EXIF 方向信息，避免照片（如手机拍摄的）在转换成
  // 会丢失或忽略方向标签的格式后出现横躺
  outputArgs.push("-auto-orient");

  return new Promise((resolve, reject) => {
    execFile(
      "magick",
      [...inputArgs, filePath, ...outputArgs, targetPath],
      (error: any, stdout: any, stderr: any) => {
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
      }
    );
  });
}
