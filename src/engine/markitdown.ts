import { execFile as execFileOriginal } from "child_process";
import type { ExecFileFn } from "./types.js";

import { markitdownProperties } from "./registry.js";

export const properties = markitdownProperties;

export async function convert(
  filePath: string,
  fileType: string,
  convertTo: string,
  targetPath: string,
  options?: unknown,
  execFile: ExecFileFn = execFileOriginal
): Promise<string> {
  return new Promise((resolve, reject) => {
    execFile("markitdown", [filePath, "-o", targetPath], (err, stdout, stderr) => {
      if (err) {
        reject(`markitdown error: ${err}`);
        return;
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
