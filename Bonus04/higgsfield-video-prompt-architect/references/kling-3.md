# Kling v3.0 — Reference Guide

Higgsfield's `kling3_0` wraps Kling AI v3.0.

## Params (verified via `higgsfield model get kling3_0`)

| Param | Values | Default | Notes |
|-------|--------|---------|-------|
| `aspect_ratio` | 16:9, 9:16, 1:1 | 16:9 | Square supported (Veo doesn't do this) |
| `duration` | integer | 5 | Typical: 5–10s |
| `mode` | pro, std | std | `pro` = higher fidelity, longer render |
| `sound` | on, off | on | **Generates audio** (rare on Higgsfield) |
| `prompt` | string | — | Required |
| `medias` | array | — | Reference images for image-to-video |

## Strengths

- **Generated audio** — Kling is the only video model on Higgsfield that produces sound. Footsteps, ambient room tone, wind, occasional voice. For dialogue-heavy work, still post-overdub, but for atmospheric clips it adds a lot.
- **Physics-heavy motion** — water splashing, cloth falling, hair flowing, particle dust. Best on Higgsfield for this.
- **Body coherence** — fewer "extra fingers" failures than older models. Hands and limbs hold together.
- **Square 1:1 aspect ratio** — useful for IG feed.
- **Pro mode** is meaningfully better than `std` for hero work.

## Weaknesses

- **Prompt adherence less tight than Veo 3.1** — interprets more loosely. Good for atmospheric, less precise for narrative beats.
- **English prompts** are best. Multilingual works but degrades.
- **Long static shots** can drift — Kling wants motion. If you ask for "completely still subject for 8 seconds", he'll often add micro-motion anyway.
- **Generated voice is unreliable** — accents, timing, lip sync drift. Don't use Kling-generated speech for client work.

## Audio control (Kling-only feature)

`sound: on` with **no audio direction** in the prompt → Kling guesses ambient sound from the visual.

To control it, add audio language to the prompt:

- "Soft ambient room tone, no voice, faint refrigerator hum"
- "Wind through tall grass, distant birds, no voice"
- "Footsteps on wet pavement, faint breath, no music"
- "Crackling fireplace, occasional log shift, room tone"
- "Crowd murmur, distant traffic, no clear voice"

To kill audio entirely → `sound: off`.

## Pro vs std mode

| Mode | When to use |
|------|------------|
| `std` | Iteration, drafts, social posts |
| `pro` | Hero shots, paid client work, final cuts |

`pro` jobs take ~2× as long but produce noticeably better skin, hair, motion smoothness.

## Recommended defaults

For atmospheric / b-roll with sound:
```
kling3_0
aspect_ratio: 9:16 or 16:9
duration: 5 to 8
mode: std (iterate) → pro (hero)
sound: on
```

For motion-heavy character action without sound:
```
kling3_0
aspect_ratio: 16:9
duration: 5
mode: pro
sound: off
```

## Image-to-video pattern

```bash
higgsfield generate create kling3_0 \
  --prompt "Same subject as reference. He inhales slowly, smoke from his cigarette curls upward and dissipates. Slight handheld micro-movement on the camera. Soft ambient room tone, faint distant traffic, no voice." \
  --medias ./portrait.jpg \
  --aspect_ratio 16:9 \
  --duration 5 \
  --mode pro \
  --sound on \
  --wait --wait-timeout 20m
```

**Note `--medias` (array)** — different from Veo's singular `--input_image`.

## When NOT to use Kling

- Need **strict prompt adherence** for narrative beats → use Veo 3.1
- Need **21:9 cinemascope** → use Seedance 2.0
- Need **10-second duration** → use Minimax Hailuo
- Need **clean dialogue lip-sync** → use Veo 3.1 (still imperfect)

## Example: a Kling prompt that works

```
A man in his late 30s sits alone in a dimly-lit jazz bar, slowly stirring a
whiskey. Steam from a nearby coffee curls up beside him. The camera holds
static on his hands and the glass, slight handheld breathing. Single warm
pendant overhead, deep shadows. Soft saxophone in the distance, ice clinking
faintly in the glass, faint conversation hum, no clear voice. Natural skin
texture on the hands, fabric of the wool sleeve visible.
```

Notice: physics motion (stirring liquid, steam), audio direction (sax, ice, hum), one camera move (static + breathing handheld).
