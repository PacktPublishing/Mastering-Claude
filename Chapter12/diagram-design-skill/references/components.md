# Component Library

10 reusable component patterns. Each has a fixed structure — vary the content, not the geometry.

## 1. Title Bar

```
Diagram Title (36px, navy, weight 700)
short descriptive subtitle in slate-700, 15px
```

**Geometry:** title at `(80, 30)`, subtitle at `(80, 90)`. Always left-aligned.

**Code:**
```python
title_bar(x=80, y=30,
          title="Customer Support Automation Workflow",
          subtitle="Inbound message → AI triage → reply or human review → resolved")
```

## 2. KPI Card

```
┃ AUTO-RESOLUTION RATE     ← 11px uppercase slate-500
┃ 72%                      ← 32px navy, weight 700
┃ ▲ +8% MoM                ← 12px green
```

The `┃` is a 6px-wide colored accent bar on the left.

**Geometry:** `460×110`, accent bar `6×110` on the left.

**Rules:**
- Left accent bar in semantic color (green for positive metric, blue for neutral, red for warning).
- Label uppercase, 11px slate-500.
- Big number 32px navy.
- Sub-line in semantic color (12px).

**Code:**
```python
kpi_card(x=80, y=140,
         label="AUTO-RESOLUTION RATE",
         value="72%",
         sub="▲ +8% MoM",
         accent="green")
```

## 3. Stage Chip

```
[ STAGE 1  ·  INTAKE ]   ← solid colored bar with white text
```

**Geometry:** `280×36`, no border, solid color fill, white 13px text.

**Rules:**
- Always uppercase.
- Format: `STAGE {N}  ·  {NAME}` with double spaces around the bullet.
- Width matches the main node below it (typically 280).
- Color matches the stage's hue (navy / teal / amber / green / orange / navy).

**Code:**
```python
stage_chip(x=80, y=540, num="1", name="INTAKE", color="navy")
```

## 4. Main Node

```
┌─────────────────────────────────────┐
│ Customer Message              22px  │ ← header in hue-700 or solid color
│ inbound from any channel       12px │
│                                      │
│ channels:                       11px │
│ [Email] [Chat] [In-app] [Social]    │ ← sub-pills
└─────────────────────────────────────┘
```

**Geometry:** `280×170` typical, fill in hue-100, stroke in hue-700, 2px stroke.

**Rules:**
- 18px padding inside.
- 22px node title at `y_card + 14`.
- 12px subtitle in slate-700 at `y_card + 50`.
- Sub-pills (if any) at the bottom of the card, 26px tall.

**Code:**
```python
main_node(x=80, y=580, w=280, h=170,
          title="Customer Message",
          subtitle="inbound from any channel",
          hue="navy",
          sub_pills=[("channels", ["Email", "Web Chat", "In-app", "Social"])])
```

## 5. Decision Diamond

```
       ◇
      ╱ ╲
     ╱   ╲
    ◇     ◇
    │ Q?  │
    ╲     ╱
     ╲   ╱
      ╲ ╱
       ◇
```

**Geometry:** `220×180` typical, amber fill (`#FEF3C7`), amber-700 stroke.

**Rules:**
- Question text centered: usually one short line ("Confidence ≥ 0.85?").
- "Yes" branch exits the TOP (positive convention) or RIGHT.
- "No" branch exits the BOTTOM or LEFT.
- Branch labels positioned next to the arrow, not at the diamond edge.

**Code:**
```python
decision_diamond(x=720, y=580, w=220, h=180,
                 question="Confidence ≥ 0.85?")
```

## 6. Status / Outcome Pill

```
[✓ Resolved]   ← rounded rectangle, fill in semantic-100, border in semantic-700
```

**Geometry:** `60-110px wide × 26px tall`, fully rounded, 11px text.

**Rules:**
- Pair color with a glyph (`✓`, `↑`, `⏱`, `✗`, `!`).
- Use semantic colors only (success/warning/error/info).
- Always horizontal, never vertical.

**Code:**
```python
pill(x=1380, y=780, text="✓ Resolved", color="green")
pill(x=1494, y=780, text="↑ Escalated", color="red")
pill(x=1612, y=780, text="⏱ Pending", color="amber")
```

## 7. Feedback Arrow (dashed loop)

