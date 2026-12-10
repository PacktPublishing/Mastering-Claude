#!/usr/bin/env python3
"""
AI News Infographic Generator
[Your Brand] — Design System v1.0

Generates 1280×720 HTML infographics matching the AI Infographic Design Spec.
Usage:
    python generate_infographic.py --content '<JSON>' --output '/path/to/output.html'
    python generate_infographic.py --content-file content.json --output output.html
"""

import argparse
import json
import sys
import html as html_module
from pathlib import Path

# ─────────────────────────────────────────
# Design system tokens
# ─────────────────────────────────────────
COLORS = {
    "bg_primary":    "#0A0E1A",
    "bg_panel":      "#0F1628",
    "bg_card":       "#111827",
    "accent_cyan":   "#00D4FF",
    "accent_violet": "#7B61FF",
    "accent_green":  "#00FF94",
    "text_primary":  "#FFFFFF",
    "text_secondary":"#CBD5E1",
    "text_muted":    "#8892A4",
    "divider":       "#1E2A3A",
    "trend_down":    "#FF4D4D",
}

STEP_COLORS = ["#00D4FF", "#7B61FF", "#00FF94", "#00D4FF", "#7B61FF"]
STEP_TEXT_COLORS = ["#0A0E1A", "#FFFFFF", "#0A0E1A", "#0A0E1A", "#FFFFFF"]


def e(text):
    """HTML-escape a string."""
    return html_module.escape(str(text)) if text else ""


def base_shell(content_html: str, slide_type: str = "", page_num: str = "1 / 1") -> str:
    """Wrap content in the standard 1280×720 canvas shell."""
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=1280">
<title>AI Infographic — [Your Brand]</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
  * {{ margin: 0; padding: 0; box-sizing: border-box; }}
  body {{
    width: 1280px;
    height: 720px;
    background: {COLORS['bg_primary']};
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    overflow: hidden;
    display: block;
  }}
  .canvas {{
    position: relative;
    width: 1280px;
    height: 720px;
    background: {COLORS['bg_primary']};
    overflow: hidden;
  }}
  .dot-grid {{
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-image: radial-gradient(circle, {COLORS['divider']} 1px, transparent 1px);
    background-size: 24px 24px;
    opacity: 0.18;
    pointer-events: none;
    z-index: 0;
  }}
  .accent-bar {{
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 4px;
    background: linear-gradient(90deg, {COLORS['accent_cyan']} 0%, {COLORS['accent_violet']} 100%);
    z-index: 10;
  }}
  .footer-bar {{
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 28px;
    background: #080B14;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 40px;
    font-size: 9px;
    color: {COLORS['text_muted']};
    letter-spacing: 0.06em;
    z-index: 10;
    border-top: 1px solid {COLORS['divider']};
  }}
  .safe-zone {{
    position: absolute;
    top: 44px;
    left: 40px;
    right: 40px;
    bottom: 36px;
    z-index: 1;
    display: flex;
    flex-direction: column;
  }}
  .tag {{
    display: inline-block;
    background: {COLORS['accent_cyan']};
    color: {COLORS['bg_primary']};
    font-size: 10px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 4px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    width: fit-content;
  }}
  .tag-violet {{
    background: {COLORS['accent_violet']};
    color: #fff;
  }}
</style>
</head>
<body>
<div class="canvas">
  <div class="dot-grid"></div>
  <div class="accent-bar"></div>
  <div class="safe-zone">
    {content_html}
  </div>
  <div class="footer-bar">
    <span>AI INFOGRAPHIC SERIES — [YOUR BRAND]</span>
    <span>PAGE {e(page_num)}</span>
  </div>
