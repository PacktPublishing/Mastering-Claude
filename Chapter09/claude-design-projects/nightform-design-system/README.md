# Nightform Design System

## Overview

Nightform is a sleep recovery system for serious amateur athletes. It sells the **Nightform Band** — a thin titanium-and-fabric wristband — paired with the **Nightform Protocol**, a monthly subscription delivering a single daily recovery score and one actionable decision each morning.

The company's entire product philosophy is **editorial restraint**: one score, one sentence, one choice. The app cannot grow. Engineering effort goes into the accuracy of the underlying recovery model, not into adding surfaces.

**Core products:**
- **Nightform Band** — $349 one-time. Titanium clasp, fabric strap (Obsidian, Bone, Slate). Basalt charging dock. No screen, no light, no notification.
- **Nightform Protocol** — $29/month or $290/year. Daily recovery score, morning decision, weekly written report, Nightform Index access.

**Target customer:** Maya Chen, 34, SF. Serious amateur athlete (Hyrox). Left Whoop (too anxious), left Oura (too vague), kept Apple Watch for pace/messages. Wants the one decision — go hard or don't — without 15 wellness scores and a community feed.

**Sources provided:**
- `uploads/brand-concept (1).md` — full brand concept spec (core reference for all guidelines)
- `uploads/nightform-wordmark.png` — wordmark only
- `uploads/nightform-icon.png` — crescent moon icon mark
- `uploads/nightform-logo.png` — full lockup (icon + wordmark)

No Figma links or codebase were provided. This design system is built from the brand concept doc and provided visual assets.

---

## CONTENT FUNDAMENTALS

### Voice
Nightform writes like a good coach: direct, confident, no hedging. It never encourages, never motivates, never nudges. It reports what is true and leaves the decision to the athlete.

### Tone
- **Cold, not warm.** This is a precision instrument, not a wellness app.
- **Certain, not tentative.** "Your body isn't ready." Not "You might want to consider resting."
- **Brief, not explanatory.** One sentence. No elaboration unless asked.
- **Respectful, not paternalistic.** Trusts the athlete's judgment. Never badges, streaks, or challenges.

### Person
- Addresses the user directly: **you**, not *we want you to*
- App copy is second-person, declarative
- Marketing copy uses first-person plural sparingly ("We make one band, one app, one number.")

### Casing
- Brand name is **lowercase always**: `nightform` (never Nightform in UI)
- Headlines and product names: sentence case
- App action targets: **ALL CAPS, spaced** — `TRAIN HARD`, `MODERATE`, `REST`
- No title case in body copy

### Emoji
- **Never used.** Nightform uses no emoji, ever.

### Specific examples
> *"Recovery, precisely measured."* — tagline
> *"Wake up, look once, know what to do."* — brand promise
> *"The quietest tool you'll train with."* — secondary tagline
> *"Recovery is not an activity. It is the absence of activity, measured well."* — manifesto
> *"One number. The right one."* — tertiary tagline
> *"Your HRV was lower than your 28-day average. Rest today."* — sample morning sentence
> *"TRAIN HARD"* / *"MODERATE"* / *"REST"* — morning decision tap targets

### What Nightform never says
- No "streak", "badge", "challenge", "community"
- No "Congratulations!", "You crushed it!", "Keep it up!"
- No wellness language: "mindfulness", "breathwork", "holistic"
- No uncertainty hedges: "might", "consider", "perhaps"
- No feature names: the app has no named features, only the score

---

## VISUAL FOUNDATIONS

### Color
- **Midnight** `#0A0E1A` — The world. Background of everything: app, website, packaging, band.
- **Halo** `#8FAFC8` — Cold steel-blue. The single accent. Appears on the daily recovery number and nowhere else of consequence.
- **Moonlight** `#EDE8DC` — Warm paper cream. Used only for primary CTA buttons and pull quotes. The human warmth against the cold dark.
- **Smoke** `#E4E0D8` — Near-white for primary text on Midnight.
- **Ash** `rgba(228,224,216,0.55)` — Secondary text.
- **Ember** `rgba(228,224,216,0.3)` — Tertiary/disabled text.
- **Fog** `#141824` — Slightly elevated surface (cards, drawers).
- **Mist** `#1E2438` — More elevated surface.
- **Hairline** `rgba(228,224,216,0.10)` — All border colors (0.5px).

Semantic (never use success/error/warning):
- **Recovered** `#8FAFC8` — Same as Halo. High recovery (70–100).
- **Caution** `#C4A250` — Warm amber. Mid recovery (40–69).
- **Strain** `#A85550` — Muted red. Low recovery (0–39).

### Typography
- **Fraunces Light (weight 300)** — Headlines, recovery number, pull quotes. Source: Google Fonts.
- **Söhne** — UI prose body copy, labels, descriptions. *Not on Google Fonts — Klim Foundry commercial font. Substituted with DM Sans for this design system; replace font files for production use.*
- **JetBrains Mono** — Every number except the recovery score. Data labels in caps. Source: Google Fonts.

