import { useRef, useEffect } from "react";
import { useTimelineStore } from "@/stores/useTimelineStore";
import { useAssetStore } from "@/stores/useAssetStore";
import { useEffectsStore } from "@/stores/useEffectsStore";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useVideoSync } from "./useVideoSync";
import { PlayerControls } from "./PlayerControls";

export function PreviewPlayer() {
  const tracks = useTimelineStore((s) => s.tracks);
  const getAsset = useAssetStore((s) => s.getById);
  const getCSSFilters = useEffectsStore((s) => s.getCSSFilters);
  const setDuration = usePlayerStore((s) => s.setDuration);
  const getTotalDuration = useTimelineStore((s) => s.getTotalDuration);

  const videoClips = tracks
    .filter((t) => t.type === "video" && !t.muted)
    .flatMap((t) => t.clips);

  const videoRefs = useRef<React.RefObject<HTMLVideoElement>[]>([]);
  if (videoRefs.current.length !== videoClips.length) {
    videoRefs.current = videoClips.map(() => ({ current: null } as React.RefObject<HTMLVideoElement>));
  }

  useVideoSync(videoRefs.current);

  useEffect(() => {
    setDuration(getTotalDuration() || 30);
  }, [videoClips.length, setDuration, getTotalDuration]);

  return (
    <div className="flex flex-col h-full bg-black overflow-hidden">
      {/* Canvas area */}
      <div className="relative flex-1 flex items-center justify-center bg-black overflow-hidden">
        {videoClips.length === 0 ? (
          <div className="flex flex-col items-center gap-3 text-studio-muted">
            <span className="text-4xl">🎬</span>
            <p className="text-sm">Drag media from the library to get started</p>
          </div>
        ) : (
          videoClips.map((clip, i) => {
            const asset = getAsset(clip.assetId);
            if (!asset || asset.kind !== "video") return null;
            return (
              <video
                key={clip.id}
                ref={(el) => { (videoRefs.current[i] as React.MutableRefObject<HTMLVideoElement | null>).current = el; }}
                src={asset.objectUrl}
                className="absolute inset-0 w-full h-full object-contain"
                style={{ filter: getCSSFilters(clip.id) }}
                muted
                preload="auto"
                playsInline
              />
            );
          })
        )}
      </div>

      <PlayerControls />
    </div>
  );
}
