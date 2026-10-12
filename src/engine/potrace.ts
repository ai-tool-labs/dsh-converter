import { execFile as execFileOriginal } from "child_process";
import type { ExecFileFn } from "./types.js";

import { potraceProperties } from "./registry.js";

export const properties = potraceProperties;

export function convert(
  filePath: string,
  fileType: string,
  convertTo: string,
  targetPath: string,
  options?: unknown,
  execFile: ExecFileFn = execFileOriginal // to make it mockable
): Promise<string> {
  return new Promise((resolve, reject) => {
    execFile(
      "potrace",
      [filePath, "-o", targetPath, "-b", convertTo],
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
