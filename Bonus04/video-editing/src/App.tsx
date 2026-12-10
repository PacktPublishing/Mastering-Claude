import { useState } from "react";
import { Toolbar } from "@/components/toolbar/Toolbar";
import { Timeline } from "@/components/timeline/Timeline";
import { PreviewPlayer } from "@/components/preview/PreviewPlayer";
import { AssetLibrary } from "@/components/asset-library/AssetLibrary";
import { EffectsPanel } from "@/components/effects/EffectsPanel";
import { PropertiesPanel } from "@/components/properties/PropertiesPanel";
import { ExportDialog } from "@/components/export/ExportDialog";
import { PlanetsAnimation } from "@/components/demo/PlanetsAnimation";
import { TooltipProvider } from "@/components/ui/Tooltip";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { useDrop } from "@/hooks/useDrop";

function PlanetsOverlay({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-black/60 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-lg">🪐</span>
          <span className="text-sm font-medium text-white/80">Planetary Motion</span>
          <span className="ml-2 rounded bg-white/10 px-2 py-0.5 text-xs text-white/50">5s loop</span>
        </div>
        <button
          onClick={onClose}
          className="rounded bg-white/10 px-3 py-1 text-xs text-white/70 hover:bg-white/20 transition-colors"
          aria-label="Close animation"
        >
          ✕ Close
        </button>
      </div>

      {/* Animation canvas — fills remaining space */}
      <div className="flex-1 overflow-hidden">
        <PlanetsAnimation className="w-full h-full" />
      </div>

      {/* Footer note */}
      <div className="shrink-0 px-4 py-1.5 text-center text-[11px] text-white/25 border-t border-white/5">
        Mercury · Venus · Earth · Mars · Saturn — each planet orbits at its real relative speed scaled to 5 seconds
      </div>
    </div>
  );
}

function Studio({ onOpenPlanets }: { onOpenPlanets: () => void }) {
  useKeyboardShortcuts();
  useDrop();

  return (
    <div className="flex flex-col h-full bg-studio-bg overflow-hidden">
      <Toolbar onOpenPlanets={onOpenPlanets} />

      <div className="flex flex-1 overflow-hidden">
        {/* Left: Asset Library + Effects */}
        <div className="flex flex-col w-56 shrink-0 border-r border-studio-border overflow-hidden">
          <div className="flex-1 overflow-hidden">
            <AssetLibrary />
          </div>
          <div className="h-64 shrink-0 border-t border-studio-border overflow-hidden">
            <EffectsPanel />
          </div>
        </div>

        {/* Center: Preview */}
        <div className="flex-1 overflow-hidden min-w-0">
          <PreviewPlayer />
        </div>

        {/* Right: Properties */}
        <div className="w-56 shrink-0 border-l border-studio-border overflow-hidden">
          <PropertiesPanel />
        </div>
      </div>

      {/* Bottom: Timeline */}
      <div className="h-64 shrink-0 border-t border-studio-border overflow-hidden">
        <Timeline />
      </div>

      <ExportDialog />
    </div>
  );
}

export default function App() {
  const [showPlanets, setShowPlanets] = useState(false);

  return (
    <TooltipProvider>
      <Studio onOpenPlanets={() => setShowPlanets(true)} />
      {showPlanets && <PlanetsOverlay onClose={() => setShowPlanets(false)} />}
    </TooltipProvider>
  );
}
