# Slide Type Specifications

All types share the same design system. Only the layout structure changes.
Read `design-system.md` before implementing any slide type.

---

## Type A — News Headline

**Use for:** Breaking AI stories, announcements, product launches, research breakthroughs.

### Layout
- Full-width single-column canvas
- **Left 60%:** Headline + body copy + source
- **Right 40%:** Single large stat callout

### Content Spec
| Element | Spec |
|---------|------|
| Category tag | Uppercase, `accent-cyan` background, above headline |
| Headline | 28–34px bold, max 2 lines, white |
| Body copy | 2 sentences, 10–12px, `text-secondary` |
| Source + date | 8px italic, `text-muted`, bottom left |
| Stat value | 36–48px bold, `accent-cyan` |
| Stat label | 11px, `text-secondary` |
| Supporting bullets | 2–3 items, 10px, `text-secondary`, right panel |

### HTML Structure
```html
<div style="display: flex; height: 100%; gap: 20px; align-items: center;">

  <!-- LEFT 60% -->
  <div style="flex: 0 0 58%; display: flex; flex-direction: column; justify-content: center; gap: 14px;">
    <!-- Category tag -->
    <div style="display:inline-block; background:#00D4FF; color:#0A0E1A; font-size:10px; font-weight:700; padding:3px 10px; border-radius:4px; letter-spacing:.08em; text-transform:uppercase; width:fit-content;">BREAKING</div>

    <!-- Headline -->
    <h1 style="font-size:32px; font-weight:800; color:#FFFFFF; line-height:1.15;">
      Headline Text Here
    </h1>

    <!-- Body copy -->
    <p style="font-size:11px; color:#CBD5E1; line-height:1.6; max-width:480px;">
      Body copy summary in two plain-English sentences. Keep it under 30 words total.
    </p>

    <!-- Source -->
    <p style="font-size:8px; font-style:italic; color:#8892A4; margin-top:auto;">
      Source Name · Month Year
    </p>
  </div>

  <!-- RIGHT 40% — Stat panel -->
  <div style="flex: 1; background:#0F1628; border-radius:12px; border:1px solid #1E2A3A; padding:28px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; min-height:200px;">
    <div style="font-size:52px; font-weight:800; color:#00D4FF; line-height:1;">47%</div>
    <div style="font-size:11px; color:#CBD5E1; text-align:center;">Key metric label here</div>
    <div style="width:40px; height:2px; background:linear-gradient(90deg,#00D4FF,#7B61FF); border-radius:2px; margin:4px 0;"></div>
    <!-- Supporting facts -->
    <ul style="list-style:none; margin-top:6px; display:flex; flex-direction:column; gap:6px; width:100%;">
      <li style="font-size:9px; color:#8892A4; padding-left:12px; position:relative;">
        <span style="position:absolute;left:0;color:#00D4FF;">•</span> Supporting fact one here
      </li>
      <li style="font-size:9px; color:#8892A4; padding-left:12px; position:relative;">
        <span style="position:absolute;left:0;color:#00D4FF;">•</span> Supporting fact two here
      </li>
    </ul>
  </div>
</div>
```

---

## Type B — Trend Overview

**Use for:** Three parallel trends, industry landscape comparisons, weekly roundups.

### Layout
- Full-width title + intro line at top
- **3-column equal-width card grid** below

### Content Spec
| Element | Spec |
|---------|------|
| Section title | 24–28px bold, white |
| Intro line | 10px, `text-secondary`, one sentence |
| Card icon | 32px emoji or SVG icon, centered top of card |
| Card trend title | 13px bold, white |
| Card description | 9–10px, `text-secondary`, 2–3 lines |
| Card data point | 14px bold, `accent-cyan` or highlighted quote |
| Card border | 1px `#1E2A3A`, radius 10px |

