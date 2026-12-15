# GPT Image 2 — Reference Guide

Higgsfield's `gpt_image_2` wraps OpenAI's gpt-image-2 model.

## Params (verified via `higgsfield model get gpt_image_2`)

| Param | Values | Default | Notes |
|-------|--------|---------|-------|
| `aspect_ratio` | 1:1, 4:3, 3:4, 16:9, 9:16, 3:2, 2:3 | 1:1 | No 21:9 option |
| `resolution` | 1k, 2k, 4k | 2k | 4k roughly 4× the credits of 1k |
| `quality` | low, medium, high | high | Use high unless prototyping |
| `prompt` | string | — | Required |
| `medias` | array | — | Reference image inputs |
| `batch_size` | integer | 1 | Generate N variants in one job |

## Strengths

- **Text rendering** — best of any image model on Higgsfield. Reliable up to ~6 words, usable with longer phrases. Always wrap exact text in quotes inside the prompt.
- **Stylized aesthetics** — editorial illustration, poster art, magazine covers, retro design, infographic styling
- **Following instructions literally** — prompt says "three buttons", you usually get three
- **Composition control** — "low angle", "Dutch tilt", "centered", "rule of thirds", "negative space camera right" all behave as expected
- **Conceptual scenes** — surreal, symbolic, metaphor-driven imagery
- **Safe defaults** — fewer obvious anatomy errors than older diffusion models

## Weaknesses

- **Photo-realism of human faces** — capable but rarely as convincing as Nano Banana for portraits, especially in close-up
- **Fine skin texture** — tends toward a slightly painted look
- **Hands at extreme angles** — same caveats as every diffusion-era model
- **Specific real-person likeness** — refused for living public figures; soft for historical
- **Multi-subject fidelity** — past 3 named subjects, identities start to merge
- **Very long prompts** — diminishing returns past ~120 words

## Prompting style

- **Front-load the subject.** The first 10 words shape the result more than the last 50.
- **Use named visual references:**
  - Art movements: "Bauhaus poster", "Italian giallo", "1970s ski lodge brochure", "Memphis Group", "Art Deco"
  - Color palettes: "Wes Anderson palette", "Dieter Rams palette", "Pantone Living Coral and Classic Blue", "muted desaturated earth tones"
  - Media types: "editorial spread", "Risograph print", "matte painting", "newsprint halftone", "letterpress"
- **Stylistic phrases that work:**
  - "Editorial fashion photograph, magazine spread"
  - "Studio portrait, seamless paper backdrop"
  - "Cinematic still, anamorphic lens flare"
  - "Painted poster illustration, gouache aesthetic"
  - "Retro travel poster, 1960s screenprint"
- **Avoid camera-spec stacking.** GPT Image 2 reads "85mm f/1.4 Sony A7" as vibes, not as specific optics. Better: "shallow depth of field, soft falloff, eye-level portrait".

## Text-in-image patterns

```
... a leather-bound book on the table. The cover reads "MEMENTO MORI" in
embossed gold serif letters, slightly worn at the edges.
```

Pattern:
> `[object] reads "[EXACT TEXT]" in [font style + condition]`

- Always uppercase the exact text being rendered (consistency improves)
- Specify font style: "condensed sans-serif", "humanist serif", "monospace stencil", "blackletter"
- Specify medium: "embossed", "screen-printed", "neon tube", "vintage signage"

## Recommended defaults for male portraits

```
gpt_image_2
aspect_ratio: 9:16 (vertical) or 2:3 (editorial print)
resolution: 2k
quality: high
```

## When NOT to use GPT Image 2

- Hyper-realistic portrait that must look like a candid photograph → use `nano_banana_2`
- Reference-image edits (changing pose, swapping background of an existing photo) → use `nano_banana_2`
- 21:9 ultra-wide cinema crops → not supported, use `nano_banana_2`
- Any output where a human will be evaluated as "is this real or AI" → use `nano_banana_2`

## Example: a prompt that uses GPT Image 2 well

```
A 1970s Italian ski-lodge poster featuring a man in his late 30s leaning against
a vintage Fiat sedan in front of a snow-capped peak. He wears a chunky cream
turtleneck, brown corduroy slacks, mirrored aviators. Flat illustrative style,
high-key gouache color, simplified mountain silhouette in cobalt and ivory.
Bold serif title across the top reads "DOLOMITI '74" in burnt orange. Smaller
condensed sans line at bottom reads "STAGIONE INVERNALE — TRENTINO". Posterized,
limited four-color screenprint aesthetic, slight registration offset for vintage feel.
```

This works on GPT Image 2 because it asks for: (a) illustration not photo, (b) specific era and palette, (c) legible text in image, (d) flat graphic medium.