</div>
</body>
</html>"""


# ─────────────────────────────────────────
# Slide Type Renderers
# ─────────────────────────────────────────

def render_type_a(d: dict) -> str:
    """Type A — News Headline: left 60% text + right 40% stat panel."""
    tag = d.get("category_tag", "BREAKING")
    headline = d.get("headline", "Headline Text Here")
    subheadline = d.get("subheadline", "")
    bullets = d.get("bullets", [])
    stat = d.get("stat", {})
    stat_value = stat.get("value", "—") if isinstance(stat, dict) else str(stat)
    stat_label = stat.get("label", "") if isinstance(stat, dict) else ""
    source = d.get("source", "")

    bullets_html = "".join(
        f'<li style="font-size:9px;color:{COLORS["text_muted"]};padding-left:14px;position:relative;line-height:1.5;">'
        f'<span style="position:absolute;left:0;color:{COLORS["accent_cyan"]};font-size:11px;">•</span>{e(b)}</li>'
        for b in bullets[:3]
    )

    return f"""
<div style="display:flex;height:100%;gap:24px;align-items:center;">

  <!-- LEFT 60% -->
  <div style="flex:0 0 57%;display:flex;flex-direction:column;justify-content:center;gap:16px;">
    <span class="tag">{e(tag)}</span>
    <h1 style="font-size:32px;font-weight:800;color:{COLORS['text_primary']};line-height:1.15;letter-spacing:-0.02em;">
      {e(headline)}
    </h1>
    <p style="font-size:11px;color:{COLORS['text_secondary']};line-height:1.65;max-width:500px;">
      {e(subheadline)}
    </p>
    <p style="font-size:8px;font-style:italic;color:{COLORS['text_muted']};margin-top:auto;">{e(source)}</p>
  </div>

  <!-- RIGHT 40% — Stat panel -->
  <div style="flex:1;background:{COLORS['bg_panel']};border-radius:14px;border:1px solid {COLORS['divider']};
              padding:28px;display:flex;flex-direction:column;align-items:center;justify-content:center;
              gap:10px;min-height:220px;box-shadow:0 0 30px rgba(0,212,255,0.08);">
    <div style="font-size:56px;font-weight:800;color:{COLORS['accent_cyan']};line-height:1;letter-spacing:-0.03em;">
      {e(stat_value)}
    </div>
    <div style="font-size:11px;color:{COLORS['text_secondary']};text-align:center;font-weight:600;">
      {e(stat_label)}
    </div>
    <div style="width:48px;height:2px;background:linear-gradient(90deg,{COLORS['accent_cyan']},{COLORS['accent_violet']});
                border-radius:2px;margin:4px 0;"></div>
    {'<ul style="list-style:none;margin-top:8px;display:flex;flex-direction:column;gap:7px;width:100%;">' +
     bullets_html + '</ul>' if bullets_html else ''}
  </div>
</div>"""


def render_type_b(d: dict) -> str:
    """Type B — Trend Overview: 3-column trend cards."""
    tag = d.get("category_tag", "TREND OVERVIEW")
    headline = d.get("headline", "Three AI Trends This Week")
    subheadline = d.get("subheadline", "")
    trends = d.get("trends", [])
    source = d.get("source", "")

    card_top_colors = [COLORS["accent_cyan"], COLORS["accent_violet"], COLORS["accent_green"]]
    stat_colors = [COLORS["accent_cyan"], COLORS["accent_violet"], COLORS["accent_green"]]

    cards_html = ""
    for i, trend in enumerate(trends[:3]):
        icon = trend.get("icon", "🔷")
        title = trend.get("title", f"Trend {i+1}")
        desc = trend.get("description", "")
        stat_text = trend.get("stat", "")
        top_color = card_top_colors[i % 3]
        stat_color = stat_colors[i % 3]
        cards_html += f"""
        <div style="flex:1;background:{COLORS['bg_card']};border:1px solid {COLORS['divider']};border-radius:12px;
                    padding:20px;display:flex;flex-direction:column;gap:10px;position:relative;overflow:hidden;">
          <div style="position:absolute;top:0;left:0;right:0;height:3px;background:{top_color};"></div>
          <div style="font-size:28px;">{e(icon)}</div>
          <div style="font-size:13px;font-weight:700;color:{COLORS['text_primary']};line-height:1.2;">{e(title)}</div>
          <p style="font-size:9px;color:{COLORS['text_secondary']};line-height:1.55;flex:1;">{e(desc)}</p>
          {'<div style="margin-top:auto;font-size:13px;font-weight:700;color:' + stat_color + ';">' + e(stat_text) + '</div>' if stat_text else ''}
        </div>"""

    # Pad to 3 cards if fewer provided
    while len(trends) < 3:
        cards_html += f"""
        <div style="flex:1;background:{COLORS['bg_card']};border:1px solid {COLORS['divider']};border-radius:12px;padding:20px;"></div>"""
        trends.append({})

    return f"""