### HTML Structure
```html
<div style="display:flex; flex-direction:column; gap:16px; height:100%;">
  <!-- Header -->
  <div>
    <div style="display:inline-block; background:#7B61FF; color:#fff; font-size:10px; font-weight:700; padding:3px 10px; border-radius:4px; letter-spacing:.08em; text-transform:uppercase; margin-bottom:10px;">TREND OVERVIEW</div>
    <h1 style="font-size:26px; font-weight:800; color:#FFFFFF; line-height:1.2;">Trend Overview Title Here</h1>
    <p style="font-size:10px; color:#CBD5E1; margin-top:6px;">Short intro line explaining what these trends have in common.</p>
  </div>

  <!-- 3-column cards -->
  <div style="display:flex; gap:20px; flex:1;">
    <!-- Card 1 -->
    <div style="flex:1; background:#111827; border:1px solid #1E2A3A; border-radius:10px; padding:20px; display:flex; flex-direction:column; gap:10px; position:relative; overflow:hidden;">
      <div style="position:absolute; top:0; left:0; right:0; height:3px; background:#00D4FF;"></div>
      <div style="font-size:28px;">🤖</div>
      <div style="font-size:13px; font-weight:700; color:#FFFFFF;">Trend Title 1</div>
      <p style="font-size:9px; color:#CBD5E1; line-height:1.5;">2–3 line description of what this trend is and why it matters.</p>
      <div style="margin-top:auto; font-size:13px; font-weight:700; color:#00D4FF;">+47% growth</div>
    </div>

    <!-- Card 2 — repeat with violet accent -->
    <div style="flex:1; background:#111827; border:1px solid #1E2A3A; border-radius:10px; padding:20px; display:flex; flex-direction:column; gap:10px; position:relative; overflow:hidden;">
      <div style="position:absolute; top:0; left:0; right:0; height:3px; background:#7B61FF;"></div>
      <div style="font-size:28px;">⚡</div>
      <div style="font-size:13px; font-weight:700; color:#FFFFFF;">Trend Title 2</div>
      <p style="font-size:9px; color:#CBD5E1; line-height:1.5;">2–3 line description of what this trend is and why it matters.</p>
      <div style="margin-top:auto; font-size:13px; font-weight:700; color:#7B61FF;">"Key insight quote"</div>
    </div>

    <!-- Card 3 — repeat with green accent (sparingly) -->
    <div style="flex:1; background:#111827; border:1px solid #1E2A3A; border-radius:10px; padding:20px; display:flex; flex-direction:column; gap:10px; position:relative; overflow:hidden;">
      <div style="position:absolute; top:0; left:0; right:0; height:3px; background:#00FF94;"></div>
      <div style="font-size:28px;">🔗</div>
      <div style="font-size:13px; font-weight:700; color:#FFFFFF;">Trend Title 3</div>
      <p style="font-size:9px; color:#CBD5E1; line-height:1.5;">2–3 line description of what this trend is and why it matters.</p>
      <div style="margin-top:auto; font-size:13px; font-weight:700; color:#00FF94;">2.1B users</div>
    </div>
  </div>

  <!-- Footer source -->
  <p style="font-size:8px; font-style:italic; color:#8892A4;">Source Name · Month Year</p>
</div>
```

---

## Type C — How It Works

**Use for:** Step-by-step technical explanations, process flows, architecture overviews.

### Layout
- **Left 35%:** Title + subtitle + context copy
- **Right 65%:** Horizontal step-flow diagram (3–5 steps)

### Content Spec
| Element | Spec |
|---------|------|
| Title | 26–30px bold, white |
| Subtitle | 11px, `text-secondary` |
| Steps | 3–5 numbered circles with icon + label (max 4 words) |
| Connectors | Gradient lines `accent-cyan → accent-violet` |
| Step accent | Cycles: cyan / violet / green per step |
| Step label | 10px bold, white |
| Step description | 9px, `text-muted`, below each step circle |

### HTML Structure
```html
<div style="display:flex; gap:20px; height:100%; align-items:center;">

  <!-- LEFT 35% -->
  <div style="flex:0 0 33%; display:flex; flex-direction:column; justify-content:center; gap:12px;">
    <div style="display:inline-block; background:#00D4FF; color:#0A0E1A; font-size:10px; font-weight:700; padding:3px 10px; border-radius:4px; letter-spacing:.08em; text-transform:uppercase; width:fit-content;">HOW IT WORKS</div>
    <h1 style="font-size:28px; font-weight:800; color:#FFFFFF; line-height:1.2;">Process Title Here</h1>
    <p style="font-size:10px; color:#CBD5E1; line-height:1.6;">Brief context explaining why this process matters and what the reader will understand after reading.</p>
    <p style="font-size:8px; font-style:italic; color:#8892A4; margin-top:auto;">Source · Date</p>
  </div>

  <!-- RIGHT 65% — Flow diagram -->
  <div style="flex:1; display:flex; flex-direction:column; gap:16px; justify-content:center;">
    <!-- Steps row -->
    <div style="display:flex; align-items:flex-start; gap:0; position:relative;">
      <!-- Connector line behind circles -->
      <div style="position:absolute; top:20px; left:20px; right:20px; height:2px; background:linear-gradient(90deg,#00D4FF,#7B61FF,#00FF94); z-index:0;"></div>

      <!-- Step 1 -->
      <div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:10px; z-index:1;">
        <div style="width:40px; height:40px; background:#00D4FF; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:14px; font-weight:800; color:#0A0E1A;">01</div>
        <div style="font-size:10px; font-weight:700; color:#FFFFFF; text-align:center;">Step Label</div>
        <div style="font-size:8px; color:#8892A4; text-align:center; line-height:1.4;">Short description of this step</div>
      </div>

      <!-- Step 2 -->
      <div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:10px; z-index:1;">
        <div style="width:40px; height:40px; background:#7B61FF; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:14px; font-weight:800; color:#fff;">02</div>
        <div style="font-size:10px; font-weight:700; color:#FFFFFF; text-align:center;">Step Label</div>
        <div style="font-size:8px; color:#8892A4; text-align:center; line-height:1.4;">Short description of this step</div>
      </div>

      <!-- Step 3 -->
      <div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:10px; z-index:1;">
        <div style="width:40px; height:40px; background:#00FF94; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:14px; font-weight:800; color:#0A0E1A;">03</div>
        <div style="font-size:10px; font-weight:700; color:#FFFFFF; text-align:center;">Step Label</div>
        <div style="font-size:8px; color:#8892A4; text-align:center; line-height:1.4;">Short description of this step</div>
      </div>

      <!-- Step 4 -->
      <div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:10px; z-index:1;">
        <div style="width:40px; height:40px; background:#00D4FF; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:14px; font-weight:800; color:#0A0E1A;">04</div>
        <div style="font-size:10px; font-weight:700; color:#FFFFFF; text-align:center;">Step Label</div>
        <div style="font-size:8px; color:#8892A4; text-align:center; line-height:1.4;">Short description of this step</div>
      </div>
    </div>
  </div>
</div>
```

