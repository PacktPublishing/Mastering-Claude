# Model Selection — Decision Tree

Quick reference. Walk top-down; first match wins.

```
Need audio in the clip?
  └─ YES → kling3_0 (sound: on)
  └─ NO  ↓

Need 21:9 cinemascope?
  └─ YES → seedance_2_0 (aspect_ratio: 21:9)
  └─ NO  ↓

Need 10-second clip?
  └─ YES → minimax_hailuo (duration: 10)
  └─ NO  ↓

Working from a reference image (image-to-video)?
  └─ YES → veo3_1 (best likeness preservation)
            ⚠ uses --input_image (singular)
  └─ NO  ↓

Need square 1:1?
  └─ YES → kling3_0 or seedance_2_0
  └─ NO  ↓

Want a specific genre look (action/horror/noir/comedy/drama/epic)?
  └─ YES → seedance_2_0 (genre: <tag>)
  └─ NO  ↓

Want "Higgsfield cinematic" with minimal config?
  └─ YES → cinematic_studio_3_0
  └─ NO  ↓

Cost-sensitive iteration?
  └─ YES → wan2_7 or veo3_1_lite
  └─ NO  ↓

Default → veo3_1 (quality: high)
```

---

## Cheat sheet table

| Need | Pick | Key flag |
|------|------|----------|
| Best general-purpose | `veo3_1` | `quality: high` or `ultra` |
| Audio | `kling3_0` | `sound: on` |
| Cinemascope 21:9 | `seedance_2_0` | `aspect_ratio: 21:9` |
| 10s duration | `minimax_hailuo` | `duration: 10` |
| Genre-styled | `seedance_2_0` | `genre: noir/action/...` |
| Image-to-video, best likeness | `veo3_1` | `--input_image` (singular) |
| Image-to-video, with audio | `kling3_0` | `--medias` |
| Cheap iteration | `wan2_7` or `veo3_1_lite` | — |
| Higgsfield signature look | `cinematic_studio_3_0` | — |
| 1080p | `seedance_2_0`, `wan2_7`, `minimax_hailuo` | `resolution: 1080p` (or `1080`) |
| Square 1:1 | `kling3_0`, `seedance_2_0`, `wan2_7`, `cinematic_studio_3_0` | `aspect_ratio: 1:1` |

---

## Model-mismatch quick fixes

**"My Veo clip has no sound"** → Veo doesn't generate audio. Switch to Kling, or post-add audio.

**"Seedance gave me a horror look but I asked for upbeat"** → `genre: action` or `genre: comedy` (or `auto`). Genre tag overrides prompt grade.

**"Hailuo ignored my 9:16 request"** → Hailuo has no aspect_ratio flag. Pass a vertical reference image to anchor orientation.

**"My image-to-video failed silently on Veo"** → You probably used `--medias`. Veo wants `--input_image` (singular).

**"My image-to-video failed silently on Hailuo"** → You probably used `--medias`. Hailuo wants `--input_images` (plural).

**"Output drifts away from my reference image"** → Add explicit "Same subject as reference, exact likeness preserved" at the start of the prompt. Anchor the preservation.
