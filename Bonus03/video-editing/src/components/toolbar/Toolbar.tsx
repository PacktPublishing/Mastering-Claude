import { useEditorStore } from "@/stores/useEditorStore";
import { useExportStore } from "@/stores/useExportStore";
import { Button, Tooltip } from "@/components/ui";
import { ActiveTool } from "@/types";
import { cn } from "@/lib/cn";

const TOOLS: { id: ActiveTool; label: string; key: string; icon: string }[] = [
  { id: "select", label: "Select (V)", key: "V", icon: "↖" },
  { id: "razor", label: "Razor/Cut (C)", key: "C", icon: "✂" },
  { id: "trim", label: "Trim (T)", key: "T", icon: "⊣⊢" },
  { id: "hand", label: "Hand (H)", key: "H", icon: "✋" },
];

interface ToolbarProps {
  onOpenPlanets?: () => void;
}

export function Toolbar({ onOpenPlanets }: ToolbarProps) {
  const { projectName, setProjectName, activeTool, setActiveTool, isDirty } = useEditorStore();
  const { openDialog } = useExportStore();

  return (
    <header className="flex h-12 items-center justify-between border-b border-studio-border bg-studio-panel px-3 shrink-0">
      {/* Project name */}
      <div className="flex items-center gap-2 min-w-0 w-52">
        <span className="text-xs text-studio-muted">🎬</span>
        <input
          className="min-w-0 flex-1 truncate bg-transparent text-sm font-medium text-studio-text focus:outline-none focus:ring-1 focus:ring-studio-accent rounded px-1"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          aria-label="Project name"
        />
        {isDirty && <span className="text-xs text-studio-muted">●</span>}
      </div>

      {/* Tool buttons */}
      <div className="flex items-center gap-1">
        {TOOLS.map((tool) => (
          <Tooltip key={tool.id} content={tool.label}>
            <Button
              variant="ghost"
              size="icon"
              active={activeTool === tool.id}
              onClick={() => setActiveTool(tool.id)}
              aria-label={tool.label}
              className={cn(activeTool === tool.id && "bg-studio-accent/20 text-studio-accent")}
            >
              <span className="text-base leading-none">{tool.icon}</span>
            </Button>
          </Tooltip>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 w-52 justify-end">
        <Tooltip content="Keyboard shortcuts: J/K/L playback, Space play/pause, V/C/T/H tools">
          <Button variant="ghost" size="sm" aria-label="Shortcuts help">⌨</Button>
        </Tooltip>
        <Tooltip content="Planets animation demo (5s loop)">
          <Button variant="ghost" size="sm" onClick={onOpenPlanets} aria-label="Open planets animation">
            🪐
          </Button>
        </Tooltip>
        <Button variant="default" size="sm" onClick={openDialog}>
          Export
        </Button>
      </div>
    </header>
  );
}