<div style="display:flex;flex-direction:column;gap:14px;height:100%;">
  <div>
    <span class="tag tag-violet">{e(tag)}</span>
    <h1 style="font-size:26px;font-weight:800;color:{COLORS['text_primary']};line-height:1.2;margin-top:10px;">
      {e(headline)}
    </h1>
    <p style="font-size:10px;color:{COLORS['text_secondary']};margin-top:6px;">{e(subheadline)}</p>
  </div>
  <div style="display:flex;gap:20px;flex:1;">
    {cards_html}
  </div>
  <p style="font-size:8px;font-style:italic;color:{COLORS['text_muted']};">{e(source)}</p>
</div>"""


def render_type_c(d: dict) -> str:
    """Type C — How It Works: left context + right step-flow diagram."""
    tag = d.get("category_tag", "HOW IT WORKS")
    headline = d.get("headline", "How It Works")
    subheadline = d.get("subheadline", "")
    steps = d.get("steps", [])
    bullets = d.get("bullets", [])
    source = d.get("source", "")

    # Build step nodes
    steps_html = ""
    step_desc_html = ""
    for i, step in enumerate(steps[:5]):
        bg = STEP_COLORS[i % len(STEP_COLORS)]
        tc = STEP_TEXT_COLORS[i % len(STEP_TEXT_COLORS)]
        if isinstance(step, dict):
            label = step.get("label", f"Step {i+1}")
            desc = step.get("description", "")
        else:
            label = str(step)
            desc = bullets[i] if i < len(bullets) else ""
        steps_html += f"""
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:8px;z-index:1;">
        <div style="width:42px;height:42px;background:{bg};border-radius:50%;display:flex;align-items:center;
                    justify-content:center;font-size:14px;font-weight:800;color:{tc};
                    box-shadow:0 0 16px {bg}40;flex-shrink:0;">
          {str(i+1).zfill(2)}
        </div>
        <div style="font-size:10px;font-weight:700;color:{COLORS['text_primary']};text-align:center;line-height:1.3;">
          {e(label)}
        </div>
        {'<div style="font-size:8px;color:' + COLORS["text_muted"] + ';text-align:center;line-height:1.4;">' + e(desc) + '</div>' if desc else ''}
      </div>"""

    return f"""
<div style="display:flex;gap:24px;height:100%;align-items:center;">

  <!-- LEFT 35% -->
  <div style="flex:0 0 32%;display:flex;flex-direction:column;justify-content:center;gap:14px;">
    <span class="tag">{e(tag)}</span>
    <h1 style="font-size:28px;font-weight:800;color:{COLORS['text_primary']};line-height:1.2;letter-spacing:-0.01em;">
      {e(headline)}
    </h1>
    <p style="font-size:10px;color:{COLORS['text_secondary']};line-height:1.65;">{e(subheadline)}</p>
    <p style="font-size:8px;font-style:italic;color:{COLORS['text_muted']};margin-top:auto;">{e(source)}</p>
  </div>

  <!-- RIGHT 65% — Flow -->
  <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:20px;">
    <div style="display:flex;align-items:flex-start;gap:0;position:relative;">
      <!-- Connector line -->
      <div style="position:absolute;top:21px;left:5%;right:5%;height:2px;
                  background:linear-gradient(90deg,{COLORS['accent_cyan']},{COLORS['accent_violet']},{COLORS['accent_green']});
                  z-index:0;border-radius:2px;"></div>
      {steps_html}
    </div>
  </div>
