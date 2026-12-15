import { useRef, useCallback } from "react";

type Direction = "horizontal" | "vertical";

export function useResizablePanel(
  direction: Direction,
  initialSize: number,
  min: number,
  max: number
) {
  const sizeRef = useRef(initialSize);
  const dividerRef = useRef<HTMLDivElement>(null);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      const startPos = direction === "horizontal" ? e.clientX : e.clientY;
      const startSize = sizeRef.current;

      function onMove(me: PointerEvent) {
        const delta = (direction === "horizontal" ? me.clientX : me.clientY) - startPos;
        const next = Math.max(min, Math.min(max, startSize + delta));
        sizeRef.current = next;
        dividerRef.current?.parentElement?.style.setProperty(
          direction === "horizontal" ? "--panel-width" : "--panel-height",
          `${next}px`
        );
      }

      function onUp() {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      }

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    },
    [direction, min, max]
  );

  return { dividerRef, onPointerDown, sizeRef };
}
