import { execFile as execFileOriginal } from "child_process";
import type { ExecFileFn } from "./types.js";

import { xelatexProperties } from "./registry.js";

export const properties = xelatexProperties;

export function convert(
  filePath: string,
  fileType: string,
  convertTo: string,
  targetPath: string,
  options?: unknown,
  execFile: ExecFileFn = execFileOriginal
): Promise<string> {
  return new Promise((resolve, reject) => {
    // const fileName: string = (targetPath.split("/").pop() as string).replace(".pdf", "")
    const outputPath = targetPath
      .split("/")
      .slice(0, -1)
      .join("/")
      .replace("./", "");

    execFile(
      "latexmk",
      [
        "-xelatex",
        "-interaction=nonstopmode",
        `-output-directory=${outputPath}`,
        filePath,
      ],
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
