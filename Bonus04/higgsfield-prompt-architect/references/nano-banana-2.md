# Nano Banana Pro (`nano_banana_2`) — Reference Guide

Higgsfield's `nano_banana_2` wraps Google's Nano Banana Pro (Gemini-family image model).

## Params (verified via `higgsfield model get nano_banana_2`)

| Param | Values | Default | Notes |
|-------|--------|---------|-------|
| `aspect_ratio` | auto, 1:1, 3:2, 2:3, 4:3, 3:4, 4:5, 5:4, 9:16, 16:9, 21:9 | 1:1 | Widest range of any image model on Higgsfield |
| `resolution` | 1k, 2k, 4k | 2k | 2k is the sweet spot |
| `prompt` | string | — | Required |
| `input_images` | array | — | Reference images: dramatically raises quality and consistency |

No `quality` flag — quality is set by resolution alone.

## Strengths

- **Photo-realism, especially skin and faces** — top tier for portraits
- **Reference-image fidelity** — supply 1–3 reference images and the model holds character likeness, wardrobe, or lighting across new poses and scenes
- **Lens-and-light language** — actually responds to "85mm at f/1.4" with believable depth-of-field and bokeh shape
- **Hair, beard, body texture for men** — handles facial hair, chest hair, muscle definition more honestly than most models
- **Natural light** — golden hour, overcast, candlelight, neon — all rendered with believable falloff
- **Wide aspect ratios** — supports 21:9 cinemascope and 4:5 IG-portrait
- **Editing operations** — re-pose, re-light, re-clothe, re-background while preserving subject

## Weaknesses

- **Default skin smoothing** — has a slight "beauty filter" tendency. Counter explicitly: "natural skin texture, visible pores, fine facial hair, slight imperfection"
- **Text in image** — workable for short labels, weak for typography-driven shots → use `gpt_image_2`
- **Highly stylized illustration** — tends to drift back toward photography even when you ask for cartoon
- **Multi-subject scenes with named characters** — pick one hero; supporting figures should be unnamed/unanchored
- **Very abstract/conceptual prompts** — better at concrete photographable things

## Reference-image (`--input_images`) patterns — Nano Banana's superpower

The CLI accepts file paths (auto-uploaded) or upload IDs. Use it for:

### 1. Character consistency
Pass a portrait, generate the same person in a new scene/pose/wardrobe.
```
Same subject as reference, same facial structure and likeness preserved exactly.
Re-place him in [new setting], wearing [new wardrobe], doing [new action].
```

### 2. Re-light
```
Same subject, same composition, exactly the same wardrobe.
Re-light: [new lighting setup, direction, quality]. Keep skin texture and likeness.
```

### 3. Re-pose
```
Same subject and setting as reference. New body language: [specific pose].
Camera framing: [framing]. Keep wardrobe and likeness identical.
```

### 4. Background swap
```
Same subject and pose. New background: [setting]. Match perspective and lighting
direction so the composite is coherent.
```

### 5. Wardrobe swap
```
Same subject, same pose, same camera angle. Change wardrobe to: [new outfit
with fabrics]. Keep skin texture and facial detail.
```

### 6. Style transfer
Pass two references — subject from image A, color/lighting from image B:
```
Subject from reference 1. Color grade, lighting, and atmospheric texture
from reference 2. Output: [framing and any deltas].
```

### CLI shape

```bash
higgsfield generate create nano_banana_2 \
  --prompt "<edit instruction>" \
  --input_images ./reference.jpg \
  --aspect_ratio 9:16 \
  --resolution 2k \
  --wait --wait-timeout 5m
```

Multiple references: pass `--input_images` multiple times or as a comma-separated list (test once on your install — Higgsfield CLI accepts both forms).

## Prompting style

- **Speak like a photographer**, not a graphic designer.
- **Always specify a lens.** "85mm portrait lens" produces depth-of-field that looks 85mm.
- **Always specify lighting direction.** "Side light from camera right" beats "well-lit".
- **Specify the camera body / film stock for color cast:**
  - **Kodak Portra 400** — warm, soft skin tones, lifted reds, flagship portrait stock
  - **Kodak Gold 200** — sunny, nostalgic, warm cast, lifted shadows
  - **Cinestill 800T** — tungsten-balanced, halation around highlights, neon-night aesthetic
  - **Fuji Pro 400H** — cool greens, pastel skin (note: discontinued but the look persists)
  - **Ilford HP5** — high-contrast B&W documentary
  - **Kodak Tri-X** — gritty B&W, pushed grain
  - **"Shot on Arri Alexa, anamorphic"** — cinematic teal/orange, oval bokeh
  - **"Shot on RED Komodo"** — modern cinema, high dynamic range
  - **"Shot on Hasselblad"** — clean, neutral, premium medium-format feel
- **Add micro-imperfection cues for realism:**
  - "natural skin texture, visible pores"
  - "fine fly-aways in the hair"
  - "slight asymmetry in the smile"
  - "minor wear on the leather jacket"
  - "faint sweat on the temples"
  - "stubble individually visible"

## Recommended defaults for male portraits

```
nano_banana_2
aspect_ratio: 9:16 (mobile/social) | 2:3 (editorial vertical) | 4:5 (IG portrait)
resolution: 2k
```

For close-up beauty/headshot: 4:5 or 1:1.
For full body / environmental: 2:3 vertical or 3:2 horizontal.
For cinematic narrative frames: 16:9 or 21:9.

## When NOT to use Nano Banana Pro

- You need legible long-form text in the image → use `gpt_image_2`
- You want an obviously stylized illustration or poster → use `gpt_image_2`
- You want surreal/symbolic conceptual art → use `gpt_image_2` (Nano Banana drifts toward photo-realism)
- Highly graphic flat-design output → use `gpt_image_2`

## Example: a prompt that uses Nano Banana Pro well

```
A waist-up portrait of a man in his late 30s, lean athletic build, dark hair
with grey at the temples, a short groomed beard. He wears a charcoal merino
half-zip and a silver chain visible at the collar. Standing on a balcony of a
brutalist apartment building at blue hour, city lights diffused behind him,
faint mist in the air. Hard rim light from camera left (a window across the
street), warm tungsten fill from inside. 85mm at f/1.8, eye level, slight
low angle, deliberate negative space camera right. Shot on Arri Alexa Mini,
anamorphic, muted teal-and-amber color grade, fine 35mm grain. Natural skin
texture, visible pores, individual stubble, minor crow's feet at the eyes.
```

This works on Nano Banana because it asks for: (a) photo not illustration, (b) specific lens and aperture, (c) named lighting direction, (d) film stock for color, (e) explicit realism cues.