```
   [start] ─────────────────→ [end]
      ↑                          │
      └ ← ← ← ← ← ← ← ← ← ← ← ─┘  (dashed)
```

**Rules:**
- Always dashed (`strokeStyle: "dashed"`).
- Always curved or elbowed AROUND the main flow, never through it.
- Always exits the source on a different edge than the primary forward arrow.
- Color in violet (default for "feedback" / "learning") OR slate-500 if you want it to recede.

**Code:**
```python
feedback_arrow(start_xy=(1660, 750), end_xy=(540, 750), color="violet")
# Routes elbow path: out 60px, down 340px, left 1120px, up to end
```

## 8. Footer Panel

```
┌────────────────────────────────────────────────────────────────────┐
│ SLA TIERS    ESCALATION TRIGGERS    MODELS IN THE LOOP    GUARDRAILS │  ← uppercase 11px slate-500 headers
│ [P0 5min]    • neg sentiment         • Classifier: Haiku   • PII redaction │
│ [P1 1hr]     • conf < 0.85           • Reply: Sonnet       • approved-tone │
│ [P2 24hr]    • billing dispute       • Embed: Voyage v3    • audit log │
└────────────────────────────────────────────────────────────────────┘
```

**Geometry:** full canvas width × `100-140px`, fill `#F8FAFC` slate-50, stroke `#334155` slate-700 1.5px.

**Rules:**
- 4-5 columns of supplementary information.
- Section headers uppercase 11px slate-500.
- Body bullets 12-13px slate-900.
- Used for: SLAs, models, guardrails, contacts, last-updated.

**Code:**
```python
footer_panel(x=80, y=1130, w=1940, h=130, sections=[
    ("SLA TIERS", [...]),
    ("ESCALATION TRIGGERS", [...]),
    ("MODELS IN THE LOOP", [...]),
    ("GUARDRAILS", [...]),
])
```

## 9. Pillar Card (for framework layouts)

```
┌────────────────────┐
│ ⓪ Vision     22px  │ ← colored header band
│ where you're going │
│                    │
│ WHAT IT MEANS      │ ← 11px label
│ • mission          │
│ • north star       │ ← 14px bullets
│ • values           │
│                    │
│ KEY HABIT          │
│ Write it down.     │
│ Revisit monthly.   │
│                    │
│ ┌────────────────┐ │
│ │ MEASURE        │ │ ← inner metric card
│ │ VISION CLARITY │ │
│ │ weekly review  │ │
│ └────────────────┘ │
│                    │
│ ┌────────────────┐ │
│ │ REMEMBER       │ │ ← inner colored quote box
│ │ Without vision,│ │
│ │ you drift.     │ │
│ └────────────────┘ │
└────────────────────┘
```

**Geometry:** `240×530` typical (5 pillars). Header band `240×90`.

**Rules:**
- Numbered circle badge in header (white circle, colored number, 22px).
- Title 22-24px white in header.
- Tagline below badge in 12px white.
- Body sections separated by 11px uppercase labels.
- Inner metric card has white fill + colored border.
- Inner quote box has solid colored fill + white text.

## 10. Knowledge / Supply Block (side panel)

```
┌────────────────────────────┐
│ Knowledge Base       22px  │
│ vector search over docs    │
│ • 4,200 articles & FAQs    │
│ • product docs · runbooks  │
│ • policies · macros        │
│ refreshed nightly @ 02:00  │
└────────────────────────────┘
       │
       ↓ context retrieval
   [AI Reply node]
```

**Use:** when one component supplies context/data to another. Position as a side card with an arrow into the consuming node.

**Code:**
```python
supply_block(x=1740, y=300, w=280, h=170,
             title="Knowledge Base",
             subtitle="vector search over docs",
             items=["• 4,200 articles & FAQs", "• product docs · runbooks", "• policies · macros"],
             footnote="refreshed nightly (cron 02:00 UTC)",
             hue="violet")
```

## Component composition cheat sheet

For most diagrams you'll combine these in this rough recipe:

1. `title_bar` at top
2. `kpi_card` row (4 cards) below title — only if metrics matter
3. `stage_chip` row above main nodes
4. `main_node` row(s) — the core flow
5. `decision_diamond` for any branching point
6. `pill` rows for sub-features inside main nodes
7. `feedback_arrow` if there's a learning/retraining loop
8. `footer_panel` for any supplementary metadata
