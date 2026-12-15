# Portrait & Headshot Templates

Replace `[bracketed]` text. Apply the seven-part blueprint and tighten to 60–120 words.

## 1. Studio editorial portrait — Nano Banana Pro

```
A close-up portrait of a [age] man with [hair description] and [beard description],
looking [direction] with a [expression] expression. He wears [wardrobe — fabric
and color]. Shot on a seamless [color] paper backdrop. Hard 45° key light from
camera [left/right], soft fill, controlled shadow on the off-side cheek.
85mm portrait lens at f/1.8, eye level, head and shoulders framing.
Natural skin texture, visible pores, fine facial hair, slight asymmetry.
Shot on Hasselblad, color-graded for editorial, fine grain.
```

**CLI:**
```bash
higgsfield generate create nano_banana_2 \
  --prompt "<above>" \
  --aspect_ratio 4:5 \
  --resolution 2k \
  --wait --wait-timeout 5m
```

## 2. Cinematic environmental portrait — Nano Banana Pro

```
A waist-up portrait of a [age] man, [build], [hair], [beard].
He wears [wardrobe], [condition — slightly worn, freshly pressed].
[Setting — interior/exterior, time of day, atmospheric element].
[Lighting setup — direction + quality]. 85mm at f/2, eye level,
slight off-center composition with negative space camera [left/right].
Shot on Arri Alexa, anamorphic, muted teal-and-amber color grade,
fine grain. Natural skin texture, visible pores, individual stubble.
```

**CLI:**
```bash
higgsfield generate create nano_banana_2 \
  --prompt "<above>" \
  --aspect_ratio 2:3 \
  --resolution 2k \
  --wait --wait-timeout 5m
```

## 3. Stylized poster / magazine cover — GPT Image 2

```
Editorial magazine cover featuring a [age] man with [features].
He wears [wardrobe]. Centered composition, looking directly at camera.
[Color palette description] palette — [accent colors].
Bold sans-serif title at the top reads "[TITLE]".
Issue line at the bottom reads "[SUBTITLE — month, year, issue number]".
Editorial photography aesthetic, magazine spread, glossy print finish,
slight halftone texture in shadows.
```

**CLI:**
```bash
higgsfield generate create gpt_image_2 \
  --prompt "<above>" \
  --aspect_ratio 2:3 \
  --resolution 2k \
  --quality high \
  --wait --wait-timeout 5m
```

## 4. Black-and-white documentary portrait — Nano Banana Pro

```
A close-up black-and-white portrait of a [age] man, [features].
[Expression] expression, [direction] gaze. Hard side light from camera
[direction], deep shadow on the off side, no fill — full chiaroscuro.
85mm at f/2, eye level. Shot on Ilford HP5 pushed one stop, visible
grain, high contrast, natural skin texture, every pore and stubble
visible. No color, fine art monochrome, deep blacks, retained highlight detail.
```

## 5. LinkedIn / professional headshot — Nano Banana Pro

```
A clean professional headshot of a [age] man with [features].
He wears a [color] [shirt/blazer/turtleneck] over a [under-layer if any].
Soft north-window light from camera [direction], gentle fill, no harsh shadow.
50mm at f/4, eye level, head and shoulders, neutral grey background
slightly out of focus. Open friendly expression, faint smile, looking
directly at camera. Shot on Canon R5, clean digital, color-accurate,
natural skin texture preserved.
```

## 6. Beauty / cosmetic close-up — Nano Banana Pro

```
A tight beauty close-up of a [age] man's face, eyes [direction] of camera.
Skin polished but real — visible pores, fine hair, faint sheen on cheekbones.
Symmetrical butterfly light from above and slightly forward, subtle bounce
from below to fill the chin. White seamless backdrop. 105mm at f/4, eye
level, frame from forehead to collarbone. Shot on Hasselblad, beauty editorial,
clean retouch sensibility — every imperfection retained, just lit beautifully.
```

## 7. Profile / sculptural — Nano Banana Pro

```
A sharp profile portrait of a [age] man, head turned 90° to camera right,
chin slightly lifted. He wears a [garment with a strong collar — turtleneck,
mock neck, blazer]. Hard rim light from behind tracing the line of the jaw,
nose, and brow. Black background, full chiaroscuro. 85mm at f/2.8, eye level.
Shot on Mamiya RZ67, Kodak Tri-X B&W, fine grain, sculptural classical aesthetic.
```

---

## Quick-fill checklist (replace bracketed terms)

- **Age:** late 20s / early 30s / mid 40s / 50s / weathered 60s
- **Build:** lean / athletic / muscular / broad-shouldered / heavy-set / slim
- **Hair:** close-cropped / tousled medium length / slicked back / shoulder-length / shaved / salt-and-pepper / curly fade
- **Beard:** clean-shaven / two-day stubble / short groomed beard / full beard / goatee / handlebar mustache
- **Expression:** neutral / faint smile / brooding / amused / serious / contemplative / mid-laugh
- **Wardrobe:** see `references/male-archetypes.md`
- **Lighting:** see `references/lighting.md`
- **Lens / aperture:** see `references/lens-camera.md`
