import { useCallback } from "react";
import { useExportStore } from "@/stores/useExportStore";
import { exportVideo } from "@/lib/ffmpeg/exportVideo";
import { ExportSettings } from "@/types";

export function useExportJob() {
  const { startExport, setProgress, completeExport, failExport, cancelExport } = useExportStore();

  const run = useCallback(
    async (settings: ExportSettings) => {
      startExport(settings);
      try {
        const url = await exportVideo(settings, setProgress);
        completeExport(url);

        // Trigger browser download
        const a = document.createElement("a");
        a.href = url;
        a.download = `export.${settings.format}`;
        a.click();
      } catch (e) {
        failExport(String(e));
      }
    },
    [startExport, setProgress, completeExport, failExport]
  );

  return { run, cancel: cancelExport };
}
