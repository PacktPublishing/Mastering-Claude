"""
Reusable component generators. Each function appends to (and returns) a list of
Excalidraw element dicts ready to be POSTed to /api/elements/batch.

Import:
    from components import (
        title_bar, kpi_card, stage_chip, main_node, decision_diamond,
        pill, feedback_arrow, footer_panel, pillar_card, supply_block,
        rect, text, ellipse, diamond_shape, arrow, elbow_arrow,
    )

All components take an `els` list as the first argument and append into it.
This lets you compose diagrams declaratively:

    els = []
    title_bar(els, x=80, y=30, title="My Diagram", subtitle="...")
    kpi_card(els, x=80, y=140, label="...", value="72%", sub="▲ +8%")
    ...
    push.clear_then_batch(els)  # ship to canvas
"""

from style import (
    FONT, FONT_MONO, ROUGHNESS, ROUNDNESS, STROKE_W,
    H1, H1_SUBTITLE, H2, H3, NODE_TITLE, BODY, BODY_SMALL, LABEL, CAPTION,
    WHITE, SLATE_50, SLATE_100, SLATE_200, SLATE_500, SLATE_700, SLATE_900,
    NEUTRAL_FILL, NEUTRAL_STROKE, NEUTRAL_TEXT, NEUTRAL_MUTED, NAVY,
    PALETTE, NEUTRAL,
    SP_8, SP_16, SP_20, SP_24, SP_64,
    CARD_PAD, INTRA_GAP,
)

# ============================================================
# Low-level primitives
# ============================================================

def rect(els, x, y, w, h, *, bg=None, stroke=NEUTRAL_STROKE, sw=STROKE_W,
         fill="solid", rough=ROUGHNESS, rounded=True):
    e = {"type": "rectangle", "x": x, "y": y, "width": w, "height": h,
         "strokeColor": stroke, "strokeWidth": sw, "roughness": rough}
    if rounded:
        e["roundness"] = ROUNDNESS
    if bg:
        e["backgroundColor"] = bg
        e["fillStyle"] = fill
    els.append(e)
    return e

def diamond_shape(els, x, y, w, h, *, bg=None, stroke=NEUTRAL_STROKE, sw=STROKE_W,
                  fill="solid", rough=ROUGHNESS):
    e = {"type": "diamond", "x": x, "y": y, "width": w, "height": h,
         "strokeColor": stroke, "strokeWidth": sw, "roughness": rough}
    if bg:
        e["backgroundColor"] = bg
        e["fillStyle"] = fill
    els.append(e)
    return e

def ellipse(els, x, y, w, h, *, bg=None, stroke=NEUTRAL_STROKE, sw=STROKE_W,
            fill="solid", rough=ROUGHNESS):
    e = {"type": "ellipse", "x": x, "y": y, "width": w, "height": h,
         "strokeColor": stroke, "strokeWidth": sw, "roughness": rough}
    if bg:
        e["backgroundColor"] = bg
        e["fillStyle"] = fill
    els.append(e)
    return e

def text(els, x, y, t, *, size=BODY, color=SLATE_900, font=None, align="left"):
    """Add a text element. Never sets width — Excalidraw auto-sizes."""
    els.append({
        "type": "text", "x": x, "y": y, "text": t,
        "fontSize": size, "strokeColor": color,
        "fontFamily": font or FONT, "textAlign": align,
    })

def arrow(els, x1, y1, x2, y2, *, color=NEUTRAL_STROKE, sw=STROKE_W,
          dashed=False, curved=False):
    e = {"type": "arrow", "x": x1, "y": y1,
         "width": x2 - x1, "height": y2 - y1,
         "points": [[0, 0], [x2 - x1, y2 - y1]],
         "strokeColor": color, "strokeWidth": sw, "roughness": ROUGHNESS}
    if dashed:
        e["strokeStyle"] = "dashed"
    if curved:
        e["roundness"] = {"type": 2}
    els.append(e)
    return e

def elbow_arrow(els, x, y, points, *, color=NEUTRAL_STROKE, sw=STROKE_W,
                dashed=False):
    """Multi-segment arrow with relative points (first point should be [0,0])."""
    e = {"type": "arrow", "x": x, "y": y, "points": points,
         "strokeColor": color, "strokeWidth": sw, "roughness": ROUGHNESS,
         "roundness": {"type": 2}}
    if dashed:
        e["strokeStyle"] = "dashed"
    els.append(e)
    return e

# ============================================================
# Component 1: Title bar
# ============================================================