---

## Type D — Tool Spotlight

**Use for:** New AI tool releases, product updates, tool comparisons, feature deep-dives.

### Layout
- **Left 40%:** Tool logo placeholder + name + tagline + tags
- **Right 60%:** 4–6 feature bullets + "Why It Matters" quote block

### Content Spec
| Element | Spec |
|---------|------|
| Logo box | 80×80px placeholder, `accent-violet` background, rounded |
| Tool name | 20–24px bold, white |
| Tagline | 11px, `text-muted` |
| Category tag | 10px badge, `accent-cyan` |
| Launch badge | 10px badge, `bg-card` with divider border |
| Feature bullets | 4–6 items, cyan dot markers, 10px |
| "Why It Matters" | Highlighted quote block, violet left border |

### HTML Structure
```html
<div style="display:flex; gap:20px; height:100%; align-items:center;">

  <!-- LEFT 40% -->
  <div style="flex:0 0 38%; display:flex; flex-direction:column; gap:14px; justify-content:center;">
    <!-- Logo -->
    <div style="width:80px; height:80px; background:linear-gradient(135deg,#7B61FF,#00D4FF); border-radius:16px; display:flex; align-items:center; justify-content:center; font-size:32px;">🛠️</div>

    <!-- Name + tagline -->
    <div>
      <div style="font-size:22px; font-weight:800; color:#FFFFFF; line-height:1.1;">Tool Name</div>
      <div style="font-size:11px; color:#8892A4; margin-top:4px;">Tagline / category description</div>
    </div>

    <!-- Tags -->
    <div style="display:flex; gap:8px; flex-wrap:wrap;">
      <span style="background:#00D4FF; color:#0A0E1A; font-size:9px; font-weight:700; padding:2px 8px; border-radius:4px; text-transform:uppercase;">AI Tool</span>
      <span style="background:#1E2A3A; color:#CBD5E1; font-size:9px; font-weight:600; padding:2px 8px; border-radius:4px; border:1px solid #1E2A3A;">March 2025</span>
    </div>

    <p style="font-size:8px; font-style:italic; color:#8892A4; margin-top:auto;">Source · Date</p>
  </div>

  <!-- RIGHT 60% -->
  <div style="flex:1; display:flex; flex-direction:column; gap:14px; justify-content:center;">
    <!-- Features -->
    <div style="font-size:11px; font-weight:700; color:#FFFFFF; text-transform:uppercase; letter-spacing:.06em;">Key Features</div>
    <ul style="list-style:none; display:flex; flex-direction:column; gap:8px;">
      <li style="font-size:10px; color:#CBD5E1; padding-left:16px; position:relative; line-height:1.5;"><span style="position:absolute;left:0;color:#00D4FF;font-size:12px;">•</span> Feature point one here</li>
      <li style="font-size:10px; color:#CBD5E1; padding-left:16px; position:relative; line-height:1.5;"><span style="position:absolute;left:0;color:#00D4FF;font-size:12px;">•</span> Feature point two here</li>
      <li style="font-size:10px; color:#CBD5E1; padding-left:16px; position:relative; line-height:1.5;"><span style="position:absolute;left:0;color:#00D4FF;font-size:12px;">•</span> Feature point three here</li>
      <li style="font-size:10px; color:#CBD5E1; padding-left:16px; position:relative; line-height:1.5;"><span style="position:absolute;left:0;color:#00D4FF;font-size:12px;">•</span> Feature point four here</li>
    </ul>

    <!-- Why It Matters -->
    <div style="background:#0F1628; border-left:3px solid #7B61FF; border-radius:0 8px 8px 0; padding:12px 16px; margin-top:4px;">
      <div style="font-size:9px; font-weight:700; color:#7B61FF; text-transform:uppercase; letter-spacing:.06em; margin-bottom:6px;">Why It Matters</div>
      <p style="font-size:10px; color:#CBD5E1; line-height:1.5; font-style:italic;">"One compelling sentence that captures why this tool changes something important for AI practitioners."</p>
    </div>
  </div>
</div>
```

