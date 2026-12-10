# Design System — AI News Infographic Series

All values below are mandatory. Never substitute colors, change font sizes outside the allowed ranges, or break the grid rules.

---

## Canvas

| Property | Value |
|----------|-------|
| Width | 1280px |
| Height | 720px |
| Aspect ratio | 16:9 |
| Display | block; position: relative; overflow: hidden |

---

## Color Palette

| Token | Hex | Role |
|-------|-----|------|
| `bg-primary` | `#0A0E1A` | Main canvas background |
| `bg-panel` | `#0F1628` | Panel / section backgrounds |
| `bg-card` | `#111827` | Card backgrounds |
| `accent-cyan` | `#00D4FF` | Primary accent — headlines, key metrics, icons |
| `accent-violet` | `#7B61FF` | Secondary accent — gradient end, step circles |
| `accent-green` | `#00FF94` | Tertiary accent — use sparingly (up-arrows, highlights) |
| `text-primary` | `#FFFFFF` | Main body text, headlines |
| `text-secondary` | `#CBD5E1` | Supporting body copy |
| `text-muted` | `#8892A4` | Captions, metadata, muted labels |
| `divider` | `#1E2A3A` | Borders, dividers, card outlines |

**Usage rules:**
- Never use colors outside this palette
- `accent-green` is reserved for up-trend arrows and one-off highlights — never use as a primary color
- Text must always pass 4.5:1 contrast ratio against its background

---

## Gradient Definitions

```css
/* Accent bar gradient (always at top) */
background: linear-gradient(90deg, #00D4FF 0%, #7B61FF 100%);

/* Step connector gradient */
background: linear-gradient(90deg, #00D4FF, #7B61FF, #00FF94);

/* Card hover / highlight glow */
box-shadow: 0 0 20px rgba(0, 212, 255, 0.15);
```

---

## Typography

| Style | Size | Weight | Color | Usage |
|-------|------|--------|-------|-------|
| Headline | 28–34px | 800 | `#FFFFFF` | Main slide title, max 2 lines |
| Section Label / Eyebrow | 10px | 700 | `#00D4FF` | Uppercase category tag above headline |
| Body Copy | 10–12px | 400 | `#CBD5E1` | Short sentences, max 15–20 words per point |
| Data / Metric | 20–48px | 800 | `#00D4FF` | Bold numbers, always paired with a label |
| Caption / Source | 8px | 400 italic | `#8892A4` | Source credits, dates, footnotes |
| Card Title | 13px | 700 | `#FFFFFF` | Trend card headers, tool names |
| Tag | 10px | 700 | varies | Category badges |

**Font stack:**
```css
font-family: 'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

**Line height:** 1.4–1.6 for body copy; 1.1–1.2 for headlines.

---

## Layout & Spacing

| Property | Value |
|----------|-------|
| Safe zone margin | 40px (all sides) |
| Column gutter | 20px |
| Max columns | 3 |
| Card border radius | 8–12px |
| Icon size | 24–32px |
| Tag height | 20px |

**Rules:**
- Never place content elements within the 40px margin zone
- Gutter between cards/columns is always exactly 20px
- Cards use 1px border in `#1E2A3A` with `border-radius: 10px`

---

## Persistent Elements (Every Slide)

### Accent Bar (top)
```html
<!-- Always first child inside the canvas -->
<div style="
  position: absolute; top: 0; left: 0; right: 0;
  height: 4px;
  background: linear-gradient(90deg, #00D4FF 0%, #7B61FF 100%);
  z-index: 10;
"></div>
```

### Footer Bar (bottom)
```html
<div style="
  position: absolute; bottom: 0; left: 0; right: 0;
  height: 28px;
  background: #080B14;
  display: flex; align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  font-size: 9px; color: #8892A4;
  font-family: 'Inter', sans-serif;
">
  <span>AI INFOGRAPHIC SERIES — [YOUR BRAND]</span>
  <span>PAGE 1 / 1</span>
</div>
```

### Dot Grid Background
```html
<!-- Subtle dot texture, opacity ~15%, never on text areas -->
<div style="
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background-image: radial-gradient(circle, #1E2A3A 1px, transparent 1px);
  background-size: 24px 24px;
  opacity: 0.15;
  pointer-events: none;
"></div>
```

### Category Tag
```html
<div style="
  display: inline-block;
  background: #00D4FF;
  color: #0A0E1A;
  font-size: 10px; font-weight: 700;
  padding: 3px 8px;
  border-radius: 4px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 12px;
">CATEGORY TAG</div>
```

---

## HTML Canvas Template

Every infographic starts from this shell:

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AI Infographic — [Your Brand]</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1280px; height: 720px;
    background: #0A0E1A;
    font-family: 'Inter', -apple-system, sans-serif;
    overflow: hidden;
  }
  .canvas {
    position: relative;
    width: 1280px; height: 720px;
    background: #0A0E1A;
    overflow: hidden;
  }
  .safe-zone {
    position: absolute;
    top: 44px; left: 40px;
    right: 40px; bottom: 36px;
  }
</style>
</head>
<body>
<div class="canvas">
  <!-- Dot grid -->
  <!-- Accent bar -->
  <!-- Content goes in .safe-zone -->
  <div class="safe-zone">
    <!-- SLIDE CONTENT HERE -->
  </div>
  <!-- Footer bar -->
</div>
</body>
</html>
```
