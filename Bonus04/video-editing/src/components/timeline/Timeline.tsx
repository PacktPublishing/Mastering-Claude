import { useRef, useState, useCallback } from "react";
import { DndContext, DragOverlay, MouseSensor, TouchSensor, useSensor, useSensors } from "@dnd-kit/core";
import { useTimelineStore } from "@/stores/useTimelineStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { TimelineRuler } from "./TimelineRuler";
import { TimelineTrack } from "./TimelineTrack";
import { TimelineTrackHeader } from "./TimelineTrackHeader";
import { TimelinePlayhead } from "./TimelinePlayhead";
import { useTimelineDnd } from "./useTimelineDnd";
import { useTimelineZoom } from "./useTimelineZoom";
import { Button } from "@/components/ui";

export function Timeline() {
  const { tracks, addTrack } = useTimelineStore();
  const duration = usePlayerStore((s) => s.duration);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(900);

  const pixelsPerSecond = useTimelineZoom(containerWidth);
  const { handleDragEnd } = useTimelineDnd(pixelsPerSecond);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } })
  );

  const measuredRef = useCallback((node: HTMLDivElement | null) => {
    if (node) setContainerWidth(node.getBoundingClientRect().width);
  }, []);

  const totalWidth = Math.max(duration * pixelsPerSecond + 200, containerWidth);
  const totalHeight = tracks.length * 48;

  const seekOnRulerClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left + (scrollRef.current?.scrollLeft ?? 0);
      usePlayerStore.getState().setCurrentTime(Math.max(0, x / pixelsPerSecond));
    },
    [pixelsPerSecond]
  );

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="flex flex-col h-full border-t border-studio-border bg-studio-bg overflow-hidden">
        {/* Track add buttons */}
        <div className="flex items-center gap-2 px-2 py-1 border-b border-studio-border bg-studio-panel shrink-0">
          <span className="text-xs text-studio-muted">Tracks:</span>
          <Button variant="ghost" size="sm" onClick={() => addTrack("video")}>+ Video</Button>
          <Button variant="ghost" size="sm" onClick={() => addTrack("audio")}>+ Audio</Button>
        </div>

        {/* Header row */}
        <div className="flex shrink-0">
          {/* Gutter spacer */}
          <div className="w-44 shrink-0 border-b border-r border-studio-border bg-studio-panel h-8" />
          {/* Ruler */}
          <div
            ref={measuredRef}
            className="flex-1 overflow-hidden cursor-pointer"
            onClick={seekOnRulerClick}
          >
            <TimelineRuler
              pixelsPerSecond={pixelsPerSecond}
              duration={Math.max(duration, 60)}
              scrollLeft={scrollRef.current?.scrollLeft ?? 0}
            />
          </div>
        </div>

        {/* Scrollable tracks area */}
        <div className="flex flex-1 overflow-auto" ref={scrollRef}>
          {/* Track headers (sticky left) */}
          <div className="shrink-0 sticky left-0 z-10">
            {tracks.map((track) => (
              <TimelineTrackHeader key={track.id} track={track} />
            ))}
          </div>

          {/* Track lanes */}
          <div className="relative flex-1" style={{ width: totalWidth }}>
            <TimelinePlayhead pixelsPerSecond={pixelsPerSecond} height={totalHeight} />
            {tracks.map((track) => (
              <TimelineTrack
                key={track.id}
                track={track}
                pixelsPerSecond={pixelsPerSecond}
                totalWidth={totalWidth}
              />
            ))}
          </div>
        </div>
      </div>
      <DragOverlay />
    </DndContext>
  );
}
