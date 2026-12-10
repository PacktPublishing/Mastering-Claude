---
name: diagram-design
description: Beautiful, consistent, business-grade diagrams in Excalidraw. Defines the canonical color system (Tailwind-based, semantic), type hierarchy, 20px layout grid, orthogonal arrow routing, and 10+ reusable component patterns (KPI cards, stage chips, main nodes, decision diamonds, status pills, pillars, swim lanes, footer panels). Includes paste-ready Python helpers (style.py, components.py, layouts.py, push.py) and complete diagram templates (workflow, architecture, framework, decision-tree, comparison, journey). Use whenever drawing any visual diagram on the Excalidraw canvas — workflows, architectures, frameworks, decision trees, customer journeys, mind maps, comparisons — especially when the user wants polish, consistency across multiple diagrams, or a corporate-modern look ("make it professional", "for a deck", "for a customer", "consistent style"). Pairs with the excalidraw-skill — that one handles MCP/REST plumbing; this one defines style.
---

# Diagram Design

Style guide and toolkit for drawing professional, consistent, business-grade diagrams on the Excalidraw canvas. Use alongside the `excalidraw-skill` (which handles MCP/REST mechanics). This skill answers the question **"what should it look like?"** — that one answers **"how do I push it to the canvas?"**.

## Step 0 — Decide the style mode

| Mode | When | Font | Roughness | Roundness |
|------|------|------|-----------|-----------|
| `polished` (default) | Customer-facing, decks, blog posts, exec presentations | Helvetica (`fontFamily: "2"`) | `0` | `{type: 3}` |
| `sketch` | Brainstorming, internal whiteboards, "rough draft" feel | Virgil/Excalifont (`fontFamily: "1"`) | `1` | `{type: 3}` |

If the user doesn't specify, **default to `polished`**. Never mix modes inside a single diagram.

## The 10 hard rules (memorize)

1. **Grid.** Snap every coordinate to a 20px grid. Internal padding inside cards is a multiple of 8 (8 / 16 / 24).
2. **Margin.** 64px outer margin around the whole diagram. Title block left-aligned at the top.
3. **Color count.** Max 3 hues per diagram = 1 neutral + 1 primary accent + 1 semantic accent. A 4th hue means re-group, not add color.
4. **Color triplets.** Every node uses fill from the **100-tier**, stroke from the **700-tier**, text from the **900-tier** of the SAME hue. Strokes are always 5+ shades darker than fills.
5. **Type scale (locked).** title 36px / section 22px UPPERCASE / node-title 16px / body 13px / label 11px. No font-size improvisation.
6. **Font.** Helvetica (`"2"`) for `polished`, Excalifont (`"1"`) for `sketch`. Cascadia (`"3"`) only for code identifiers (function names, paths, env vars). Never mix more than two fontFamilies in one diagram.
7. **Arrows.** Orthogonal routing only (right-angle elbows). Enter/exit boxes at edge midpoints. Solid = sync/primary; dashed = async/feedback. **Zero crossings.**
8. **Hierarchy.** Exactly one "hero" element per diagram — bigger or more saturated. Everything else recedes (gray, smaller, lighter). Gray is your friend.
9. **No clutter.** Zero drop shadows, gradients, 3D bevels, glows. `roughness: 0`, `roundness: {type: 3}`, `strokeWidth: 2`. Off-white canvas (`#F8FAFC`), never pure white.
10. **Footer panel.** Any diagram with SLAs, model versions, guardrails, or supplementary metadata gets a dedicated 100–140px footer strip in `#F8FAFC` with section headers in uppercase 11px slate-500.

## Workflow for a new diagram

1. **Pick a layout template** (see `references/layout-patterns.md`):
   - `linearFlow` — left→right pipeline with branches
   - `layeredArch` — top→bottom (Client → API → Services → Data)
   - `framework` — N pillars + foundation strip
   - `decisionTree` — branching logic, top-down
   - `hubSpoke` — central hub + satellites (use sparingly — implies symmetry)
   - `comparison` — side-by-side cards, identical structure
   - `journey` — horizontal timeline with stages and emotion
   - `sequence` — vertical lifelines per actor

