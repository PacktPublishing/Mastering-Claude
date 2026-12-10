#!/usr/bin/env python3
"""
Customer journey timeline template — horizontal stages with emotion track.

EDIT the JOURNEY block below, then run:
    python3 journey.py

Produces: stage labels along top + touchpoint cards + emotion line + annotations.
"""

import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'scripts'))
from style import *
from components import title_bar, rect, text, ellipse, pill, arrow, elbow_arrow
from push import clear_then_batch

# ============================================================
# DATA — edit this block
# ============================================================
TITLE    = "Customer Journey — Onboarding"
SUBTITLE = "From first touch to first value, mapped to emotion"

# Each stage: (name, touchpoint, emotion 0..10, action_color, annotation, ann_kind)
# emotion: 0 = bottom (frustrated), 5 = neutral, 10 = top (delighted)
STAGES = [
    ("Awareness",      "Saw an ad",           5, "blue",    "drives 30% of signups",     "info"),
    ("Consideration",  "Visited landing",     6, "blue",    "demos boost conversion 3x", "info"),
    ("Trial",          "Started free trial",  7, "emerald", "aha moment if they invite team", "success"),
    ("Setup",          "Connected first tool", 4, "amber",   "30% drop-off here — UX debt", "warning"),
    ("First Value",    "Sent first message",  9, "emerald", "primary activation event",   "success"),
    ("Retention",      "Weekly habit formed", 8, "emerald", "QBR cadence builds advocacy", "info"),
]

# Layout
X0        = 100
TOP       = 160
TIMELINE_Y = 360
STAGE_W   = 280
STAGE_GAP = 30
EMOTION_TOP = 320  # high y
EMOTION_BOT = 480  # low y (frustrated)

# ============================================================
# BUILD
# ============================================================
els = []
title_bar(els, X0, 30, TITLE, SUBTITLE)

# Stage labels (top row)
for i, (name, _tp, _e, _c, _a, _ak) in enumerate(STAGES):
    x = X0 + i * (STAGE_W + STAGE_GAP)
    text(els, x, TOP, name.upper(), size=LABEL, color=SLATE_500)

# Touchpoint cards
for i, (_n, tp, _e, color, _a, _ak) in enumerate(STAGES):
    x = X0 + i * (STAGE_W + STAGE_GAP)
    p = PALETTE[color]
    rect(els, x, TOP + 30, STAGE_W, 100, bg=p["fill"], stroke=p["stroke"], sw=2)
    text(els, x + 18, TOP + 42, tp, size=H3, color=p["stroke"])
    # mini ellipse for "touch"
    ellipse(els, x + STAGE_W - 50, TOP + 50, 32, 32, bg=WHITE, stroke=p["stroke"], sw=2)

# Timeline base line
total_w = len(STAGES) * STAGE_W + (len(STAGES) - 1) * STAGE_GAP
arrow(els, X0, TIMELINE_Y, X0 + total_w, TIMELINE_Y, color=SLATE_500, sw=2)

# Emotion line — connect points
def emotion_y(level):
    # level 0..10 → y = EMOTION_BOT..EMOTION_TOP
    return EMOTION_BOT - (level / 10) * (EMOTION_BOT - EMOTION_TOP)

# Tick marks for emotion levels (subtle)
for label_text, lev in [("DELIGHTED", 10), ("NEUTRAL", 5), ("FRUSTRATED", 0)]:
    text(els, X0 - 80, emotion_y(lev) - 6, label_text, size=LABEL, color=SLATE_500)
    arrow(els, X0 - 8, emotion_y(lev), X0 + total_w, emotion_y(lev),
          color=SLATE_200, sw=1)

# Plot emotion as connected line
prev_xy = None
for i, (_n, _tp, e, color, _a, _ak) in enumerate(STAGES):
    cx = X0 + i * (STAGE_W + STAGE_GAP) + STAGE_W/2
    cy = emotion_y(e)
    p = PALETTE[color]
    # dot
    ellipse(els, int(cx) - 6, int(cy) - 6, 12, 12, bg=p["stroke"], stroke=p["stroke"], sw=0)
    if prev_xy is not None:
        px, py = prev_xy
        arrow(els, int(px), int(py), int(cx), int(cy), color=SLATE_700, sw=2)
    prev_xy = (cx, cy)

# Annotations below
ANN_TOP = 540
for i, (_n, _tp, _e, color, ann, ak) in enumerate(STAGES):
    cx = X0 + i * (STAGE_W + STAGE_GAP) + STAGE_W/2
    p = PALETTE[ak] if ak in PALETTE else PALETTE["info"]
    pw = 12 + len(ann) * 7
    pill(els, int(cx) - pw/2, ANN_TOP, ann, color=ak if ak in PALETTE else "info", w=int(pw))

clear_then_batch(els)