def title_bar(els, x, y, title, subtitle=None):
    """Top-left title block. H1 in slate-900, optional subtitle in slate-700."""
    text(els, x, y, title, size=H1, color=SLATE_900)
    if subtitle:
        text(els, x, y + 60, subtitle, size=H1_SUBTITLE, color=SLATE_700)

# ============================================================
# Component 2: KPI card
# ============================================================

def kpi_card(els, x, y, label, value, sub, accent="emerald", w=460, h=110):
    """Metric card with left accent bar."""
    p = PALETTE.get(accent, PALETTE["emerald"])
    rect(els, x, y, w, h, bg=WHITE, stroke=NAVY, sw=1.5)
    rect(els, x, y, 6, h, bg=p["stroke"], stroke=p["stroke"], sw=0, rounded=False)
    text(els, x + 24, y + 14, label, size=LABEL, color=SLATE_500)
    text(els, x + 24, y + 36, value, size=32, color=NAVY)
    text(els, x + 24, y + 78, sub, size=BODY_SMALL, color=p["stroke"])

# ============================================================
# Component 3: Stage chip
# ============================================================

def stage_chip(els, x, y, num, name, color="navy", w=280, h=36):
    """Numbered colored bar above a stage. White text on solid fill."""
    p = PALETTE.get(color, NEUTRAL)
    fill = p["stroke"] if color != "navy" else NAVY
    rect(els, x, y, w, h, bg=fill, stroke=fill, sw=0)
    text(els, x + 16, y + 9, f"STAGE {num}  ·  {name}", size=BODY, color=WHITE)

# ============================================================
# Component 4: Main node
# ============================================================

def main_node(els, x, y, w, h, title, subtitle=None, hue="navy", sub_pills=None):
    """Card with colored border, title at top, optional subtitle and sub-pills."""
    p = PALETTE.get(hue, NEUTRAL)
    rect(els, x, y, w, h, bg=p["fill"], stroke=p["stroke"], sw=STROKE_W)
    text(els, x + 18, y + 14, title, size=H2, color=p["stroke"])
    if subtitle:
        text(els, x + 18, y + 50, subtitle, size=BODY_SMALL, color=SLATE_700)
    if sub_pills:
        text(els, x + 18, y + 82, "tools:", size=LABEL, color=SLATE_500)
        # Row of pills below
        px = x + 18
        py = y + 102
        for label in sub_pills:
            pw = 12 + len(label) * 7
            pill(els, px, py, label, color=hue, w=pw)
            px += pw + 8

# ============================================================
# Component 5: Decision diamond
# ============================================================

def decision_diamond(els, x, y, w, h, question):
    """Amber diamond with centered question text."""
    p = PALETTE["amber"]
    diamond_shape(els, x, y, w, h, bg=p["fill"], stroke=p["stroke"], sw=STROKE_W)
    # Center text inside diamond
    cx = x + w/2
    cy = y + h/2
    # Excalidraw doesn't auto-center, so estimate label width and offset
    est_w = len(question) * 11   # ~11px per char at size 18
    text(els, cx - est_w/2, cy - 12, question, size=H3, color=NAVY)

# ============================================================
# Component 6: Status / outcome pill
# ============================================================

def pill(els, x, y, label, color="emerald", w=None, h=26):
    """Rounded pill with semantic color."""
    p = PALETTE.get(color, NEUTRAL)
    if w is None:
        w = 12 + len(label) * 7
    rect(els, x, y, w, h, bg=p["fill"], stroke=p["stroke"], sw=1)
    text(els, x + 8, y + 6, label, size=LABEL, color=NAVY)

# ============================================================
# Component 7: Feedback arrow (dashed loop)
# ============================================================

def feedback_arrow(els, start_xy, end_xy, color="violet", route="under"):
    """Dashed arrow that routes around the main flow.

    route="under": exit start, go down, left, up to end
    route="over":  exit start, go up, right, down to end
    """
    p = PALETTE.get(color, PALETTE["violet"])
    sx, sy = start_xy
    ex, ey = end_xy
    if route == "under":
        below_y = max(sy, ey) + 320
        elbow_arrow(els, sx, sy, [
            [0, 0],
            [60, 0],
            [60, below_y - sy],
            [ex - sx - 60, below_y - sy],
            [ex - sx - 60, ey - sy],
        ], color=p["stroke"], dashed=True)
    else:  # over
        above_y = min(sy, ey) - 200
        elbow_arrow(els, sx, sy, [
            [0, 0],
            [0, above_y - sy],
            [ex - sx, above_y - sy],
            [ex - sx, ey - sy],
        ], color=p["stroke"], dashed=True)

