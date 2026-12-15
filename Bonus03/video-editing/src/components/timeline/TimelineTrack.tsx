import { useDroppable } from "@dnd-kit/core";
import { Track } from "@/types";
import { useTimelineStore } from "@/stores/useTimelineStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { TimelineClip } from "./TimelineClip";
import { cn } from "@/lib/cn";

interface TimelineTrackProps {
  track: Track;
  pixelsPerSecond: number;
  totalWidth: number;
}

export function TimelineTrack({ track, pixelsPerSecond, totalWidth }: TimelineTrackProps) {
  const { setSelectedClip, selectedTrackId, setSelectedTrack } = useTimelineStore();
  const duration = usePlayerStore((s) => s.duration);

  const { setNodeRef, isOver } = useDroppable({
    id: `track-${track.id}`,
    data: { trackId: track.id },
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "relative h-12 border-b border-studio-border",
        isOver && "bg-studio-accent/10",
        selectedTrackId === track.id && "bg-white/5",
        track.locked && "pointer-events-none opacity-60"
      )}
      style={{ width: Math.max(totalWidth, duration * pixelsPerSecond + 200) }}
      onClick={() => { setSelectedClip(null); setSelectedTrack(track.id); }}
    >
      {/* Time grid lines */}
      {Array.from({ length: Math.ceil(duration / 5) + 1 }, (_, i) => (
        <div
          key={i}
          className="absolute top-0 bottom-0 w-px bg-white/5"
          style={{ left: i * 5 * pixelsPerSecond }}
        />
      ))}

      {track.clips.map((clip) => (
        <TimelineClip
          key={clip.id}
          clip={clip}
          trackType={track.type}
          pixelsPerSecond={pixelsPerSecond}
        />
      ))}
    </div>
  );
}
