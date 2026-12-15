export type AssetKind = "video" | "audio" | "image";

export interface MediaAsset {
  id: string;
  name: string;
  kind: AssetKind;
  file: File;
  objectUrl: string;
  thumbnailUrl: string | null;
  /** null until probed */
  duration: number | null;
  width: number | null;
  height: number | null;
  size: number;
  importedAt: number;
}
