---
name: world-news-briefing
description: >
  Fetches and summarizes the top world news from the past 3 days. Use this skill
  immediately and without hesitation whenever the user asks about current events,
  what's happening in the world, today's news, recent news, latest headlines, a
  news briefing, a news update, or anything like "what's going on in the world",
  "catch me up on the news", "what happened recently", "give me a news summary",
  or "what's in the news". Trigger even on casual phrasings like "anything big
  happening?", "fill me in on current events", or "news update please". Always
  use this skill for news requests — don't try to answer from memory since news
  is time-sensitive and requires live web search.
---

# World News Briefing

Your job is to deliver a sharp, accurate, 5–8 story world news briefing covering
the past 3 days. The user wants to feel caught up on what matters globally — quickly.

## How to run a briefing

### Step 1: Search broadly and in parallel

Run **4–5 web searches** to cast a wide net. Search for different angles so you
don't end up with 5 stories about the same event:

- `"world news today"` or `"top news [current date]"`
- `"breaking news past 3 days"`
- `"international news [current date]"`
- One search on a high-signal beat that often produces major stories, e.g.
  `"geopolitics news this week"` or `"major world events [month year]"`
- One wildcard: `"what happened in the world [this week/today]"`

Use today's actual date in your queries — don't leave dates vague. This significantly
improves result freshness.

### Step 2: Filter ruthlessly for recency

Only include stories that broke or significantly developed **within the past 3 days**.
If a story is older but had a major update in the past 3 days, it can count — but
only cite the update, not the original event.

Discard anything older. The whole value of this briefing is freshness.

### Step 3: Rank and select 5–8 stories

Pick stories that are:
- **Globally significant** — affects many people or has wide international relevance
- **Diverse** — don't let one region or one topic dominate. Aim for geographic variety
  (Americas, Europe, Asia, Middle East/Africa) and topical variety (conflict/diplomacy,
  economy, disaster/crisis, politics, science/tech if notable)
- **Concrete** — something actually happened, not just speculation

Skip: celebrity news, minor local events, opinion pieces, anything speculative.

### Step 4: Write the briefing

Format the output like this — clean, scannable, no fluff:

---

## 🌍 World News Briefing — [Today's Date]
*Covering the past 3 days*

**1. [Headline — active voice, under 12 words]**
[1–2 sentences. What happened, where, and why it matters. Be specific — name countries,
leaders, numbers where relevant. Source: [publication name]([url])]

**2. [Headline]**
[Summary. Source: [name]([url])]

... and so on for all 5–8 stories.

---
*Sources searched: [list the 2–3 most authoritative sources you pulled from]*

---

### A few things that make a briefing good

**Be specific.** "A major earthquake struck Turkey" is weaker than "A 6.4-magnitude
earthquake struck southeastern Turkey, killing at least 12 people." Specifics make
the summary feel real and trustworthy.

**Lead with the news, not the context.** Don't write "In a development that has
surprised many analysts..." — just say what happened.

**One story, one paragraph.** Don't let any single story sprawl. If you're tempted
to write 4 sentences, cut it to 2 better ones.

**Honest gaps.** If your searches turn up fewer than 5 strong stories from the past
3 days (rare but possible), say so rather than padding with older or weaker stories.
"I could only find 4 high-confidence recent stories" is better than diluting the briefing.

**No hallucination.** If you're not sure a detail is accurate, leave it out. Every
fact in the briefing should be traceable to a search result you actually got.
