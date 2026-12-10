import { useTimelineStore } from "@/stores/useTimelineStore";
import { useEffectsStore } from "@/stores/useEffectsStore";
import { EFFECT_CATALOG } from "@/lib/effects-catalog";
import { Slider, Button } from "@/components/ui";

export function PropertiesPanel() {
  const { selectedClipId, getClipById, updateClip } = useTimelineStore();
  const { getEffectsForClip, updateParam, toggleEffect, removeEffect } = useEffectsStore();

  const clip = selectedClipId ? getClipById(selectedClipId) : null;

  if (!clip) {
    return (
      <div className="flex flex-col h-full items-center justify-center gap-2 bg-studio-panel text-studio-muted">
        <span className="text-3xl">📋</span>
        <p className="text-xs">Select a clip to inspect properties</p>
      </div>
    );
  }

  const effects = getEffectsForClip(clip.id);

  return (
    <div className="flex flex-col h-full bg-studio-panel overflow-hidden">
      <div className="px-3 py-2 border-b border-studio-border shrink-0">
        <span className="text-xs font-semibold text-studio-text-dim uppercase tracking-wide">Properties</span>
        <p className="text-xs text-studio-muted truncate mt-0.5">{clip.label ?? clip.id}</p>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {/* Transform */}
        <section>
          <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-studio-muted">Transform</h3>
          <div className="grid grid-cols-2 gap-2">
            {(["x", "y"] as const).map((axis) => (
              <label key={axis} className="flex flex-col gap-1">
                <span className="text-[10px] text-studio-text-dim uppercase">{axis}</span>
                <input
                  type="number"
                  className="w-full rounded bg-studio-bg border border-studio-border px-2 py-1 text-xs text-studio-text focus:outline-none focus:ring-1 focus:ring-studio-accent"
                  value={clip.transform[axis]}
                  onChange={(e) => updateClip(clip.id, { transform: { ...clip.transform, [axis]: Number(e.target.value) } })}
                />
              </label>
            ))}
          </div>

          <label className="flex flex-col gap-1 mt-2">
            <span className="text-[10px] text-studio-text-dim">Opacity</span>
            <div className="flex items-center gap-2">
              <Slider
                value={clip.transform.opacity}
                onChange={(v) => updateClip(clip.id, { transform: { ...clip.transform, opacity: v } })}
                min={0}
                max={1}
                step={0.01}
                label="Opacity"
              />
              <span className="text-[10px] text-studio-muted w-8 text-right">
                {Math.round(clip.transform.opacity * 100)}%
              </span>
            </div>
          </label>
        </section>

        {/* Timing */}
        <section>
          <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-studio-muted">Timing</h3>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex flex-col gap-1">
              <span className="text-[10px] text-studio-text-dim">In (s)</span>
              <input
                type="number"
                step="0.1"
                min="0"
                className="w-full rounded bg-studio-bg border border-studio-border px-2 py-1 text-xs text-studio-text focus:outline-none focus:ring-1 focus:ring-studio-accent"
                value={clip.start.toFixed(2)}
                onChange={(e) => updateClip(clip.id, { start: Number(e.target.value) })}
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[10px] text-studio-text-dim">Duration (s)</span>
              <input
                type="number"
                step="0.1"
                min="0.1"
                className="w-full rounded bg-studio-bg border border-studio-border px-2 py-1 text-xs text-studio-text focus:outline-none focus:ring-1 focus:ring-studio-accent"
                value={clip.duration.toFixed(2)}
                onChange={(e) => updateClip(clip.id, { duration: Number(e.target.value) })}
              />
            </label>
          </div>
        </section>

        {/* Applied effects */}
        {effects.length > 0 && (
          <section>
            <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-studio-muted">
              Applied Effects
            </h3>
            <div className="space-y-3">
              {effects.map((applied) => {
                const def = EFFECT_CATALOG.find((d) => d.id === applied.definitionId);
                if (!def) return null;
                return (
                  <div key={applied.id} className="rounded border border-studio-border p-2 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-studio-text">{def.label}</span>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          active={applied.enabled}
                          onClick={() => toggleEffect(clip.id, applied.id)}
                          className="h-5 px-1 text-[9px]"
                        >
                          {applied.enabled ? "ON" : "OFF"}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeEffect(clip.id, applied.id)}
                          className="h-5 px-1 text-[9px] text-red-400 hover:text-red-300"
                        >
                          ✕
                        </Button>
                      </div>
                    </div>
                    {def.params.map((param) => (
                      <label key={param.name} className="flex flex-col gap-1">
                        <span className="text-[10px] text-studio-text-dim">{param.label}</span>
                        {param.type === "range" && (
                          <div className="flex items-center gap-2">
                            <Slider
                              value={Number(applied.params[param.name] ?? param.default)}
                              onChange={(v) => updateParam(clip.id, applied.id, param.name, v)}
                              min={param.min ?? 0}
                              max={param.max ?? 1}
                              step={param.step ?? 0.01}
                              label={param.label}
                            />
                            <span className="text-[10px] text-studio-muted w-10 text-right">
                              {Number(applied.params[param.name] ?? param.default).toFixed(2)}
                            </span>
                          </div>
                        )}
                      </label>
                    ))}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
