import { useRef } from "react";
import { formatTime } from "@/lib/time";
import { useLiveTime } from "@/hooks/useLiveTime";

interface TimelineRulerProps {
  pixelsPerSecond: number;
  duration: number;
  scrollLeft?: number;
}

const TICK_INTERVALS = [0.1, 0.5, 1, 2, 5, 10, 30, 60, 120, 300];

function getTickInterval(pps: number): number {
  const minPixels = 60;
  return TICK_INTERVALS.find((t) => t * pps >= minPixels) ?? 300;
}

export function TimelineRuler({ pixelsPerSecond, duration }: TimelineRulerProps) {
  const playheadRef = useRef<HTMLDivElement>(null);
  const tickInterval = getTickInterval(pixelsPerSecond);
  const totalWidth = Math.max(duration * pixelsPerSecond + 200, 1000);

  useLiveTime((t) => {
    if (playheadRef.current) {
      playheadRef.current.style.transform = `translateX(${t * pixelsPerSecond}px)`;
    }
  });

  const ticks: number[] = [];
  for (let t = 0; t <= duration + tickInterval; t += tickInterval) {
    ticks.push(t);
  }

  return (
    <div
      className="relative h-8 shrink-0 select-none overflow-hidden border-b border-studio-border bg-studio-panel"
      style={{ width: totalWidth }}
    >
      {ticks.map((t) => {
        const x = t * pixelsPerSecond;
        const isMinute = t % 60 === 0 && t > 0;
        return (
          <div
            key={t}
            className="absolute top-0 flex flex-col items-start"
            style={{ left: x }}
          >
            <div className={`w-px ${isMinute ? "h-4 bg-studio-muted" : "h-2 bg-white/20"}`} />
            {t % (tickInterval * 5) === 0 && (
              <span className="ml-1 text-[10px] text-studio-text-dim leading-none mt-0.5">
                {formatTime(t)}
              </span>
            )}
          </div>
        );
      })}

      {/* Playhead marker */}
      <div
        ref={playheadRef}
        className="absolute top-0 z-10 w-px bg-studio-accent will-change-transform"
        style={{ height: "100%" }}
      >
        <div className="absolute -top-0 -translate-x-1/2 w-2 h-2 bg-studio-accent rotate-45" />
      </div>
    </div>
  );
}
