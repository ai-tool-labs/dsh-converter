import { execFile as execFileOriginal } from "child_process";
import type { ExecFileFn } from "./types.js";

import { assimpProperties } from "./registry.js";

export const properties = assimpProperties;

export async function convert(
  filePath: string,
  fileType: string,
  convertTo: string,
  targetPath: string,
  options?: unknown,
  execFile: ExecFileFn = execFileOriginal // to make it mockable
): Promise<string> {
  return new Promise((resolve, reject) => {
    execFile(
      "assimp",
      ["export", filePath, targetPath, `-f${convertTo}`],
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
