import { useEffect } from "react";
import { useAssetStore } from "@/stores/useAssetStore";

const ACCEPTED = ["video/", "audio/", "image/"];

export function useDrop() {
  useEffect(() => {
    function onDragOver(e: DragEvent) {
      e.preventDefault();
    }

    async function onDrop(e: DragEvent) {
      e.preventDefault();
      const files = Array.from(e.dataTransfer?.files ?? []).filter((f) =>
        ACCEPTED.some((prefix) => f.type.startsWith(prefix))
      );
      const { importAsset } = useAssetStore.getState();
      await Promise.all(files.map(importAsset));
    }

    window.addEventListener("dragover", onDragOver);
    window.addEventListener("drop", onDrop);
    return () => {
      window.removeEventListener("dragover", onDragOver);
      window.removeEventListener("drop", onDrop);
    };
  }, []);
}
