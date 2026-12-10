---
name: higgsfield-video-prompt-architect
description: Author premium VIDEO prompts for Higgsfield AI — specialized for Veo 3.1, Kling v3.0, Seedance 2.0, Minimax Hailuo, Wan 2.7, and Cinematic Studio 3.0. Strong on male subjects, cinematic narrative, b-roll, lifestyle motion, image-to-video, and product/commercial. Use this skill IMMEDIATELY whenever the user wants to generate, design, refine, or improve a VIDEO prompt for Higgsfield, asks "make me a video of...", "generate a clip", "animate this image", "write a video prompt", "create a vertical reel", or wants to run anything through `higgsfield generate create` for a video model. Trigger on any video-generation request even if the user does not name a model — pick the right model based on the brief. The skill outputs the polished prompt and (when asked) runs it through the Higgsfield CLI and returns the URL.
---

# Higgsfield Video Prompt Architect

Author premium prompts for Higgsfield AI **video** models. Sister skill to `higgsfield-prompt-architect` (images). Use this one when the output is a moving clip.

## When to use this skill

- Direct: "make me a video of...", "generate a 6-second clip", "animate this photo", "create a vertical reel"
- Refinement: "the motion was too jittery", "make the camera move slower", "remove the audio"
- Image-to-video: any time the user supplies a still image and wants it animated
- Even when no model is named — pick the right one from the brief

If the request is for a **still image**, hand off to `higgsfield-prompt-architect` instead.

## Output contract

Every time you produce a video prompt, output exactly these blocks:

1. **Model recommendation** — one line stating which model and why
2. **Prompt** — the polished prompt, ready to paste
3. **Suggested CLI command** — copy-pasteable `higgsfield generate create ...`
4. **Variations** (optional) — 2 alternative angles if the user might A/B test

Run the CLI **only** when the user explicitly says "generate it" / "run it" / "go".

## Model selection rules

**Default to `veo3_1` (Google Veo 3.1)** — strongest general-purpose, best prompt adherence, image-to-video supported, quality knob (basic/high/ultra).

**Pick `kling3_0` (Kling v3.0) for:**
- Generative **audio** along with video (Kling generates sound)
- Physics-heavy motion (water, cloth, hair, particles)
- Character animation with strong body coherence

**Pick `seedance_2_0` (Seedance 2.0) for:**
- **Cinemascope 21:9** (only model that supports it)
- **Genre-tagged output** — `action`, `horror`, `comedy`, `noir`, `drama`, `epic` produce distinctly graded results
- **1080p output**
- Widest aspect-ratio range (auto/16:9/9:16/4:3/3:4/1:1/21:9)

**Pick `minimax_hailuo` for:**
- **10-second duration** — longest single-clip option
- Slow contemplative shots, long takes
- Multi-variant Hailuo lineage (`minimax`, `minimax-fast`, `minimax-2.3`, `minimax-2.3-fast`)

**Pick `wan2_7` (Wan 2.7) for:**
- Fast iteration / cost-conscious work
- Solid all-rounder, 1080p available

**Pick `cinematic_studio_3_0` for:**
- Higgsfield's signature cinematic look without lots of dialing
- Simplest UX — fewest knobs

**Pick `veo3_1_lite` for:**
- Cheaper Veo for prototyping — same shape, no quality knob

## CRITICAL: parameter name differs by model

| Model | Reference-image param | Notes |
|-------|----------------------|-------|
| `veo3_1` | `--input_image` (singular) | Object type, single image |
| `veo3_1_lite`, `kling3_0`, `seedance_2_0`, `wan2_7`, `cinematic_studio_3_0` | `--medias` (array) | Pass file path or upload ID |
| `minimax_hailuo` | `--input_images` (array) | Different again |

Always check via `higgsfield model get <model>` if unsure. **Get this wrong and the CLI will fail silently or ignore the reference.**

## Prompt construction — the eight-part video blueprint

Image prompts need 7 parts. Video adds **motion**, which is the entire point. Always assemble in this order:

1. **Subject anchor** — same as still: concrete noun phrase. "A man in his early 30s, lean athletic build, dark hair, two-day stubble."
2. **Subject motion** — what they do during the shot. ONE clear action per clip. "He turns his head from the window to the camera." NOT "he turns, then walks, then sits, then drinks coffee."
3. **Camera motion** — what the camera does. Pick ONE primary move. "Slow push in, ending in medium close-up." See `references/camera-moves.md`.
4. **Wardrobe & styling** — same as still. Specify fabrics.
5. **Setting** — same as still. Time of day, atmosphere, environmental motion (mist drifting, rain, leaves).
6. **Lighting** — same as still. **Lighting must be consistent through the shot** unless you explicitly call a change ("candle flicker", "passing car headlights").
7. **Camera & lens** — same as still. Add: shutter speed cues for motion blur if relevant.
8. **Stylistic anchors** — same as still: film stock, color grade, grain. For Seedance, add a `genre` tag.

## Duration economy

Most models give you **5–8 seconds**. In that window, the human eye needs to read:

- The subject (1 second to land)
- The motion (2–4 seconds to play out cleanly)
- The conclusion / hold (1–2 seconds for the eye to rest)

That's it. **One clear beat.** The single biggest beginner mistake is choreographing 3–4 actions into 5 seconds — the result looks frantic, hands disappear, faces morph.

If you need more than one beat, generate **multiple clips** and edit them together.

## Camera-move discipline

Pick ONE primary camera move per clip:

- **Static** — locked-off tripod. Read on subject motion.
- **Slow push in** — dolly forward, intensifies focus. Default cinematic move.
- **Slow pull back** — dolly backward, reveals.
- **Tracking shot** — follow alongside moving subject.
- **Pan / tilt** — pivot in place, left/right or up/down.
- **Crane up / down** — vertical move.
- **Orbit** — circle the subject.
- **Handheld** — organic, micro-movement, documentary feel.

