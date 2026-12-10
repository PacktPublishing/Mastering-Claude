# Layout Patterns

8 layout templates. Pick one before drawing — never invent a hybrid.

## 1. Linear Workflow (left → right)

Best for: pipelines, agent chains, ETL, customer support automation, sales funnels.

```
[Title bar — 36px]
[KPI strip — 4 metric cards]

[Stage 1] → [Stage 2] → ◇ Decision → [Stage 4a]  ↘
                                       [Stage 4b] ↗ [Stage 5]
                                                       │
                                                       ↓ feedback loop (dashed)
                                                       └──────────────────┘
[Footer panel — SLAs, models, guardrails]
```

**Coordinates (canvas ≈ 2000 wide):**
- Title block: `x=80, y=30-90`
- KPI strip: `y=140-260` (4 cards × 460w)
- Stage chips (numbered bars): `y=540-580`
- Main row nodes: `y=580-740` (each `280×170`)
- Up branch: `y=300-470`
- Down branch: `y=780-940`
- Footer: `y=1140-1280`

**Rules:**
- Stages on a single horizontal line (`y` constant for all main nodes).
- Decision diamond branches up (positive) and down (review/escalation).
- Feedback loop routes underneath the whole flow.

## 2. Layered Architecture (top → bottom)

Best for: system architecture, infra topology, microservices, request flow.

```
[Title bar]
─────────────────────────────────────  ← layer header bar
  CLIENTS       │
  ┌──┐ ┌──┐ ┌──┐│
─────────────────────────────────────
  EDGE / API    │
  ┌──┐ ┌──┐    │
─────────────────────────────────────
  SERVICES      │
  ┌──┐ ┌──┐ ┌──┐│
─────────────────────────────────────
  DATA          │
  ┌──┐ ┌──┐    │
─────────────────────────────────────
[Footer panel]
```

**Coordinates (canvas ≈ 2000 wide, 4 layers):**
- Each layer is a horizontal swim lane: `height=180`, separator at top/bottom (1px slate-200)
- Layer label on the left in 22px UPPERCASE slate-900
- Nodes within a layer aligned on the same y, evenly distributed
- Vertical arrows between layers (top→down only)
- Never an upward arrow across a layer boundary unless it's an explicit callback (use dashed)

**Rules:**
- Time/dependency flows DOWN. No exceptions.
- Layer boundaries are 1px hairlines, not bold colored bars.
- All nodes on a layer are the same height.

## 3. Framework (N pillars + foundation)

Best for: strategy decks, OKR frameworks, "Five pillars of X", capability models.

```
[Title bar]
[Subtitle]

  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐
  │ #1 │ │ #2 │ │ #3 │ │ #4 │ │ #5 │
  │    │ │    │ │    │ │    │ │    │
  └────┘ └────┘ └────┘ └────┘ └────┘

  ┌────────────────────────────────┐
  │  FOUNDATION: ...               │
  └────────────────────────────────┘
```

**Coordinates (canvas ≈ 1400 wide for 5 pillars):**
- Pillar width: `240`, gap: `30`, total `5 × 240 + 4 × 30 = 1320`
- Pillar height: `530-700` (depending on content density)
- Foundation strip below: full width of pillars, height `140`

**Rules:**
- All pillars identical structure: header band + body sections + bottom card.
- Each pillar gets a distinct hue (max 5 — one of slate, indigo, blue, emerald, amber, violet).
- Foundation strip uses navy (slate-900) with white text.
- Numbered badges in the header band (white circle on color, colored number inside).

## 4. Decision Tree (top-down branching)

Best for: routing logic, eligibility flows, escalation rules.

```
        [Root question]
           ◇
        /     \
     Yes       No
      │         │
   [Action]  ◇ Sub-question
              /    \
           Yes      No
            │        │
        [Action]  [Action]
```

**Coordinates:**
- Root at top-center, `x=center, y=80`
- Each level: `y += 200`
- Branches expand horizontally; leaves at the bottom
- "Yes" branches go RIGHT (positive convention); "No" branches go LEFT
- Terminal action nodes use a distinct shape (rounded rectangle vs diamond)

**Rules:**
- Binary trees only — if a question has 3+ outcomes, split it into nested binaries.
- Diamonds for decisions; rectangles for actions.
- Leaf actions colored by outcome semantic (success / warn / error).

## 5. Hub and Spoke / Mind Map

Best for: ecosystem maps, integration overviews, capability inventories. Use sparingly — implies symmetric importance.

