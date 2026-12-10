import { useMemo } from "react";
import { useTimelineStore } from "@/stores/useTimelineStore";
import { usePlayerStore } from "@/stores/usePlayerStore";

const MIN_PPS = 20;
const MAX_PPS = 800;
const DEFAULT_FIT_WIDTH = 900;

export function useTimelineZoom(containerWidth = DEFAULT_FIT_WIDTH) {
  const { zoomMode, manualPixelsPerSecond, getTotalDuration } = useTimelineStore();
  const duration = usePlayerStore((s) => s.duration);

  const pixelsPerSecond = useMemo(() => {
    if (zoomMode === "manual") return manualPixelsPerSecond;
    const total = Math.max(getTotalDuration(), duration, 10);
    return Math.max(MIN_PPS, Math.min(MAX_PPS, containerWidth / total));
  }, [zoomMode, manualPixelsPerSecond, containerWidth, duration, getTotalDuration]);

  return pixelsPerSecond;
}
