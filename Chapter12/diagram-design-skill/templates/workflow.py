#!/usr/bin/env python3
"""
Linear workflow template — left → right pipeline with branching at a decision point.

EDIT the DATA block below, then run:
    python3 workflow.py

Produces: KPI strip + numbered stages + decision diamond + auto/human branches +
ticket update + dashed feedback loop + footer panel.
"""

import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'scripts'))
from style import *
from components import (
    title_bar, kpi_card, stage_chip, main_node, decision_diamond,
    pill, feedback_arrow, footer_panel, supply_block,
    rect, text, arrow, elbow_arrow,
)
from push import clear_then_batch

# ============================================================
# DATA — edit this block
# ============================================================
TITLE    = "Customer Support Automation Workflow"
SUBTITLE = "Inbound message → AI triage → reply or human review → resolved ticket"

KPIS = [
    ("AUTO-RESOLUTION RATE",  "72%",     "▲ +8% MoM",                     "emerald"),
    ("AVG FIRST RESPONSE",    "12s",     "84% faster than human",         "blue"),
    ("CUSTOMER SATISFACTION", "4.6 / 5", "12,400 surveys (last 30 days)", "teal"),
    ("TICKETS / DAY",         "8,200",   "≈ 1,400 hours saved",           "amber"),
]

STAGES = [
    # (num, name, color, x, y, w, h, title, subtitle, sub_pills_label, sub_pills)
    ("1", "INTAKE",     "navy",   80,  580, 280, 170, "Customer Message", "inbound from any channel",
     "channels", ["Email", "Web Chat", "In-app", "Social", "Phone IVR"]),
    ("2", "TRIAGE",     "teal",   400, 580, 280, 170, "AI Classifier",    "LLM intent / sentiment / language",
     "extracts", ["Intent", "Sentiment", "Priority", "Confidence"]),
]

DECISION_QUESTION = "Confidence ≥ 0.85?"

BRANCHES = [
    # ("up" or "down", num, name, color, title, subtitle, action_pills, threshold_label)
    ("up",   "4a", "AUTO-RESPOND", "emerald", "AI Reply",     "tone-matched · cited · personalized",
     ["Grounded", "Brand tone", "PII-safe", "Auto-send"], "≥ 0.85  →  AUTO"),
    ("down", "4b", "HUMAN ASSIST", "orange",  "Human Review", "agent inspects, edits, approves",
     ["Approve", "Edit", "Reject", "Escalate"], "< 0.85  →  REVIEW"),
]

TERMINAL = ("5", "RESOLUTION", "navy", "Ticket Update",
            "writes back to Zendesk / Salesforce",
            ["• status · resolution · tags", "• confidence · agent · SLA",
             "• transcript · KB sources"])

OUTCOMES = [("✓ Resolved", "emerald"), ("↑ Escalated", "red"), ("⏱ Pending", "amber")]

KB = ("Knowledge Base", "vector search over docs",
      ["• 4,200 articles & FAQs", "• product docs · runbooks", "• policies · macros"],
      "refreshed nightly (cron 02:00 UTC)")

FOOTER_SECTIONS = [
    ("SLA TIERS",            ["P0 · 5 min", "P1 · 1 hour", "P2 · 24 hours"]),
    ("ESCALATION TRIGGERS",  ["• negative sentiment + churn risk",
                              "• confidence < 0.85 OR PII detected",
                              "• billing dispute · refund · legal"]),
    ("MODELS IN THE LOOP",   ["• Classifier:  Claude Haiku",
                              "• Reply:       Claude Sonnet",
                              "• Embeddings: Voyage v3"]),
    ("GUARDRAILS",           ["• PII redaction on ingest",
                              "• approved-tone classifier",
                              "• audit log on every reply"]),
]

# ============================================================
# BUILD
# ============================================================
els = []

# Title
title_bar(els, 80, 30, TITLE, SUBTITLE)

# KPI strip
for i, (label, value, sub, accent) in enumerate(KPIS):
    kpi_card(els, x=80 + i*500, y=140, label=label, value=value, sub=sub, accent=accent)

# Stage chips above main row
chip_y = 540
for (num, name, color, x, y, w, h, *_rest) in STAGES:
    stage_chip(els, x=x, y=chip_y, num=num, name=name, color=color)

# Stage 3 chip (decision)
stage_chip(els, x=720, y=chip_y, num="3", name="ROUTE", color="amber", w=220)

