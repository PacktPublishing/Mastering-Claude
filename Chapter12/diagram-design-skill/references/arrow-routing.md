# Arrow Routing

The single most common reason a diagram looks amateur is bad arrow routing. Follow these rules and your diagrams will look engineered.

## Routing styles — pick ONE per diagram

| Style | When | Code |
|-------|------|------|
| **Orthogonal (elbow)** | Default for everything on a grid | `roundness: {type: 2}` with multi-segment points |
| **Curved (bezier)** | Feedback loops, long-distance non-grid connections | `roundness: {type: 2}` with 3+ points |
| **Diagonal (straight)** | Hub-and-spoke ONLY, where source/target aren't grid-aligned | Default Excalidraw arrow |

**Never mix orthogonal and diagonal in the same diagram.** That's the strongest amateur tell.

## Entry and exit points

Connectors enter/exit at the **midpoint of an edge**, not at corners.

| Flow direction | Exit edge | Enter edge |
|----------------|-----------|------------|
| Horizontal (left → right) | right edge of source | left edge of target |
| Vertical (top → bottom) | bottom edge of source | top edge of target |
| Branching (diagonal flow) | corner-adjacent edge | corner-adjacent edge |

For a node with multiple outgoing arrows: distribute exit points along the edge, don't stack at one point.

## Solid vs dashed (locked semantics)

| Style | Means | Use for |
|-------|-------|---------|
| **Solid** | sync, primary, required, runtime data flow | the main flow |
| **Dashed** | async, optional, deployment-time, "implements/extends," eventual | feedback loops, retries, optional paths |
| **Dotted** | inheritance, conceptual, "see also" | only if your legend explains it; default = don't use |

`strokeStyle: "dashed"` in Excalidraw payload.

## Arrowheads

- One arrowhead style per diagram. Default: simple triangle.
- Always at the END of the arrow only. **Never bidirectional.**
- If two nodes communicate both ways, draw TWO separate arrows so labels can differ.
- Arrowhead size is automatic based on stroke width — don't fight it.

## Labels

- Place labels above horizontal arrows, to the right of vertical arrows. Be consistent across the diagram.
- Label only when the relationship isn't obvious. "calls", "uses", "depends on" are usually omittable. "publishes to", "on failure", "if authenticated", "≥ 0.85 → AUTO" are worth labeling.
- Keep labels ≤ 4 words.
- If a label crosses an arrow line, give it a tiny white background rectangle (or nudge the label off the line).
- Position label NEAR the segment it describes — not at the arrow midpoint if that lands somewhere ambiguous.

## Convergence (N → 1)

When N arrows converge on a single target:
- Don't have 5 separate arrowheads piling onto one edge midpoint.
- Merge arrows into a single line near the target.
- Or: have each arrow enter at a slightly different y on the target's left edge (offset by 30-40px each).

**Pattern:** 
```
A ─┐
B ─┤
C ─┼──→ Target
D ─┤
E ─┘
```
Each arrow goes from source's right edge horizontally to a junction column, then merges. The single merged segment goes to Target.

## Fan-out (1 → N)

Single line out of source, branches at a junction point (small dot or just the bend).

**Pattern:**
```
              ┌─→ A
              ├─→ B
Source ──────┼─→ C
              ├─→ D
              └─→ E
```

## Branching (decision diamond)

For a decision diamond:
- One arrow IN (top or left).
- Two arrows OUT (right + bottom for "yes" + "no", or top + bottom for "auto" + "human").
- Label each branch IMMEDIATELY at the diamond exit, not at the midpoint of the arrow.

**Wrong:**
```
[A] ──→ ◇ Q? ──→ [B]
                 (label "yes" at midpoint, ambiguous)
```

**Right:**
```
[A] ──→ ◇ Q?
         │ yes
         ↓
        [B]
         │ no
         ↓
        [C]
```

## Feedback loops

Always:
- Dashed.
- Curved or elbowed AROUND the main flow.
- Exit from a different edge than the primary forward arrow.

**Pattern (canvas-wide feedback from end back to start):**
```
[Start] ──→ [Mid] ──→ [End]
   ↑                    │
   └──── ← ← ← ← ← ─────┘  (dashed, routes underneath)
```

In Excalidraw, multi-segment elbow arrow with relative points:
```python
elbow(start_x, start_y, [
    [0, 0],            # exit point
    [60, 0],           # right 60px
    [60, 340],         # down 340px
    [-1120, 340],      # left 1120px
    [-1120, 0],        # up to start_y level (lands on start node)
], dashed=True, color="violet")
```

## Zero crossings rule

Crossings are bugs. If you can't route without crossing, the LAYOUT is wrong — redesign.

If you absolutely must cross (very rare):
- Use a small jump arc at the crossing point.
- Or break one arrow into two with a "via" node.

## Excalidraw-specific arrow code

### Single-segment arrow

```python
{
    "type": "arrow",
    "x": x1, "y": y1,                    # start position
    "width": x2-x1, "height": y2-y1,
    "points": [[0, 0], [x2-x1, y2-y1]],  # relative to start
    "strokeColor": "#1c3d5a",
    "strokeWidth": 2,
    "roughness": 0,
}
```

### Multi-segment elbow arrow

```python
{
    "type": "arrow",
    "x": start_x, "y": start_y,
    "points": [
        [0, 0],           # always start at origin
        [40, 0],          # → right 40
        [40, 200],        # ↓ down 200
        [120, 200],       # → right 120 (lands at end)
    ],
    "roundness": {"type": 2},  # smooth corners
    "strokeColor": "#15803D",
    "strokeWidth": 2,
}
```

### Dashed feedback arrow

```python
{
    "type": "arrow",
    "x": start_x, "y": start_y,
    "points": [...],          # multi-segment
    "strokeStyle": "dashed",  # KEY for feedback semantics
    "strokeColor": "#6D28D9",
    "strokeWidth": 2,
    "roundness": {"type": 2},
}
```

### Bound arrow (auto-routes between two elements)

If both endpoints are existing elements, use `startElementId` / `endElementId`:

```python
{
    "type": "arrow",
    "x": 0, "y": 0,                       # required but ignored
    "startElementId": "source-node-id",
    "endElementId": "target-node-id",
    "strokeColor": "#1c3d5a",
}
```

Excalidraw computes the path. Faster, but less control over exact routing.

## Sanity check before pushing

Before each batch:
1. Are all arrows orthogonal (or all curved)?
2. Are entry/exit points at edge midpoints?
3. Do arrowheads only appear at one end?
4. Do feedback arrows route AROUND, not THROUGH?
5. Does each branch arrow have its label NEAR the diamond, not midline?
6. Zero crossings?

If any answer is no — fix before adding more elements.