</div>"""


def render_type_d(d: dict) -> str:
    """Type D — Tool Spotlight: left tool info + right features."""
    tag = d.get("category_tag", "TOOLS")
    tool = d.get("tool", {})
    if not tool:
        tool = {
            "name": d.get("headline", "Tool Name"),
            "tagline": d.get("subheadline", ""),
            "category": tag,
            "features": d.get("bullets", []),
            "why_it_matters": d.get("stat", {}).get("value", "") if isinstance(d.get("stat"), dict) else "",
        }
    name = tool.get("name", "Tool Name")
    tagline = tool.get("tagline", "")
    category = tool.get("category", "AI Tool")
    features = tool.get("features", d.get("bullets", []))
    why = tool.get("why_it_matters", "")
    source = d.get("source", "")

    features_html = "".join(
        f'<li style="font-size:10px;color:{COLORS["text_secondary"]};padding-left:16px;position:relative;line-height:1.55;">'
        f'<span style="position:absolute;left:0;color:{COLORS["accent_cyan"]};font-size:12px;">•</span>{e(f)}</li>'
        for f in features[:6]
    )

    return f"""
<div style="display:flex;gap:24px;height:100%;align-items:center;">

  <!-- LEFT 40% -->
  <div style="flex:0 0 37%;display:flex;flex-direction:column;gap:16px;justify-content:center;">
    <!-- Logo placeholder -->
    <div style="width:84px;height:84px;background:linear-gradient(135deg,{COLORS['accent_violet']},{COLORS['accent_cyan']});
                border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:36px;">
      🛠️
    </div>
    <!-- Name + tagline -->
    <div>
      <div style="font-size:22px;font-weight:800;color:{COLORS['text_primary']};line-height:1.1;">{e(name)}</div>
      <div style="font-size:11px;color:{COLORS['text_muted']};margin-top:5px;">{e(tagline)}</div>
    </div>
    <!-- Tags -->
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <span class="tag" style="font-size:9px;">{e(category.split('·')[0].strip() if '·' in category else category)}</span>
      {'<span style="background:' + COLORS["bg_card"] + ';color:' + COLORS["text_secondary"] + ';font-size:9px;font-weight:600;padding:2px 10px;border-radius:4px;border:1px solid ' + COLORS["divider"] + ';">' + e(category.split("·")[1].strip()) + '</span>' if '·' in category else ''}
    </div>
    <p style="font-size:8px;font-style:italic;color:{COLORS['text_muted']};margin-top:auto;">{e(source)}</p>
  </div>

  <!-- RIGHT 60% -->
  <div style="flex:1;display:flex;flex-direction:column;gap:16px;justify-content:center;">
    <div style="font-size:11px;font-weight:700;color:{COLORS['text_primary']};text-transform:uppercase;
                letter-spacing:0.07em;border-bottom:1px solid {COLORS['divider']};padding-bottom:8px;">
      Key Features
    </div>
    <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;">
      {features_html}
    </ul>
    {'<div style="background:' + COLORS["bg_panel"] + ';border-left:3px solid ' + COLORS["accent_violet"] + ';border-radius:0 10px 10px 0;padding:12px 16px;margin-top:4px;">' +
     '<div style="font-size:9px;font-weight:700;color:' + COLORS["accent_violet"] + ';text-transform:uppercase;letter-spacing:.07em;margin-bottom:6px;">Why It Matters</div>' +
     '<p style="font-size:10px;color:' + COLORS["text_secondary"] + ';line-height:1.55;font-style:italic;">"' + e(why) + '"</p></div>'
     if why else ''}
  </div>
