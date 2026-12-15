import { Track } from "@/types";
import { useTimelineStore } from "@/stores/useTimelineStore";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";

const TRACK_ICONS: Record<string, string> = {
  video: "🎬",
  audio: "🎵",
  effect: "✨",
};

interface TimelineTrackHeaderProps {
  track: Track;
}

export function TimelineTrackHeader({ track }: TimelineTrackHeaderProps) {
  function toggle(field: "muted" | "solo" | "locked") {
    useTimelineStore.setState((s) => ({
      tracks: s.tracks.map((t) =>
        t.id === track.id ? { ...t, [field]: !t[field] } : t
      ),
    }));
  }

  return (
    <div
      className={cn(
        "flex h-12 w-44 shrink-0 items-center gap-1 border-b border-r border-studio-border bg-studio-panel px-2",
        track.locked && "opacity-60"
      )}
    >
      <span className="text-sm">{TRACK_ICONS[track.type] ?? "📄"}</span>
      <span className="flex-1 truncate text-xs text-studio-text">{track.label}</span>
      <Button
        variant="ghost"
        size="icon"
        active={track.muted}
        onClick={() => toggle("muted")}
        aria-label={track.muted ? "Unmute" : "Mute"}
        className="h-6 w-6 text-[10px]"
        title="Mute"
      >
        {track.muted ? "🔇" : "🔊"}
      </Button>
      <Button
        variant="ghost"
        size="icon"
        active={track.solo}
        onClick={() => toggle("solo")}
        aria-label={track.solo ? "Unsolo" : "Solo"}
        className="h-6 w-6 text-[10px]"
        title="Solo"
      >
        S
      </Button>
      <Button
        variant="ghost"
        size="icon"
        active={track.locked}
        onClick={() => toggle("locked")}
        aria-label={track.locked ? "Unlock" : "Lock"}
        className="h-6 w-6 text-[10px]"
        title="Lock"
      >
        {track.locked ? "🔒" : "🔓"}
      </Button>
    </div>
  );
}