Type scale:
- Display / Recovery number: Fraunces 300, 144px, tracking -0.03em
- H1: Fraunces 300, 48px, tracking -0.02em
- H2: Fraunces 300, 32px, tracking -0.01em
- H3: Fraunces 300, 24px
- Body: DM Sans 400, 17px, line-height 1.6
- Caption: DM Sans 400, 13px, Ash color
- Label: JetBrains Mono 400, 11px, ALL CAPS, letter-spacing 0.1em
- Number: JetBrains Mono 400, size varies by context

### Backgrounds & Surfaces
- Full-bleed Midnight. No gradients as decoration.
- Surfaces (cards, panels) are `#141824` — a barely-visible step up from Midnight.
- No background images, no textures, no illustrations on UI surfaces.
- The morning screen is pure Midnight — nothing competes with the recovery number.

### Borders
- **0.5px hairline everywhere.** This is non-negotiable.
- `border: 0.5px solid rgba(228,224,216,0.10)` is the only border.
- No colored borders, no accent borders, no thick borders.

### Shadows
- **No drop shadows under any circumstance.** Not even subtle ones.
- Elevation is communicated through color stepping (Midnight → Fog → Mist) and hairline borders, never shadow.

### Corner Radii
- App UI components: `6px` max. Most elements are `4px` or `0px`.
- The morning screen tap targets (TRAIN HARD / MODERATE / REST): `0px` — they feel like physical engravings, not buttons.
- Pill/capsule shapes are never used.

### Animation
- Minimal and purposeful. No bounces, no spring physics, no attention-seeking motion.
- Fade: `opacity`, `200ms`, `ease-out`.
- Slide-in (drawers/expansion): `transform: translateY`, `300ms`, `cubic-bezier(0.4, 0, 0.2, 1)`.
- The recovery number "breathes in" on morning load: a single fade from 0→1 over `600ms`.
- No looping animations. No pulsing. No skeleton loaders with shimmer.

### Hover / Press States
- Hover: `opacity: 0.75` on interactive elements. No background color changes.
- Press/Active: `opacity: 0.55`. No scaling, no color flash.
- No hover states on the morning screen's three tap targets — they are instant, no anticipation.

### Imagery
- When photography is used (marketing): cool-toned, underexposed, grain present. Early morning light. Athletes alone, not in groups. No smiling-at-camera shots.
- No stock art. No illustrations. No icons used decoratively.
- Color grade: desaturated, cold, slight blue cast. Never warm golden-hour tones.

### Iconography
- See ICONOGRAPHY section below.

### Layout
- Generous white space. Breathing room is the point.
- Morning screen: everything centered, nothing fixed at top or bottom except the three tap targets.
- The recovery number is the only hero element — it is never competing with anything.
- Marketing: single column, left-aligned text, maximum 640px prose width.

---

## ICONOGRAPHY

Nightform's approach to iconography is: **almost none**.

- The brand icon is the **crescent moon inside a hairline circle** (see `assets/nightform-icon.png`). This is used as the app icon and in the logo lockup.
- In the app UI, icons are used only in the expanded data view and settings — sparingly, as orientation aids, not decoration.
- No icon font is bundled. No Heroicons, Lucide, or similar system is used.
- If icons are needed (e.g., for data type labels in expanded view), use SVG inline strokes at 1px weight, monotone, in Ash (`rgba(228,224,216,0.55)`).
- **Emoji are never used.**
- **Unicode characters as icons are never used.**

Assets in `assets/`:
- `nightform-wordmark.png` — wordmark only, Midnight background
- `nightform-icon.png` — crescent moon icon, Midnight background
- `nightform-logo.png` — full lockup (icon + wordmark), Midnight background

---

## FILE INDEX

```
/
├── README.md                        ← This file
├── SKILL.md                         ← Agent skill descriptor
├── colors_and_type.css              ← CSS custom properties for all tokens
├── assets/
│   ├── nightform-wordmark.png
│   ├── nightform-icon.png
│   └── nightform-logo.png
├── preview/                         ← Design system card previews
│   ├── colors-core.html
│   ├── colors-surfaces.html
│   ├── colors-semantic.html
│   ├── type-display.html
│   ├── type-body.html
│   ├── type-mono.html
│   ├── type-scale.html
│   ├── spacing-tokens.html
│   ├── spacing-borders.html
│   ├── spacing-radii.html
│   ├── brand-logo.html
│   ├── brand-icon.html
│   ├── comp-recovery-score.html
│   ├── comp-morning-buttons.html
│   ├── comp-data-rows.html
│   ├── comp-weekly-report.html
│   └── comp-nightform-index.html
└── ui_kits/
    └── app/
        ├── README.md
        ├── index.html               ← Interactive app prototype
        ├── MorningScreen.jsx
        ├── ExpandedData.jsx
        ├── WeeklyReport.jsx
        └── NightformIndex.jsx
```
