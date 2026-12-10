import { create } from "zustand";
import { Track, Clip, TrackType, ZoomMode, ClipTransform } from "@/types";

const DEFAULT_TRANSFORM: ClipTransform = {
  x: 0,
  y: 0,
  scaleX: 1,
  scaleY: 1,
  rotation: 0,
  opacity: 1,
};

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

interface TimelineState {
  tracks: Track[];
  selectedClipId: string | null;
  selectedTrackId: string | null;
  zoomMode: ZoomMode;
  manualPixelsPerSecond: number;

  addTrack: (type: TrackType, label?: string) => string;
  removeTrack: (trackId: string) => void;
  addClip: (trackId: string, clip: Omit<Clip, "id" | "trackId" | "transform" | "effects">) => string;
  removeClip: (clipId: string) => void;
  moveClip: (clipId: string, newStart: number, newTrackId?: string) => void;
  trimClip: (clipId: string, start: number, duration: number) => void;
  updateClip: (clipId: string, updates: Partial<Clip>) => void;
  splitClip: (clipId: string, atTime: number) => void;
  setSelectedClip: (clipId: string | null) => void;
  setSelectedTrack: (trackId: string | null) => void;
  setZoom: (mode: ZoomMode, pps?: number) => void;
  getClipById: (clipId: string) => Clip | undefined;
  getTrackById: (trackId: string) => Track | undefined;
  getTotalDuration: () => number;
}

export const useTimelineStore = create<TimelineState>((set, get) => ({
  tracks: [
    { id: generateId(), type: "video", label: "Video 1", muted: false, solo: false, locked: false, clips: [] },
    { id: generateId(), type: "audio", label: "Audio 1", muted: false, solo: false, locked: false, clips: [] },
  ],
  selectedClipId: null,
  selectedTrackId: null,
  zoomMode: "fit",
  manualPixelsPerSecond: 100,

  addTrack: (type, label) => {
    const id = generateId();
    const count = get().tracks.filter((t) => t.type === type).length + 1;
    const defaultLabel = label ?? `${type.charAt(0).toUpperCase() + type.slice(1)} ${count}`;
    set((s) => ({
      tracks: [...s.tracks, { id, type, label: defaultLabel, muted: false, solo: false, locked: false, clips: [] }],
    }));
    return id;
  },

  removeTrack: (trackId) =>
    set((s) => ({ tracks: s.tracks.filter((t) => t.id !== trackId) })),

  addClip: (trackId, clipData) => {
    const id = generateId();
    const clip: Clip = { ...clipData, id, trackId, transform: { ...DEFAULT_TRANSFORM }, effects: [] };
    set((s) => ({
      tracks: s.tracks.map((t) =>
        t.id === trackId ? { ...t, clips: [...t.clips, clip] } : t
      ),
    }));
    return id;
  },

  removeClip: (clipId) =>
    set((s) => ({
      tracks: s.tracks.map((t) => ({ ...t, clips: t.clips.filter((c) => c.id !== clipId) })),
      selectedClipId: s.selectedClipId === clipId ? null : s.selectedClipId,
    })),

  moveClip: (clipId, newStart, newTrackId) =>
    set((s) => {
      let movedClip: Clip | undefined;
      const tracksWithout = s.tracks.map((t) => {
        const found = t.clips.find((c) => c.id === clipId);
        if (found) movedClip = { ...found, start: newStart, trackId: newTrackId ?? found.trackId };
        return { ...t, clips: t.clips.filter((c) => c.id !== clipId) };
      });
      if (!movedClip) return {};
      const targetId = newTrackId ?? movedClip.trackId;
      return {
        tracks: tracksWithout.map((t) =>
          t.id === targetId ? { ...t, clips: [...t.clips, movedClip!] } : t
        ),
      };
    }),

  trimClip: (clipId, start, duration) =>
    set((s) => ({
      tracks: s.tracks.map((t) => ({
        ...t,
        clips: t.clips.map((c) => (c.id === clipId ? { ...c, start, duration } : c)),
      })),
    })),

  updateClip: (clipId, updates) =>
    set((s) => ({
      tracks: s.tracks.map((t) => ({
        ...t,
        clips: t.clips.map((c) => (c.id === clipId ? { ...c, ...updates } : c)),
      })),
    })),

  splitClip: (clipId, atTime) =>
    set((s) => {
      const tracks = s.tracks.map((t) => {
        const clipIdx = t.clips.findIndex((c) => c.id === clipId);
        if (clipIdx === -1) return t;
        const original = t.clips[clipIdx];
        const splitPoint = atTime - original.start;
        if (splitPoint <= 0 || splitPoint >= original.duration) return t;
        const firstId = generateId();
        const secondId = generateId();
        const first: Clip = { ...original, id: firstId, duration: splitPoint };
        const second: Clip = {
          ...original,
          id: secondId,
          start: atTime,
          duration: original.duration - splitPoint,
          sourceIn: original.sourceIn + splitPoint,
        };
        const clips = [...t.clips];
        clips.splice(clipIdx, 1, first, second);
        return { ...t, clips };
      });
      return { tracks };
    }),

  setSelectedClip: (clipId) => set({ selectedClipId: clipId }),
  setSelectedTrack: (trackId) => set({ selectedTrackId: trackId }),
  setZoom: (mode, pps) =>
    set({ zoomMode: mode, ...(pps !== undefined ? { manualPixelsPerSecond: pps } : {}) }),

  getClipById: (clipId) => {
    for (const track of get().tracks) {
      const clip = track.clips.find((c) => c.id === clipId);
      if (clip) return clip;
    }
    return undefined;
  },

  getTrackById: (trackId) => get().tracks.find((t) => t.id === trackId),

  getTotalDuration: () => {
    let max = 0;
    for (const track of get().tracks) {
      for (const clip of track.clips) {
        const end = clip.start + clip.duration;
        if (end > max) max = end;
      }
    }
    return max;
  },
}));
