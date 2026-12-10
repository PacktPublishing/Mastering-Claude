# Lifestyle & Action Templates

Replace `[bracketed]` text. Default to Veo 3.1 unless noted.

## 1. Coffee-shop morning — Kling 3.0 (with audio)

```
A [age] man sits at a window seat in a [city] coffee shop in early morning.
He wears [wardrobe — layered, casual]. He raises a ceramic cup, takes a sip,
sets it down, looks back to the open book in front of him. Static camera,
slight handheld breathing. Soft north-window light. Steam rising from the
cup, dust drifting in the light. Soft espresso machine hum, distant chatter,
gentle indie acoustic playing low, no clear voice.
```

**CLI:** `kling3_0 --aspect_ratio 16:9 --duration 5 --mode pro --sound on`

## 2. Walking-toward-camera hero — Veo 3.1

```
A [age] man, [build], [wardrobe — coat that catches the light], walks directly
toward camera through [setting — rain-slicked street / dust-filled corridor /
crowded plaza / autumn park]. Steady purposeful stride, hands [in pockets /
loose at sides]. Camera tracks backward at his pace, keeping him centered,
slight low angle. Backlit, his face half-shadowed, jacket catching highlights.
[Atmospheric — falling rain / blowing leaves / steam]. Anamorphic lens flare,
muted teal-amber grade, fine 35mm grain. Natural skin texture.
```

**CLI:** `veo3_1 --aspect_ratio 9:16 --duration 8 --quality high`

## 3. Workshop / craftsman b-roll — Wan 2.7

```
A [age] man in a leather apron works at a [workbench / forge / lathe], hands
[doing specific action — hammering, sanding, threading needle]. Sleeves rolled,
forearms tense. Camera slow push in toward the hands, mid-action. Overhead
warm bulb + ambient sawdust haze. Sparks / shavings / dust suspended in the
light. Earthy palette, fine grain. Natural skin texture, calluses, dust on
forearms.
```

**CLI:** `wan2_7 --aspect_ratio 16:9 --duration 5 --resolution 1080p`

## 4. Athletic intensity — Seedance 2.0 (action)

```
A [age] [boxer / runner / climber], [build], mid-action — [specific moment:
fist exiting jab, foot leaving track, hand reaching hold]. Sweat suspended,
breath visible. [Setting — dim gym, pre-dawn track, cliff face]. Camera
tracks tight on the action, slight motion blur on the moving extremity only.
Hard top + rim light, deep shadow in eye sockets. High shutter freeze on
critical frames. Natural skin texture, muscle and vein detail.
```

**CLI:** `seedance_2_0 --aspect_ratio 9:16 --duration 5 --genre action --resolution 1080p`

## 5. Rooftop / city contemplation — Veo 3.1

```
A [age] man stands on a [city] rooftop at [time of day], hands in pockets,
looking out over the skyline. [Wardrobe — coat over layer]. Wind catches his
hair slightly. He takes a slow breath, exhales — fog visible in the cold air.
Slow push in from full to medium shot. [Atmospheric — distant rain / fog
rolling in / last light]. Muted teal-amber grade, fine grain. Natural skin
texture.
```

**CLI:** `veo3_1 --aspect_ratio 16:9 --duration 8 --quality high`

## 6. Driving interior — Kling 3.0

```
A [age] man drives a [vehicle description] at [time of day]. Hands at the
wheel, eyes on the road, occasional glance to the rear-view mirror.
Practicals only: dashboard glow on his jaw, headlights of oncoming cars
streaking past. Camera passenger-seat angle, slight handheld breathing.
Engine hum, faint music on the radio (no voice), occasional indicator
clicking. Cinestill 800T halation, tungsten warmth, cyan from windows.
```

**CLI:** `kling3_0 --aspect_ratio 16:9 --duration 5 --mode pro --sound on`

## 7. Mountain / outdoor — Seedance 2.0 (epic)

```
A [age] man, weathered, beanie, technical shell, stands on a foggy alpine
ridge at golden hour. Pack on his shoulders. He turns his head slowly,
scanning the valley below. Camera tracks alongside him in a slow lateral
move. Wind catching the coat. Warm low sun, fog breaking. 35mm at f/4.
Natural skin texture, eyes squinting against the wind.
```

**CLI:** `seedance_2_0 --aspect_ratio 21:9 --duration 6 --genre epic --resolution 1080p`

## 8. Domestic morning — Veo 3.1

```
A [age] man stands barefoot in a [city] apartment kitchen at sunrise, making
coffee. He wears a [henley / robe / soft tee]. He pours from a kettle into a
mug, steam rising, takes a slow sip, looks toward the window. Static camera,
slight handheld breathing. Soft golden window light catches the steam.
35mm at f/2.8, eye level. Kodak Gold 200 emulation, lifted shadows, warm
nostalgic palette. Natural skin texture.
```

**CLI:** `veo3_1 --aspect_ratio 16:9 --duration 8 --quality high`

## 9. Urban motion / crowded street — Kling 3.0

```
A [age] man crosses a [city] intersection at [time of day], mid-stride,
[wardrobe]. Crowd flows around him, slight motion-blur on them, subject sharp.
Yellow taxi lights and storefront practicals streak through the frame.
Camera tracks alongside him at his pace. Cinestill 800T halation, neon-friendly,
tungsten + cyan. City street ambient, distant horns, footsteps on wet pavement.
```

**CLI:** `kling3_0 --aspect_ratio 9:16 --duration 5 --mode pro --sound on`

## 10. Office / workspace — Cinematic Studio 3.0

```
A [age] man at his [home office / studio], mid-task — typing on a laptop,
sketching in a notebook, on a phone call. He pauses, leans back, looks toward
the window. Slow push in from over-the-shoulder to medium close-up across the
desk. Soft window light from camera left, warm desk lamp fill. Natural skin,
focused expression.
```

**CLI:** `cinematic_studio_3_0 --aspect_ratio 16:9 --duration 5`

---

## Lifestyle pacing

Lifestyle clips work best when the subject motion is **understated and naturalistic** — a sip, a glance, a slow breath. AI models exaggerate motion by default; explicitly call for "slow", "subtle", "naturalistic" to keep it real.
