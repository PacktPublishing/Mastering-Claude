# Video Editing Studio

Browser-based NLE video editor: import media, arrange on timeline, apply effects, export via FFmpeg.wasm.

```
src/
  stores/          → Zustand state slices (editor, timeline, player, assets, effects, export)
  components/      → UI panels (toolbar, timeline, preview, asset-library, effects, properties, export, ui)
  hooks/           → Shared hooks (useFFmpeg, useKeyboardShortcuts, useResizablePanel, useLiveTime, useDrop)
  lib/             → Pure logic (ffmpeg pipeline, effects catalog, time formatting, color utils)
  types/           → TypeScript interfaces (Clip, Track, Asset, Effect, ExportJob)
  styles/          → Tailwind entry + dark-theme overrides
```

## Development

```bash
npm install          # Install dependencies
npm run dev          # Start Vite dev server at http://localhost:5173
npm run build        # Production build to dist/
npm run typecheck    # tsc --noEmit (type errors only, no output)
npm run lint         # ESLint all .ts/.tsx files
npm run format       # Prettier write all src files
npm run format:check # Prettier check (used by CI)
```

**This project uses npm**, not pnpm or bun. Do NOT run `bun install` or `pnpm install` — they create conflicting lockfiles.

**FFmpeg.wasm requires COOP/COEP headers** for SharedArrayBuffer support. The Vite dev server is configured in `vite.config.ts` to inject:
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Embedder-Policy: require-corp`

Production deployments **must** set these headers at the CDN/server level, otherwise FFmpeg will fail to initialize.

**Tailwind v3 is pinned.** Do not upgrade to v4 — the JIT config relies on `tailwind.config.ts` with `content` globs which v4 removes. Confirm version with `npx tailwindcss --help`.

### Adding a New Effect

1. Add a definition to `src/lib/effects-catalog.ts` with `id`, `label`, `category`, `params[]`, `toCSSFilter`, and `toFFmpegFilter`
2. The `EffectsPanel` accordion auto-renders it from the catalog — no JSX changes needed
3. The `EffectProperties` component auto-generates sliders from the `params` array
4. The export pipeline reads `toFFmpegFilter` to build the filter graph — no export code changes needed
5. Optionally add a thumbnail preview image to `src/assets/effect-previews/<id>.jpg`

### Adding a New Track Type

1. Extend the `TrackType` union in `src/types/clip.ts`
2. Add a color + icon entry to `TRACK_STYLE_MAP` in `src/components/timeline/TimelineTrack.tsx`
3. Add drag-acceptance rules in `src/components/timeline/useTimelineDnd.ts` (which asset kinds can land on this track)
4. Add rendering logic in `src/components/preview/PreviewPlayer.tsx` for the new track
5. Add any track-specific header controls in `src/components/timeline/TimelineTrackHeader.tsx`

### Running FFmpeg.wasm Locally

FFmpeg.wasm fetches its WASM binary (~32 MB) from a CDN on first load. To cache it locally during development:

```bash
npm run download:ffmpeg   # Downloads ffmpeg-core.js + ffmpeg-core.wasm to public/ffmpeg/
```

Then create `.env.local`:
```
VITE_FFMPEG_CORE_URL=/ffmpeg/ffmpeg-core.js
```

The `useFFmpeg` hook reads this env var and passes it to `createFFmpeg`. Without it, the CDN URL is used.

### Frame-Accurate Playback

The preview player drives all `<video>` elements via a `requestAnimationFrame` loop that writes `video.currentTime` directly — bypassing React state to avoid triggering re-renders on every frame.

Components that need sub-frame accuracy (playhead position, timecode display) subscribe via:
```ts
import { liveTime } from "@/stores/usePlayerStore";
liveTime.subscribe((t) => { /* update DOM directly */ });
```

Do **not** use `usePlayerStore((s) => s.currentTime)` for these — it will cause 60 cascading React renders per second. Use `usePlayerStore` selectors only for non-playback state (isPlaying, duration, playbackRate).
