import { fetchFile } from "@ffmpeg/util";
import { getFFmpeg } from "./loader";
import { ExportSettings, ExportProgress } from "@/types";
import { useTimelineStore } from "@/stores/useTimelineStore";
import { useAssetStore } from "@/stores/useAssetStore";
import { useEffectsStore } from "@/stores/useEffectsStore";
import { EFFECT_CATALOG } from "@/lib/effects-catalog";

export async function exportVideo(
  settings: ExportSettings,
  onProgress: (progress: ExportProgress) => void
): Promise<string> {
  const ffmpeg = await getFFmpeg();
  const { tracks } = useTimelineStore.getState();
  const { getById } = useAssetStore.getState();
  const { clipEffects } = useEffectsStore.getState();

  onProgress({ stage: "preparing", percent: 0.05, message: "Loading FFmpeg..." });

  const videoClips = tracks
    .filter((t) => t.type === "video")
    .flatMap((t) => t.clips)
    .sort((a, b) => a.start - b.start);

  if (videoClips.length === 0) {
    throw new Error("No video clips on timeline.");
  }

  // Write input files
  const writtenFiles: string[] = [];
  for (let i = 0; i < videoClips.length; i++) {
    const clip = videoClips[i];
    const asset = getById(clip.assetId);
    if (!asset) continue;
    const name = `input_${i}.mp4`;
    await ffmpeg.writeFile(name, await fetchFile(asset.file));
    writtenFiles.push(name);
    onProgress({ stage: "preparing", percent: 0.05 + (i / videoClips.length) * 0.2, message: `Loading clip ${i + 1}/${videoClips.length}...` });
  }

  onProgress({ stage: "encoding", percent: 0.3, message: "Encoding..." });

  // Build filter_complex for trim + effects
  const filterParts: string[] = [];
  const outputLabels: string[] = [];

  for (let i = 0; i < videoClips.length; i++) {
    const clip = videoClips[i];
    const effects = (clipEffects[clip.id] ?? []).filter((e) => e.enabled);
    const effectFilters = effects
      .map((e) => {
        const def = EFFECT_CATALOG.find((d) => d.id === e.definitionId);
        return def ? def.toFFmpegFilter(e.params) : "";
      })
      .filter(Boolean);

    const trimFilter = `[${i}:v]trim=start=${clip.sourceIn}:duration=${clip.duration},setpts=PTS-STARTPTS`;
    const allFilters = [trimFilter, ...effectFilters].join(",");
    const label = `[v${i}]`;
    filterParts.push(`${allFilters}${label}`);
    outputLabels.push(label);
  }

  filterParts.push(`${outputLabels.join("")}concat=n=${outputLabels.length}:v=1:a=0[vout]`);

  const { resolution, videoBitrate, fps, format } = settings;
  const scaleFilter = `[vout]scale=${resolution.width}:${resolution.height}[scaled]`;
  filterParts.push(scaleFilter);

  const outputExt = format === "webm" ? "webm" : format === "mov" ? "mov" : "mp4";
  const outputName = `output.${outputExt}`;

  const args = [
    ...writtenFiles.flatMap((f) => ["-i", f]),
    "-filter_complex", filterParts.join(";"),
    "-map", "[scaled]",
    "-c:v", format === "webm" ? "libvpx-vp9" : "libx264",
    "-r", String(fps),
    ...(videoBitrate > 0 ? ["-b:v", `${videoBitrate}k`] : ["-crf", "23"]),
    "-preset", "fast",
    outputName,
  ];

  ffmpeg.on("progress", ({ progress }) => {
    onProgress({ stage: "encoding", percent: 0.3 + progress * 0.6, message: `Encoding... ${Math.round(progress * 100)}%` });
  });

  await ffmpeg.exec(args);

  onProgress({ stage: "muxing", percent: 0.95, message: "Finalizing..." });

  const rawData = await ffmpeg.readFile(outputName) as Uint8Array<ArrayBuffer>;
  const mimeType = format === "webm" ? "video/webm" : "video/mp4";
  const blob = new Blob([rawData], { type: mimeType });

  for (const f of [...writtenFiles, outputName]) {
    try { await ffmpeg.deleteFile(f); } catch { /* ignore */ }
  }

  onProgress({ stage: "done", percent: 1, message: "Export complete!" });
  return URL.createObjectURL(blob);
}
