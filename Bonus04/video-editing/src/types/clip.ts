export type TrackType = "video" | "audio" | "effect";

export type ActiveTool = "select" | "razor" | "trim" | "hand";

export interface ClipTransform {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotation: number;
  opacity: number;
}

export interface Clip {
  id: string;
  assetId: string;
  trackId: string;
  /** Start position on the timeline in seconds */
  start: number;
  /** Duration visible on the timeline in seconds */
  duration: number;
  /** Source file in-point in seconds */
  sourceIn: number;
  /** Source file out-point in seconds */
  sourceOut: number;
  transform: ClipTransform;
  /** IDs of applied effects from useEffectsStore */
  effects: string[];
  label?: string;
}

export interface Track {
  id: string;
  type: TrackType;
  label: string;
  muted: boolean;
  solo: boolean;
  locked: boolean;
  clips: Clip[];
}

export type ZoomMode = "fit" | "manual";
