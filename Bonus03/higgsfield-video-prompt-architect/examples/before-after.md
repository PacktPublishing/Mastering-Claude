# Before / After Examples — Video

Worked transformations from vague brief to ready-to-paste video prompt.

---

## Example 1 — Vague to specific portrait clip

**Brief:** "make a vertical video of a man, something cinematic"

**❌ Naive prompt (passed to Veo 3.1):**
```
Cinematic vertical video of a cool man, high quality, 8k, dramatic.
```
*Why it fails:* No subject anchor, no motion, no camera move, no setting, no lighting. Veo will generate a generic plastic-faced man doing something arbitrary.

**✅ Architect prompt (Veo 3.1):**
```
A man in his early 30s, lean athletic build, dark hair swept back, two-day
stubble. He sits at a wooden bar counter holding a glass of whisky, looking
just past the camera. He turns his head slowly toward the lens, makes brief
eye contact, then looks down at the glass. Slow push in from medium to medium
close-up. Single warm tungsten pendant overhead, soft falloff into deep shadow
behind. 35mm at f/2 anamorphic, slight low angle. Cinestill 800T, halation,
warm tones. Natural skin texture, individual stubble visible.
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

**What changed:**
- Subject anchor with structural detail
- ONE clear subject motion (head turn + eye contact + look down)
- ONE clear camera move (slow push in)
- Specific setting and lighting
- Lens, aperture, angle
- Stylistic anchor (Cinestill, warm tones, halation)

---

## Example 2 — Multi-beat → single-beat fix

**User prompt:**
```
A man walks into the bar, sits down, orders a drink, the bartender pours it,
he sips, he looks around, he leaves.
```
*Why it fails:* Six beats in 8 seconds = motion soup. Faces will morph, hands will fail, the bartender may turn into the subject and back.

**Architect rewrite (single beat):**
```
A man in his late 30s sits at a bar, freshly poured whisky in front of him.
He brings the glass slowly to his lips, sips, lowers it, exhales. Static
camera, slight handheld breathing only. Single warm pendant overhead, deep
shadow elsewhere. Cinestill 800T, halation, fine grain.
```

**Plus:** "If the user wants the full sequence, suggest generating SIX clips and editing them together."

---

## Example 3 — Wrong model for audio

**Brief:** "make a 6-second clip of a man walking on wet city streets at night, with footsteps and rain audio"

**❌ Wrong choice: Veo 3.1**
*Why:* Veo doesn't generate audio. Output will be silent.

**✅ Correct: Kling 3.0**
```
A man in his early 30s walks alone on a wet city street at night. Rain falling
steadily, neon signs reflected in puddles. Camera tracks alongside him at his
pace. He keeps his eyes forward, hands in pockets, collar up. Cinestill 800T
halation, cyan-magenta neon wash, tungsten storefronts. Footsteps on wet
pavement, rain falling, distant traffic, no music, no voice.
```

**CLI:**
```bash
higgsfield generate create kling3_0 \
  --prompt "<above>" \
  --aspect_ratio 9:16 \
  --duration 6 \
  --mode pro \
  --sound on \
  --wait --wait-timeout 20m
```

**Lesson:** when the brief mentions audio, switch to Kling. No other Higgsfield video model produces sound.

---

## Example 4 — Image-to-video failure to success

**❌ User's first attempt (Veo with wrong flag):**
```bash
higgsfield generate create veo3_1 \
  --prompt "A man turns his head and looks at me." \
  --medias ./me.jpg \   # WRONG FLAG — Veo wants --input_image
  --duration 8 --wait
```
*Result:* CLI error or silent ignore of reference. Output may be a different person entirely.

**✅ Architect fix:**
```bash
higgsfield generate create veo3_1 \
  --prompt "Same subject as reference image, exact likeness preserved. From this still: he is still for the first 2 seconds, breathing naturally. Then turns his head slowly from his right toward camera, makes brief eye contact, faint half-smile. Slow push in to medium close-up. Natural cinematic motion blur. Skin texture, hair, wardrobe preserved exactly from reference." \
  --input_image ./me.jpg \   # CORRECT for Veo
  --aspect_ratio 9:16 \
  --duration 8 \
  --quality high \
  --wait --wait-timeout 20m
```

**Two fixes:**
1. Correct flag (`--input_image` for Veo, not `--medias`)
2. Preservation anchor at the start of the prompt
3. Specific motion direction (from his right toward camera)

---

## Example 5 — Cinemascope brand promo

**Brief:** "I want a wide cinematic clip for a luxury brand, 21:9, the man walking through the desert, epic feel"

**Architect prompt (Seedance 2.0):**
```
A man in his mid-30s, lean and weathered, walks alone across a windswept salt
flat at golden hour. He wears a long sand-colored linen coat over a dark
henley, technical pants, weathered boots. The coat catches the wind, fabric
snapping behind him. Camera tracks alongside him in a slow lateral move,
keeping him centered. Wide environment dominant, figure positioned slightly
off-center in the cinemascope frame. Late golden sun, atmospheric haze.
Anamorphic lens flare across upper right. Natural skin texture, eyes squinting
against the wind.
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

**Why this model:** Seedance is the only Higgsfield video model with 21:9 cinemascope. The `genre: epic` tag also handles most of the color-grading and pacing direction for free, so the prompt itself can stay relatively short.

---

## Example 6 — Stripping adjective stacking (video edition)

**User prompt:**
```
A super dynamic, ultra-cinematic, beautiful, stunning, professional 8K HD
masterpiece video of a handsome young man doing something amazing with
incredible motion and gorgeous lighting and trending on artstation
```

**Architect rewrite (Veo 3.1):**
```
A man in his late 20s, athletic build, short dark hair, clean-shaven jawline,
in a black merino crew-neck. He stands still, then turns his head slowly to
camera, makes eye contact, holds. Slow push in from medium to close-up. Hard
45° key light from camera left, soft fill, deep shadow behind. 85mm at f/2,
eye level. Muted color, fine grain, natural skin texture.
```

**What was deleted:** every adjective that praised rather than described. "Super / ultra-cinematic / beautiful / stunning / professional / 8K / HD / masterpiece / handsome / amazing / incredible / gorgeous / trending on artstation" — all of it.

**What was added:** structural specifics, ONE motion, ONE camera move, lighting direction, lens, realism cue.

The rewrite is shorter and dramatically more effective. Praise-words don't direct the model — only structural detail does.
