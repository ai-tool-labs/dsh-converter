import { execFile as execFileOriginal } from "child_process";
import type { ExecFileFn } from "./types.js";

// This could be done dynamically by running `ffmpeg -formats` and parsing the output
import { ffmpegProperties } from "./registry.js";

export const properties = ffmpegProperties;

export async function convert(
  filePath: string,
  fileType: string,
  convertTo: string,
  targetPath: string,
  options?: unknown,
  execFile: ExecFileFn = execFileOriginal // to make it mockable
): Promise<string> {
  let extraArgs: string[] = [];
  let message = "Done";

  if (convertTo === "ico") {
    // make sure image is 256x256 or smaller
    extraArgs = [
      "-filter:v",
      "scale='min(256,iw)':min'(256,ih)':force_original_aspect_ratio=decrease",
    ];
    message = "Done: resized to 256x256";
  }

  if (convertTo.split(".").length > 1) {
    // support av1.mkv and av1.mp4 and h265.mp4 etc.
    const split = convertTo.split(".");
    const codec_short = split[0];

    switch (codec_short) {
      case "av1":
        extraArgs.push("-c:v", "libaom-av1");
        break;
      case "h264":
        extraArgs.push("-c:v", "libx264");
        break;
      case "h265":
        extraArgs.push("-c:v", "libx265");
        break;
      case "h266":
        extraArgs.push("-c:v", "libx266");
        break;
    }
  }

  // Parse FFMPEG_ARGS environment variable into array
  const ffmpegArgs = process.env.FFMPEG_ARGS
    ? process.env.FFMPEG_ARGS.split(/\s+/)
    : [];
  const ffmpegOutputArgs = process.env.FFMPEG_OUTPUT_ARGS
    ? process.env.FFMPEG_OUTPUT_ARGS.split(/\s+/)
    : [];

  return new Promise((resolve, reject) => {
    execFile(
      "ffmpeg",
      [...ffmpegArgs, "-i", filePath, ...ffmpegOutputArgs, ...extraArgs, targetPath],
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

        resolve(message);
      }
    );
  });
}
