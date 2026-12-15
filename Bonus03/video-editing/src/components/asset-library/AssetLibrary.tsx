import { useState, useRef } from "react";
import { useAssetStore } from "@/stores/useAssetStore";
import { AssetCard } from "./AssetCard";
import { Button } from "@/components/ui";

export function AssetLibrary() {
  const { assets, importing, importAsset } = useAssetStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filtered = assets.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  async function handleFiles(files: FileList | null) {
    if (!files) return;
    await Promise.all(Array.from(files).map(importAsset));
  }

  return (
    <div className="flex flex-col h-full bg-studio-panel border-r border-studio-border overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-2 py-2 border-b border-studio-border shrink-0">
        <span className="text-xs font-semibold text-studio-text-dim uppercase tracking-wide">Media</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          title="Import media"
        >
          + Import
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="video/*,audio/*,image/*"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Search */}
      <div className="px-2 py-1.5 border-b border-studio-border shrink-0">
        <input
          className="w-full rounded bg-studio-bg border border-studio-border px-2 py-1 text-xs text-studio-text placeholder:text-studio-muted focus:outline-none focus:ring-1 focus:ring-studio-accent"
          placeholder="Search media..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-2">
        {importing.size > 0 && (
          <div className="mb-2 rounded bg-studio-accent/10 px-2 py-1 text-xs text-studio-accent">
            Importing {importing.size} file{importing.size > 1 ? "s" : ""}...
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-8 text-studio-muted">
            <span className="text-3xl">🎞</span>
            <p className="text-xs text-center">
              {assets.length === 0
                ? "Drop files here or click Import"
                : "No results for your search"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {filtered.map((asset) => (
              <AssetCard
                key={asset.id}
                asset={asset}
                isSelected={selectedId === asset.id}
                onSelect={() => setSelectedId(asset.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
