# Cinematic Narrative Templates

Replace `[bracketed]` text. Most use Nano Banana Pro for photographic realism; use GPT Image 2 for surreal/symbolic.

## 1. Mid-film still — Nano Banana Pro

```
A cinematic film still of a [age] man, [features], [pose].
He wears [wardrobe]. [Setting — specific location with narrative
implication, e.g. "an empty hotel corridor at 3 a.m.", "a roadside diner
booth before dawn"]. [Lighting — practicals only / single key /
chiaroscuro]. [Background activity — out of focus, but specific —
a maid pushing a cart, a TV flickering blue light]. 35mm at f/2 anamorphic,
slight Dutch tilt, oval bokeh, lens flare across upper right corner.
Shot on Arri Alexa Mini, muted teal-and-amber grade, fine 35mm grain.
Frame implies a story midway through.
```

**CLI:**
```bash
higgsfield generate create nano_banana_2 \
  --prompt "<above>" \
  --aspect_ratio 21:9 \
  --resolution 2k \
  --wait --wait-timeout 5m
```

## 2. Hero entrance / wide — Nano Banana Pro

```
A wide cinematic shot of a [age] man walking [direction] through
[evocative setting — dust storm, crowd, warehouse corridor, neon street,
abandoned cathedral]. He wears [wardrobe — coat that catches the light].
Backlit, silhouette half-resolved. Atmospheric haze, [smoke / rain / dust /
snow] suspended. 24mm at f/4, eye level low, leading lines toward the
subject. Anamorphic, lens flare, deep teal-amber color grade, soft falloff,
35mm grain. Cinematic widescreen.
```

**CLI:** `--aspect_ratio 21:9` for full cinemascope.

## 3. Two-shot / confrontation — Nano Banana Pro

```
A cinematic two-shot of two men facing each other at [setting].
[Subject A]: [age, wardrobe, posture]. [Subject B]: [age, wardrobe,
posture]. The space between them is the subject. Single overhead
practical, deep shadow under the brows of both. 50mm at f/2.8, eye level,
perfectly centered, anamorphic oval bokeh. Tension implied, neither
speaks first. Shot on Arri Alexa, muted teal-amber, fine grain, natural
skin texture on both.
```

## 4. Symbolic / surreal — GPT Image 2

```
A surreal cinematic frame: a [age] man stands [doing absurd action —
holding a door floating in a field, walking on a ceiling, sitting in a
chair underwater fully dressed]. [Setting]. The image implies [theme —
memory, grief, ambition, doubt, longing]. [Color palette — Wes Anderson
pastel / muted desaturated / monochromatic blue]. Editorial cinema
aesthetic, painterly atmosphere, intentionally constructed, single-frame
storytelling.
```

**CLI:**
```bash
higgsfield generate create gpt_image_2 \
  --prompt "<above>" \
  --aspect_ratio 16:9 \
  --resolution 2k \
  --quality high \
  --wait --wait-timeout 5m
```

## 5. Domestic dread — Nano Banana Pro

```
A cinematic interior frame: a [age] man sits at [a kitchen table / on the
edge of a bed / in a parked car], absolutely still, [holding a glass of
water / hands flat on the table / hands in his lap]. The room is [time of
day, single light source]. [Atmospheric — TV flickering off-frame, faint
sirens distant, kettle whistling]. 50mm at f/2.8, eye level, slight low,
deliberate empty space around the subject. Shot on Arri Alexa, anamorphic,
desaturated palette with one accent color, fine grain. Stillness as tension.
```

## 6. Pre-action stillness — Nano Banana Pro

```
A cinematic close shot of a [age] man, [features], standing very still in
[setting — locker room, alley, hotel room]. He wears [wardrobe relevant
to imminent action]. He is [doing one small ritual — cracking knuckles,
lighting a cigarette, tying laces, checking a watch]. Single hard top
light, deep shadow under the brow, breath barely visible. 85mm at f/2,
eye level, head and shoulders. Shot on Arri Alexa, anamorphic, muted
teal-amber grade, 35mm grain. Coiled energy, the moment before.
```

## 7. Departure / final shot — Nano Banana Pro

```
A cinematic wide of a [age] man walking away from camera into [setting —
desert horizon, fog, crowd, train platform]. He wears [coat, hat, gear].
He carries [object — duffel, briefcase, nothing]. The figure is small in
the frame, environment dominant. [Atmospheric — sunset, blowing dust,
falling snow]. 35mm at f/5.6, slight high angle from behind, leading lines
into the distance. Shot on Arri Alexa, anamorphic, warm-amber sunset grade,
fine grain. Endings.
```

## 8. Nightmare / dream logic — GPT Image 2

```
A surreal cinematic still: a [age] man stands in a [normally familiar
space made strange — a hallway that recedes infinitely, a bedroom with
no ceiling, a forest of doors]. He wears [ordinary clothes]. [Lighting
that doesn't match the space — sourceless glow, light from below, shadow
that points the wrong way]. The image is unsettlingly composed —
symmetrical, centered, too clean. [Color palette — desaturated greens,
icy blues, washed-out warm]. Cinematic painterly aesthetic, Lynchian
sensibility (without naming directly), constructed dream frame.
```

---

## Cinematic vocabulary anchor

To get a "real movie" look on Nano Banana, always include some subset of:

- **Camera body:** "Arri Alexa Mini" / "RED Komodo" / "Sony Venice"
- **Lens character:** "anamorphic" / "vintage spherical" / "Cooke Speed Panchro look"
- **Frame artifact:** "lens flare across upper right" / "oval bokeh" / "subtle film gate weave"
- **Color grade:** "muted teal-amber" / "desaturated except [color]" / "warm tungsten + cool windows"
- **Grain:** "fine 35mm grain" / "16mm grain texture" / "clean digital with film emulation"
- **Aspect ratio:** prefer `21:9` for cinemascope, `16:9` for standard cinema

Without these anchors, even a perfect prompt can come out looking "shot on iPhone".
