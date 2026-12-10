# Camera Moves — Vocabulary

Pick **ONE** primary camera move per clip. Stacking moves is the #1 failure mode in video prompting.

## The 12 essential moves

### 1. Static / locked-off
- **What:** Camera does not move. Subject motion only.
- **Phrase:** "Static lock-off, no camera movement, subject motion only."
- **When:** Talking head close-ups, contemplative shots, when motion is in the subject or environment.

### 2. Slow push in (dolly in)
- **What:** Camera moves toward subject along its sight line.
- **Phrase:** "Slow push in from medium to medium close-up, ending tight on the face."
- **When:** Default cinematic move. Intensifies focus, builds intimacy. Use 70% of the time when in doubt.

### 3. Slow pull back (dolly out)
- **What:** Camera moves away from subject.
- **Phrase:** "Slow pull back, revealing the full environment behind him."
- **When:** Reveal shots, ending shots, going from intimate to epic.

### 4. Tracking / lateral dolly
- **What:** Camera follows alongside a moving subject, parallel.
- **Phrase:** "Tracking shot following alongside him at walking pace."
- **When:** Walks, runs, vehicle interiors, hero entrances.

### 5. Pan
- **What:** Camera pivots horizontally on a fixed point.
- **Phrase:** "Slow pan from left to right across the room."
- **When:** Revealing space, moving from one subject to another. Use sparingly — pans without subject anchor look amateur.

### 6. Tilt
- **What:** Camera pivots vertically on a fixed point.
- **Phrase:** "Slow tilt up from his hands to his face."
- **When:** Body reveals, building reveals. Pairs well with dramatic verticals.

### 7. Crane up / crane down
- **What:** Camera physically moves up or down through space.
- **Phrase:** "Crane up from eye level to high overhead, revealing the cityscape."
- **When:** Epic reveals, transitions from intimate to grand.

### 8. Orbit
- **What:** Camera circles around the subject at fixed distance.
- **Phrase:** "Slow orbit around the subject, 90° arc, keeping him centered."
- **When:** Hero reveal, product showcase, character introduction. Specify angle (90°, 180°, full 360°).

### 9. Handheld
- **What:** Organic, slight unsteady micro-movement.
- **Phrase:** "Handheld camera, slight breathing micro-movement, no large movement."
- **When:** Documentary, intimate, naturalistic. Adds realism to talking heads.

### 10. Whip pan
- **What:** Fast pan, motion-blurred, used as a transition.
- **Phrase:** "Whip pan from left to right across the figure, motion blur on the pan."
- **When:** Transitions between cuts, energetic montage. Don't use as a standalone shot.

### 11. Rack focus
- **What:** Focus shifts between two depths within the frame.
- **Phrase:** "Rack focus from the bottle in the foreground to his face in the background."
- **When:** Narrative reveals, two-element shots where attention needs to shift.

### 12. POV
- **What:** Camera is the subject's eyes.
- **Phrase:** "First-person POV from the man's eyes as he walks down the corridor."
- **When:** Immersion, video games, dream sequences.

---

## Move + speed pairings

Pace matters as much as direction. Always specify:

- **Slow** — cinematic, contemplative (default)
- **Steady** — neutral, naturalistic
- **Brisk** — energetic, commercial
- **Fast** — action, frenetic
- **Static** — no move

Examples:
- "Slow push in" = cinematic intensification
- "Brisk push in" = commercial energy
- "Fast push in" = horror/action jolt

---

## Combining moves — do this rarely

If you absolutely need a combined move, write it as ONE sequenced gesture, not two separate moves:

- ✅ "Crane up while pulling back, revealing the rooftop and the skyline behind."
- ❌ "Crane up. Then pan left. Then push in." (three separate moves → garbled output)

Treat combined moves as advanced. Default to one move per clip.

---

## Common mistake fixes

**Problem:** "The model added camera moves I didn't ask for"
- **Fix:** Add explicit "Static lock-off, no camera movement" in the prompt. Models drift toward motion if you don't anchor stillness.

**Problem:** "The push-in was way too fast and dramatic"
- **Fix:** Add "Slow push in over the full 8 seconds, ending tight on the face" — duration anchor calms the move.

**Problem:** "The orbit looped 720° instead of 90°"
- **Fix:** Always specify arc: "90° arc", "180° half orbit", "full 360°".

**Problem:** "The handheld looked seasick"
- **Fix:** "Slight handheld breathing micro-movement, no large movement." Anchor "micro" and "no large".

---

## Phrase library — paste-ready

- "Static lock-off, no camera movement, subject motion only."
- "Slow push in from medium to medium close-up over the full duration."
- "Slow pull back, revealing the full environment behind him."
- "Tracking shot following alongside him at walking pace, keeping him centered."
- "Slow pan from left to right across the room, revealing the second subject."
- "Slow tilt up from his hands to his face."
- "Crane up from eye level to high overhead, revealing the city below."
- "Slow orbit around the subject, 90° arc, keeping him centered."
- "Handheld camera, slight breathing micro-movement, no large movement."
- "Rack focus from the foreground object to his face in the background."
- "First-person POV from his eyes as he walks forward."
- "Locked-off wide, then slow push in to medium close-up at the 4-second mark." (advanced — sequenced)