# Stage 5 chip (resolution)
stage_chip(els, x=1380, y=chip_y, num=TERMINAL[0], name=TERMINAL[1], color=TERMINAL[2])

# Main row nodes
for (num, name, color, x, y, w, h, title, subtitle, pill_label, pills) in STAGES:
    main_node(els, x, y, w, h, title=title, subtitle=subtitle, hue=color)
    # sub-pills row inside the card
    text(els, x + 18, y + 82, pill_label + ":", size=LABEL, color=SLATE_500)
    px = x + 18
    py = y + 102
    for label in pills:
        pw = 12 + len(label) * 7
        if px + pw > x + w - 18:
            px = x + 18
            py += 32
        pill(els, px, py, label, color=color if color != "navy" else "blue", w=pw)
        px += pw + 8

# Decision diamond
decision_diamond(els, x=710, y=580, w=240, h=200, question=DECISION_QUESTION)

# Branch chips
stage_chip(els, x=1020, y=260, num=BRANCHES[0][1], name=BRANCHES[0][2], color=BRANCHES[0][3])
stage_chip(els, x=1020, y=740, num=BRANCHES[1][1], name=BRANCHES[1][2], color=BRANCHES[1][3])

# Branch nodes (up = AI reply, down = Human review)
for direction, num, name, color, title, subtitle, action_pills, _label in BRANCHES:
    by = 300 if direction == "up" else 780
    main_node(els, 1020, by, 280, 170, title=title, subtitle=subtitle, hue=color)
    text(els, 1020 + 18, by + 82, "actions:", size=LABEL, color=SLATE_500)
    px = 1020 + 18
    py = by + 102
    for ap in action_pills:
        pw = 12 + len(ap) * 7
        if px + pw > 1020 + 280 - 18:
            px = 1020 + 18
            py += 32
        pill(els, px, py, ap, color=color, w=pw)
        px += pw + 8

# Terminal node (Ticket Update)
main_node(els, 1380, 580, 280, 170, title=TERMINAL[3], subtitle=TERMINAL[4], hue=TERMINAL[2])
for i, line in enumerate(TERMINAL[5]):
    text(els, 1380 + 18, 580 + 82 + i*22, line, size=BODY, color=SLATE_900)

# Outcomes pills below terminal
text(els, 1380, 762, "OUTCOMES", size=LABEL, color=SLATE_500)
ox = 1380
for label, color in OUTCOMES:
    pw = 12 + len(label) * 7
    pill(els, ox, 780, label, color=color, w=pw)
    ox += pw + 10

# Knowledge Base supply block (top right)
supply_block(els, 1740, 300, 280, 170,
             title=KB[0], subtitle=KB[1], items=KB[2], footnote=KB[3], hue="violet")

# Arrows
arrow(els, 360, 665, 400, 665, color=NEUTRAL_STROKE)             # CM → Classifier
arrow(els, 680, 680, 710, 680, color=NEUTRAL_STROKE)             # Classifier → Diamond
elbow_arrow(els, 830, 580, [[0,0],[0,-195],[190,-195]], color=PALETTE["emerald"]["stroke"])  # diamond → AI reply
elbow_arrow(els, 830, 780, [[0,0],[0,85],[190,85]], color=PALETTE["orange"]["stroke"])      # diamond → human

text(els, 848, 510, BRANCHES[0][7], size=BODY_SMALL, color=PALETTE["emerald"]["stroke"])
text(els, 848, 830, BRANCHES[1][7], size=BODY_SMALL, color=PALETTE["orange"]["stroke"])

arrow(els, 1740, 385, 1300, 385, color=PALETTE["violet"]["stroke"])     # KB → AI reply
text(els, 1430, 360, "context retrieval", size=LABEL, color=PALETTE["violet"]["stroke"])

elbow_arrow(els, 1300, 385, [[0,0],[40,0],[40,235],[80,235]], color=PALETTE["emerald"]["stroke"])  # AI reply → ticket
elbow_arrow(els, 1300, 865, [[0,0],[40,0],[40,-155],[80,-155]], color=PALETTE["orange"]["stroke"])  # human → ticket

# Feedback loop (dashed, around the outside)
feedback_arrow(els, start_xy=(1660, 750), end_xy=(540, 750), color="violet", route="under")
text(els, 880, 1100, "feedback  ·  annotations  ·  weekly model retraining",
     size=BODY, color=PALETTE["violet"]["stroke"])

# Footer panel
footer_panel(els, x=80, y=1130, w=1940, h=130, sections=FOOTER_SECTIONS)

# Push
clear_then_batch(els)
