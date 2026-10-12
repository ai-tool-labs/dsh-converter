import { execFile as execFileOriginal } from "child_process";
import fs from "fs";
import type { ExecFileFn } from "./types.js";

import { daselProperties } from "./registry.js";

export const properties = daselProperties;

export function buildDaselArgs(
  filePath: string,
  fileType: string,
  convertTo: string
): string[] {
  return ["--var", `data=${fileType}:file:${filePath}`, "--out", convertTo, "$data"];
}

export async function convert(
  filePath: string,
  fileType: string,
  convertTo: string,
  targetPath: string,
  options?: unknown,
  execFile: ExecFileFn = execFileOriginal // to make it mockable
): Promise<string> {
  const args = buildDaselArgs(filePath, fileType, convertTo);

  return new Promise((resolve, reject) => {
    const childProcess = execFile("dasel", args, (error: any, stdout: any, stderr: any) => {
      if (error) {
        reject(`error: ${error}`);
        return;
      }

      if (stderr) {
        console.error(`stderr: ${stderr}`);
      }

      fs.writeFile(targetPath, stdout, (err: NodeJS.ErrnoException | null) => {
        if (err) {
          reject(`Failed to write output: ${err}`);
        } else {
          resolve("Done");
        }
      });
    });

    childProcess?.stdin?.end();
  });
}
