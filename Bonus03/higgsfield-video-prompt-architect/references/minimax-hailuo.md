# Minimax Hailuo — Reference Guide

Higgsfield's `minimax_hailuo` wraps Minimax's Hailuo lineage.

## Params (verified via `higgsfield model get minimax_hailuo`)

| Param | Values | Default | Notes |
|-------|--------|---------|-------|
| `duration` | 6, 10 | 6 | **10s is the longest single-clip option on Higgsfield** |
| `model` | `minimax`, `minimax-fast`, `minimax-2.3`, `minimax-2.3-fast` | `minimax-2.3` | Multiple sub-models |
| `resolution` | 512, 768, 1080 | 768 | Numeric shorthand for height in px |
| `prompt` | string | — | Required |
| `input_images` | array | — | **Note:** `input_images` (plural array), not `medias` |

**No `aspect_ratio` flag** — Minimax infers from the input image or prompt context. For text-to-video, defaults toward 16:9.

## Strengths

- **10-second clips** — longest on Higgsfield. Useful for slow contemplative shots, hero monologues (silent), long character beats.
- **Stable subject** in long takes — character holds together across the full duration better than most.
- **Multiple sub-models** — pick `minimax-fast` or `minimax-2.3-fast` for cheaper iteration, full models for quality.
- **1080p output** at the high end.

## Weaknesses

- **No audio** — silent.
- **No explicit aspect-ratio control** — depends on input or context. If you need precise 9:16, pass a vertical reference image.
- **Slower jobs** — 10s clips take noticeably longer to render. Use `--wait-timeout 30m` to be safe.
- **Less prompt-literal than Veo** — interprets atmosphere well, narrative beats less reliably.

## Sub-model selection

| Model | When |
|-------|------|
| `minimax` | Older base model — usually skip |
| `minimax-fast` | Quick draft of base model |
| `minimax-2.3` | **Default — highest fidelity** |
| `minimax-2.3-fast` | Iteration of the latest |

## Resolution

`512` / `768` / `1080` refer to short-edge pixels. Use `1080` for any client work.

## Recommended defaults

For long contemplative shot:
```
minimax_hailuo
duration: 10
model: minimax-2.3
resolution: 1080
```

For quick prototype:
```
minimax_hailuo
duration: 6
model: minimax-2.3-fast
resolution: 768
```

## Image-to-video pattern

```bash
higgsfield generate create minimax_hailuo \
  --prompt "Same subject as reference. He sits perfectly still, breathing slowly, then turns his head to camera. Slow push in over the full 10 seconds, ending in close-up. Single warm window light." \
  --input_images ./portrait.jpg \
  --duration 10 \
  --model minimax-2.3 \
  --resolution 1080 \
  --wait --wait-timeout 30m
```

**Note `--input_images` (plural array)** — different from Veo's `--input_image` and from Kling/Seedance's `--medias`.

## When NOT to use Minimax Hailuo

- Need **fast iteration** → Wan 2.7 or Veo 3.1 Lite
- Need **strict prompt adherence** → Veo 3.1
- Need **audio** → Kling 3.0
- Need **21:9 cinemascope** → Seedance 2.0
- Need **precise vertical 9:16** without an input image → Veo 3.1

## Example: a Hailuo prompt that works

```
A man in his early 50s sits alone on a wooden bench by a foggy lake at dawn,
hands folded in his lap. He breathes slowly, watches the water. After 5 seconds
he turns his head to camera, makes brief eye contact, then looks back to the lake.
Camera holds static for the full 10 seconds, slight handheld breathing only.
Soft cool morning light, mist drifting past. Natural skin texture, weathered face,
salt-and-pepper hair, faint stubble. Shot on Arri Alexa, muted desaturated palette,
fine grain.
```

This works because: (a) it uses the full 10s for ONE coherent emotional beat, (b) static camera lets the model spend its motion budget on subject expression, (c) atmospheric motion (mist) gives the eye something to read while the subject is mostly still.
