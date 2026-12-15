import { create } from "zustand";
import { ExportJob, ExportSettings, ExportProgress } from "@/types";

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

interface ExportState {
  isOpen: boolean;
  job: ExportJob | null;
  openDialog: () => void;
  closeDialog: () => void;
  startExport: (settings: ExportSettings) => void;
  cancelExport: () => void;
  setProgress: (progress: ExportProgress) => void;
  completeExport: (outputUrl: string) => void;
  failExport: (error: string) => void;
}

export const useExportStore = create<ExportState>((set) => ({
  isOpen: false,
  job: null,

  openDialog: () => set({ isOpen: true }),
  closeDialog: () => set({ isOpen: false }),

  startExport: (settings) =>
    set({
      job: {
        id: generateId(),
        settings,
        progress: { stage: "preparing", percent: 0, message: "Preparing export..." },
        outputUrl: null,
        error: null,
      },
    }),

  cancelExport: () => set({ job: null }),

  setProgress: (progress) =>
    set((s) => (s.job ? { job: { ...s.job, progress } } : {})),

  completeExport: (outputUrl) =>
    set((s) =>
      s.job
        ? {
            job: {
              ...s.job,
              outputUrl,
              progress: { stage: "done", percent: 1, message: "Export complete!" },
            },
          }
        : {}
    ),

  failExport: (error) =>
    set((s) =>
      s.job
        ? {
            job: {
              ...s.job,
              error,
              progress: { stage: "error", percent: 0, message: error },
            },
          }
        : {}
    ),
}));
