import { execFile as execFileOriginal } from "child_process";
import type { ExecFileFn } from "./types.js";

import { dvisvgmProperties } from "./registry.js";

export const properties = dvisvgmProperties;

export function convert(
  filePath: string,
  fileType: string,
  convertTo: string,
  targetPath: string,
  options?: unknown,
  execFile: ExecFileFn = execFileOriginal // to make it mockable
): Promise<string> {
  const inputArgs: string[] = [];
  if (fileType === "eps") {
    inputArgs.push("--eps");
  }
  if (fileType === "pdf") {
    inputArgs.push("--pdf");
  }
  if (convertTo === "svgz") {
    inputArgs.push("-z");
  }

  return new Promise((resolve, reject) => {
    execFile(
      "dvisvgm",
      [...inputArgs, filePath, "-o", targetPath],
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