Combining moves ("pan left, then tilt up, then push in") confuses every model. **One move, one beat.**

## Motion-blur and pacing

- **For most cinematic shots:** "natural cinematic motion blur"
- **For frenetic action:** "high shutter freeze, minimal blur, sharp on every frame"
- **For dreamy ethereal:** "long-exposure feel, motion smear on the figure"
- **Never write "slow-motion" without saying when** — "slow-motion at the moment of impact, real time elsewhere"

## Audio (Kling only)

Kling v3.0 has `sound: on/off`. When `on`, it generates ambient audio (footsteps, wind, room tone, sometimes voice). To control it:

- "Soft ambient room tone, no voice"
- "Wind through grass, distant traffic"
- "Footsteps on wet pavement, faint breath"
- For dialogue, prefer post-production overdub — generated dialogue is unreliable

Other video models do **not** generate audio — your video will be silent.

## Higgsfield CLI integration

The `higgsfield` CLI is at `~/.npm-global/bin/higgsfield`. Always prepend:

```bash
export PATH="$HOME/.npm-global/bin:$PATH"
```

**Generate command shape:**
```bash
higgsfield generate create <model> \
  --prompt "<polished prompt>" \
  --aspect_ratio <ratio> \
  --duration <seconds> \
  [--quality high|ultra]      # veo3_1 only
  [--mode pro|std|fast]       # kling3_0, seedance_2_0
  [--genre noir|action|...]   # seedance_2_0 only
  [--sound on|off]            # kling3_0 only
  [--resolution 720p|1080p]   # seedance_2_0, wan2_7, minimax_hailuo
  [--input_image <path>]      # veo3_1 (singular)
  [--medias <path>]           # most others
  [--input_images <path>]     # minimax_hailuo
  --wait --wait-timeout 20m
```

Video jobs take longer than image jobs. **Always use `--wait-timeout 20m`** to be safe (or 30m for high-quality Veo).

## Aspect ratio quick map (video-specific)

| Use case | Ratio | Best models |
|----------|-------|-------------|
| Vertical Reels / Shorts / TikTok | `9:16` | All |
| Standard 16:9 | `16:9` | All |
| Cinemascope cinema | `21:9` | Seedance 2.0 only |
| Square feed | `1:1` | Kling, Seedance, Wan, Cinematic Studio |
| 4:3 retro / TV-look | `4:3` or `3:4` | Seedance, Wan |

## Default questions to ask once

If the user has not specified, briefly ask:
1. **Orientation** — vertical, horizontal, or square?
2. **Duration** — 5s for quick action / 8s for cinematic / 10s for slow contemplative
3. **Run now or just write the prompt?**

Pick the model yourself unless they name one. Default Veo 3.1.

## Anti-patterns to avoid

- **Multi-beat choreography** — "he walks in, takes off his coat, sits, picks up the glass, sips, looks out the window" → produces motion soup. Pick ONE beat.
- **Combined camera moves** — "pan and tilt and push in" → garbled. ONE move.
- **Conflicting motion language** — "slow languid movement, frantic energy" → pick one tone.
- **Adjective stacking** — "stunning beautiful cinematic 4K HD masterpiece" → cut. Specificity > praise.
- **Asking models with no audio for sound** — Veo, Seedance, Minimax, Wan, Cinematic Studio do NOT generate audio. Use Kling if you need audio.
- **Forgetting duration** — 5s default is short. For storytelling, ask 8s or use Minimax for 10s.
- **Vague subject motion** — "he moves around" → tell the model exactly: "he turns his head from the laptop to the window".
- **Asking for slow-motion globally** — explicitly anchor the slow-mo to a moment ("slow-motion at the moment the cup hits the table, real time elsewhere").

## Default response template

```
**Model:** <model> — <one-line reason>

**Prompt:**
<60–120 word prompt, eight-part blueprint applied>

**Run it:**
```bash
export PATH="$HOME/.npm-global/bin:$PATH"
higgsfield generate create <model> \
  --prompt "<prompt>" \
  --aspect_ratio <ratio> \
  --duration <seconds> \
  [other model-specific flags] \
  --wait --wait-timeout 20m
```

**Alt angles** (optional):
1. <variation 1, one line — different camera move>
2. <variation 2, one line — different motion>
```

## Files in this skill — load on demand

- `references/veo-3-1.md` — Veo 3.1 quirks, params, what works/breaks
- `references/kling-3.md` — Kling v3.0 quirks, audio control, physics strengths
- `references/seedance-2.md` — Seedance 2.0 quirks, genre tags, 21:9
- `references/minimax-hailuo.md` — Hailuo quirks, 10s duration, sub-models
- `references/wan-and-cinematic.md` — Wan 2.7 + Cinematic Studio 3.0 (combined)
- `references/camera-moves.md` — full camera-move vocabulary with phrasing
- `references/motion-vocabulary.md` — subject motion + atmospheric motion library
- `references/model-selection.md` — decision tree for picking a model
- `templates/portrait-character.md` — talking-head, character close-up, persona
- `templates/lifestyle-action.md` — lifestyle b-roll, activity, motion
- `templates/cinematic-narrative.md` — narrative cinema frames
- `templates/product-commercial.md` — product spins, hero shots, commercial
- `templates/image-to-video.md` — animating still images, with model-specific syntax
- `templates/b-roll-transitions.md` — transition shots, mood inserts, cut-aways
- `examples/before-after.md` — vague-to-specific transformations

When the user asks for a portrait clip, load `references/veo-3-1.md` + `templates/portrait-character.md` + `references/camera-moves.md`. Don't load everything every time.
