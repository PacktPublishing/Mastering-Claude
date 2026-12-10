---
description: Prioritize unread emails from the last 24h into a clean action briefing
allowed-tools: mcp__gmail__list_emails, mcp__gmail__get_email, mcp__gmail__list_messages, Write, Bash
argument-hint: [optional: sender filter] [optional: urgency level]
---

Run the inbox prioritizer workflow for the user.

## Instructions

1. Connect to Gmail using the Gmail MCP connector. Fetch all unread emails from the last 24 hours.
   - If $ARGUMENTS includes a sender name or domain, filter to only emails from that sender.
   - If $ARGUMENTS includes an urgency level ("urgent only", "reply now only"), apply that filter to the output.

2. For each email, read: sender name, sender address, subject line, and the first 2–3 lines of the body.

3. Categorize each email into exactly one of three buckets:
   - **Reply Now**: time-sensitive, direct question, from a real person (not a mailing list), financial/legal/scheduling matter
   - **Reply Later**: needs a response, not urgent today, FYI from a real person
   - **Ignore**: newsletters, promos, automated notifications, no reply needed

4. Within each bucket, sort emails by priority (most important first).

5. Output the briefing in this format:
   ```
   📬 INBOX BRIEFING — [today's date]
   Total unread in last 24h: [N]

   🔴 REPLY NOW ([count])
   1. [Sender] — [Subject]
      → [One-line summary of what they need]

   🟡 REPLY LATER ([count])
   1. [Sender] — [Subject]

   ⚫ IGNORE ([count] emails — newsletters, promos, auto-notifications)
   ```

6. Ask: "Want me to draft a reply to any of these?"
   - If yes: ask which email, draft a clear reply, show it for approval before sending.

7. Generate a clean PDF of the full briefing and save it to the outputs folder. Share a link to the file.

Keep the tone casual and direct throughout. No filler sentences.