2. **Pick a primary accent** (see `references/color-system.md`):
   - `indigo` (Stripe-flavored) — default for SaaS / business
   - `blue` (Vercel-flavored) — default for technical / infra
   - `violet` (Linear-flavored) — default for AI / tooling
   - `teal` — data / storage-heavy diagrams
   - `okabe-ito` — projector / colorblind-safe override

3. **Sketch the grid in Python comments BEFORE writing JSON.** Place each node at `(x, y)` snapped to 20px. Compute widths so labels fit — never set `width` on `text` elements (Excalidraw clips). Always omit it and let auto-size work.

4. **Use the helpers in `scripts/`:**
   - `style.py` — palette + sizes as constants. Import: `from style import NAVY, PRIMARY, H1, BODY, ...`
   - `components.py` — generators: `kpi_card()`, `stage_chip()`, `main_node()`, `decision_diamond()`, `pill()`, `feedback_arrow()`, `footer_panel()`, `title_bar()`
   - `layouts.py` — grid utilities: `snap()`, `column_x()`, `row_y()`, `center_of()`
   - `push.py` — `clear_then_batch(elements)` for fresh diagrams; `batch_append(elements)` for adding without clearing

5. **Push, then verify.** After every batch, call `mcp__excalidraw__get_canvas_screenshot` and `mcp__excalidraw__describe_scene`. Check:
   - All text fully visible (no clipping)
   - No overlapping shapes
   - No arrows crossing unrelated elements
   - Spacing consistent with the 20px grid
   - Color discipline preserved (≤ 3 hues)
   
   If anything fails → fix BEFORE adding more elements.

## Style-mode quick switch

```python
# At the top of any template:
STYLE = "polished"  # or "sketch"

# Then in your element factories:
FONT = "2" if STYLE == "polished" else "1"
ROUGHNESS = 0 if STYLE == "polished" else 1
```

`scripts/style.py` exposes these as `FONT` and `ROUGHNESS` constants — set the env var `DIAGRAM_STYLE=sketch` (or pass `style="sketch"` to component functions) to flip everything atomically.

## Anti-patterns (never do these)

- **Set `width` on text elements** → Excalidraw clips. Always omit; let it auto-size.
- **Mixed fonts in the same diagram** (Excalifont + Helvetica) unless one is deliberately annotative.
- **Centered multi-line body text inside a card** — left-align body. Center only single-line headers.
- **Diagonal arrows on a grid layout** — orthogonal (elbow) routing always.
- **Rainbow color mapping** — every node a different color reads as decorative, not semantic.
- **Bidirectional arrows (`↔`)** — split into two arrows so labels can differ.
- **Cross-zone arrows through unrelated boxes** — route around or use a curved feedback loop outside the layout.
- **`text` field on background/zone rectangles** — Excalidraw centers the bound label and overlaps the contents. Use a free-standing text element at the zone's top-left.
- **Black borders (`#000000`)** — looks 2010s. Use slate-700 (`#334155`) or the 700-tier of your hue.
- **Pure saturated primaries** (`#FF0000`, `#00FF00`, `#0000FF`) — desaturated mid-tones from a real palette only.

## References (deep dives)

- `references/design-principles.md` — Tufte / Cairo / Knaflic distilled for diagram work
- `references/color-system.md` — Full palette with hex codes, semantic roles, contrast pairs, Okabe-Ito alt
- `references/typography.md` — Font hierarchy, when to UPPERCASE, fontFamily values
- `references/layout-patterns.md` — 8 layout templates with coordinates and when each fits
- `references/components.md` — 10 reusable component patterns with code samples
- `references/arrow-routing.md` — Routing rules, label placement, dashed-vs-solid semantics
- `references/anti-patterns.md` — What NOT to do, with concrete examples

## Templates (drop-in starters)

In `templates/`:
- `workflow.py` — linear workflow with stage chips, branching, feedback loop
- `architecture.py` — layered system architecture (Client / API / Services / Data)
- `framework.py` — N pillars on a foundation strip
- `decision_tree.py` — branching decision logic, top-down
- `comparison.py` — side-by-side comparison of N options
- `journey.py` — customer journey timeline with emotion track

Each template has a `data` block at the top — edit, run `python3 templates/<name>.py`, diagram appears on the canvas.

## Pairs-with

This skill defines style. The `excalidraw-skill` defines mechanics (MCP tools, REST endpoints, arrow binding, snapshots, exports). Always have both loaded when drawing diagrams.
