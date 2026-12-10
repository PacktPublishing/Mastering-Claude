# B-Roll & Transition Templates

For course content, YouTube, and edit pacing. Most of these are 5s, fast-render-friendly.

## 1. Mood insert — Wan 2.7

**Use case:** generic atmospheric cutaway between two talking-head shots.

```
[Atmospheric scene — rain on a window, steam from a coffee cup, candle
flickering, sunlight through blinds, leaves falling on pavement]. Static
camera, no subject. Slow real-time motion of the atmospheric element.
Soft directional natural light. Shallow depth of field. Muted naturalistic
palette, fine grain.
```

**CLI:** `wan2_7 --aspect_ratio 16:9 --duration 5 --resolution 1080p`

## 2. Hands at work — Veo 3.1

**Use case:** macro b-roll of hands doing something — typing, writing, cooking, building.

```
Macro shot of a man's hands [doing specific action — typing on a mechanical
keyboard / writing in a notebook / kneading dough / sharpening a chisel].
The action is real-time, mid-task. Slow push in toward the hands, ending
tight on them. Soft window light from camera left, shallow depth of field.
Natural skin texture, calluses visible.
```

**CLI:** `veo3_1 --aspect_ratio 16:9 --duration 6 --quality high`

## 3. Whip-pan transition — Wan 2.7

**Use case:** energetic transition between two cuts. Render two clips, edit them together so the whip-pan masks the cut.

```
A whip pan from camera left to camera right across [setting], heavy motion
blur on the pan, ending on [resting frame — empty desk / cityscape / closed
door]. The pan is fast, the resting frame is brief. Cinematic teal-amber
grade, fine grain.
```

**CLI:** `wan2_7 --aspect_ratio 16:9 --duration 3 --resolution 1080p`

*(Use 3s — whip pans are short by nature.)*

## 4. Light leak / lens artifact transition — Veo 3.1

**Use case:** transition asset — a frame of pure light, flare, or glow to dissolve between cuts.

```
Anamorphic lens flare washes across the frame from camera left to right,
warm orange and teal hues, slight rainbow streak. The flare blooms slowly,
fills the frame, then fades. Pure abstract light, no subject.
```

**CLI:** `veo3_1 --aspect_ratio 16:9 --duration 4 --quality high`

## 5. Establishing shot / wide reveal — Seedance 2.0 (epic)

**Use case:** open a scene with an environmental wide.

```
A wide cinematic shot of [setting — city skyline at golden hour / mountain
ridge in mist / empty plaza at night / interior cathedral]. Camera slow
crane up, revealing the full environment. [Atmospheric — fog rolling, dust,
last light, neon]. Anamorphic, lens flare, muted teal-amber grade.
```

**CLI:** `seedance_2_0 --aspect_ratio 21:9 --duration 6 --genre epic --resolution 1080p`

## 6. Time-of-day insert — Cinematic Studio 3.0

**Use case:** show the passage of time in a scene.

```
[Setting — kitchen window / city skyline / desk by a window]. Slow real-time
shift from [time A] to [time B] over the duration — sunlight angle changes,
shadows move, [external element shifts]. Static camera, no subject. Cinematic
warm-cool palette transition.
```

**CLI:** `cinematic_studio_3_0 --aspect_ratio 16:9 --duration 5`

## 7. Object close-up reveal — Veo 3.1

**Use case:** introduce an object in a narrative — a watch, a key, a letter, a weapon.

```
Macro close-up of [object] resting on [surface]. Camera slow push in, ending
tight on the [object's defining feature — engraving / dial / blade edge].
Soft directional light, specular highlight on the [object]. No subject motion,
no human in frame.
```

**CLI:** `veo3_1 --aspect_ratio 16:9 --duration 6 --quality high`

## 8. Moody atmospheric loop — Kling 3.0

**Use case:** ambient mood asset for an edit. Plays as a 5s loop.

```
[Atmospheric scene — fog drifting through tall trees / smoke curling in a
shaft of light / snow falling on cobblestones / waves rolling on a dark
beach]. Static camera. Pure atmosphere, no subject. Soft ambient sound
matched to the visual — wind / silence with creaks / waves / rain — no
voice.
```

**CLI:** `kling3_0 --aspect_ratio 16:9 --duration 5 --mode pro --sound on`

## 9. Text-friendly clean plate — Cinematic Studio 3.0

**Use case:** background plate where you'll add text/graphics in post.

```
[Simple textured environment — concrete wall with shifting light / glass
window with rain / dark fabric texture / blurred bokeh of city lights at
night]. Static camera, slight motion in the texture only (light shift,
rain drops, bokeh sparkle). Empty frame, intentional negative space center
for text overlay. Muted neutral palette.
```

**CLI:** `cinematic_studio_3_0 --aspect_ratio 9:16 --duration 5`

## 10. Hook / opening clip for social — Veo 3.1

**Use case:** the first 3 seconds of a Reel/TikTok/YT Short — must arrest attention.

```
A [age] man, [features], stares directly at camera, completely still. After
1.5 seconds his eyes shift slightly, then a faint smirk. Static lock-off,
no camera movement. Single hard light from camera left, deep shadow on the
off side. 85mm at f/2, eye level, tight close-up on face. Muted color, fine
grain, natural skin texture.
```

**CLI:** `veo3_1 --aspect_ratio 9:16 --duration 4 --quality ultra`

*(Use `ultra` for hooks — first impression matters, and 4s of ultra is cheaper than 8s of high.)*

---

## B-roll philosophy

In an edit, b-roll exists to **service** the main shot, not to upstage it. Therefore:

- **Underplay motion.** A still scene with one subtle element moving (steam, a flame, mist) reads as cinematic. The same scene with the camera also moving and the subject also moving reads as chaotic.
- **Match the energy of the cut.** A talking-head edit gets calm b-roll. An action edit gets b-roll with hard motion.
- **Match the color palette of the cut.** If your A-roll is teal-amber, generate b-roll in teal-amber. Don't insert vibrant warm clips into a cool edit.

Generate 3–5 candidate b-roll clips for every position in the edit, then pick the one that sits cleanest. AI video b-roll is cheap to generate, expensive to fight.
