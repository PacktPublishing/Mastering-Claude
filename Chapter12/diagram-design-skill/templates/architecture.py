#!/usr/bin/env python3
"""
Layered system architecture — top-down, swim lanes per layer.

EDIT the DATA block below, then run:
    python3 architecture.py

Produces: title + N horizontal layers, each with a left label and a row of nodes.
"""

import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'scripts'))
from style import *
from components import title_bar, main_node, footer_panel, rect, text, arrow
from push import clear_then_batch

# ============================================================
# DATA — edit this block
# ============================================================
TITLE    = "Platform Architecture"
SUBTITLE = "Request flow from clients through edge, services, and data"

# Each layer: (label, color, [(node_title, node_subtitle, node_hue), ...])
LAYERS = [
    ("CLIENTS", "navy", [
        ("Web App",      "React / Next.js",  "navy"),
        ("Mobile App",   "iOS / Android",    "navy"),
        ("Partner API",  "REST / OAuth",     "navy"),
    ]),
    ("EDGE / API", "blue", [
        ("CDN",          "Cloudflare",        "blue"),
        ("API Gateway",  "auth · rate limit", "blue"),
        ("WebSocket",    "real-time events",  "blue"),
    ]),
    ("SERVICES", "emerald", [
        ("Auth Service",     "JWT / OAuth2",     "emerald"),
        ("Billing Service",  "Stripe webhooks",  "emerald"),
        ("Notification Svc", "email · SMS",      "emerald"),
        ("Search Service",   "Elastic / vectors", "emerald"),
    ]),
    ("DATA", "teal", [
        ("Postgres",     "primary store",        "teal"),
        ("Redis",        "cache · sessions",     "teal"),
        ("S3",           "files · assets",       "teal"),
        ("Kafka",        "event bus",            "teal"),
    ]),
]

FOOTER_SECTIONS = [
    ("SLA",          ["• 99.9% uptime", "• p99 < 200ms", "• RPO 1 min"]),
    ("DEPLOYMENT",   ["• AWS us-east-1 + eu-west-1", "• Kubernetes (EKS)", "• blue/green"]),
    ("OBSERVABILITY",["• OpenTelemetry traces", "• Prometheus + Grafana", "• PagerDuty alerts"]),
    ("SECURITY",     ["• mTLS service-to-service", "• Vault for secrets", "• SOC2 Type II"]),
]

# Layout
X0           = 80
TITLE_Y      = 30
LAYER_TOP    = 160
LAYER_H      = 200
LAYER_GAP    = 20
LAYER_LABEL_W = 140
NODE_W       = 200
NODE_H       = 120
NODE_GAP     = 30
NODE_Y_OFFSET = 50   # node y inside layer
CANVAS_W     = 2000
FOOTER_TOP   = LAYER_TOP + len(LAYERS) * (LAYER_H + LAYER_GAP) + 40

# ============================================================
# BUILD
# ============================================================
els = []
title_bar(els, X0, TITLE_Y, TITLE, SUBTITLE)

prev_layer_node_y = None
for li, (label, color, nodes) in enumerate(LAYERS):
    y = LAYER_TOP + li * (LAYER_H + LAYER_GAP)

    # Swim lane background (very subtle)
    rect(els, X0, y, CANVAS_W - 2*X0, LAYER_H, bg=SLATE_50, stroke=SLATE_200, sw=1)

    # Layer label on the left (UPPERCASE)
    text(els, X0 + 20, y + LAYER_H/2 - 12, label, size=H2, color=SLATE_700)

    # Nodes within the layer
    nodes_total_w = len(nodes) * NODE_W + (len(nodes) - 1) * NODE_GAP
    nodes_x0 = X0 + LAYER_LABEL_W + 40
    available = CANVAS_W - 2*X0 - LAYER_LABEL_W - 60
    if nodes_total_w < available:
        # center within available
        nodes_x0 += (available - nodes_total_w) / 2

    node_y = y + NODE_Y_OFFSET
    for ni, (n_title, n_sub, n_hue) in enumerate(nodes):
        nx = nodes_x0 + ni * (NODE_W + NODE_GAP)
        main_node(els, int(nx), node_y, NODE_W, NODE_H, title=n_title, subtitle=n_sub, hue=n_hue)

    # Vertical arrows from previous layer
    if prev_layer_node_y is not None:
        # connect the centers of adjacent layers — single connector for visual simplicity
        cx = X0 + LAYER_LABEL_W + 40 + (CANVAS_W - 2*X0 - LAYER_LABEL_W - 60) / 2
        arrow(els, int(cx), prev_layer_node_y + NODE_H, int(cx), node_y, color=SLATE_500, sw=2)
    prev_layer_node_y = node_y

# Footer
footer_panel(els, X0, FOOTER_TOP, CANVAS_W - 2*X0, 130, FOOTER_SECTIONS)

clear_then_batch(els)
