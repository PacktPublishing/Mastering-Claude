# Image-to-Video Templates

Animating still images is where Higgsfield video models earn their keep — especially for character consistency. This template is the most important one in the skill.

## CRITICAL: parameter name differs by model

| Model | Flag | Type |
|-------|------|------|
| `veo3_1` | `--input_image` | **singular** |
| `veo3_1_lite`, `kling3_0`, `seedance_2_0`, `wan2_7`, `cinematic_studio_3_0` | `--medias` | array (pass file path) |
| `minimax_hailuo` | `--input_images` | array (note plural) |

Get this wrong → CLI error or silent ignore.

---

## Universal opener

Every image-to-video prompt should start with a preservation anchor:

> "Same subject as reference image, exact likeness preserved. From this still: [motion description]."

Without this anchor, the model treats the image as loose inspiration and likeness drifts.

---

## 1. Animate a portrait — Veo 3.1

**Use case:** still portrait, want to add subtle life — breathing, eye contact, slight head turn.

```
Same subject as reference image, exact likeness preserved. From this still:
he is still for the first 2 seconds, breathing naturally. Then turns his head
slowly from [direction] to camera, makes brief eye contact, faint half-smile.
Slow push in to medium close-up. Natural cinematic motion blur. Skin texture,
hair, wardrobe preserved exactly from reference.
```

**CLI:**
```bash
higgsfield generate create veo3_1 \
  --prompt "<above>" \
  --input_image ./portrait.jpg \
  --aspect_ratio 9:16 \
  --duration 8 \
  --quality high \
  --wait --wait-timeout 20m
```

## 2. Add atmospheric motion to a still — Kling 3.0 (with sound)

**Use case:** still scene, want environment to come alive — mist, smoke, candle flicker, water.

```
Same subject and composition as reference, exact preservation. From this still:
mist drifts horizontally across the frame, candle flame on the table flickers
gently, slight wind catches the curtain. Subject remains still, only breathing.
Static camera, no movement. Soft ambient room tone, faint candle crackle, no
voice.
```

**CLI:**
```bash
higgsfield generate create kling3_0 \
  --prompt "<above>" \
  --medias ./scene.jpg \
  --aspect_ratio 16:9 \
  --duration 5 \
  --mode pro \
  --sound on \
  --wait --wait-timeout 20m
```

## 3. Camera move on a still — Veo 3.1

**Use case:** still landscape or scene, want a cinematic camera move added.

```
Same scene as reference image, exact preservation of all elements. From this
still: slow push in toward [specific element in the image — the figure / the
window / the lit doorway], ending tight on it. No subject motion, only the
camera move. Natural cinematic motion blur during the push.
```

**CLI:** `veo3_1 --input_image ./scene.jpg --aspect_ratio 16:9 --duration 8 --quality high`

## 4. Walking out of a still — Seedance 2.0

**Use case:** still showing a figure, want them to walk forward / exit / arrive.

```
Same subject as reference, exact likeness preserved. From this still: he begins
to walk slowly forward toward camera, [hands in pockets / loose at sides], coat
catching the wind. Camera tracks backward at his pace, keeping him centered.
[Lighting and atmosphere preserved from reference]. Anamorphic lens flare,
muted teal-amber grade.
```

**CLI:** `seedance_2_0 --medias ./still.jpg --aspect_ratio 21:9 --duration 6 --genre epic --resolution 1080p`

## 5. Long contemplative animation — Minimax Hailuo (10s)

**Use case:** still portrait, want a long meditative beat with subtle motion.

```
Same subject as reference, exact likeness preserved. From this still: he is
still for the first 5 seconds, breathing slowly, eyes [direction]. Around the
5-second mark he turns his head slowly to camera, makes brief eye contact,
then looks back. Static camera, slight handheld breathing only. Skin texture,
hair, wardrobe preserved exactly.
```

**CLI:**
```bash
higgsfield generate create minimax_hailuo \
  --prompt "<above>" \
  --input_images ./portrait.jpg \
  --duration 10 \
  --model minimax-2.3 \
  --resolution 1080 \
  --wait --wait-timeout 30m
```

⚠ Note `--input_images` (plural). Hailuo is the outlier.

## 6. Re-light a still — Veo 3.1

**Use case:** preserve subject/composition but change the lighting via motion.

```
Same subject and composition as reference, exact preservation. From this still:
the lighting changes during the clip — [a passing car's headlights sweep across
his face from camera left to right / candle flame brightens then dims / sun
breaks through clouds, light intensifies]. Subject remains still, only blinks
once during the light change. Static camera.
```

**CLI:** `veo3_1 --input_image ./portrait.jpg --aspect_ratio 16:9 --duration 6 --quality high`

## 7. Multi-shot character consistency

For a sequence (multiple clips of the same character), use the **same reference image** across multiple generations:

```bash
# Clip A
higgsfield generate create veo3_1 \
  --prompt "Same subject as reference. He turns from window to camera." \
  --input_image ./hero.jpg \
  --aspect_ratio 16:9 --duration 6 --quality high \
  --wait

# Clip B (same reference)
higgsfield generate create veo3_1 \
  --prompt "Same subject as reference. He stands and walks away from camera." \
  --input_image ./hero.jpg \
  --aspect_ratio 16:9 --duration 6 --quality high \
  --wait

# Edit clips A and B together in post — character likeness holds across both.
```

This is the cleanest way to build multi-shot sequences with the same character on Higgsfield.

---

## Tips for image-to-video success

1. **Use a high-quality reference image.** Garbage in, garbage out.
2. **Anchor preservation.** Always start the prompt with "Same subject as reference, exact likeness preserved."
3. **One small motion is better than several large ones.** A still portrait + slight head turn beats a still portrait + walking + drinking + turning.
4. **Match camera move to the still's framing.** If the reference is a tight close-up, push-ins or pull-backs work; lateral tracking will warp the subject.
5. **Don't ask the model to drastically change the lighting** unless you're explicitly using a re-light prompt — it confuses the model on what to preserve.
6. **For Veo, the singular `--input_image`** flag is mandatory and unique. Don't paste a Kling command and just swap the model name.
