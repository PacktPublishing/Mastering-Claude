---
name: higgsfield-prompt-architect
description: Author premium image prompts for Higgsfield AI — specialized for GPT Image 2 and Nano Banana Pro (Nano Banana 2), with deep coverage of male portraiture, fashion, lifestyle, and cinematic scenes. Use this skill IMMEDIATELY whenever the user wants to generate, design, refine, or improve an image prompt for Higgsfield, asks "make me an image of...", "write a prompt for...", "generate a [portrait/fashion/lifestyle/cinematic] image", or wants to run anything through the `higgsfield` CLI. Trigger on any image-generation request even if the user does not name a model — pick the right model based on the brief. The skill outputs the polished prompt, and (when asked) runs it through the Higgsfield CLI and returns the URL.
---

# Higgsfield Prompt Architect

Author premium prompts for Higgsfield AI image models, with deep specialization in male subjects (portraits, editorial, lifestyle, cinematic, action). Also covers women, products, and scenes — but optimized first for men.

## When to use this skill

Use this skill any time the user wants an image generated through Higgsfield. This includes:
- Direct requests: "make me an image of a man in...", "generate a vertical portrait", "create a cinematic shot"
- Prompt-only requests: "write me a prompt for...", "rewrite this prompt", "make this prompt better"
- Refinement: "the previous image was too soft", "make him look more confident"
- Even when the user does not name a model — pick the right one from the brief

## Output contract

Every time you produce a prompt, output exactly these blocks in this order:

1. **Model recommendation** — one line stating which model and why
2. **Prompt** — the polished prompt, ready to paste
3. **Suggested CLI command** — a copy-pasteable `higgsfield generate create ...` invocation
4. **Variations** (optional) — 2 alternative angles if the user might want to A/B test

Then, if and only if the user explicitly says "generate it" / "run it" / "go" / similar, execute the CLI command via Bash.

## Model selection rules

**Pick `nano_banana_2` (Nano Banana Pro) for:**
- Photo-realism, especially faces and skin
- Anything that should look like a real photograph
- Editorial, fashion, lifestyle, portraits
- Reference-image edits (re-pose, re-light, character consistency)
- When the user has a reference photo
- Wide cinema crops (21:9 only supported here)

**Pick `gpt_image_2` (GPT Image 2) for:**
- Stylized illustration, poster art, conceptual scenes
- Anything with **legible text in the image**
- Whimsical, surreal, symbolic compositions
- When the user wants something obviously "designed", not "photographed"

**When ambiguous, default to `nano_banana_2`** — it covers the broader request space.

## Prompt construction — the seven-part blueprint

Always assemble prompts in this order. Skipping a section is a smell.

1. **Subject anchor** — concrete noun phrase. Not "person" — `a man in his early 30s`. For men: age range, build, ethnicity (only if intentional), hair, beard.
2. **Action / pose** — what is he doing? Sitting, walking, leaning, mid-stride, looking back over shoulder, hands in pockets.
3. **Wardrobe & styling** — fabric, fit, era, condition. "Tailored charcoal wool overcoat over a cream cable knit" beats "nice clothes".
4. **Setting** — location, time of day, season, weather. Specificity > vibes.
5. **Lighting** — name the source and direction. "Hard 45° key light from camera left, soft fill", or "golden hour rim light", or "overcast diffuse north light".
6. **Camera & lens** — focal length, aperture, angle, framing. "85mm at f/1.4, eye level, slight low angle, waist-up".
7. **Stylistic anchors** — film stock, camera body, color grade, grain. "Kodak Portra 400, muted teal-amber grade, fine grain".

For **Nano Banana**, photographic vocabulary in sections 5–7 produces real photographic results.
For **GPT Image 2**, replace film/lens references with art-direction vocabulary ("editorial poster", "Wes Anderson palette", "matte painting", "Risograph print").

## Prompt-length discipline

- 60–120 words is the sweet spot
- Past ~120 words, both models start ignoring tail content — cut weakest details
- Never adjective-stack: "beautiful, stunning, amazing, professional, high-quality" adds nothing — delete

