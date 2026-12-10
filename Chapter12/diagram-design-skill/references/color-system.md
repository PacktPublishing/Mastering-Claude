# Color System

The single highest-leverage rule for a polished diagram: **fill from the 100-tier, stroke from the 700-tier, text from the 900-tier — all of the same hue.** That's it. Everything below is the application of that rule.

## Canonical palette (Tailwind 4)

This is the default. Every diagram should pull from this unless explicitly switched to Okabe-Ito (projector / colorblind).

### Neutrals (always present)

| Role | Hex | Tailwind |
|------|-----|----------|
| Canvas / background | `#F8FAFC` | slate-50 |
| Card surface | `#FFFFFF` | white |
| Subtle border / separator | `#E2E8F0` | slate-200 |
| Body text | `#334155` | slate-700 |
| Title text | `#0F172A` | slate-900 |
| Muted / caption / label | `#64748B` | slate-500 |

### Primary accents — pick ONE per diagram

| Accent | Fill (100) | Stroke (700) | Solid (500) | Vibe |
|--------|------------|--------------|-------------|------|
| **Indigo** (Stripe) | `#E0E7FF` | `#4338CA` | `#6366F1` | SaaS / business / fintech |
| **Blue** (Vercel) | `#DBEAFE` | `#1D4ED8` | `#3B82F6` | Technical / infra / engineering |
| **Violet** (Linear) | `#EDE9FE` | `#6D28D9` | `#8B5CF6` | AI / tooling / modern |
| **Teal** | `#CCFBF1` | `#0F766E` | `#14B8A6` | Data / analytics / storage |
| **Slate** (no accent) | `#F1F5F9` | `#334155` | `#64748B` | Pure neutral / minimalist |

### Semantic accents — always identical across diagrams

| Role | Fill (100) | Stroke (700) | Use for |
|------|------------|--------------|---------|
| Success / "go" / live / auto | `#DCFCE7` | `#15803D` | positive outcome, healthy state, "yes" branch |
| Warning / decision / review | `#FEF3C7` | `#B45309` | manual step, decision diamond, degraded |
| Error / "block" / failed | `#FEE2E2` | `#B91C1C` | failure, error path, "no" branch, deprecated |
| AI / model / probabilistic | `#EDE9FE` | `#6D28D9` | LLM / model / agent components |
| Data / storage | `#CCFBF1` | `#0F766E` | databases, queues, caches |
| External / start / trigger | `#FFEDD5` | `#C2410C` | inbound triggers, third-party systems |

## The four-hue ceiling

Maximum 3 hues per diagram = 1 neutral (always slate) + 1 primary accent + 1-2 semantic accents.

If you find yourself reaching for a 4th hue:
- Are two roles actually the same? (Merge them.)
- Should this be two diagrams instead of one?
- Can one role move to neutral gray?

## Foreground/background pairs that always work

These are the "safe" combinations — every one passes WCAG AA contrast.

```
slate-900 (#0F172A) text on slate-100 (#F1F5F9) fill   → 12.6:1
sky-900   (#0C4A6E) text on sky-100   (#E0F2FE) fill   → 10.7:1
white text on slate-700 (#334155)                       → 9.2:1
white text on indigo-700 (#4338CA)                      → 7.5:1
white text on emerald-700 (#15803D)                     → 5.6:1
white text on rose-700 (#B91C1C)                        → 6.4:1
```

**Never:**
- Dark text on saturated mid-tones (e.g., `#2563EB` fill with black text — fails contrast and looks 2010s)
- Light text on light fill (`#94A3B8` text on `#F1F5F9` fill — invisible)
- Pure black borders (`#000000`) — looks like MS Paint. Use `#334155` (slate-700).

## The 100/700/900 rule

For a node with hue X:
- Background fill: `X-100`
- Border stroke: `X-700`
- Text inside: `X-900` (or slate-900 if no `X-900` is defined)

For a node with a colored header band (header in `X-700`, body in `X-100`):
- Header text: white
- Body text: `X-900` or slate-900

**Code pattern:**
```python
# scripts/style.py exposes these as:
INDIGO = {"fill": "#E0E7FF", "stroke": "#4338CA", "text": "#312E81", "solid": "#6366F1"}
EMERALD = {"fill": "#DCFCE7", "stroke": "#15803D", "text": "#064E3B", "solid": "#22C55E"}
# ... etc
```

## Okabe-Ito (projector / colorblind override)

When the diagram is going to a projector, a printed deck, or a colorblind audience, switch to the Okabe-Ito palette. Validated by *Nature Methods*; remains distinguishable for ~8% of men with red-green colorblindness.

| Color | Hex | Use as |
|-------|-----|--------|
| Orange | `#E69F00` | warning |
| Sky blue | `#56B4E9` | info / primary |
| Bluish green | `#009E73` | success |
| Yellow | `#F0E442` | accent / highlight |
| Blue | `#0072B2` | secondary |
| Vermillion | `#D55E00` | error |
| Reddish purple | `#CC79A7` | AI / model |
| Black | `#000000` | text only |

For Okabe-Ito, fills are the hex above at ~30% saturation; strokes at the listed hex.

## Color is never the only encoding

Never communicate state with color alone. Always pair color with:
- A glyph (`✓`, `✗`, `!`, `↑`, `↓`)
- A text label
- A border style (solid vs dashed)
- A shape (rectangle vs diamond vs ellipse)

This makes the diagram robust to printing, colorblindness, and viewer fatigue.

## Open Color (Excalidraw-native, optional)

Excalidraw's internal palette is Yeun Kim's Open Color. If you want a "feels-native-to-Excalidraw" palette, swap Tailwind for these:

| Role | Hex |
|------|-----|
| Indigo (primary) | fill `#DBE4FF`, stroke `#4263EB` |
| Blue | fill `#D0EBFF`, stroke `#1C7ED6` |
| Teal | fill `#C3FAE8`, stroke `#0CA678` |
| Red | fill `#FFE3E3`, stroke `#E03131` |
| Yellow | fill `#FFF3BF`, stroke `#F08C00` |
| Gray-9 (text) | `#212529` |

These pair cleanly with Excalidraw's defaults since the tool itself ships Open Color internally.

## Sources

- Tailwind CSS color palette: https://tailwindcss.com/docs/colors
- Open Color: https://yeun.github.io/open-color
- Radix UI Colors: https://www.radix-ui.com/colors
- IBM Carbon: https://carbondesignsystem.com/elements/color/overview/
- Stripe accessible color systems: https://stripe.com/blog/accessible-color-systems
- Okabe-Ito reference: https://conceptviz.app/blog/okabe-ito-palette-hex-codes-complete-reference
- WCAG 2.1 contrast: https://www.w3.org/TR/WCAG21/
