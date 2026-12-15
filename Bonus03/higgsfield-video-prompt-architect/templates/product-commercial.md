# Product / Commercial Templates

For brand work, e-commerce, and product showcase. Default to Veo 3.1 (likeness preservation) or Seedance 2.0 (1080p clean look).

## 1. Product hero spin — Veo 3.1

```
A [product description — premium watch on a leather strap / fragrance bottle /
sneaker / coffee mug] sits on a [surface — black marble, white concrete, walnut
wood, white seamless]. Camera slow orbit around the product, 360° arc, keeping
it centered. Soft directional studio light from camera right, gentle reflection
on [glass / metal / leather]. [Atmospheric — slight haze, dust suspended, single
drop of water on the surface]. Shallow depth of field, product fully sharp,
background bokeh. Clean color, true product accuracy.
```

**CLI:** `veo3_1 --aspect_ratio 1:1 --duration 8 --quality ultra` *(use Kling/Seedance if 1:1 — Veo doesn't do 1:1; if 1:1 needed, use kling3_0 or seedance_2_0)*

**Corrected for square:**
```bash
higgsfield generate create seedance_2_0 \
  --prompt "<above>" \
  --aspect_ratio 1:1 \
  --duration 6 \
  --genre auto \
  --resolution 1080p \
  --wait --wait-timeout 20m
```

## 2. Subject + product hero — Veo 3.1

```
A [age] man, [features], holds a [product] in his hands. He turns the [product]
slowly, the [reflective surface / fabric / etching] catching the light. He
brings it briefly toward camera, then lowers it. Slow push in from medium to
close-up of his hands and the product. Single hard key from camera left, soft
fill, deep shadow behind. 85mm at f/2.8, eye level, slight three-quarter angle.
Natural skin texture, product accurate.
```

**CLI:** `veo3_1 --aspect_ratio 9:16 --duration 8 --quality ultra`

## 3. Lifestyle product use — Kling 3.0 (with sound)

```
A [age] man in [setting — modern kitchen / minimalist office / urban café]
uses a [product — coffee maker / camera / pen / leather notebook]. He performs
ONE clear action with it [pours coffee / lifts the camera and shoots / opens
the notebook]. Static camera, slight handheld breathing. Soft natural light,
[clean modern color / warm nostalgic palette]. Ambient room sound — [coffee
brewing / pen on paper / shutter click], no voice. Clean accurate product
representation.
```

**CLI:** `kling3_0 --aspect_ratio 9:16 --duration 5 --mode pro --sound on`

## 4. Fashion campaign motion — Seedance 2.0

```
A [age] man, [build], walks slowly forward in [coat / suit / jacket] in
[setting — concrete plaza / marble corridor / dunes]. Camera tracks alongside
him at his pace, slight low angle. [Atmospheric — wind catching the coat,
fabric moving, dust drifting]. [Lighting — overcast diffuse / hard sun + bounce
/ golden hour rim]. Muted desaturated palette with [accent color] in the
wardrobe. Fine grain. Natural skin texture, fabric weave visible.
```

**CLI:** `seedance_2_0 --aspect_ratio 21:9 --duration 6 --genre drama --resolution 1080p`

## 5. Watch / jewelry close-up — Veo 3.1 ultra

```
Macro close-up of a man's [wrist / hand], wearing a [watch / ring]. The
[second hand sweeps across the dial / he turns the ring slowly between
finger and thumb]. Slow push in, ending tight on the [dial / stone].
Soft directional light from camera left, gentle reflection on the
[crystal / metal]. 105mm macro at f/4. Product-accurate, clean color,
no over-saturation.
```

**CLI:** `veo3_1 --aspect_ratio 16:9 --duration 6 --quality ultra`

## 6. Brand promo / persona video — Cinematic Studio 3.0

```
A [age] man, [features], in [wardrobe], stands in [signature setting that
matches brand]. He looks toward camera, brief friendly nod, holds, then
turns and walks away from camera. Slow push in for the first 3 seconds,
hold, then slow pull back as he walks. [Lighting]. Cinematic teal-amber
grade, fine grain. Natural skin texture.
```

**CLI:** `cinematic_studio_3_0 --aspect_ratio 9:16 --duration 5`

## 7. Liquid / texture macro — Kling 3.0 (physics)

```
Macro shot of [liquid pouring into a glass / steam rising from a hot mug /
wax dripping down a candle / fabric falling and settling]. Slow real-time
motion, every droplet / strand / fold visible. Camera holds static, no
movement. Soft directional light from camera [direction], specular highlights
on the surface. Shallow depth of field. Audio: subtle natural sound of the
liquid / steam / wax / fabric.
```

**CLI:** `kling3_0 --aspect_ratio 16:9 --duration 5 --mode pro --sound on`

## 8. E-commerce 360° spin — Seedance 2.0

```
A [product — sneaker / jacket / handbag] floats centered against a clean
[white seamless / pastel gradient] background. Camera full 360° orbit
around the product, smooth and slow, keeping it perfectly centered.
Even soft studio light, no harsh shadows, true product color.
```

**CLI:** `seedance_2_0 --aspect_ratio 1:1 --duration 8 --genre auto --resolution 1080p`

---

## Commercial-specific cautions

- **Real-product accuracy** is harder than aesthetics. AI models will plausibly invent details on a product they "almost know". For exact product fidelity, use image-to-video with the actual product photo as `--input_image` (Veo) or `--medias` (Kling/Seedance/Wan).
- **Logos and text on products** — fragile. Use GPT Image 2 for the still hero shot, then animate it via image-to-video.
- **Color accuracy** for brand work — use `quality: ultra` (Veo) or `resolution: 1080p` (Seedance) and explicitly state "true product color, no over-saturation".
- **Square 1:1 not on Veo** — for IG feed product, use Kling, Seedance, Wan, or Cinematic Studio.
