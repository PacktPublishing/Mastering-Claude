import { useEffect, useRef } from "react";
import { usePlayerStore } from "@/stores/usePlayerStore";

/** RAF loop that drives all video elements and publishes liveTime. */
export function useVideoSync(videos: React.RefObject<HTMLVideoElement>[]) {
  const rafRef = useRef<number>(0);

  useEffect(() => {
    let lastTime = -1;

    function tick() {
      const { isPlaying, currentTime, playbackRate, duration, loopEnabled, setCurrentTime } =
        usePlayerStore.getState();

      if (isPlaying) {
        const now = performance.now() / 1000;
        if (lastTime > 0) {
          const elapsed = (now - lastTime) * playbackRate;
          let next = currentTime + elapsed;
          if (next >= duration) {
            next = loopEnabled ? 0 : duration;
            if (!loopEnabled) usePlayerStore.getState().setIsPlaying(false);
          }
          setCurrentTime(next);
          videos.forEach((ref) => {
            if (ref.current && Math.abs(ref.current.currentTime - next) > 0.1) {
              ref.current.currentTime = next;
            }
          });
        }
        lastTime = now;
      } else {
        lastTime = -1;
        videos.forEach((ref) => {
          if (ref.current && !ref.current.paused) ref.current.pause();
        });
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [videos]);
}