</div>"""


def render_type_e(d: dict) -> str:
    """Type E — Stats Roundup: primary metric + 2×2 metric grid."""
    tag = d.get("category_tag", "STATS")
    headline = d.get("headline", "AI Stats Roundup")
    stat = d.get("stat", {})
    primary_value = stat.get("value", "—") if isinstance(stat, dict) else str(stat)
    primary_label = stat.get("label", "Primary Metric") if isinstance(stat, dict) else ""
    metrics = d.get("metrics", [])
    source = d.get("source", "")
    subheadline = d.get("subheadline", "")

    def metric_card(m):
        val = m.get("value", "—")
        lbl = m.get("label", "")
        trend = m.get("trend", "up")
        arrow = "▲" if trend == "up" else "▼"
        arrow_color = COLORS["accent_green"] if trend == "up" else COLORS["trend_down"]
        return f"""
        <div style="background:{COLORS['bg_card']};border:1px solid {COLORS['divider']};border-radius:12px;
                    padding:14px 18px;display:flex;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-size:24px;font-weight:800;color:{COLORS['text_primary']};letter-spacing:-0.02em;">{e(val)}</div>
            <div style="font-size:9px;color:{COLORS['text_muted']};margin-top:3px;">{e(lbl)}</div>
          </div>
          <div style="font-size:20px;color:{arrow_color};">{arrow}</div>
        </div>"""

    grid_html = "".join(metric_card(m) for m in metrics[:4])
    while len(metrics) < 4:
        grid_html += f'<div style="background:{COLORS["bg_card"]};border:1px solid {COLORS["divider"]};border-radius:12px;padding:14px;"></div>'
        metrics.append({})

    return f"""
<div style="display:flex;flex-direction:column;gap:14px;height:100%;justify-content:center;">
  <!-- Header -->
  <div style="display:flex;align-items:center;justify-content:space-between;">
    <div>
      <span class="tag">{e(tag)}</span>
      <h1 style="font-size:24px;font-weight:800;color:{COLORS['text_primary']};margin-top:8px;letter-spacing:-0.02em;">
        {e(headline)}
      </h1>
    </div>
    {'<span style="background:' + COLORS["bg_card"] + ';color:' + COLORS["text_muted"] + ';font-size:9px;font-weight:600;padding:5px 14px;border-radius:20px;border:1px solid ' + COLORS["divider"] + ';">' + e(subheadline) + '</span>' if subheadline else ''}
  </div>

  <!-- Primary metric -->
  <div style="text-align:center;padding:16px 24px;background:{COLORS['bg_panel']};border-radius:14px;
              border:1px solid {COLORS['divider']};box-shadow:0 0 30px rgba(0,212,255,0.07);">
    <div style="font-size:58px;font-weight:800;color:{COLORS['accent_cyan']};line-height:1;letter-spacing:-0.03em;">
      {e(primary_value)}
    </div>
    <div style="font-size:12px;color:{COLORS['text_secondary']};margin-top:6px;font-weight:600;">{e(primary_label)}</div>
  </div>

  <!-- 2×2 metric grid -->
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
    {grid_html}
  </div>

  <p style="font-size:8px;color:{COLORS['text_muted']};font-style:italic;">{e(source)}</p>
</div>"""


# ─────────────────────────────────────────
# Main renderer dispatch
# ─────────────────────────────────────────

RENDERERS = {
    "A": render_type_a,
    "B": render_type_b,
    "C": render_type_c,
    "D": render_type_d,
    "E": render_type_e,
}


def generate(content: dict, output_path: str) -> str:
    """Generate and write the infographic HTML. Returns the output path."""
    slide_type = str(content.get("slide_type", "A")).upper()
    renderer = RENDERERS.get(slide_type, render_type_a)
    content_html = renderer(content)
    full_html = base_shell(content_html, slide_type=slide_type)

    out = Path(output_path)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(full_html, encoding="utf-8")
    print(f"✅  Infographic saved → {output_path}")
    return output_path


def main():
    parser = argparse.ArgumentParser(
        description="Generate AI News Infographic HTML from content JSON"
    )
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--content", help="JSON content string")
    group.add_argument("--content-file", help="Path to JSON content file")
    parser.add_argument("--output", required=True, help="Output HTML file path")
    args = parser.parse_args()

    if args.content:
        try:
            content = json.loads(args.content)
        except json.JSONDecodeError as e:
            print(f"❌  Invalid JSON: {e}", file=sys.stderr)
            sys.exit(1)
    else:
        with open(args.content_file, "r", encoding="utf-8") as f:
            content = json.load(f)

    generate(content, args.output)


if __name__ == "__main__":
    main()
