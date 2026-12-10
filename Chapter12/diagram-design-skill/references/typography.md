# Typography

## The locked type scale

Memorize this. Don't improvise.

| Tier | Size | Weight | Color | Use for |
|------|------|--------|-------|---------|
| **H1 — Title** | 36px | 700 | `#0F172A` slate-900 | Diagram title, only one per canvas |
| **H2 — Section** | 22px | 600 | `#0F172A` slate-900 | Stage chips, swim-lane labels (often UPPERCASE) |
| **H3 — Node title** | 16-18px | 600 | hue-900 or slate-900 | Title inside a card/node |
| **Body** | 13-14px | 400 | `#334155` slate-700 | Description text inside a card, bullets |
| **Label** | 11px | 500 | `#64748B` slate-500 | Uppercase mini-headers ("MEASURE", "OUTCOMES") |
| **Caption** | 11px | 400 | `#64748B` slate-500 | Footnotes, metadata, last-updated |

Subtitle (under the H1 title) is **15px slate-700**, not 14 — a deliberate subtle bump that visually anchors with the title.

## Excalidraw fontFamily values

Always pass as a **string**, never a number.

| Value | Font | When |
|-------|------|------|
| `"1"` | Virgil / Excalifont | `sketch` mode — brainstorming, internal whiteboards, "draft" feel |
| `"2"` | Helvetica / system sans | `polished` mode — DEFAULT for business diagrams, decks, customer-facing |
| `"3"` | Cascadia (mono) | Code identifiers only — function names, paths, env vars, hashes, JSON keys |

**Rule:** pick ONE primary font per diagram. Mono is the only acceptable secondary, and only for code-shaped tokens.

## UPPERCASE rules

Use UPPERCASE only for:
- Section headers (`STAGE 1 · INTAKE`)
- Swim-lane labels (`SERVICES`, `DATA`)
- Status tags (`DEPRECATED`, `BETA`, `LIVE`)
- Mini-section labels inside cards (`MEASURE`, `KEY HABIT`, `OUTCOMES`)
- Categorical tags ≤ 3 words

**Never** UPPERCASE:
- Node titles ("Customer Message", not "CUSTOMER MESSAGE")
- Descriptive sentences
- Anything > 4 words

UPPERCASE destroys word-shape and slows scanning above ~4 words.

When using UPPERCASE, apply visual letter-spacing in your mind (Excalidraw doesn't expose tracking, but compensate by adding a single space between groups: `STAGE 1  ·  INTAKE` reads better than `STAGE 1 · INTAKE` — note the doubled spaces around the bullet).

## Line spacing

Excalidraw doesn't expose line-height directly — you stack text elements. Use these vertical gaps between text elements:

| Between | Gap (px) |
|---------|----------|
| Title and subtitle | 50 |
| Subtitle and content | 40 |
| Section header and content | 24 |
| Body line to body line | 20 |
| Bullet to bullet | 22 |
| Mini-section label to its content | 20 |

## Auto-size vs fixed-width text

**Always omit `width` on `text` elements.** Excalidraw will clip text to the width you specify. Letting it auto-size lets the rendered text be its natural width.

Wrong:
```python
{"type": "text", "text": "Customer Message", "fontSize": 22, "width": 150}  # CLIPS at "Customer Mes..."
```

Right:
```python
{"type": "text", "text": "Customer Message", "fontSize": 22}  # auto-sizes to ~242px
```

If you need text to fit inside a card of known width, **shorten the text or increase the card** — never set width on the text element.

## Alignment

| Element | Alignment |
|---------|-----------|
| Diagram title | left, flush with leftmost canvas content |
| Subtitle | left, same x as title |
| Section header (chip) | left inside the chip |
| Node title (inside card) | left, with `padding-left: 18px` from card edge |
| Body text inside a card | left always — never center multi-line |
| Single-line center labels (numbers, status pills) | center |
| Diamond text | center (Excalidraw centers naturally for diamond) |

**Never** center multi-line body text inside a card. It's unreadable.

## When to shorten vs when to scale

If a label doesn't fit:
1. **First**: shorten the label. "Knowledge Base" → "KB". "Customer Satisfaction Score" → "CSAT".
2. **Second**: increase the card width to a multiple of 20 that fits.
3. **Last resort**: drop one font-size tier (16 → 14). Don't go below 13 for body or 11 for labels.

Never use sizes between the locked tiers (no 15, 17, 19, etc).

## Fonts at a glance — when each fits

- **Helvetica `"2"`** — virtually everything customer-facing. Default.
- **Excalifont `"1"`** — when the user explicitly says "sketch", "rough", "whiteboard", "draft".
- **Cascadia `"3"`** — `myFunction()`, `/api/users`, `process.env.KEY`, `hash:abc123`.

If you're in `polished` mode but need to show a code identifier inline with prose, use Cascadia for just that token, Helvetica for the rest. This is the only place mixing fonts is correct.

## Sources

- Tailwind type scale: https://tailwindcss.com/docs/font-size
- Material 3 typography: https://m3.material.io/styles/typography/applying-type
- Apple HIG type: https://developer.apple.com/design/human-interface-guidelines/typography
