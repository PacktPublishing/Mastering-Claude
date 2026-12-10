---
name: ai-infographic-generator
description: >
  Generate beautiful, on-brand AI news infographics as 1280×720px HTML files.
  Use this skill immediately and without hesitation whenever the user wants to
  create an infographic, visual summary, slide, or graphic about any AI topic —
  including AI news, automation, agents, LLMs, tools, trends, or how-it-works
  explainers. Trigger on phrases like "make an infographic about", "create a
  visual for", "design a slide on", "build an infographic for my AI newsletter",
  "turn this into an infographic", "generate a graphic about this AI news", or
  any request for a visual that covers AI, automation, or agents content.
  Always use this skill for these requests — never generate infographics from
  scratch without it.
---

# AI News Infographic Generator

Generate stunning, pixel-perfect AI news infographics for [Your Brand].
Output is a 1280×720 HTML file matching the dark-tech design system.

## Before You Start

Read the following reference files now — they contain the full design rules and layout specs you must follow:

- **`references/design-system.md`** — Color palette, typography, spacing, and grid rules (always read first)
- **`references/slide-types.md`** — Exact layout specs for all 5 slide types (A–E)
- **`references/content-guidelines.md`** — Tone, source rules, accessibility standards

Read `references/brand-voice.md` only if you need to add any wrapper copy (social captions, newsletter text, etc.) alongside the infographic.

---

## Workflow

### Step 1 — Gather Input

If the user gave you a topic, news item, or raw content, proceed directly to Step 2.

If the request is vague (e.g. "make an AI infographic"), ask ONE concise question:
> "What topic or news item should the infographic cover? (e.g. 'GPT-5 launch', 'how RAG works', 'AI agent adoption stats')"

Do not ask multiple questions at once.

### Step 2 — Select Slide Type

Based on the content, choose the best slide type and briefly explain your reasoning to the user:

| Type | Name | Use When |
|------|------|----------|
| A | News Headline | Breaking story, announcement, or product launch |
| B | Trend Overview | 3 parallel trends, comparisons, or landscape views |
| C | How It Works | Step-by-step explanation of a concept or process |
| D | Tool Spotlight | Specific tool/product feature highlight |
| E | Stats Roundup | Data-heavy content with 4+ metrics |

If the user specifies a type, use it without question.

### Step 3 — Structure the Content

Generate a structured content block with these fields. Be concise — every word on screen must earn its place.

```json
{
  "slide_type": "A",
  "category_tag": "BREAKING | LLMs | Agents | Automation | Tools | Research | Stats",
  "headline": "Max 8 words, punchy and specific",
  "subheadline": "One plain-English sentence explaining the 'so what'",
  "stat": {
    "value": "47%",
    "label": "Short metric label (3–5 words)"
  },
  "bullets": [
    "Bullet 1, max 15 words, starts with active verb",
    "Bullet 2, max 15 words, starts with active verb",
    "Bullet 3, max 15 words, starts with active verb"
  ],
  "accent_color": "cyan | violet | green",
  "source": "Source name + date (e.g. 'OpenAI Blog · March 2025')",
  "steps": ["Step 1 label", "Step 2 label", "Step 3 label"],
  "trends": [
    {"icon": "🤖", "title": "Trend title", "description": "2-line description", "stat": "Key number or quote"},
    {"icon": "⚡", "title": "Trend title", "description": "2-line description", "stat": "Key number or quote"},
    {"icon": "🔗", "title": "Trend title", "description": "2-line description", "stat": "Key number or quote"}
  ],
  "tool": {
    "name": "Tool Name",
    "tagline": "One-line tagline",
    "category": "Category · Launch Date",
    "features": ["Feature 1", "Feature 2", "Feature 3", "Feature 4"],
    "why_it_matters": "One highlighted quote or insight"
  },
  "metrics": [
    {"value": "+12%", "label": "Metric label", "trend": "up"},
    {"value": "+8%", "label": "Metric label", "trend": "up"},
    {"value": "-3%", "label": "Metric label", "trend": "down"},
    {"value": "2.1B", "label": "Metric label", "trend": "up"}
  ]
}
```

Only populate the fields relevant to your chosen slide type. Leave unused fields empty.

### Step 4 — Generate the HTML Infographic

Run the generation script with the content JSON:

```bash
python /sessions/nice-adoring-gates/mnt/.claude/skills/ai-infographic-generator/scripts/generate_infographic.py \
  --content '<JSON_CONTENT>' \
  --output '/sessions/nice-adoring-gates/mnt/Desktop/infographic_<topic_slug>.html'
```

If the script is unavailable or you encounter an error, generate the HTML inline following the design specs in `references/design-system.md` and `references/slide-types.md`. The design system must be followed exactly — do not improvise colors, fonts, or layout.

### Step 5 — Deliver

- Save the final HTML to `/sessions/nice-adoring-gates/mnt/Desktop/`
- Filename format: `infographic_<topic-slug>_<type-letter>.html` (e.g. `infographic_gpt5-launch_A.html`)
- Share the file link with the user using `computer://` format
- Include a one-sentence summary of what type was used and why — keep it brief

---

## Content Rules (Always Enforced)

- **Headlines**: max 8 words, no clickbait, no vague superlatives
- **Bullets**: max 15 words each, always start with an active verb
- **Stats**: always include a number + unit + short label (e.g. "47% adoption rate")
- **Source**: always cite — prefer arxiv, official company blogs, Reuters, BBC Tech, TechCrunch
- **Tone**: curious and informed, never condescending; accessible to smart non-experts; forward-looking (implications first)
- **Colors**: only use the approved palette from `references/design-system.md` — never improvise

---

## Output Quality Checklist

Before saving the final file, verify:
- [ ] Accent bar (4–6px Cyan→Violet gradient) is at the very top
- [ ] All content stays within the 40px safe-zone margin
- [ ] Footer bar (28px) shows series name + page number
- [ ] No text exceeds max character/word limits
- [ ] Category tag is uppercase and visible
- [ ] Source is credited at bottom
- [ ] Canvas is exactly 1280×720 (enforced via CSS)
