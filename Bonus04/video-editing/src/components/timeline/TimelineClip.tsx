import { useDraggable } from "@dnd-kit/core";
import { Clip } from "@/types";
import { useTimelineStore } from "@/stores/useTimelineStore";
import { useAssetStore } from "@/stores/useAssetStore";
import { DND_TYPE_CLIP } from "./useTimelineDnd";
import { cn } from "@/lib/cn";

const CLIP_COLORS: Record<string, string> = {
  video: "bg-blue-800 border-blue-600",
  audio: "bg-green-800 border-green-600",
  effect: "bg-purple-800 border-purple-600",
};

interface TimelineClipProps {
  clip: Clip;
  trackType: string;
  pixelsPerSecond: number;
}

export function TimelineClip({ clip, trackType, pixelsPerSecond }: TimelineClipProps) {
  const { selectedClipId, setSelectedClip } = useTimelineStore();
  const asset = useAssetStore((s) => s.getById(clip.assetId));

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: clip.id,
    data: { type: DND_TYPE_CLIP, clipId: clip.id, currentStart: clip.start },
  });

  const width = Math.max(clip.duration * pixelsPerSecond, 4);
  const left = clip.start * pixelsPerSecond;
  const isSelected = selectedClipId === clip.id;

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className={cn(
        "absolute top-1 bottom-1 rounded border cursor-grab overflow-hidden select-none",
        CLIP_COLORS[trackType] ?? "bg-zinc-700 border-zinc-500",
        isSelected && "ring-2 ring-white ring-offset-1 ring-offset-transparent",
        isDragging && "opacity-60 cursor-grabbing z-20"
      )}
      style={{ left, width }}
      onClick={(e) => { e.stopPropagation(); setSelectedClip(clip.id); }}
      aria-label={clip.label ?? asset?.name ?? "Clip"}
    >
      {/* Thumbnail */}
      {asset?.thumbnailUrl && trackType === "video" && (
        <img
          src={asset.thumbnailUrl}
          alt=""
          className="h-full w-auto object-cover opacity-40"
          draggable={false}
        />
      )}
      <div className="absolute inset-0 flex items-center px-2">
        <span className="truncate text-[10px] font-medium text-white/90 leading-tight">
          {clip.label ?? asset?.name ?? "Clip"}
        </span>
      </div>

      {/* Left resize handle */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 cursor-ew-resize bg-white/20 hover:bg-white/40" />
      {/* Right resize handle */}
      <div className="absolute right-0 top-0 bottom-0 w-1.5 cursor-ew-resize bg-white/20 hover:bg-white/40" />
    </div>
  );
}
