#!/usr/bin/env python3
"""
Decision tree template — top-down branching logic.

EDIT the TREE block below, then run:
    python3 decision_tree.py

Produces: a binary decision tree with diamonds for questions and rectangles
for terminal actions.
"""

import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'scripts'))
from style import *
from components import title_bar, main_node, decision_diamond, rect, text, arrow, elbow_arrow, pill
from push import clear_then_batch

# ============================================================
# DATA — edit this block
# ============================================================
TITLE    = "Customer Refund Eligibility"
SUBTITLE = "Decision tree for support agents and the AI triage system"

# Tree nodes — each "decision" has yes/no children. Each "action" is terminal.
# Format: dict with type ("decision" | "action"), label, hue, children
TREE = {
    "type": "decision",
    "label": "Within 30 days of purchase?",
    "yes": {
        "type": "decision",
        "label": "Product unused / unopened?",
        "yes": {
            "type": "action",
            "label": "Full refund",
            "hue": "emerald",
            "subtitle": "auto-approve via API",
        },
        "no": {
            "type": "decision",
            "label": "Defect or wrong item?",
            "yes": {
                "type": "action",
                "label": "Full refund + apology",
                "hue": "emerald",
                "subtitle": "agent reviews, then auto",
            },
            "no": {
                "type": "action",
                "label": "Store credit (50%)",
                "hue": "amber",
                "subtitle": "manual review",
            },
        },
    },
    "no": {
        "type": "decision",
        "label": "Premium tier customer?",
        "yes": {
            "type": "action",
            "label": "Goodwill gesture",
            "hue": "amber",
            "subtitle": "manager discretion",
        },
        "no": {
            "type": "action",
            "label": "Decline politely",
            "hue": "red",
            "subtitle": "explain policy",
        },
    },
}

# Layout
X_CENTER = 1000
Y_TOP    = 160
LEVEL_GAP = 200    # vertical distance between levels
NODE_W   = 220
NODE_H   = 100
DIAMOND_W = 240
DIAMOND_H = 130

# ============================================================
# BUILD
# ============================================================
els = []
title_bar(els, 80, 30, TITLE, SUBTITLE)

def render(node, x, y, x_spread):
    """Recursively render a tree node centered at (x, y) with horizontal spread."""
    if node["type"] == "action":
        nx = x - NODE_W/2
        main_node(els, int(nx), y, NODE_W, NODE_H,
                  title=node["label"], subtitle=node.get("subtitle", ""),
                  hue=node["hue"])
        return

    # decision
    dx = x - DIAMOND_W/2
    decision_diamond(els, int(dx), y, DIAMOND_W, DIAMOND_H, question=node["label"])

    # Compute child positions
    yes_x = x + x_spread
    no_x  = x - x_spread
    child_y = y + LEVEL_GAP

    # Branch arrows
    arrow(els, int(x), y + DIAMOND_H, int(yes_x), child_y, color=PALETTE["emerald"]["stroke"], sw=2)
    arrow(els, int(x), y + DIAMOND_H, int(no_x),  child_y, color=PALETTE["red"]["stroke"], sw=2)

    # Branch labels (near the diamond, not midline)
    text(els, int(x) + 30, y + DIAMOND_H + 8, "YES", size=LABEL, color=PALETTE["emerald"]["stroke"])
    text(els, int(x) - 60, y + DIAMOND_H + 8, "NO",  size=LABEL, color=PALETTE["red"]["stroke"])

    # Recurse
    render(node["yes"], yes_x, child_y, x_spread / 2)
    render(node["no"],  no_x,  child_y, x_spread / 2)

render(TREE, X_CENTER, Y_TOP, x_spread=400)

clear_then_batch(els)