# ============================================================
# Component 8: Footer panel
# ============================================================

def footer_panel(els, x, y, w, h, sections):
    """Footer strip with N columns of supplementary info.

    sections: list of (header, [bullets]) tuples.
    """
    rect(els, x, y, w, h, bg=SLATE_50, stroke=NEUTRAL_STROKE, sw=1.5)
    if not sections:
        return
    col_w = (w - 60) / len(sections)
    for i, (header, bullets) in enumerate(sections):
        cx = x + 30 + i * col_w
        text(els, cx, y + 14, header, size=LABEL, color=SLATE_500)
        for j, b in enumerate(bullets):
            text(els, cx, y + 36 + j * 22, b, size=BODY, color=SLATE_900)

# ============================================================
# Component 9: Pillar card (for framework layouts)
# ============================================================

def pillar_card(els, x, y, w, h, num, title, color, *,
                tagline=None, bullets=None, habit=None,
                measure=None, quote=None):
    """Vertical pillar card with header band, body sections, footer quote.

    measure: (label, value) tuple
    quote:   (line1, line2) tuple — appears in colored REMEMBER box at bottom
    """
    p = PALETTE.get(color, NEUTRAL)
    fill = p["stroke"]

    # outer pillar
    rect(els, x, y, w, h, bg=SLATE_50, stroke=fill, sw=STROKE_W)

    # header band
    rect(els, x, y, w, 90, bg=fill, stroke=fill, sw=0)

    # number badge
    ellipse(els, x + 18, y + 20, 50, 50, bg=WHITE, stroke=WHITE, sw=0)
    text(els, x + 36, y + 33, str(num), size=H2, color=fill)

    # title
    text(els, x + 82, y + 22, title, size=H2 + 2, color=WHITE)
    if tagline:
        text(els, x + 18, y + 72, tagline, size=BODY_SMALL, color=WHITE)

    # body
    cy = y + 108

    if bullets:
        text(els, x + 18, cy, "WHAT IT MEANS", size=LABEL, color=SLATE_500)
        for i, b in enumerate(bullets):
            text(els, x + 18, cy + 24 + i * 28, b, size=BODY + 1, color=SLATE_900)
        cy += 24 + len(bullets) * 28 + 20

    if habit:
        text(els, x + 18, cy, "KEY HABIT", size=LABEL, color=SLATE_500)
        for i, line in enumerate(habit if isinstance(habit, (list, tuple)) else [habit]):
            text(els, x + 18, cy + 24 + i * 24, line, size=BODY + 1, color=SLATE_900)
        cy += 24 + (len(habit) if isinstance(habit, (list, tuple)) else 1) * 24 + 20

    if measure:
        m_label, m_value = measure
        rect(els, x + 18, cy, w - 36, 90, bg=WHITE, stroke=fill, sw=1.5)
        text(els, x + 30, cy + 12, "MEASURE", size=LABEL, color=SLATE_500)
        text(els, x + 30, cy + 33, m_label, size=BODY_SMALL, color=SLATE_700)
        text(els, x + 30, cy + 57, m_value, size=20, color=fill)
        cy += 90 + 20

    if quote:
        rect(els, x + 18, cy, w - 36, 90, bg=fill, stroke=fill, sw=0)
        text(els, x + 30, cy + 12, "REMEMBER", size=LABEL, color=WHITE)
        for i, line in enumerate(quote):
            text(els, x + 30, cy + 36 + i * 22, line, size=BODY + 1, color=WHITE)

# ============================================================
# Component 10: Supply block (side knowledge/data box)
# ============================================================

def supply_block(els, x, y, w, h, title, items, hue="violet", subtitle=None, footnote=None):
    p = PALETTE.get(hue, PALETTE["violet"])
    rect(els, x, y, w, h, bg=p["fill"], stroke=p["stroke"], sw=STROKE_W)
    text(els, x + 18, y + 14, title, size=H2, color=p["stroke"])
    if subtitle:
        text(els, x + 18, y + 50, subtitle, size=BODY_SMALL, color=SLATE_700)
    cy = y + (78 if subtitle else 50)
    for item in items:
        text(els, x + 18, cy, item, size=BODY, color=SLATE_900)
        cy += 22
    if footnote:
        text(els, x + 18, y + h - 28, footnote, size=LABEL, color=SLATE_500)
