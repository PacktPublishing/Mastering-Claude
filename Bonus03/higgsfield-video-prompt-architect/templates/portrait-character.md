# Portrait & Character Templates

Replace `[bracketed]` text. 60–120 words. One subject motion + one camera move per clip.

## 1. Cinematic talking head — Veo 3.1

```
A [age] man, [build], [hair], [beard], sits at a [desk / table / bar], looking
just past the camera. He wears [wardrobe — fabric and color]. Slowly turns his
head to camera, makes brief eye contact, then looks down. Slow push in from
medium to medium close-up over the full duration. [Lighting — single warm key
from camera left, soft fill, deep shadow behind]. 50mm at f/2, eye level.
Shot on Arri Alexa, anamorphic, muted teal-amber grade, natural cinematic
motion blur. Natural skin texture, individual stubble visible.
```

**CLI:**
```bash
higgsfield generate create veo3_1 \
  --prompt "<above>" \
  --aspect_ratio 9:16 \
  --duration 8 \
  --quality high \
  --wait --wait-timeout 20m
```

## 2. Brooding contemplation — Kling 3.0 (with sound)

```
A [age] man sits alone in a [bar / car / hotel room] at night, holding a
[whisky / coffee / cigarette]. He stares forward, breathing slowly. Brings
the [object] slowly to his lips, takes a drink/drag, lowers it. Static lock-off,
no camera movement, slight handheld breathing only. Single warm pendant
overhead, deep shadow elsewhere. Soft ambient room tone, faint distant
[traffic / jazz / rain], no voice. Cinestill 800T look, halation around the
overhead light, fine grain.
```

**CLI:**
```bash
higgsfield generate create kling3_0 \
  --prompt "<above>" \
  --aspect_ratio 16:9 \
  --duration 5 \
  --mode pro \
  --sound on \
  --wait --wait-timeout 20m
```

## 3. Hero portrait reveal — Seedance 2.0 (epic)

```
A [age] man stands still, [wardrobe — coat catching light]. Camera slow orbit
around him, 90° arc, keeping him centered as background reveals [setting].
[Atmospheric — wind catching coat, dust drifting, mist]. Late golden hour
backlight rim, his face mostly in shadow except a sliver of warm rim light.
35mm at f/2.8, eye level, anamorphic.
```

**CLI:**
```bash
higgsfield generate create seedance_2_0 \
  --prompt "<above>" \
  --aspect_ratio 21:9 \
  --duration 6 \
  --genre epic \
  --resolution 1080p \
  --wait --wait-timeout 20m
```

## 4. Long contemplative take — Minimax Hailuo (10s)

```
A [age] man sits on a [bench / chair / step] in [setting]. He is completely
still for the first 5 seconds, breathing, looking forward. Around the 5-second
mark he turns his head slowly to camera, makes brief eye contact, then looks
back. Static camera, slight handheld breathing only. [Lighting — soft natural,
single direction]. [Atmospheric — mist drifting, leaves falling, distant
traffic]. Natural skin texture, weathered features.
```

**CLI:**
```bash
higgsfield generate create minimax_hailuo \
  --prompt "<above>" \
  --duration 10 \
  --model minimax-2.3 \
  --resolution 1080 \
  --wait --wait-timeout 30m
```

## 5. LinkedIn-style talking head — Veo 3.1 (subtle, professional)

```
A [age] man, [features], in a [color] [shirt / blazer], sits at a clean
modern desk. He looks directly at camera, faint friendly half-smile, eyes
soft. He nods slightly once, holds. Static camera, slight handheld breathing.
Soft north-window light from camera left, gentle bounce fill from camera
right, no harsh shadow. 50mm at f/4, eye level, head and shoulders.
Clean modern color, natural skin texture preserved.
```

**CLI:** `--aspect_ratio 16:9 --duration 6 --quality high`

## 6. Persona / brand video — Cinematic Studio 3.0

```
A [age] man, [features], [wardrobe], stands in [setting]. He looks toward
camera, [expression], holds for two seconds, then turns to look at [object /
direction]. Slow push in from medium to medium close-up. [Lighting].
Cinematic teal-amber grade, soft falloff, fine grain.
```

**CLI:**
```bash
higgsfield generate create cinematic_studio_3_0 \
  --prompt "<above>" \
  --aspect_ratio 9:16 \
  --duration 5 \
  --wait --wait-timeout 20m
```

## 7. Image-to-video — animate a still portrait — Veo 3.1

```
Same subject as reference image, exact likeness preserved. From this still:
he turns his head slowly from [reference direction] to camera, makes brief
eye contact, half-smiles. Slow push in to medium close-up over the full
duration. Natural cinematic motion blur. Natural skin texture preserved.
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

⚠ **Veo uses `--input_image` (singular).** For Kling, use `--medias`. For Hailuo, use `--input_images`.

---

## Quick-fill checklist

- **Age / build / hair / beard:** see `references/male-archetypes.md` from the image-prompt skill
- **Subject motion:** see `references/motion-vocabulary.md` (head & face, body, hands)
- **Camera move:** see `references/camera-moves.md`
- **Lighting:** static through the shot unless you call a change
