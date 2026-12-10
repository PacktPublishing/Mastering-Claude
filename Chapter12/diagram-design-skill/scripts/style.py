"""
Canonical palette + size constants for the diagram-design skill.

Import this in any diagram script:
    from style import *

All colors are Tailwind 4 (https://tailwindcss.com/docs/colors).
Every hue exposes .fill (100-tier), .stroke (700-tier), .text (900-tier), .solid (500-tier).
"""

import os

# ============================================================
# STYLE MODE — flips font + roughness atomically
# ============================================================
# Set environment variable DIAGRAM_STYLE=sketch to switch all diagrams to sketch mode.
# Default is "polished".
STYLE = os.environ.get("DIAGRAM_STYLE", "polished")

if STYLE == "sketch":
    FONT       = "1"  # Virgil / Excalifont
    FONT_MONO  = "3"  # Cascadia
    ROUGHNESS  = 1
else:  # polished
    FONT       = "2"  # Helvetica
    FONT_MONO  = "3"  # Cascadia
    ROUGHNESS  = 0

ROUNDNESS  = {"type": 3}
STROKE_W   = 2
CANVAS_BG  = "#F8FAFC"  # off-white slate-50

# ============================================================
# TYPE SCALE (locked)
# ============================================================
H1            = 36   # Diagram title
H1_SUBTITLE   = 15
H2            = 22   # Section / stage chip / swim-lane
H3            = 18   # Node title
NODE_TITLE    = 16
BODY          = 13
BODY_SMALL    = 12
LABEL         = 11   # Mini-section labels (uppercase)
CAPTION       = 11

# ============================================================
# NEUTRALS (slate)
# ============================================================
WHITE         = "#FFFFFF"
SLATE_50      = "#F8FAFC"   # canvas
SLATE_100     = "#F1F5F9"   # neutral fill
SLATE_200     = "#E2E8F0"   # subtle border
SLATE_500     = "#64748B"   # muted text / labels
SLATE_700     = "#334155"   # body text / borders
SLATE_900     = "#0F172A"   # title text / hero

# Convenience aliases
NEUTRAL_FILL   = SLATE_100
NEUTRAL_STROKE = SLATE_700
NEUTRAL_TEXT   = SLATE_900
NEUTRAL_MUTED  = SLATE_500
NAVY           = SLATE_900

# ============================================================
# HUES — each is {fill, stroke, text, solid}
# ============================================================
INDIGO  = {"fill": "#E0E7FF", "stroke": "#4338CA", "text": "#312E81", "solid": "#6366F1"}
BLUE    = {"fill": "#DBEAFE", "stroke": "#1D4ED8", "text": "#1E3A8A", "solid": "#3B82F6"}
SKY     = {"fill": "#E0F2FE", "stroke": "#0369A1", "text": "#0C4A6E", "solid": "#0EA5E9"}
VIOLET  = {"fill": "#EDE9FE", "stroke": "#6D28D9", "text": "#4C1D95", "solid": "#8B5CF6"}
TEAL    = {"fill": "#CCFBF1", "stroke": "#0F766E", "text": "#134E4A", "solid": "#14B8A6"}
EMERALD = {"fill": "#DCFCE7", "stroke": "#15803D", "text": "#064E3B", "solid": "#22C55E"}
AMBER   = {"fill": "#FEF3C7", "stroke": "#B45309", "text": "#78350F", "solid": "#F59E0B"}
ORANGE  = {"fill": "#FFEDD5", "stroke": "#C2410C", "text": "#7C2D12", "solid": "#F97316"}
ROSE    = {"fill": "#FFE4E6", "stroke": "#BE123C", "text": "#881337", "solid": "#F43F5E"}
RED     = {"fill": "#FEE2E2", "stroke": "#B91C1C", "text": "#7F1D1D", "solid": "#EF4444"}

# Semantic aliases — always use these for state/role
SUCCESS  = EMERALD
WARNING  = AMBER
ERROR    = RED
INFO     = BLUE
AI       = VIOLET
DATA     = TEAL
EXTERNAL = ORANGE
NEUTRAL  = {"fill": SLATE_100, "stroke": SLATE_700, "text": SLATE_900, "solid": SLATE_500}

# Lookup table by name — use for dynamic palette selection
PALETTE = {
    "indigo": INDIGO, "blue": BLUE, "sky": SKY, "violet": VIOLET, "teal": TEAL,
    "emerald": EMERALD, "amber": AMBER, "orange": ORANGE, "rose": ROSE, "red": RED,
    "success": SUCCESS, "warning": WARNING, "error": ERROR, "info": INFO,
    "ai": AI, "data": DATA, "external": EXTERNAL, "neutral": NEUTRAL,
    "navy": NEUTRAL,  # navy is just a stronger neutral
}

# ============================================================
# OKABE-ITO (projector / colorblind-safe override)
# ============================================================
OKABE_ITO = {
    "orange":   {"solid": "#E69F00", "fill": "#FFE4BD", "stroke": "#A85F00", "text": "#3D1F00"},
    "sky":      {"solid": "#56B4E9", "fill": "#D5ECF7", "stroke": "#1E7BAE", "text": "#0A2E40"},
    "green":    {"solid": "#009E73", "fill": "#B7E8D8", "stroke": "#005C44", "text": "#001F17"},
    "yellow":   {"solid": "#F0E442", "fill": "#FBF6BC", "stroke": "#9A8E00", "text": "#3D3800"},
    "blue":     {"solid": "#0072B2", "fill": "#B5DAEC", "stroke": "#003B5C", "text": "#001624"},
    "vermilion":{"solid": "#D55E00", "fill": "#F2C7A8", "stroke": "#7A3600", "text": "#2B1300"},
    "purple":   {"solid": "#CC79A7", "fill": "#EFD2DF", "stroke": "#7A4565", "text": "#2B1825"},
    "black":    {"solid": "#000000", "fill": "#E2E8F0", "stroke": "#000000", "text": "#000000"},
}

# ============================================================
# SPACING SCALE (use one of these — never improvise)
# ============================================================
SP_4   = 4
SP_8   = 8
SP_16  = 16
SP_20  = 20   # canvas grid
SP_24  = 24
SP_32  = 32
SP_40  = 40
SP_64  = 64   # outer margin / inter-group gap
SP_96  = 96

GRID         = 20
OUTER_MARGIN = 64
CARD_PAD     = 18
INTRA_GAP    = 30
INTER_GAP    = 64
