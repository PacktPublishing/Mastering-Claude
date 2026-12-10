# Before / After Examples

Real transformations from vague brief to ready-to-paste prompt. Use these as worked solutions when training your eye.

---

## Example 1 — Vague to specific portrait

**Brief:** "make me a cool image of a man"

**❌ Naive prompt:**
```
A cool man, professional photo, high quality, 8k.
```
*Why it fails:* No subject anchor, no setting, no lighting, no lens, no style. Adjective-stacked. Both models will give you a generic plastic male face.

**✅ Architect prompt (Nano Banana Pro):**
```
A waist-up portrait of a man in his early 30s, lean athletic build, dark hair
swept back, two-day stubble, strong jawline, deep-set eyes. He wears an
unbuttoned charcoal wool overcoat over a cream cable-knit sweater. Standing on
a foggy stone balcony at blue hour, city lights diffused behind him. Cool
ambient backlight + warm tungsten fill from a window inside, frosted breath
visible. 85mm at f/1.8, eye level, slight low angle, deliberate negative space
camera right. Shot on Arri Alexa, anamorphic, muted teal-and-amber color grade,
fine grain. Natural skin texture, visible pores, individual stubble.
```

**Why it works:**
- Concrete subject anchor (age, build, hair, beard, structural detail)
- Specific wardrobe with fabrics
- Setting with time of day and atmospheric element
- Lighting direction + quality + temperature mix
- Lens, aperture, angle, framing
- Stylistic anchor (Arri + anamorphic + teal-amber + grain)
- Realism cues (skin texture, pores, stubble)

---

## Example 2 — Improving a stylistic prompt

**User prompt:** "vintage style man in suit"

**Architect rewrite (Nano Banana Pro):**
```
A 1970s editorial photograph of a man in his late 30s seated in a brown leather
club chair. He wears a chocolate-brown three-piece corduroy suit with wide
lapels, cream shirt with pointed collar, gold knit tie. Slicked dark hair, full
mustache. Walnut-paneled study behind him, brass desk lamp casting a warm pool
of light, deep shadow in the corners. Soft window light from camera left mixing
with tungsten. 50mm at f/2.8, eye level, slight tilt down, intentional 1970s
framing. Kodak Gold 200, lifted blacks, golden cast, fine grain.
```

**Key moves:** anchored the era (1970s), specified the exact garment vocabulary of that era (corduroy three-piece, wide lapels, knit tie), matched the film stock to the era (Kodak Gold), matched the framing convention (slight tilt, 50mm lens which was the standard portrait lens of the day).

---

## Example 3 — Reference-image edit (Nano Banana strength)

**Brief:** "use this photo of me but make me look like a CEO"

**Architect prompt + CLI:**

```
Same subject as reference, same facial structure and likeness preserved exactly.
Re-style: tailored navy three-piece worsted-wool suit, white French-cuff shirt,
silver tie bar, dark burgundy silk knit tie, polished black cap-toe oxfords,
silver watch on a leather strap. Re-pose: standing in a glass-walled high-rise
corner office at dusk, cityscape behind him, hands clasped at waist, slight
forward lean. Re-light: hard window light from camera left, soft fill bouncing
off marble floor. 85mm at f/2, three-quarter length, eye level. Shot on
Hasselblad, editorial color grade, natural skin texture preserved exactly.
```

```bash
higgsfield generate create nano_banana_2 \
  --prompt "<above>" \
  --input_images ./me.jpg \
  --aspect_ratio 4:5 \
  --resolution 2k \
  --wait --wait-timeout 5m
```

**Why it works:** explicit "preserve likeness" instruction, three discrete edit instructions clearly labeled (Re-style / Re-pose / Re-light), and one lock-in clause ("natural skin texture preserved exactly") to prevent the default smoothing.

---

## Example 4 — Wrong model for the job

**Brief:** "create a magazine cover with the title 'OLYMPUS' and a male athlete on the cover"

**❌ Wrong model: Nano Banana Pro**
*Why it fails:* Nano Banana is weak at long-form text rendering. The title will come out scrambled or partially legible.

**✅ Architect prompt (GPT Image 2):**
```
An editorial magazine cover. Centered hero: a male athlete in his late 20s,
muscular build, wet hair, drops of sweat on his temples, chest bare with a
white singlet strap visible, looking directly at camera with intense composure.
Background: deep gradient from black to dark teal. Bold sans-serif title across
the top reads "OLYMPUS" in condensed all-caps, ivory white. Smaller line at
bottom right reads "ISSUE 47 / VOLUME III / SPRING 2026". Issue barcode in the
lower left. Editorial photography aesthetic, magazine cover composition, glossy
print finish, slight halftone in shadows.
```

```bash
higgsfield generate create gpt_image_2 \
  --prompt "<above>" \
  --aspect_ratio 2:3 \
  --resolution 2k \
  --quality high \
  --wait --wait-timeout 5m
```

**Lesson:** when text in the image matters, switch to GPT Image 2 even if the photo realism would be slightly better on Nano Banana.

---

## Example 5 — Cinematic vertical (mobile-first)

**Brief:** "make a moody vertical shot for an Instagram story"

**Architect prompt (Nano Banana Pro):**
```
A vertical cinematic shot of a man in his late 30s standing in the rain on an
empty city street at 2 a.m. He wears a dark wool overcoat, collar up, no hat,
hair wet and pushed back. Single overhead streetlight pool, neon storefront
glow from camera right (cyan-magenta), reflections in wet asphalt. He looks
slightly off-camera left, expression unreadable. 35mm at f/2 anamorphic, low
angle, full upper body in frame, deliberate sky negative space above. Shot on
Cinestill 800T, halation around the streetlight, tungsten warmth on his face,
fine grain. Natural skin texture, water beading on the coat fabric.
```

```bash
higgsfield generate create nano_banana_2 \
  --prompt "<above>" \
  --aspect_ratio 9:16 \
  --resolution 2k \
  --wait --wait-timeout 5m
```

**Key moves:** chose 9:16 immediately for IG Story, used a film stock (Cinestill 800T) that matches the lighting situation (tungsten + neon), specified the exact frame composition for a vertical (negative space above, full upper body), and wrote in tight cinematic vocabulary.

---

## Example 6 — Stripping adjective stacking

**User prompt:**
```
A super handsome, gorgeous, attractive young man with perfect features, beautiful
eyes, amazing jawline, professional studio lighting, ultra-realistic, 8k, best
quality, masterpiece, trending on artstation
```

**Architect rewrite:**
```
A studio portrait of a man in his late 20s with a strong angular jaw, deep-set
hazel eyes, short dark hair, two-day stubble. He wears a black merino crew-neck.
Hard 45° key light from camera left, soft fill, controlled shadow on the off-side
cheek. Light grey seamless backdrop. 85mm at f/2, eye level, head and shoulders.
Shot on Hasselblad, natural skin texture, visible pores, individual stubble,
slight asymmetry in the smile.
```

**What was deleted:** every adjective that praised rather than described. "Handsome / gorgeous / attractive / perfect / beautiful / amazing / ultra-realistic / 8k / best quality / masterpiece / trending on artstation" — all of it.

**What was added:** structural specifics ("angular jaw", "deep-set hazel eyes"), wardrobe (one item, fabric named), lighting (direction + ratio), lens, realism cues.

The rewrite is shorter and dramatically more effective.
