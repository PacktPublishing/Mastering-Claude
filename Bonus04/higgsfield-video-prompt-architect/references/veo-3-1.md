# Veo 3.1 — Reference Guide

Higgsfield's `veo3_1` wraps Google's Veo 3.1.

## Params (verified via `higgsfield model get veo3_1`)

| Param | Values | Default | Notes |
|-------|--------|---------|-------|
| `aspect_ratio` | 16:9, 9:16 | 16:9 | No square or cinema |
| `duration` | 4, 6, 8 (seconds) | 8 | Discrete options only |
| `model` | `veo-3-1-preview`, `veo-3-1-fast` | `veo-3-1-fast` | Fast = quicker, preview = higher fidelity |
| `quality` | basic, high, ultra | basic | Big quality jump at `ultra`, ~3× cost |
| `prompt` | string | — | Required |
| `input_image` | object (singular!) | — | **Note:** singular, not array |

There is also `veo3_1_lite` (cheaper) with simpler params — uses `medias` (array) for reference, no `quality` knob, supports `auto` aspect ratio.

## Strengths

- **Best-in-class prompt adherence** on Higgsfield. Reads complex prompts and gets the relevant beats.
- **Image-to-video** is excellent — preserves likeness, lighting, color from the input image into the generated motion.
- **Motion realism** — physics, gait, hair, fabric all read believably.
- **Camera-move language** — responds to "slow push in", "tracking shot", "crane up" with surprisingly faithful execution.
- **Dialogue lip-sync** — when paired with image-to-video and prompted carefully, characters can mouth specific words (use sparingly).

## Weaknesses

- **No audio** — Veo 3.1 outputs silent video. Use Kling if you need generated sound.
- **No square or cinema aspect ratios** — only 16:9 and 9:16.
- **No 21:9** — use Seedance 2.0 for cinemascope.
- **Specific real-person likeness** — soft refusals for living public figures, even from reference images.
- **Long prompts** — past ~120 words, tail content is ignored.

## Prompting style

- **Front-load the subject and the motion.** First 15 words shape the result.
- **Specify ONE camera move + ONE subject action.** Stacking multiple moves is the #1 failure mode.
- **Use cinematic vocabulary**, not generic "high quality". Examples that work:
  - "Slow dolly in, ending in a medium close-up"
  - "Static lock-off, subject motion only"
  - "Handheld follow, slight breathing micro-movement"
  - "Rack focus from background to subject's face"
- **For image-to-video, anchor preservation explicitly:**
  - "Same subject and lighting as reference image — preserve likeness exactly. From this still, [specific motion]."

## Quality tiers

| Tier | Use for |
|------|---------|
| `basic` | Quick prototyping, drafts, internal review |
| `high` | Client-facing review, social media output |
| `ultra` | Final hero shots, paid campaigns, archive |

`ultra` is meaningfully better for skin texture, hair detail, and motion smoothness — but jobs take longer and cost more credits. For male-subject work where realism matters, prefer `high` or `ultra`.

## Recommended defaults for male portraits / talking heads

```
veo3_1
aspect_ratio: 9:16 (vertical) or 16:9 (horizontal)
duration: 8
quality: high
model: veo-3-1-preview (for quality) or veo-3-1-fast (for iteration)
```

## Image-to-video pattern

```bash
higgsfield generate create veo3_1 \
  --prompt "Same subject as reference image, exact likeness preserved. He turns his head slowly from the window to camera, makes brief eye contact, half-smiles. Slow push in, ending in a medium close-up. Natural cinematic motion blur." \
  --input_image ./portrait.jpg \
  --aspect_ratio 9:16 \
  --duration 8 \
  --quality high \
  --wait --wait-timeout 20m
```

**Note the singular `--input_image`** — different from most other Higgsfield video models which use `--medias`.

## When NOT to use Veo 3.1

- Need **audio** in the clip → use `kling3_0`
- Need **21:9 cinemascope** → use `seedance_2_0`
- Need **10-second duration** → use `minimax_hailuo`
- Need **square 1:1** → use `kling3_0` or `seedance_2_0`
- Need **cheap iteration** → use `veo3_1_lite` or `wan2_7`

## Example: a Veo 3.1 prompt that works

```
A man in his early 30s, lean athletic build, dark hair swept back, two-day stubble.
He sits at a wooden bar counter holding a glass of whisky, looking just past the camera.
He turns his head slowly toward the lens, makes brief eye contact, then looks down
at the glass. Slow push in from medium to medium close-up. Single warm tungsten
pendant overhead, soft fall-off into deep shadow behind him. Bottles softly bokeh'd
in the back. 35mm at f/2 anamorphic, slight low angle. Cinestill 800T, halation,
warm tones. Natural skin texture, individual stubble visible.
```

Eight-part blueprint applied: subject, motion, camera move, wardrobe (implied by setting), setting, lighting, lens, style.
