import { create } from "zustand";

interface PlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  playbackRate: number;
  loopEnabled: boolean;
  setIsPlaying: (v: boolean) => void;
  setCurrentTime: (t: number) => void;
  setDuration: (d: number) => void;
  setPlaybackRate: (r: number) => void;
  setLoopEnabled: (v: boolean) => void;
  toggle: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  playbackRate: 1,
  loopEnabled: false,
  setIsPlaying: (v) => set({ isPlaying: v }),
  setCurrentTime: (t) => {
    set({ currentTime: t });
    liveTime.notify(t);
  },
  setDuration: (d) => set({ duration: d }),
  setPlaybackRate: (r) => set({ playbackRate: r }),
  setLoopEnabled: (v) => set({ loopEnabled: v }),
  toggle: () => set((s) => ({ isPlaying: !s.isPlaying })),
}));

// RAF-bypass pub-sub for frame-accurate components (playhead, timecode).
// Use this instead of usePlayerStore selector for 60fps updates.
type LiveTimeCallback = (t: number) => void;
const subscribers = new Set<LiveTimeCallback>();

export const liveTime = {
  notify(t: number) {
    subscribers.forEach((cb) => cb(t));
  },
  subscribe(cb: LiveTimeCallback) {
    subscribers.add(cb);
    return () => subscribers.delete(cb);
  },
};
