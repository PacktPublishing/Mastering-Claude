export type EffectCategory = "color" | "blur" | "transform" | "transition" | "noise";

export type EffectParamType = "range" | "color" | "select" | "toggle";

export interface EffectParam {
  name: string;
  label: string;
  type: EffectParamType;
  min?: number;
  max?: number;
  step?: number;
  default: number | string | boolean;
  options?: Array<{ value: string; label: string }>;
}

export interface EffectDefinition {
  id: string;
  label: string;
  category: EffectCategory;
  params: EffectParam[];
  /** CSS filter string for real-time preview */
  toCSSFilter: (params: Record<string, number | string | boolean>) => string;
  /** FFmpeg filter string for export pipeline */
  toFFmpegFilter: (params: Record<string, number | string | boolean>) => string;
}

export interface AppliedEffect {
  /** Unique instance ID */
  id: string;
  /** References EFFECT_CATALOG entry */
  definitionId: string;
  params: Record<string, number | string | boolean>;
  enabled: boolean;
}
