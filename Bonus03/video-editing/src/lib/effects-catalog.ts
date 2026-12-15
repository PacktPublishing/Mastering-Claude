import { EffectDefinition } from "@/types";

export const EFFECT_CATALOG: EffectDefinition[] = [
  // ── Color ──────────────────────────────────────────────────────────────────
  {
    id: "brightness",
    label: "Brightness",
    category: "color",
    params: [{ name: "amount", label: "Amount", type: "range", min: 0, max: 3, step: 0.01, default: 1 }],
    toCSSFilter: (p) => `brightness(${p.amount})`,
    toFFmpegFilter: (p) => `eq=brightness=${(Number(p.amount) - 1).toFixed(2)}`,
  },
  {
    id: "contrast",
    label: "Contrast",
    category: "color",
    params: [{ name: "amount", label: "Amount", type: "range", min: 0, max: 3, step: 0.01, default: 1 }],
    toCSSFilter: (p) => `contrast(${p.amount})`,
    toFFmpegFilter: (p) => `eq=contrast=${Number(p.amount).toFixed(2)}`,
  },
  {
    id: "saturation",
    label: "Saturation",
    category: "color",
    params: [{ name: "amount", label: "Amount", type: "range", min: 0, max: 3, step: 0.01, default: 1 }],
    toCSSFilter: (p) => `saturate(${p.amount})`,
    toFFmpegFilter: (p) => `eq=saturation=${Number(p.amount).toFixed(2)}`,
  },
  {
    id: "hue-rotate",
    label: "Hue Rotate",
    category: "color",
    params: [{ name: "degrees", label: "Degrees", type: "range", min: 0, max: 360, step: 1, default: 0 }],
    toCSSFilter: (p) => `hue-rotate(${p.degrees}deg)`,
    toFFmpegFilter: (p) => `hue=h=${p.degrees}`,
  },
  {
    id: "sepia",
    label: "Sepia",
    category: "color",
    params: [{ name: "amount", label: "Amount", type: "range", min: 0, max: 1, step: 0.01, default: 0 }],
    toCSSFilter: (p) => `sepia(${p.amount})`,
    toFFmpegFilter: (_p) => `colorchannelmixer=.393:.769:.189:0:.349:.686:.168:0:.272:.534:.131`,
  },
  {
    id: "grayscale",
    label: "Grayscale",
    category: "color",
    params: [{ name: "amount", label: "Amount", type: "range", min: 0, max: 1, step: 0.01, default: 0 }],
    toCSSFilter: (p) => `grayscale(${p.amount})`,
    toFFmpegFilter: (_p) => `colorchannelmixer=.299:.587:.114:0:.299:.587:.114:0:.299:.587:.114`,
  },
  {
    id: "invert",
    label: "Invert",
    category: "color",
    params: [{ name: "amount", label: "Amount", type: "range", min: 0, max: 1, step: 0.01, default: 0 }],
    toCSSFilter: (p) => `invert(${p.amount})`,
    toFFmpegFilter: (_p) => `negate`,
  },

  // ── Blur ───────────────────────────────────────────────────────────────────
  {
    id: "blur-gaussian",
    label: "Gaussian Blur",
    category: "blur",
    params: [{ name: "radius", label: "Radius", type: "range", min: 0, max: 50, step: 0.5, default: 0 }],
    toCSSFilter: (p) => `blur(${p.radius}px)`,
    toFFmpegFilter: (p) => `boxblur=${p.radius}:${p.radius}`,
  },

  // ── Noise ──────────────────────────────────────────────────────────────────
  {
    id: "noise",
    label: "Film Grain",
    category: "noise",
    params: [{ name: "strength", label: "Strength", type: "range", min: 0, max: 100, step: 1, default: 0 }],
    toCSSFilter: (_p) => ``,
    toFFmpegFilter: (p) => `noise=alls=${p.strength}:allf=t+u`,
  },
];

export const EFFECT_CATEGORIES = [
  { id: "color", label: "Color & Grading" },
  { id: "blur", label: "Blur & Sharpen" },
  { id: "noise", label: "Noise & Grain" },
  { id: "transition", label: "Transitions" },
] as const;
