#!/usr/bin/env python3
"""
N-pillar framework template — strategy / OKR / capability decks.

EDIT the DATA block below, then run:
    python3 framework.py

Produces: title + N colored pillars + foundation strip.
"""

import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'scripts'))
from style import *
from components import title_bar, pillar_card, rect, text
from push import clear_then_batch

# ============================================================
# DATA — edit this block
# ============================================================
TITLE    = "How to Build a Successful Business"
SUBTITLE = "Five pillars on a foundation of execution and learning"

# Each pillar: (num, title, color, tagline, bullets, habit, measure, quote)
PILLARS = [
    ("1", "Vision",   "navy",
     "where you're going",
     ["• mission & purpose", "• 3-year north star", "• values you won't bend"],
     ("Write the vision down.",  "Revisit it monthly."),
     ("VISION CLARITY",          "weekly review"),
     ("Without vision,",         "you drift.")),

    ("2", "Customer", "blue",
     "the right problem",
     ["• talk to 50 users", "• painful & frequent", "• they'll pay for it"],
     ("Run 5 customer calls",    "every single week."),
     ("USER INTERVIEWS",         "5 / week"),
     ("Build for users,",        "not for yourself.")),

    ("3", "Product",  "emerald",
     "your unfair advantage",
     ["• 10× better, not 10%", "• ship fast, fix faster", "• loved, not just used"],
     ("Ship something new",      "every 7 days."),
     ("SHIP CADENCE",            "≤ 7 days"),
     ("10× better,",             "or skip it.")),

    ("4", "Team",     "orange",
     "people > everything",
     ["• hire slow, fire fast", "• complementary skills", "• shared ownership"],
     ("Give feedback weekly.",   "Praise in public."),
     ("TEAM NPS",                "> 60"),
     ("Hire people",             "you'd work for.")),

    ("5", "Finances", "violet",
     "cashflow > vanity",
     ["• positive unit econ", "• 18 months runway", "• know your numbers"],
     ("Review P&L weekly.",      "Watch cash daily."),
     ("NET MARGIN",              "> 0 by year 2"),
     ("Cash is oxygen.",         "Profit is muscle.")),
]

FOUNDATION = ("FOUNDATION",
              "Execution beats strategy.",
              "Discipline  ·  Adaptability  ·  Continuous Learning  ·  Long-term Thinking",
              "compound small wins daily — most businesses fail from neglect, not bad ideas")

# Layout knobs
PILLAR_W = 240
GAP      = 30
X0       = 80
TOP      = 200
BOT      = 730  # pillar bottom
F_TOP    = 770  # foundation strip top
F_HEIGHT = 140

# ============================================================
# BUILD
# ============================================================
els = []

title_bar(els, X0, 30, TITLE, SUBTITLE)

# Pillars
for i, (num, name, color, tag, bullets, habit, measure, quote) in enumerate(PILLARS):
    x = X0 + i * (PILLAR_W + GAP)
    pillar_card(els, x, TOP, PILLAR_W, BOT - TOP,
                num=num, title=name, color=color,
                tagline=tag, bullets=bullets, habit=habit,
                measure=measure, quote=quote)

# Foundation strip
total_w = len(PILLARS) * PILLAR_W + (len(PILLARS) - 1) * GAP
rect(els, X0, F_TOP, total_w, F_HEIGHT, bg=NAVY, stroke=NAVY, sw=0)
text(els, X0 + 30, F_TOP + 18,  FOUNDATION[0], size=BODY_SMALL, color=SLATE_500)
text(els, X0 + 30, F_TOP + 40,  FOUNDATION[1], size=26, color=WHITE)
text(els, X0 + 30, F_TOP + 82,  FOUNDATION[2], size=BODY + 1, color=WHITE)
text(els, X0 + 30, F_TOP + 110, FOUNDATION[3], size=BODY_SMALL, color=SLATE_500)

clear_then_batch(els)
