# Seedance 2.0 — Reference Guide

Higgsfield's `seedance_2_0` wraps ByteDance's Seedance 2.0.

## Params (verified via `higgsfield model get seedance_2_0`)

| Param | Values | Default | Notes |
|-------|--------|---------|-------|
| `aspect_ratio` | auto, 16:9, 9:16, 4:3, 3:4, 1:1, 21:9 | 16:9 | **Only model on Higgsfield with 21:9** |
| `duration` | integer | 5 | Typical 5–10s |
| `mode` | std, fast | std | `fast` cheaper, lower fidelity |
| `genre` | auto, action, horror, comedy, noir, drama, epic | auto | **Genre tag noticeably affects grade and pacing** |
| `resolution` | 480p, 720p, 1080p | 720p | 1080p available |
| `prompt` | string | — | Required |
| `medias` | array | — | Reference images |

## Strengths

- **21:9 cinemascope** — only video model on Higgsfield that does true cinema crop.
- **Genre tags** — explicit `genre` param shifts color grade, motion pacing, and atmosphere. Pick the right genre and the look comes for free.
- **Widest aspect-ratio range** — auto/16:9/9:16/4:3/3:4/1:1/21:9.
- **1080p output** — crisp for client deliverables.
- **Strong physics** for action and impact moments.

## Weaknesses

- **No audio** — silent output.
- **Genre tag can dominate** — if you pick `noir` and write a comedy prompt, the noir grade fights the prompt. Match genre to brief.
- **Subject likeness drift** in image-to-video sometimes worse than Veo 3.1.
- **Prompt adherence** is good but slightly less literal than Veo.

## Genre tag — what each does

| Genre | Color grade | Motion pacing | Best for |
|-------|-------------|---------------|----------|
| `auto` | Neutral, prompt-driven | Neutral | When in doubt |
| `action` | High contrast, saturated, slight teal-amber | Punchy, high shutter | Sports, combat, chase |
| `horror` | Desaturated greens, deep blacks, cool | Slow, lingering, unstable | Tension, dread, unease |
| `comedy` | Bright, lifted shadows, warm | Brisk, light | Lifestyle upbeat, brand comedy |
| `noir` | High-contrast B&W or near-mono, deep shadow | Deliberate, slow | Mystery, brooding, classic crime |
| `drama` | Muted, naturalistic | Measured, character-led | Talking-head emotional, narrative |
| `epic` | Wide grandeur, golden warmth, atmospheric haze | Slow, sweeping | Hero entrances, landscape, brand |

## Recommended defaults

For cinema crop:
```
seedance_2_0
aspect_ratio: 21:9
duration: 6
mode: std
genre: epic | drama | noir (match brief)
resolution: 1080p
```

For vertical social with a clear genre look:
```
seedance_2_0
aspect_ratio: 9:16
duration: 5
genre: action | comedy | drama
resolution: 1080p
```

## Image-to-video pattern

```bash
higgsfield generate create seedance_2_0 \
  --prompt "Same subject as reference. He walks slowly forward through a dust-filled corridor, coat catching backlight. Slow tracking shot following alongside. Anamorphic lens flare across upper right. Cinematic teal-amber grade." \
  --medias ./portrait.jpg \
  --aspect_ratio 21:9 \
  --duration 6 \
  --genre epic \
  --resolution 1080p \
  --mode std \
  --wait --wait-timeout 20m
```

## When NOT to use Seedance

- Need **audio** → use Kling 3.0
- Need **strict prompt adherence** → use Veo 3.1
- Need **10s duration** → use Minimax Hailuo
- Need **basic 16:9 fast iteration** → Wan 2.7 or Veo 3.1 Lite are cheaper

## Example: a Seedance prompt that works

```
A weathered man in his late 30s, salt-and-pepper beard, walks alone across a
windswept salt flat at golden hour. Coat catching the light, fabric snapping
in the wind. Camera tracks alongside him in a slow lateral move, keeping him
centered. Wide environment dominant, figure small in the cinemascope frame.
35mm at f/4, deep teal-amber warm grade, atmospheric haze, fine 35mm grain.
Natural skin texture, eyes squinting against the wind.
```

CLI: `--aspect_ratio 21:9 --genre epic --resolution 1080p --duration 6`.

The `genre: epic` tag does heavy lifting on color grade — you don't need to spell out every grading detail in the prompt.
