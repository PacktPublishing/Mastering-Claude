export function formatTime(seconds: number, includeFrames = false, fps = 30): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const parts = [
    h > 0 ? String(h).padStart(2, "0") : null,
    String(m).padStart(2, "0"),
    String(s).padStart(2, "0"),
  ].filter(Boolean);
  const base = parts.join(":");
  if (!includeFrames) return base;
  const frames = Math.floor((seconds % 1) * fps);
  return `${base}:${String(frames).padStart(2, "0")}`;
}

export function secondsToFrames(seconds: number, fps: number): number {
  return Math.round(seconds * fps);
}

export function framesToSeconds(frames: number, fps: number): number {
  return frames / fps;
}

export function clampTime(t: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, t));
}

export function snapToGrid(t: number, gridSize: number): number {
  return Math.round(t / gridSize) * gridSize;
}
