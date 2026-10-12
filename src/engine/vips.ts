import { execFile as execFileOriginal } from "child_process";
import type { ExecFileFn } from "./types.js";

// declare possible conversions
import { vipsProperties } from "./registry.js";

export const properties = vipsProperties;

export function convert(
  filePath: string,
  fileType: string,
  convertTo: string,
  targetPath: string,
  options?: unknown,
  execFile: ExecFileFn = execFileOriginal
): Promise<string> {
  // if (fileType === "svg") {
  //   const scale = options.scale || 1;
  //   const metadata = await sharp(filePath).metadata();

  //   if (!metadata || !metadata.width || !metadata.height) {
  //     throw new Error("Could not get metadata from image");
  //   }

  //   const newWidth = Math.round(metadata.width * scale);
  //   const newHeight = Math.round(metadata.height * scale);

  //   return await sharp(filePath)
  //     .resize(newWidth, newHeight)
  //     .toFormat(convertTo)
  //     .toFile(targetPath);
  // }
  let action = "copy";
  if (fileType === "pdf") {
    action = "pdfload";
  }

  return new Promise((resolve, reject) => {
    execFile(
      "vips",
      [action, filePath, targetPath],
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
