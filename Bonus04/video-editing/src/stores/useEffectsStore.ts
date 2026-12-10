import { create } from "zustand";
import { AppliedEffect, EffectDefinition } from "@/types";
import { EFFECT_CATALOG } from "@/lib/effects-catalog";

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

interface EffectsState {
  clipEffects: Record<string, AppliedEffect[]>;
  addEffect: (clipId: string, definition: EffectDefinition) => string;
  removeEffect: (clipId: string, effectId: string) => void;
  updateParam: (clipId: string, effectId: string, paramName: string, value: number | string | boolean) => void;
  toggleEffect: (clipId: string, effectId: string) => void;
  reorderEffects: (clipId: string, fromIndex: number, toIndex: number) => void;
  getEffectsForClip: (clipId: string) => AppliedEffect[];
  getCSSFilters: (clipId: string) => string;
}

export const useEffectsStore = create<EffectsState>((set, get) => ({
  clipEffects: {},

  addEffect: (clipId, definition) => {
    const id = generateId();
    const defaultParams = Object.fromEntries(
      definition.params.map((p) => [p.name, p.default])
    );
    const effect: AppliedEffect = { id, definitionId: definition.id, params: defaultParams, enabled: true };
    set((s) => ({
      clipEffects: {
        ...s.clipEffects,
        [clipId]: [...(s.clipEffects[clipId] ?? []), effect],
      },
    }));
    return id;
  },

  removeEffect: (clipId, effectId) =>
    set((s) => ({
      clipEffects: {
        ...s.clipEffects,
        [clipId]: (s.clipEffects[clipId] ?? []).filter((e) => e.id !== effectId),
      },
    })),

  updateParam: (clipId, effectId, paramName, value) =>
    set((s) => ({
      clipEffects: {
        ...s.clipEffects,
        [clipId]: (s.clipEffects[clipId] ?? []).map((e) =>
          e.id === effectId ? { ...e, params: { ...e.params, [paramName]: value } } : e
        ),
      },
    })),

  toggleEffect: (clipId, effectId) =>
    set((s) => ({
      clipEffects: {
        ...s.clipEffects,
        [clipId]: (s.clipEffects[clipId] ?? []).map((e) =>
          e.id === effectId ? { ...e, enabled: !e.enabled } : e
        ),
      },
    })),

  reorderEffects: (clipId, fromIndex, toIndex) =>
    set((s) => {
      const effects = [...(s.clipEffects[clipId] ?? [])];
      const [moved] = effects.splice(fromIndex, 1);
      effects.splice(toIndex, 0, moved);
      return { clipEffects: { ...s.clipEffects, [clipId]: effects } };
    }),

  getEffectsForClip: (clipId) => get().clipEffects[clipId] ?? [],

  getCSSFilters: (clipId) => {
    const applied = get().clipEffects[clipId] ?? [];
    const filters = applied
      .filter((e) => e.enabled)
      .map((e) => {
        const def = EFFECT_CATALOG.find((d) => d.id === e.definitionId);
        return def ? def.toCSSFilter(e.params) : "";
      })
      .filter(Boolean);
    return filters.join(" ");
  },
}));