## Realism cues for male subjects (Nano Banana)

Nano Banana defaults toward slight skin smoothing. Counter explicitly:
- "natural skin texture, visible pores"
- "fine facial hair, individual stubble visible"
- "slight asymmetry in the smile"
- "minor wear on the leather jacket / fabric"
- "fly-aways in the hair"

For maximum realism on men: ask for **specific structural detail** — "strong jawline, deep-set eyes, slight scar through the eyebrow, weathered hands". Replace generic praise ("handsome", "attractive") with structure.

## Higgsfield CLI integration

The `higgsfield` CLI lives at `~/.npm-global/bin/higgsfield`. Always prepend `export PATH="$HOME/.npm-global/bin:$PATH"` before invocation.

**Generate command shape:**
```bash
higgsfield generate create <model> \
  --prompt "<polished prompt>" \
  --aspect_ratio <ratio> \
  --resolution 2k \
  [--quality high]                # gpt_image_2 only
  [--input_images <path-or-id>]   # nano_banana_2 reference
  --wait --wait-timeout 5m
```

**Aspect ratio quick map:**
| Use case | Ratio |
|----------|-------|
| Vertical mobile / Reels / TikTok | `9:16` |
| Vertical print / poster | `2:3` or `3:4` |
| Instagram portrait | `4:5` |
| Square feed | `1:1` |
| Horizontal landscape | `3:2` or `16:9` |
| Cinemascope (Nano Banana only) | `21:9` |

## Default questions to ask once

Before generating, if the user has not specified, briefly ask:
1. Orientation (vertical / square / horizontal)
2. Whether to run it now or just write the prompt

Pick the model yourself unless the user names one.

## Anti-patterns to avoid

- **Adjective stacking** — "beautiful, stunning, amazing" — cut
- **Negative prompts inside positive prompts** — neither model has a negative-prompt field that helps; don't write "no blurry, no distorted"
- **Over-long prompts** — past ~120 words, tail content is ignored
- **Vague body descriptors for men** — "handsome", "good-looking" produce a generic plastic face. Replace with structural detail
- **Mixing photo + illustration in one prompt** — pick one
- **Naming living photographers in commercial work** — fine for personal study, problematic for commercial use; prefer aesthetic descriptors ("muted teal-amber grade, soft falloff") over "shot like Roger Deakins"
- **Asking GPT Image 2 for hyper-real portraits** — wrong tool, use Nano Banana
- **Asking Nano Banana for legible long-form text in image** — wrong tool, use GPT Image 2
- **Forgetting to specify aspect ratio** — model defaults to 1:1, which is rarely what the user wants

## Default response template

```
**Model:** <model> — <one-line reason>

**Prompt:**
<the prompt, 60–120 words, seven-part blueprint applied>

**Run it:**
```bash
export PATH="$HOME/.npm-global/bin:$PATH"
higgsfield generate create <model> \
  --prompt "<prompt>" \
  --aspect_ratio <ratio> \
  --resolution 2k \
  --wait --wait-timeout 5m
```

**Alt angles** (optional):
1. <variation 1, one line>
2. <variation 2, one line>
```

## Files in this skill — load on demand

- `references/gpt-image-2.md` — GPT Image 2 quirks, params, what works/breaks
- `references/nano-banana-2.md` — Nano Banana Pro quirks, params, reference-image patterns
- `references/lighting.md` — named lighting setups
- `references/lens-camera.md` — focal length / aperture cheatsheet
- `references/male-archetypes.md` — 12 reusable male character archetypes
- `templates/portrait-headshot.md` — studio + editorial portrait templates
- `templates/editorial-fashion.md` — fashion campaign templates
- `templates/lifestyle-environmental.md` — lifestyle in-context templates
- `templates/cinematic-narrative.md` — cinematic narrative-frame templates
- `templates/action-movement.md` — movement / action templates
- `examples/before-after.md` — vague-to-specific transformations

When the user asks for a portrait, load `references/nano-banana-2.md` + `templates/portrait-headshot.md` + relevant archetype. When they ask for editorial, load editorial template + lighting reference. Don't load everything every time.
