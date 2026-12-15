import { useDraggable } from "@dnd-kit/core";
import { MediaAsset } from "@/types";
import { DND_TYPE_ASSET } from "@/components/timeline/useTimelineDnd";
import { formatTime } from "@/lib/time";
import { cn } from "@/lib/cn";

const KIND_ICONS: Record<string, string> = { video: "🎬", audio: "🎵", image: "🖼" };

interface AssetCardProps {
  asset: MediaAsset;
  isSelected: boolean;
  onSelect: () => void;
}

export function AssetCard({ asset, isSelected, onSelect }: AssetCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `asset-${asset.id}`,
    data: { type: DND_TYPE_ASSET, assetId: asset.id },
  });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={onSelect}
      className={cn(
        "relative flex flex-col overflow-hidden rounded cursor-grab border transition-colors",
        isSelected
          ? "border-studio-accent ring-1 ring-studio-accent"
          : "border-studio-border hover:border-white/30",
        isDragging && "opacity-50 cursor-grabbing"
      )}
      aria-label={asset.name}
    >
      {/* Thumbnail */}
      <div className="relative bg-black aspect-video flex items-center justify-center overflow-hidden">
        {asset.thumbnailUrl ? (
          <img src={asset.thumbnailUrl} alt="" className="w-full h-full object-cover" draggable={false} />
        ) : (
          <span className="text-2xl">{KIND_ICONS[asset.kind]}</span>
        )}
        {asset.duration !== null && (
          <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1 text-[9px] text-white tabular-nums">
            {formatTime(asset.duration)}
          </span>
        )}
      </div>

      {/* Name */}
      <div className="px-1.5 py-1 bg-studio-panel">
        <p className="truncate text-[10px] text-studio-text leading-tight">{asset.name}</p>
        <p className="text-[9px] text-studio-muted uppercase">{asset.kind}</p>
      </div>
    </div>
  );
}
