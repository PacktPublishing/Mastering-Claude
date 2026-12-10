import { useEffect, useRef } from "react";
import { liveTime } from "@/stores/usePlayerStore";

/** Subscribe to the RAF-based liveTime pub-sub without triggering React re-renders. */
export function useLiveTime(callback: (t: number) => void) {
  const cbRef = useRef(callback);
  cbRef.current = callback;

  useEffect(() => {
    const unsub = liveTime.subscribe((t) => cbRef.current(t));
    return () => { unsub(); };
  }, []);
}
