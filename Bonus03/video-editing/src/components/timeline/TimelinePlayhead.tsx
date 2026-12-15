import { useRef, useCallback } from "react";
import { useLiveTime } from "@/hooks/useLiveTime";
import { usePlayerStore } from "@/stores/usePlayerStore";

interface TimelinePlayheadProps {
  pixelsPerSecond: number;
  height: number;
}

export function TimelinePlayhead({ pixelsPerSecond, height }: TimelinePlayheadProps) {
  const lineRef = useRef<HTMLDivElement>(null);

  useLiveTime((t) => {
    if (lineRef.current) {
      lineRef.current.style.transform = `translateX(${t * pixelsPerSecond}px)`;
    }
  });

  const onPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      const rect = e.currentTarget.parentElement!.getBoundingClientRect();

      function move(me: PointerEvent) {
        const x = me.clientX - rect.left;
        const t = Math.max(0, x / pixelsPerSecond);
        usePlayerStore.getState().setCurrentTime(t);
      }

      function up() {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
      }

      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    },
    [pixelsPerSecond]
  );

  return (
    <div
      ref={lineRef}
      className="absolute top-0 z-20 w-px bg-red-500 will-change-transform pointer-events-none"
      style={{ height }}
    >
      <div
        className="absolute -top-0 -translate-x-1/2 w-3 h-3 bg-red-500 rounded-full cursor-ew-resize pointer-events-auto"
        onPointerDown={onPointerDown}
      />
    </div>
  );
}
