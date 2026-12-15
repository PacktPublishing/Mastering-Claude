# Cinematic Narrative Templates

Replace `[bracketed]` text. Most use Veo 3.1 or Seedance 2.0 (for cinemascope).

## 1. Mid-film moment — Veo 3.1

```
A cinematic shot of a [age] man, [features], sitting at [setting — empty
hotel corridor bench / roadside diner booth / parked car on a desert
road] at [time of day]. He is still. After 3 seconds he turns his head
slowly toward camera, makes brief eye contact, then looks back to where
he was looking. Static camera, slight handheld breathing. [Lighting —
practicals only / single key]. [Background activity — TV flickering,
distant figure crossing]. 35mm at f/2 anamorphic, oval bokeh, lens flare
upper right. Muted teal-amber grade, fine 35mm grain. Frame implies a
story midway through.
```

**CLI:** `veo3_1 --aspect_ratio 16:9 --duration 8 --quality high`

## 2. Hero entrance / wide cinemascope — Seedance 2.0

```
A wide cinematic shot of a [age] man walking through [evocative setting —
dust storm / crowd / warehouse corridor / neon street / abandoned cathedral].
He wears [wardrobe — coat that catches the light]. Camera tracks alongside
him in a slow lateral move. Backlit, silhouette half-resolved. Atmospheric
haze, [smoke / rain / dust / snow] suspended. Anamorphic, lens flare, deep
teal-amber color grade.
```

**CLI:** `seedance_2_0 --aspect_ratio 21:9 --duration 6 --genre epic --resolution 1080p`

## 3. Two-shot confrontation — Veo 3.1

```
A cinematic two-shot of two men facing each other at [setting]. [Subject A]:
[age, wardrobe, posture]. [Subject B]: [age, wardrobe, posture]. They are
still, silent. After 3 seconds, [Subject A] tilts his head slightly, [Subject
B] does not move. Static camera, perfectly centered between them. Single
overhead practical, deep shadow under both brows. 50mm at f/2.8 anamorphic,
oval bokeh. Muted teal-amber, fine grain. Tension implied, neither speaks first.
```

**CLI:** `veo3_1 --aspect_ratio 16:9 --duration 8 --quality high`

## 4. Domestic dread — Veo 3.1

```
A cinematic interior frame: a [age] man sits at [a kitchen table / on the edge
of a bed / in a parked car], absolutely still. Hands [flat on the table / in
his lap / at the wheel]. After 3 seconds, [tiny action — he blinks slowly /
glances off-camera / a single finger taps once]. Static camera, slight handheld
breathing. [Lighting — single source, deep shadow]. [Atmospheric — TV flicker
off-frame / sirens distant / kettle whistling distantly]. Anamorphic, desaturated
palette with one accent color. Stillness as tension.
```

**CLI:** `veo3_1 --aspect_ratio 16:9 --duration 8 --quality high`

## 5. Pre-action stillness — Seedance 2.0 (drama)

```
A [age] man stands very still in [setting — locker room, alley, hotel room].
He wears [wardrobe relevant to imminent action]. He performs ONE small ritual
— [cracks his knuckles / lights a cigarette / ties his laces / checks his
watch]. Camera slow push in from medium to medium close-up. Single hard top
light, deep shadow under brows, breath barely visible. Muted teal-amber grade,
35mm grain. Coiled energy, the moment before.
```

**CLI:** `seedance_2_0 --aspect_ratio 16:9 --duration 6 --genre drama --resolution 1080p`

## 6. Departure / final shot — Seedance 2.0 (epic)

```
A cinematic wide of a [age] man walking away from camera into [setting —
desert horizon, fog, crowd, train platform]. He carries [object — duffel,
briefcase, nothing]. Figure small in the frame, environment dominant.
[Atmospheric — sunset, blowing dust, falling snow]. Camera slow pull back
as he walks forward, increasing the distance dramatically. Shot on Arri
Alexa, anamorphic, warm-amber sunset grade, fine grain.
```

**CLI:** `seedance_2_0 --aspect_ratio 21:9 --duration 8 --genre epic --resolution 1080p`

## 7. Noir interior — Seedance 2.0 (noir)

```
A cinematic noir frame: a [age] man sits at a desk, [wardrobe — fedora low,
loose tie, white shirt sleeves]. Hard slats of shadow from venetian blinds
cut horizontally across his face. He lights a cigarette, smoke curling up,
the match's flame briefly illuminating his eyes. Static camera, no movement.
Black-and-white or near-mono, deep shadow, blown-out highlights through the
blinds.
```

**CLI:** `seedance_2_0 --aspect_ratio 16:9 --duration 6 --genre noir --resolution 1080p`

## 8. Horror unease — Seedance 2.0 (horror)

```
A [age] man stands in [unsettlingly normal setting made strange — a hallway
that recedes / an empty bedroom / a kitchen at 4 a.m.]. He is perfectly still,
facing slightly away from camera. After 3 seconds, his head turns 90° toward
camera with no other body movement. Static camera, no movement. Cool desaturated
palette, deep blacks, faint background motion (curtain stirring, light flicker).
Slow lingering pacing.
```

**CLI:** `seedance_2_0 --aspect_ratio 16:9 --duration 6 --genre horror --resolution 1080p`

---

## Cinematic anchor phrases

To get a "real movie" feel on Veo or Seedance, always include some subset of:

- **Camera body / lens character:** "Arri Alexa anamorphic" / "vintage spherical" / "RED Komodo"
- **Frame artifact:** "lens flare across upper right" / "oval bokeh" / "subtle film weave"
- **Color grade:** "muted teal-amber" / "desaturated except [color]" / "warm tungsten + cool windows"
- **Grain:** "fine 35mm grain" / "16mm grain texture"
- **Aspect ratio:** prefer `21:9` for cinemascope, `16:9` for standard cinema, `9:16` for mobile cinema

For Seedance, the **`genre` tag** does most of the grading work for free — pick the right genre and remove the redundant grade descriptors from the prompt.

## Pace anchor

Always end the prompt with a pacing line:

- "Slow lingering pacing." (drama, horror)
- "Brisk purposeful pacing." (action, commercial)
- "Languid, meditative." (contemplative)
- "Frozen tableau, motion only at the [Nth] second." (suspense)

Without it, models default to a generic "medium pace" which often feels neither cinematic nor energetic.
