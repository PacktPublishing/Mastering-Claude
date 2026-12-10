import { useRef, useCallback } from "react";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useLiveTime } from "@/hooks/useLiveTime";
import { formatTime } from "@/lib/time";
import { Button } from "@/components/ui";

const RATES = [0.25, 0.5, 1, 1.5, 2, 4];

export function PlayerControls() {
  const { isPlaying, duration, playbackRate, loopEnabled, toggle, setCurrentTime, setPlaybackRate, setLoopEnabled } =
    usePlayerStore();

  const timecodeRef = useRef<HTMLSpanElement>(null);
  const seekerRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);

  useLiveTime((t) => {
    if (timecodeRef.current) timecodeRef.current.textContent = formatTime(t, true);
    if (thumbRef.current && duration > 0) {
      thumbRef.current.style.left = `${(t / duration) * 100}%`;
    }
  });

  const onSeekerClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!seekerRef.current || duration === 0) return;
      const rect = seekerRef.current.getBoundingClientRect();
      const pct = (e.clientX - rect.left) / rect.width;
      setCurrentTime(Math.max(0, Math.min(duration, pct * duration)));
    },
    [duration, setCurrentTime]
  );

  return (
    <div className="flex flex-col gap-1.5 px-3 py-2 border-t border-studio-border bg-studio-panel shrink-0">
      {/* Seeker */}
      <div
        ref={seekerRef}
        className="relative h-1.5 w-full cursor-pointer rounded-full bg-white/10 hover:bg-white/15"
        onClick={onSeekerClick}
      >
        <div ref={thumbRef} className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-studio-accent pointer-events-none" />
      </div>

      {/* Buttons row */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => setCurrentTime(0)} title="Go to start">⏮</Button>
        <Button variant="ghost" size="icon" onClick={toggle} title={isPlaying ? "Pause (Space)" : "Play (Space)"} className="w-10 h-10 text-lg">
          {isPlaying ? "⏸" : "▶"}
        </Button>
        <Button variant="ghost" size="icon" onClick={() => setCurrentTime(duration)} title="Go to end">⏭</Button>

        <Button
          variant="ghost"
          size="sm"
          active={loopEnabled}
          onClick={() => setLoopEnabled(!loopEnabled)}
          title="Toggle loop"
        >
          🔁
        </Button>

        <div className="flex-1" />

        {/* Timecode */}
        <span ref={timecodeRef} className="font-mono text-xs text-studio-text-dim tabular-nums w-24 text-right">
          {formatTime(0, true)}
        </span>

        {/* Speed */}
        <select
          className="bg-transparent text-xs text-studio-text-dim border border-studio-border rounded px-1 py-0.5 focus:outline-none"
          value={playbackRate}
          onChange={(e) => setPlaybackRate(Number(e.target.value))}
          title="Playback speed"
        >
          {RATES.map((r) => (
            <option key={r} value={r}>{r}×</option>
          ))}
        </select>
      </div>
    </div>
  );
}
