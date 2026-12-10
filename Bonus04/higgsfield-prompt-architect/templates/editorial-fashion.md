# Editorial Fashion Templates

Replace `[bracketed]` text. All prompts default to Nano Banana Pro unless noted.

## 1. Full-length fashion campaign — Nano Banana Pro

```
A full-length editorial fashion photograph of a [age] man, [build], standing
[pose — slight contrapposto / hands in pockets / arms loose / one hand on hip].
He wears [wardrobe — full head-to-toe with fabrics — coat, layer, trousers,
shoes]. [Setting — concrete plaza / marble lobby / dunes / gravel road / glass
corridor]. [Lighting — hard sun + bounce / overcast diffuse / golden hour rim].
35mm at f/4, low angle, full body in frame, deliberate negative space above.
Shot on Mamiya RZ67 medium format, Kodak Portra 400, fine grain, muted
desaturated palette with [accent color] highlights. Natural skin texture.
```

**CLI:**
```bash
higgsfield generate create nano_banana_2 \
  --prompt "<above>" \
  --aspect_ratio 2:3 \
  --resolution 2k \
  --wait --wait-timeout 5m
```

## 2. Detail / accessory shot

```
A tight detail shot of a man's [hands / wrist / chest / lapel / collar],
showing [wardrobe element — watch, ring, lapel pin, tie knot, cufflink].
The fabric is [texture — brushed wool, raw silk, oxford cotton], [condition].
[Background — out-of-focus, contextual]. 105mm macro at f/4, soft window
light from camera [direction], shallow depth of field — only the focus
element sharp. Shot on Hasselblad, fine-art commercial finish.
```

## 3. Editorial duo / group

```
An editorial group photograph of [number] men of varying [ages / builds],
arranged in a [composition — staggered line, triangular grouping, scattered
candid]. They wear coordinated but distinct outfits in a [palette] palette.
[Setting]. [Lighting]. 50mm at f/4, waist-up, deliberate empty space [direction].
Editorial fashion campaign aesthetic, Kodak Portra 400, natural skin texture
on each subject, individual character preserved.
```

## 4. Conceptual fashion poster — GPT Image 2

```
A conceptual fashion poster featuring a [age] man in [striking wardrobe].
[Symbolic object] in the foreground. [Color palette] palette, flat design
sensibility, intentional negative space. Bold serif title reads "[TITLE]"
across the top, set in condensed all-caps. Smaller line at bottom reads
"[BRAND] — [SEASON]". Editorial poster, magazine cover style, intentionally
graphic, slight halftone print texture.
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

## 5. Tailoring / suit campaign — Nano Banana Pro

```
A waist-up editorial of a [age] man in a [color] [single/double-breasted]
[wool/linen/silk] suit, [shirt color] shirt, [tie / open collar]. He stands
in front of [wall texture — marble, raw concrete, paneled wood]. One hand
adjusts the lapel; the other rests at his side. Hard side light from camera
[direction] picks out the fabric weave, soft bounce fill. 85mm at f/2.8,
slight three-quarter angle. Shot on Hasselblad, Kodak Portra 400, fine
grain. Natural skin texture, fabric weave visible.
```

## 6. Streetwear / casual campaign — Nano Banana Pro

```
A full-length streetwear campaign image of a [age] man, [build], in
[wardrobe — oversized hoodie, cargo trousers, technical sneakers, beanie,
crossbody bag]. Standing on [setting — wet asphalt at night, concrete
skate plaza, neon-lit underpass]. [Practical lighting — neon signage, single
overhead streetlight]. 35mm at f/2.8, slight low angle, full body. Cinestill
800T, halation around highlights, cyan-magenta wash. Natural skin, fabric
folds visible.
```

## 7. Watch / jewelry hero — Nano Banana Pro

```
A close-up of a man's [wrist / hand], wearing a [watch description —
brand-style, dial color, strap material] / [ring / bracelet]. The hand
rests on [surface — leather desk pad, raw concrete, white linen]. Soft
window light from camera [direction], gentle reflection on the crystal.
105mm macro at f/5.6, focus on the [dial/stone/strap], shallow falloff.
Shot on Hasselblad, commercial product editorial, true colors, fine texture.
```

## 8. Layered editorial (autumn/winter) — Nano Banana Pro

```
A waist-up editorial of a [age] man in layered cold-weather wardrobe:
[overcoat color and fabric] over [knit color and weight] over [shirt
color and collar style], [scarf wrap / no scarf]. Hands in pockets, slight
turn of the shoulders. [Setting — cobblestone street, autumn park, mountain
village]. Overcast diffuse light, faint mist in the air. 85mm at f/2.8,
eye level, slight off-center composition. Shot on Mamiya RZ67, Kodak Portra
400, muted earth-tone palette, fine grain.
```

---

## Wardrobe specificity ladder

Rough → Specific → Editorial:

- **Rough:** "nice suit"
- **Specific:** "navy three-piece wool suit"
- **Editorial:** "tailored navy three-piece in worsted wool with peak lapels, white twill shirt with French cuffs, silver tie bar, dark burgundy silk knit tie, cap-toe oxfords"

Always aim for the editorial level. Specificity is the difference between a stock-photo look and a campaign look.
