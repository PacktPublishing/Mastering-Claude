import { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import { EFFECT_CATALOG, EFFECT_CATEGORIES } from "@/lib/effects-catalog";
import { EffectDefinition } from "@/types";
import { cn } from "@/lib/cn";

function EffectChip({ def }: { def: EffectDefinition }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `effect-def-${def.id}`,
    data: { type: "effect-definition", definitionId: def.id, definition: def },
  });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className={cn(
        "flex items-center gap-1.5 rounded border border-studio-border bg-studio-bg px-2 py-1.5 cursor-grab text-xs text-studio-text hover:border-white/30 hover:bg-white/5 transition-colors",
        isDragging && "opacity-50"
      )}
      title={`Drag onto a clip to apply ${def.label}`}
    >
      <span className="text-studio-muted">✦</span>
      {def.label}
    </div>
  );
}

export function EffectsPanel() {
  const [open, setOpen] = useState<string | null>("color");

  return (
    <div className="flex flex-col h-full bg-studio-panel overflow-hidden">
      <div className="px-2 py-2 border-b border-studio-border shrink-0">
        <span className="text-xs font-semibold text-studio-text-dim uppercase tracking-wide">Effects</span>
      </div>
      <div className="flex-1 overflow-y-auto">
        {EFFECT_CATEGORIES.map((cat) => {
          const effects = EFFECT_CATALOG.filter((e) => e.category === cat.id);
          if (effects.length === 0) return null;
          const isOpen = open === cat.id;
          return (
            <div key={cat.id} className="border-b border-studio-border">
              <button
                className="flex w-full items-center justify-between px-3 py-2 text-xs font-medium text-studio-text hover:bg-white/5"
                onClick={() => setOpen(isOpen ? null : cat.id)}
              >
                <span>{cat.label}</span>
                <span className="text-studio-muted">{isOpen ? "▴" : "▾"}</span>
              </button>
              {isOpen && (
                <div className="flex flex-col gap-1 px-2 pb-2">
                  {effects.map((def) => (
                    <EffectChip key={def.id} def={def} />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="px-2 py-2 border-t border-studio-border text-[10px] text-studio-muted shrink-0">
        Drag an effect onto a timeline clip to apply it
      </div>
    </div>
  );
}
