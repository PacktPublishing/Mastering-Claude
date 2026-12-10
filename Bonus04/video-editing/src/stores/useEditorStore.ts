import { create } from "zustand";
import { ActiveTool } from "@/types";

interface EditorState {
  projectName: string;
  activeTool: ActiveTool;
  isDirty: boolean;
  setProjectName: (name: string) => void;
  setActiveTool: (tool: ActiveTool) => void;
  markDirty: () => void;
  markClean: () => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  projectName: "Untitled Project",
  activeTool: "select",
  isDirty: false,
  setProjectName: (name) => set({ projectName: name, isDirty: true }),
  setActiveTool: (tool) => set({ activeTool: tool }),
  markDirty: () => set({ isDirty: true }),
  markClean: () => set({ isDirty: false }),
}));
