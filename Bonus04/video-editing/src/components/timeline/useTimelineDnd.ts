import { DragEndEvent } from "@dnd-kit/core";
import { useTimelineStore } from "@/stores/useTimelineStore";
import { useAssetStore } from "@/stores/useAssetStore";

export const DND_TYPE_CLIP = "timeline-clip";
export const DND_TYPE_ASSET = "asset-library-asset";

export function useTimelineDnd(pixelsPerSecond: number) {
  function handleDragEnd(event: DragEndEvent) {
    const { active, over, delta } = event;

    if (!over) return;

    const activeData = active.data.current as Record<string, unknown> | undefined;
    const overData = over.data.current as Record<string, unknown> | undefined;

    if (activeData?.type === DND_TYPE_CLIP) {
      const clipId = activeData.clipId as string;
      const currentStart = activeData.currentStart as number;
      const deltaSeconds = delta.x / pixelsPerSecond;
      const newStart = Math.max(0, currentStart + deltaSeconds);
      const newTrackId = overData?.trackId as string | undefined;
      useTimelineStore.getState().moveClip(clipId, newStart, newTrackId);
    }

    if (activeData?.type === DND_TYPE_ASSET) {
      const assetId = activeData.assetId as string;
      const trackId = overData?.trackId as string;
      if (!trackId) return;
      const asset = useAssetStore.getState().getById(assetId);
      if (!asset) return;
      const dropXSeconds = (overData?.dropX as number ?? 0) / pixelsPerSecond;
      useTimelineStore.getState().addClip(trackId, {
        assetId,
        start: Math.max(0, dropXSeconds),
        duration: asset.duration ?? 5,
        sourceIn: 0,
        sourceOut: asset.duration ?? 5,
        label: asset.name,
      });
    }
  }

  return { handleDragEnd };
}
