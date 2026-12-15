import { fetchFile } from "@ffmpeg/util";
import { getFFmpeg } from "./loader";

export async function generateThumbnail(file: File, atSecond = 0): Promise<string> {
  const ffmpeg = await getFFmpeg();
  const inputName = `thumb_input_${Date.now()}.mp4`;
  const outputName = `thumb_output_${Date.now()}.jpg`;

  await ffmpeg.writeFile(inputName, await fetchFile(file));
  await ffmpeg.exec([
    "-ss", String(atSecond),
    "-i", inputName,
    "-frames:v", "1",
    "-q:v", "2",
    outputName,
  ]);

  const rawData = await ffmpeg.readFile(outputName) as Uint8Array<ArrayBuffer>;
  const blob = new Blob([rawData], { type: "image/jpeg" });

  await ffmpeg.deleteFile(inputName);
  await ffmpeg.deleteFile(outputName);

  return URL.createObjectURL(blob);
}
