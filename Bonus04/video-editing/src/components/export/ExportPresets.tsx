import { ExportSettings } from "@/types";
import { Button } from "@/components/ui";

export const EXPORT_PRESETS: Array<{ label: string; settings: Partial<ExportSettings> }> = [
  {
    label: "1080p H.264",
    settings: { format: "mp4", resolution: { width: 1920, height: 1080, label: "1080p" }, fps: 30, videoBitrate: 8000 },
  },
  {
    label: "4K H.264",
    settings: { format: "mp4", resolution: { width: 3840, height: 2160, label: "4K" }, fps: 30, videoBitrate: 40000 },
  },
  {
    label: "720p WebM",
    settings: { format: "webm", resolution: { width: 1280, height: 720, label: "720p" }, fps: 30, videoBitrate: 4000 },
  },
  {
    label: "Instagram Reel",
    settings: { format: "mp4", resolution: { width: 1080, height: 1920, label: "9:16" }, fps: 30, videoBitrate: 8000 },
  },
];

interface ExportPresetsProps {
  onSelect: (settings: Partial<ExportSettings>) => void;
}

export function ExportPresets({ onSelect }: ExportPresetsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {EXPORT_PRESETS.map((preset) => (
        <Button
          key={preset.label}
          variant="outline"
          size="sm"
          onClick={() => onSelect(preset.settings)}
        >
          {preset.label}
        </Button>
      ))}
    </div>
  );
}
