---
description: Draft and post a polished Slack announcement to any channel
allowed-tools: mcp__slack__post_message, mcp__slack__list_channels
argument-hint: [topic or bullet points] [channel] [tone: casual|formal|urgent]
---

Run the announcement drafter workflow for the user.

## Instructions

Parse $ARGUMENTS for any of the following (they may appear in any order or not at all):
- **Topic**: the subject or bullet points of the announcement
- **Channel**: a Slack channel name (e.g. `#general`, `general`, `team`)
- **Tone**: one of `casual`, `formal`, or `urgent`

### Step 1 — Collect missing inputs

Ask only for what is missing. Combine into one question if multiple things are needed:
- If topic is missing: "What's the announcement about? Give me a few words or bullet points."
- If channel is missing: "Which Slack channel should I post it to? (e.g. #general, #team)"
- If tone is missing: "What tone? Casual, formal, or urgent?"

### Step 2 — Draft the announcement

Write a Slack announcement that is:
- 5–7 lines maximum — tight and scannable
- Has a clear opening line (the "what"), a brief body (the "why" or details), and a closing line (next step or CTA)
- Matches the requested tone exactly:
  - **Casual**: friendly, conversational, feels like a teammate talking
  - **Formal**: professional, structured, appropriate for clients or leadership
  - **Urgent**: direct, action-required, uses urgency signals (⚠️, deadlines, "action required")
- Uses Slack markdown sparingly: bold key terms, bullet points only for 3+ list items

Do not use filler phrases like "I hope this finds you well."

### Step 3 — Show the draft

Present the draft clearly, labeled with:
- Target channel: `#[channel]`
- Tone: `[tone]`

Then ask: **"Want me to adjust the tone or any details before I post it?"**

### Step 4 — Revise if needed

If the user requests changes, apply them and show the updated version. Ask for confirmation again.
Repeat until the user explicitly approves (e.g., "looks good", "post it", "yes").

### Step 5 — Post to Slack

Once the user approves, post the final message to the specified channel using the Slack MCP connector.

Confirm with: "Posted to #[channel] ✓"

If Slack is not connected, display the final draft and tell the user to connect Slack via the Cowork connectors panel to enable direct posting.
