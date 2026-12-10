# Loam - Brand Guidelines

A premium, single-origin tea e-commerce brand. White canvas, gold and jade accents, modern sans-serif typography. Calm, confident, no shouting.

This document is the source of truth for building the Loam website. Use it as the complete reference for colors, typography, components, hero animation, page structure, and tone.

---

## 1. Brand essence

**Name:** loam (always lowercase; the wordmark includes a gold dot)

**Tagline:** Rare leaves. Quiet rituals.

**One-line description:** Hand-picked, single-origin teas from small growers in Japan, Taiwan, and Yunnan. Sealed at source. Shipped worldwide.

**Positioning:** Premium e-commerce for sophisticated tea buyers who care about origin, craft, and design.

**Brand keywords:** Clear · Sensory · Direct

**Customer profile:** Globally-minded buyers in their 30s-50s who drink specialty coffee, buy natural wine, care about provenance and design. Reads independent food magazines. Pays for quality.

---

## 2. Logo / wordmark

### Primary wordmark

`loam.`

- Always lowercase, never capitalized
- The trailing period is Gold (#D4A437)
- The word is Ink (#111111)
- Font: Geist, weight 500
- Letter-spacing: -0.05em

### Clearspace

Maintain padding around the wordmark equal to the cap-height of the "o" character on all sides. Never let other elements crowd it.

### Minimum sizes

- Digital: 24px height minimum
- Print: 16pt minimum

### Don'ts

- Don't capitalize ("Loam" or "LOAM")
- Don't change the dot color
- Don't apply shadows, gradients, outlines, or 3D effects
- Don't stack the tagline directly under the wordmark in most contexts; use the tagline separately

### Favicon / monogram

Use a single Gold dot on a white background, or a stylized "l." in Ink + Gold dot for app icons and social avatars.

---

## 3. Color system

### Primary palette

| Name | Hex | Role |
|------|-----|------|
| Paper | `#FFFFFF` | Page background, primary canvas |
| Mist | `#F7F7F5` | Secondary surfaces, cards, image plates |
| Ink | `#111111` | Headlines, primary CTA, wordmark |
| Graphite | `#3F3F46` | Body text |
| Ash | `#71717A` | Captions, hints, secondary labels |
| Hairline | `#E5E5E5` | Borders, dividers |
| Gold | `#D4A437` | Premium accents, secondary CTA, wordmark dot |
| Jade | `#1F9D5A` | Editorial links, eyebrow text, fresh-harvest tags |
| Jade Dark | `#16623D` | Hover state for Jade, cup-rim shadow in hero animation |

### Color usage rules

**Backgrounds**

- Page background: Paper (#FFFFFF)
- Section alternation: Mist (#F7F7F5) for occasional contrast strips
- Image placeholders: Mist
- Never use Ink, Gold, or Jade as full-page backgrounds

**Text hierarchy**

- Headings: Ink
- Body: Graphite
- Captions and labels: Ash
- Editorial italic moments: Jade
- Links: Jade with 0.5px underline (offset 2px)

**Actions / CTAs - role-based**

- Primary action (Ink button): "Shop the collection", "Add to cart", "Checkout"
- Premium / upsell (Gold button): "Subscribe & save", membership CTAs, gift sets
- Outlined (Ink border): "Read more", tertiary actions
- Text link (Jade): inline editorial links, secondary nav

**Accent rules**

1. Gold appears no more than 3 times on any single page. Overuse kills its impact.
2. Jade is the editorial color - use it for the hero eyebrow, italic display moments, new-harvest tags, and brand links.
3. Ink does the heavy lifting - any time you need a confident anchor (CTA, heading, wordmark), use Ink.

### Borders & corners

- Default border: `0.5px solid #E5E5E5`
- Emphasis border: `0.5px solid #111111`
- Card radius: 12px
- Button & tag radius: 999px (pill)
- Input radius: 8px

---

## 4. Typography

### Type stack

**Primary - Geist**

- All UI, body, and headings
- Weights: 400 (regular), 500 (medium)
- Letter-spacing: tighten on display (-0.035em to -0.05em), normal on body
- Loaded via `next/font/google`

**Editorial accent - Instrument Serif**

- Used only for editorial italic moments (voice flourishes, hero accent line)
- Always italic, weight 400
- Color: Jade in most contexts, Ink in voice quotes
- Loaded via `next/font/google`

### Type scale

| Token | Size | Line height | Weight | Letter-spacing | Usage |
|-------|------|-------------|--------|----------------|-------|
| Display XL | 78px | 1.0 | 500 | -0.05em | Wordmark, biggest landing moments |
| Display L | 56px | 1.05 | 500 | -0.04em | Section headers |
| Display M | 42px | 1.05 | 500 | -0.035em | Hero headline, product titles |
| Display S | 32px | 1.05 | 500 | -0.035em | Sub-hero, card titles |
| Headline | 22px | 1.3 | 500 | -0.015em | Card headers, modal titles |
| Body L | 17px | 1.6 | 400 | normal | Long-form body, journal articles |
| Body | 15px | 1.65 | 400 | normal | Default body, product copy |
| Body S | 13px | 1.55 | 400 | normal | UI text, captions in dense layouts |
| Caption | 11px | 1.4 | 500 | 0.18em uppercase | Eyebrow, labels, tags |

### Font loading (Next.js)

```js
import { Geist, Instrument_Serif } from 'next/font/google'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap'
})

const instrument = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap'
})
```

Apply both variables to the `<html>` element, then reference via Tailwind `font-sans` / `font-serif`.

### Typography rules

- Use sentence case for all UI text and headings
- Eyebrow labels are uppercase with 0.18em letter-spacing
- Never use weight 600 or 700 (Geist 500 is bold enough for our scale)
- Italic is reserved for Instrument Serif moments - never italicize Geist

---

## 5. Spacing & layout

### Spacing scale (Tailwind defaults)

`4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 128` (px)

### Layout tokens

- Max content width: 1280px (`max-w-7xl`)
- Container side padding: 24px mobile, 40px tablet, 80px desktop
- Section vertical padding: 80px mobile, 128px desktop
- Hero vertical padding: 96px mobile, 160px desktop

### Product grid

- 1 column mobile
- 2 columns tablet (640px+)
- 3 columns desktop (1024px+)
- 4 columns extra-wide (1280px+)
- Gap: 24px mobile, 32px desktop

---

## 6. Components

### Buttons

**Primary - Ink**

- Background: #111111
- Text: #FFFFFF
- Padding: 14px 28px
- Radius: 999px (pill)
- Font: Geist 500, 13px, letter-spacing 0.02em
- Hover: background #2A2A2A
- Active: scale 0.98

**Premium - Gold**

- Background: #D4A437
- Text: #111111
- Same padding, radius, font as primary
- Hover: background #BC9230

**Outlined**

- Background: transparent
- Border: 0.5px solid #111111
- Text: #111111
- Same padding, radius, font as primary
- Hover: background #F7F7F5

**Text link**

- Color: #1F9D5A
- Underline: 0.5px solid #1F9D5A, underline-offset 2px
- Font: Geist 500, 13px
- Hover: color #16623D

### Tags / pills

- Padding: 6px 12px
- Radius: 999px
- Font: Geist 500, 11px, letter-spacing 0.02em

Variants:

1. Neutral - bg Mist, text Ink
2. Jade - bg Jade, text Paper (use for "New harvest", freshness indicators)
3. Gold - bg Gold, text Ink (use for "Bestseller", "Editor's pick")
4. Outlined - transparent bg, Ink border + text (use for category labels)
5. Subtle - transparent bg, Hairline border, Ash text (use for metadata like origin)

### Product card

Structure:

1. Image plate (1:1 aspect ratio, Mist background fallback)
2. Tags row (optional, above the title)
3. Product name (Display S, Ink)
4. Tasting notes / short description (Body S, Graphite, max 2 lines)
5. Price (Body, Ink, Geist 500)
6. Quick-add button (icon-only, top-right of image, appears on hover)

Spec:

- Background: Paper or Mist
- Border: optional 0.5px Hairline (use on Paper, omit on Mist)
- Radius: 12px
- Padding: 0 around image, 16px around content area (24px on desktop)

### Inputs

- Height: 44px
- Border: 0.5px solid Hairline
- Radius: 8px
- Padding: 0 16px
- Font: Geist 400, 15px
- Placeholder: Ash
- Focus: border becomes Ink, 2px Jade outline at 2px offset

### Navigation

- Sticky top bar, 72px height
- Background: Paper with 0.5px Hairline bottom border (or transparent when over hero)
- Wordmark left · Nav center · Account + Cart right
- Nav items: Geist 500, 13px, letter-spacing 0.04em
- Hover state: underline in Ink

### Footer

- Wordmark + tagline (left column)
- Three link columns: Shop · Learn · Loam
- Newsletter signup (compact, single field)
- Social links (Instagram, YouTube)
- Bottom row: Shipping · Returns · Privacy · Terms · copyright

---

## 7. Hero section

### Layout

- Desktop: 60/40 split. Caption left (60%), animation right (40%). Vertically centered.
- Mobile: stack - animation on top (square), caption below.
- Container padding: 80px desktop, 24px mobile
- Vertical padding: 160px desktop, 96px mobile

### Left side - caption stack

1. **Eyebrow** (Caption style, color Jade)
   - "Small-batch · Single-origin"
2. **Headline** (Display M, color Ink)
   - "Rare leaves." (line 1)
   - "Quiet rituals." (line 2)
3. **Subhead** (Body L, color Graphite, max-width 480px)
   - "Hand-picked teas from small growers in Japan, Taiwan, and Yunnan. Sealed at origin. Delivered to your door."
4. **CTA row** (margin-top 32px, gap 16px)
   - Primary button (Ink): "Shop the collection →"
   - Text link (Jade): "Read the journal"

### Right side - brewing animation

- Container: aspect-ratio 1:1, background Mist, radius 12px
- Animation: looping illustrated cup with golden tea and rising steam, centered, 72% of container

### Animation specification

**Concept:** A clean illustrated tea cup, vector-style. Jade body, gold tea liquid, three soft steam wisps rising and fading in a staggered loop.

**Visual direction:**

- Vector / illustrated, not photographic
- Cup body: Jade (#1F9D5A)
- Cup rim shadow ellipse: Jade Dark (#16623D)
- Tea surface ellipse: Gold (#D4A437)
- Cup handle: Jade outline, 7px stroke
- Steam wisps: Ash (#71717A) stroke, 55% max opacity
- Saucer (faint): 1px Hairline ellipse below cup

**Animation timing:**

- Each steam wisp pulses opacity 0 → 0.55 → 0 over 3-3.4 seconds
- Three wisps staggered by 0.6s and 1.2s
- Loop infinitely, ease-in-out
- Respect `prefers-reduced-motion: reduce` - pause animation on user preference

**Implementation:**

Option 1 (recommended): SVG with CSS keyframes - ships immediately, lightweight, accessible.

Option 2: Lottie file - cleaner motion, needs designer.

Option 3: WebM video loop - only if real footage available.

### Reference SVG code (use directly)

```jsx
<div className="aspect-square bg-mist rounded-xl flex items-center justify-center">
  <svg viewBox="0 0 200 240" className="w-3/4 h-3/4" aria-hidden="true">
    <g className="steam" stroke="#71717A" strokeWidth="1.8" fill="none" strokeLinecap="round">
      <path d="M82 80 Q90 60 82 40 Q74 20 82 0"/>
      <path d="M100 85 Q108 65 100 45 Q92 25 100 5"/>
      <path d="M118 80 Q126 60 118 40 Q110 20 118 0"/>
    </g>
    <path d="M40 110 L48 195 Q50 210 65 215 L135 215 Q150 210 152 195 L160 110 Z" fill="#1F9D5A"/>
    <ellipse cx="100" cy="110" rx="60" ry="9" fill="#16623D"/>
    <ellipse cx="100" cy="110" rx="54" ry="7" fill="#D4A437"/>
    <path d="M158 130 Q182 138 178 158 Q174 175 152 175" stroke="#1F9D5A" strokeWidth="7" fill="none" strokeLinecap="round"/>
    <ellipse cx="100" cy="225" rx="78" ry="6" fill="none" stroke="#E5E5E5" strokeWidth="1"/>
  </svg>
</div>
```

### Animation keyframes (globals.css)

```css
@keyframes steamPulse {
  0%, 100% { opacity: 0; }
  50% { opacity: 0.55; }
}

.steam path:nth-child(1) { animation: steamPulse 3s ease-in-out infinite; }
.steam path:nth-child(2) { animation: steamPulse 3.4s ease-in-out 0.6s infinite; }
.steam path:nth-child(3) { animation: steamPulse 3.2s ease-in-out 1.2s infinite; }

@media (prefers-reduced-motion: reduce) {
  .steam path { animation: none; opacity: 0.4; }
}
```

---

## 8. Sitemap & page structure

### Top-level navigation

`Shop` · `Origins` · `Rituals` · `Journal` · `Account` · `Cart`

### Homepage sections (top to bottom)

1. Hero (spec in section 7)
2. Featured drop - 3-4 product cards with tasting notes
3. Origins strip - 3 origin regions (Uji, Alishan, Yunnan) - photo + one-line story + link
4. The Rituals - editorial how-to-brew explainer, 3 steps with illustrations
5. Shop by category - Green · Oolong · Black · Pu-erh · Herbal (5 category cards)
6. Journal teaser - 3 latest articles (origin stories, brewing guides, grower interviews)
7. Newsletter - "Letters from loam" (single email field, no popup)
8. Footer

### Other pages

- `/shop` - filterable product grid (filter by origin, type, caffeine level, price)
- `/shop/[slug]` - product detail page (PDP) with brewing instructions, origin info, tasting notes
- `/origins` - origin map + individual region pages
- `/journal` - editorial articles index
- `/journal/[slug]` - article page
- `/account` - login, profile, orders
- `/cart` and `/checkout` - cart and checkout flow
- `/about` - brand story
- `/contact` - contact form + FAQ

---

## 9. Voice & tone

### Principles

1. Considered, not chatty. Short sentences. Generous space. No "Hi friend!"
2. Confident, not boastful. Don't say "premium" or "amazing" - show it through facts.
3. Sensory verbs - steep, unfurl, warm, sip, hand-pick, seal, roast.
4. Origin as fact - always name the region, altitude, grower or method.
5. No empty marketing words - skip "discover", "experience", "elevate", "harness", "seamless", "journey".

### Example: product description

Good:
> "A high-mountain oolong, picked at 1,400 meters in Alishan. Roasted slow. Tastes of honey, orchid, and the cold air it was grown in."

Bad:
> "Experience our premium Alishan oolong, an amazing high-mountain tea crafted with passion and care."

### Example: empty state

Good:
> "Your cart is empty. Shop the collection."

Bad:
> "Oops! Looks like your cart is feeling lonely. Let's fix that!"

### Example: email subject lines

- "New harvest, Yunnan"
- "How we brew gyokuro"
- "Letters from loam: spring picks"
- "Sealed yesterday. Shipped today."

### Example: hero subhead variations

- "Hand-picked teas from small growers in Japan, Taiwan, and Yunnan. Sealed at origin."
- "Single-origin tea, picked by hand and sealed within the week."
- "From the slopes of Alishan to your door. No middlemen."

---

## 10. Imagery direction

### Photography

- Still-life. Top-down or 45-degree angles.
- Natural side light. Never flash.
- Visible textures - linen, stone, paper, water surface, dry leaves.
- Color tone: warm-neutral. Don't push the saturation.
- Tea liquor should be photographed at its natural color - amber, jade, golden.

### Subjects

- Tea leaves close-up
- Brewing in progress (steam, water meeting leaves)
- Grower hands at work
- Origin landscapes (terraced fields, misty mountains)
- Ceramic and glass vessels

### Mood

Calm. Patient. Attentive. No staged smiling models. No "wellness" cliches (yoga mats, candles, etc.).

---

## 11. Tech stack & implementation

### Stack

- Framework: Next.js 14+ (App Router)
- Styling: Tailwind CSS
- Fonts: `next/font` (Geist, Instrument Serif from Google Fonts)
- Deployment: Vercel
- Optional: Framer Motion for advanced animation, shadcn/ui for primitives

### Tailwind config additions

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FFFFFF',
        mist: '#F7F7F5',
        ink: '#111111',
        graphite: '#3F3F46',
        ash: '#71717A',
        hairline: '#E5E5E5',
        gold: '#D4A437',
        'gold-dark': '#BC9230',
        jade: '#1F9D5A',
        'jade-dark': '#16623D'
      },
      fontFamily: {
        sans: ['var(--font-geist)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-instrument)', 'Georgia', 'serif']
      },
      letterSpacing: {
        tighter: '-0.05em',
        tight: '-0.035em',
        snug: '-0.015em'
      },
      maxWidth: {
        '7xl': '1280px'
      }
    }
  }
}
```

### Accessibility checklist

- All interactive elements have accessible labels
- Color contrast minimum 4.5:1 for body text (Graphite on Paper = 9.2:1, passes)
- Focus rings: 2px Jade outline at 2px offset
- Steam animation respects `prefers-reduced-motion: reduce`
- Alt text on all product and origin images
- Semantic HTML (`<nav>`, `<main>`, `<article>`, `<section>`)
- Keyboard navigation works for all menus and modals

### Performance

- Use Next.js Image for all images with appropriate sizes
- Lazy-load below-the-fold sections
- Inline the hero SVG (don't fetch externally)
- Preload Geist 400 + 500 weights
- Target Lighthouse score 95+ across all metrics

---

## 12. Sample content for build

These are placeholder strings Claude can use to populate the homepage during the initial build.

### Featured products

1. Alishan High-Mountain Oolong - "Honey, orchid, mountain air." - $32 / 50g
2. Uji Gyokuro - "Sweet, marine, glassy." - $44 / 30g
3. Yunnan Ancient Tree Black - "Cocoa, dried fig, leather." - $28 / 50g
4. Anxi Tieguanyin - "Toasted, floral, mineral." - $26 / 50g

### Origin regions

1. Uji, Japan - "Shaded fields. Glass-green tea."
2. Alishan, Taiwan - "Cloud forest. 1,400 meters."
3. Yunnan, China - "Ancient trees. Generations of growers."

### Journal article titles

- "How to brew gyokuro: the cold-water method"
- "Meet the family behind our Alishan harvest"
- "Why first-flush tea matters"

### Newsletter copy

Heading: "Letters from loam"
Subhead: "New harvests, brewing notes, and quiet stories from origin. One email a month."
CTA: "Subscribe"

---

End of brand guidelines. Hand this file to Claude along with a one-line prompt - "Build the loam homepage using this guide" - and you have everything needed.
