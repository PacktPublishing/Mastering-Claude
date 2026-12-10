export type ExportFormat = "mp4" | "webm" | "mov";

export interface ExportResolution {
  width: number;
  height: number;
  label: string;
}

export interface ExportSettings {
  format: ExportFormat;
  resolution: ExportResolution;
  /** kbps, 0 = auto */
  videoBitrate: number;
  /** kbps */
  audioBitrate: number;
  fps: number;
}

export type ExportStage =
  | "preparing"
  | "encoding"
  | "muxing"
  | "done"
  | "error";

export interface ExportProgress {
  stage: ExportStage;
  /** 0–1 */
  percent: number;
  message: string;
}

export interface ExportJob {
  id: string;
  settings: ExportSettings;
  progress: ExportProgress;
  outputUrl: string | null;
  error: string | null;
}