```
              ┌────┐
              │ B  │
              └────┘
        ┌────┐    ┌────┐
        │ A  │    │ C  │
        └────┘    └────┘
              ╲   ╱
            ┌──────┐
            │ HUB  │
            └──────┘
              ╱   ╲
        ┌────┐    ┌────┐
        │ E  │    │ D  │
        └────┘    └────┘
```

**Coordinates:**
- Hub at center: `x=canvas_center, y=canvas_center`, larger and saturated (use the 700-tier solid)
- Satellites equidistant on a circle of radius `~400`
- Satellite labels outside the circle (radial alignment)
- Connectors are straight diagonals from hub to each satellite

**Rules:**
- Use ONLY when the relationship between hub and each satellite is genuinely the same kind of thing.
- Don't use to imply false equivalence (e.g., not for "AWS" + 6 services where some are core and some are deprecated).
- Hub is the single hero element.

## 6. Comparison (side-by-side cards)

Best for: "before vs after", "Option A vs B vs C", plan tiers, persona comparison.

```
[Title bar]

┌─────────┐  ┌─────────┐  ┌─────────┐
│ Option  │  │ Option  │  │ Option  │
│   A     │  │   B     │  │   C     │
│ ─────── │  │ ─────── │  │ ─────── │
│ feature │  │ feature │  │ feature │
│ feature │  │ feature │  │ feature │
│ feature │  │ feature │  │ feature │
│ ─────── │  │ ─────── │  │ ─────── │
│  PRICE  │  │  PRICE  │  │  PRICE  │
└─────────┘  └─────────┘  └─────────┘
```

**Coordinates:**
- Each card identical width and structure: `320×500` typical
- Gap: `40`
- Cards left-aligned to a row baseline

**Rules:**
- IDENTICAL internal structure across cards (Tufte's small multiples).
- Highlight the recommended option with stronger color or a "RECOMMENDED" pill.
- Same row of features should be at the same y across all cards.

## 7. Customer Journey Timeline (horizontal)

Best for: customer journeys, user research, onboarding flows with emotion track.

```
[Title bar]

STAGE:    Awareness   Consideration   Decision   Onboarding   Retention
          │           │               │          │            │
TOUCH:    [Ad]        [Demo]          [Trial]    [Setup]      [QBR]
          │           │               │          │            │
EMOTION:  😐 ────────┘               😀         😐──────────┘
                      ╲              ╱   ╲     ╱
                       ╲────────────╱     ╲───╱
                          😟                  😀

           ↑ pain point             ↑ aha moment
```

**Coordinates:**
- Stage labels on top: `y=80`, evenly distributed across canvas width
- Touchpoint cards: `y=140-260`
- Emotion track: continuous line `y≈360` with high/low points
- Annotations below: `y=420+`, keyed to specific timeline points

**Rules:**
- Time strictly left → right.
- Emotion line uses a single color, varies in y.
- Pain points and aha moments are annotated below with colored callout pills.

## 8. Sequence Diagram (vertical lifelines)

Best for: API call flows, protocol exchanges, message passing.

```
   Client    API Gateway    Service A    Service B
     │           │              │           │
     │── req ──→ │              │           │
     │           │── auth  ────→│           │
     │           │              │           │
     │           │←─ user obj ─ │           │
     │           │── lookup ───────────────→│
     │           │←──────── data ───────────│
     │←─ resp ── │              │           │
     │           │              │           │
```

**Coordinates:**
- Lifelines as vertical lines: `x` per actor, evenly spaced, top to bottom
- Actor labels in boxes at `y=60`
- Messages as horizontal arrows between lifelines, label above each arrow
- Time flows top → bottom

**Rules:**
- Use Cascadia (`fontFamily: "3"`) for message labels (they're typically API method names).
- Solid arrow = sync request. Dashed arrow = response or async.
- Activation bars (rectangles on lifelines) optional but classic.

## Picking a layout

| If the diagram is about... | Use |
|----------------------------|-----|
| A process with stages | Linear Workflow |
| How systems connect (top-down) | Layered Architecture |
| Strategy / capability model | Framework (pillars) |
| Routing rules / eligibility | Decision Tree |
| An ecosystem / integration map | Hub & Spoke |
| Options / tiers / before-after | Comparison |
| User experience over time | Journey Timeline |
| API/protocol message flow | Sequence |

If your diagram doesn't fit one of these — you're either drawing a chart (use a charting tool) or drawing two diagrams crammed into one (split them).

## Common spacing in all layouts

- Outer margin: 64px
- Inter-group gap (between major sections): 64-96px
- Intra-group gap (between sibling cards): 24-40px
- Card padding: 16-24px
- Title block: top-left, 32-50px below the top edge
