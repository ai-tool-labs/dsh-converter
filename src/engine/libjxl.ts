import { execFile as execFileOriginal } from "child_process";
import type { ExecFileFn } from "./types.js";

// declare possible conversions
import { libjxlProperties } from "./registry.js";

export const properties = libjxlProperties;

export function convert(
  filePath: string,
  fileType: string,
  convertTo: string,
  targetPath: string,
  options?: unknown,
  execFile: ExecFileFn = execFileOriginal // to make it mockable
): Promise<string> {
  let tool = "";
  if (fileType === "jxl") {
    tool = "djxl";
  }

  if (convertTo === "jxl") {
    tool = "cjxl";
  }

  return new Promise((resolve, reject) => {
    execFile(tool, [filePath, targetPath], (error: any, stdout: any, stderr: any) => {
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
    });
  });
}