---

## Type E — Stats Roundup

**Use for:** Weekly/monthly data roundups, adoption stats, benchmark results, research figures.

### Layout
- **Top bar:** Title + date range tag
- **Center:** Primary giant metric (48pt Cyan)
- **Below:** 2×2 grid of 4 metric cards

### Content Spec
| Element | Spec |
|---------|------|
| Title | 22–26px bold, white |
| Date range tag | 10px badge |
| Primary metric | 48–56px bold, `accent-cyan`, centered |
| Primary label | 12px, `text-secondary` |
| 4 metric cards | Bold number + short label + trend arrow |
| Trend up | `▲ #00FF94` (green) |
| Trend down | `▼ #FF4D4D` (red) |
| Context sentence | 9px, `text-muted`, below grid |

### HTML Structure
```html
<div style="display:flex; flex-direction:column; gap:14px; height:100%; justify-content:center;">
  <!-- Header -->
  <div style="display:flex; align-items:center; justify-content:space-between;">
    <div>
      <div style="display:inline-block; background:#00D4FF; color:#0A0E1A; font-size:10px; font-weight:700; padding:3px 10px; border-radius:4px; letter-spacing:.08em; text-transform:uppercase; margin-bottom:8px;">STATS ROUNDUP</div>
      <h1 style="font-size:24px; font-weight:800; color:#FFFFFF;">AI Stats This Week</h1>
    </div>
    <span style="background:#1E2A3A; color:#8892A4; font-size:9px; padding:4px 12px; border-radius:20px; border:1px solid #1E2A3A;">March 2025</span>
  </div>

  <!-- Primary metric -->
  <div style="text-align:center; padding:16px; background:#0F1628; border-radius:12px; border:1px solid #1E2A3A;">
    <div style="font-size:56px; font-weight:800; color:#00D4FF; line-height:1;">73%</div>
    <div style="font-size:12px; color:#CBD5E1; margin-top:6px;">Primary Metric Label</div>
  </div>

  <!-- 2×2 metric grid -->
  <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
    <!-- Metric 1 -->
    <div style="background:#111827; border:1px solid #1E2A3A; border-radius:10px; padding:14px; display:flex; align-items:center; justify-content:space-between;">
      <div>
        <div style="font-size:22px; font-weight:800; color:#FFFFFF;">+12%</div>
        <div style="font-size:9px; color:#8892A4; margin-top:3px;">Metric label here</div>
      </div>
      <div style="font-size:18px; color:#00FF94;">▲</div>
    </div>
    <!-- Metric 2 -->
    <div style="background:#111827; border:1px solid #1E2A3A; border-radius:10px; padding:14px; display:flex; align-items:center; justify-content:space-between;">
      <div>
        <div style="font-size:22px; font-weight:800; color:#FFFFFF;">+19%</div>
        <div style="font-size:9px; color:#8892A4; margin-top:3px;">Metric label here</div>
      </div>
      <div style="font-size:18px; color:#00FF94;">▲</div>
    </div>
    <!-- Metric 3 -->
    <div style="background:#111827; border:1px solid #1E2A3A; border-radius:10px; padding:14px; display:flex; align-items:center; justify-content:space-between;">
      <div>
        <div style="font-size:22px; font-weight:800; color:#FFFFFF;">+26%</div>
        <div style="font-size:9px; color:#8892A4; margin-top:3px;">Metric label here</div>
      </div>
      <div style="font-size:18px; color:#00FF94;">▲</div>
    </div>
    <!-- Metric 4 (down trend example) -->
    <div style="background:#111827; border:1px solid #1E2A3A; border-radius:10px; padding:14px; display:flex; align-items:center; justify-content:space-between;">
      <div>
        <div style="font-size:22px; font-weight:800; color:#FFFFFF;">-4%</div>
        <div style="font-size:9px; color:#8892A4; margin-top:3px;">Metric label here</div>
      </div>
      <div style="font-size:18px; color:#FF4D4D;">▼</div>
    </div>
  </div>

  <!-- Context + source -->
  <p style="font-size:8px; color:#8892A4; font-style:italic;">Context sentence explaining methodology or scope. Source Name · Month Year</p>
</div>
```
