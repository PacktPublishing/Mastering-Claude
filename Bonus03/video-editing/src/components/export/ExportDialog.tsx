import { useState } from "react";
import { useExportStore } from "@/stores/useExportStore";
import { Dialog, DialogContent, DialogTitle, DialogClose } from "@/components/ui/Dialog";
import { Button, Select } from "@/components/ui";
import { ExportSettings, ExportFormat } from "@/types";
import { ExportPresets } from "./ExportPresets";
import { useExportJob } from "./useExportJob";

const DEFAULT_SETTINGS: ExportSettings = {
  format: "mp4",
  resolution: { width: 1920, height: 1080, label: "1080p" },
  videoBitrate: 8000,
  audioBitrate: 192,
  fps: 30,
};

export function ExportDialog() {
  const { isOpen, closeDialog, job } = useExportStore();
  const { run } = useExportJob();
  const [settings, setSettings] = useState<ExportSettings>(DEFAULT_SETTINGS);

  function patch(partial: Partial<ExportSettings>) {
    setSettings((s) => ({ ...s, ...partial }));
  }

  const isRunning = job !== null && job.progress.stage !== "done" && job.progress.stage !== "error";

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && closeDialog()}>
      <DialogContent className="w-full max-w-md">
        <DialogTitle>Export Video</DialogTitle>

        {isRunning ? (
          <div className="space-y-4">
            <p className="text-sm text-studio-text-dim">{job!.progress.message}</p>
            <div className="h-2 w-full rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-studio-accent transition-all"
                style={{ width: `${job!.progress.percent * 100}%` }}
              />
            </div>
            <p className="text-xs text-studio-muted text-right">
              {Math.round(job!.progress.percent * 100)}%
            </p>
          </div>
        ) : job?.progress.stage === "done" ? (
          <div className="space-y-4">
            <p className="text-sm text-green-400">Export complete! The file has been downloaded.</p>
            <div className="flex justify-end gap-2">
              <Button variant="default" onClick={closeDialog}>Close</Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Presets */}
            <div>
              <p className="mb-2 text-xs text-studio-text-dim">Presets</p>
              <ExportPresets onSelect={(partial) => patch(partial)} />
            </div>

            {/* Format */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="mb-1 text-xs text-studio-text-dim">Format</p>
                <Select
                  value={settings.format}
                  onChange={(v) => patch({ format: v as ExportFormat })}
                  options={[
                    { value: "mp4", label: "MP4 (H.264)" },
                    { value: "webm", label: "WebM (VP9)" },
                  ]}
                  className="w-full"
                />
              </div>
              <div>
                <p className="mb-1 text-xs text-studio-text-dim">FPS</p>
                <Select
                  value={String(settings.fps)}
                  onChange={(v) => patch({ fps: Number(v) })}
                  options={[
                    { value: "24", label: "24 fps" },
                    { value: "30", label: "30 fps" },
                    { value: "60", label: "60 fps" },
                  ]}
                  className="w-full"
                />
              </div>
            </div>

            {/* Resolution */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="mb-1 text-xs text-studio-text-dim">Width</p>
                <input
                  type="number"
                  className="w-full rounded bg-studio-bg border border-studio-border px-2 py-1.5 text-sm text-studio-text focus:outline-none focus:ring-1 focus:ring-studio-accent"
                  value={settings.resolution.width}
                  onChange={(e) => patch({ resolution: { ...settings.resolution, width: Number(e.target.value) } })}
                />
              </div>
              <div>
                <p className="mb-1 text-xs text-studio-text-dim">Height</p>
                <input
                  type="number"
                  className="w-full rounded bg-studio-bg border border-studio-border px-2 py-1.5 text-sm text-studio-text focus:outline-none focus:ring-1 focus:ring-studio-accent"
                  value={settings.resolution.height}
                  onChange={(e) => patch({ resolution: { ...settings.resolution, height: Number(e.target.value) } })}
                />
              </div>
            </div>

            {/* Video bitrate */}
            <div>
              <p className="mb-1 text-xs text-studio-text-dim">Video Bitrate (kbps, 0 = auto)</p>
              <input
                type="number"
                step="500"
                min="0"
                className="w-full rounded bg-studio-bg border border-studio-border px-2 py-1.5 text-sm text-studio-text focus:outline-none focus:ring-1 focus:ring-studio-accent"
                value={settings.videoBitrate}
                onChange={(e) => patch({ videoBitrate: Number(e.target.value) })}
              />
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2 pt-2">
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button variant="default" onClick={() => run(settings)}>
                Start Export
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
