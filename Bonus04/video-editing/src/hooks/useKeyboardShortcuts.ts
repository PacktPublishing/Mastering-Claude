import { useEffect } from "react";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useEditorStore } from "@/stores/useEditorStore";
import { useTimelineStore } from "@/stores/useTimelineStore";

export function useKeyboardShortcuts() {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const player = usePlayerStore.getState();
      const editor = useEditorStore.getState();

      switch (e.key) {
        case " ":
          e.preventDefault();
          player.toggle();
          break;
        case "j":
          player.setPlaybackRate(Math.max(-4, player.playbackRate - 1));
          if (!player.isPlaying) player.setIsPlaying(true);
          break;
        case "k":
          player.setIsPlaying(false);
          player.setPlaybackRate(1);
          break;
        case "l":
          player.setPlaybackRate(Math.min(4, player.playbackRate + 1));
          if (!player.isPlaying) player.setIsPlaying(true);
          break;
        case ",": {
          e.preventDefault();
          const fps = 30;
          player.setCurrentTime(Math.max(0, player.currentTime - 1 / fps));
          break;
        }
        case ".": {
          e.preventDefault();
          const fps = 30;
          player.setCurrentTime(Math.min(player.duration, player.currentTime + 1 / fps));
          break;
        }
        case "Home":
          player.setCurrentTime(0);
          break;
        case "End":
          player.setCurrentTime(player.duration);
          break;
        case "v":
          editor.setActiveTool("select");
          break;
        case "c":
          editor.setActiveTool("razor");
          break;
        case "t":
          editor.setActiveTool("trim");
          break;
        case "h":
          editor.setActiveTool("hand");
          break;
        case "Delete":
        case "Backspace": {
          const { selectedClipId, removeClip } = useTimelineStore.getState();
          if (selectedClipId) removeClip(selectedClipId);
          break;
        }
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
