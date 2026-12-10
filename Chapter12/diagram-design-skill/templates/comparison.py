#!/usr/bin/env python3
"""
Side-by-side comparison template — N options with identical structure.

EDIT the DATA block below, then run:
    python3 comparison.py

Produces: title + N cards in a row, each with header, feature list, and price/CTA.
"""

import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'scripts'))
from style import *
from components import title_bar, rect, text, ellipse, pill
from push import clear_then_batch

# ============================================================
# DATA — edit this block
# ============================================================
TITLE    = "Choose Your Plan"
SUBTITLE = "Compare features across our three tiers"

# Each option: (name, tagline, color, features, footer_label, footer_value, recommended)
OPTIONS = [
    ("Starter", "for individuals exploring", "navy", [
        "1 user",
        "5 projects",
        "Community support",
        "Basic analytics",
        "—",
        "—",
    ], "PRICE", "$0 / mo", False),

    ("Pro", "for growing teams", "blue", [
        "Up to 10 users",
        "Unlimited projects",
        "Email support (24h)",
        "Advanced analytics",
        "API access",
        "Custom integrations",
    ], "PRICE", "$49 / mo / user", True),  # ← recommended

    ("Enterprise", "for large organizations", "violet", [
        "Unlimited users",
        "Unlimited projects",
        "Dedicated CSM",
        "Custom analytics",
        "API + SLA",
        "SSO / SCIM / audit",
    ], "PRICE", "Talk to sales", False),
]

# Layout
CARD_W = 380
CARD_H = 600
GAP    = 40
X0     = 80
TOP    = 160

# ============================================================
# BUILD
# ============================================================
els = []
title_bar(els, X0, 30, TITLE, SUBTITLE)

for i, (name, tag, color, features, foot_label, foot_value, recommended) in enumerate(OPTIONS):
    x = X0 + i * (CARD_W + GAP)
    p = PALETTE[color]

    # Card outer
    rect(els, x, TOP, CARD_W, CARD_H, bg=WHITE, stroke=p["stroke"],
         sw=3 if recommended else 1.5)

    # Recommended ribbon
    if recommended:
        pill(els, x + 16, TOP - 14, "RECOMMENDED", color=color, w=140)

    # Header band
    rect(els, x, TOP, CARD_W, 110, bg=p["fill"], stroke=p["stroke"], sw=0)
    text(els, x + 24, TOP + 20, name, size=H1, color=p["stroke"])
    text(els, x + 24, TOP + 70, tag, size=BODY + 2, color=SLATE_700)

    # Features list
    for j, f in enumerate(features):
        text(els, x + 24, TOP + 150 + j*36, "•  " + f, size=BODY + 1, color=SLATE_900)

    # Footer (price)
    rect(els, x + 1, TOP + CARD_H - 100, CARD_W - 2, 99,
         bg=SLATE_50, stroke=p["stroke"], sw=0, rounded=False)
    text(els, x + 24, TOP + CARD_H - 88, foot_label, size=LABEL, color=SLATE_500)
    text(els, x + 24, TOP + CARD_H - 60, foot_value, size=H2, color=p["stroke"])

clear_then_batch(els)
