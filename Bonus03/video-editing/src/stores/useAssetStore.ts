import { create } from "zustand";
import { MediaAsset, AssetKind } from "@/types";

function generateId() {
  return Math.random().toString(36).slice(2, 10);
}

function detectKind(file: File): AssetKind {
  if (file.type.startsWith("video/")) return "video";
  if (file.type.startsWith("audio/")) return "audio";
  return "image";
}

interface AssetState {
  assets: MediaAsset[];
  importing: Set<string>;
  importAsset: (file: File) => Promise<string>;
  removeAsset: (assetId: string) => void;
  setThumbnail: (assetId: string, url: string) => void;
  setDuration: (assetId: string, duration: number) => void;
  setDimensions: (assetId: string, width: number, height: number) => void;
  getById: (assetId: string) => MediaAsset | undefined;
}

export const useAssetStore = create<AssetState>((set, get) => ({
  assets: [],
  importing: new Set(),

  importAsset: async (file) => {
    const id = generateId();
    const objectUrl = URL.createObjectURL(file);
    const asset: MediaAsset = {
      id,
      name: file.name,
      kind: detectKind(file),
      file,
      objectUrl,
      thumbnailUrl: null,
      duration: null,
      width: null,
      height: null,
      size: file.size,
      importedAt: Date.now(),
    };

    set((s) => ({
      assets: [...s.assets, asset],
      importing: new Set([...s.importing, id]),
    }));

    // Probe duration/dimensions via a temporary media element
    try {
      if (asset.kind === "video" || asset.kind === "audio") {
        await new Promise<void>((resolve) => {
          const el = asset.kind === "video"
            ? document.createElement("video")
            : document.createElement("audio");
          el.src = objectUrl;
          el.onloadedmetadata = () => {
            get().setDuration(id, el.duration);
            if (asset.kind === "video" && el instanceof HTMLVideoElement) {
              get().setDimensions(id, el.videoWidth, el.videoHeight);
            }
            resolve();
          };
          el.onerror = () => resolve();
        });
      } else if (asset.kind === "image") {
        await new Promise<void>((resolve) => {
          const img = new Image();
          img.src = objectUrl;
          img.onload = () => {
            get().setDimensions(id, img.naturalWidth, img.naturalHeight);
            get().setThumbnail(id, objectUrl);
            resolve();
          };
          img.onerror = () => resolve();
        });
      }
    } finally {
      set((s) => {
        const next = new Set(s.importing);
        next.delete(id);
        return { importing: next };
      });
    }

    return id;
  },

  removeAsset: (assetId) =>
    set((s) => {
      const asset = s.assets.find((a) => a.id === assetId);
      if (asset) URL.revokeObjectURL(asset.objectUrl);
      return { assets: s.assets.filter((a) => a.id !== assetId) };
    }),

  setThumbnail: (assetId, url) =>
    set((s) => ({
      assets: s.assets.map((a) => (a.id === assetId ? { ...a, thumbnailUrl: url } : a)),
    })),

  setDuration: (assetId, duration) =>
    set((s) => ({
      assets: s.assets.map((a) => (a.id === assetId ? { ...a, duration } : a)),
    })),

  setDimensions: (assetId, width, height) =>
    set((s) => ({
      assets: s.assets.map((a) => (a.id === assetId ? { ...a, width, height } : a)),
    })),

  getById: (assetId) => get().assets.find((a) => a.id === assetId),
}));
