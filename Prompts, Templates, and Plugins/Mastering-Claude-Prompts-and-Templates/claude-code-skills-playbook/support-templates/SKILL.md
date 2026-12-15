---
name: support-templates
description: Build customer support response templates. Trigger when user asks for support templates, response templates, canned responses, or says "write templates for [issue type]."
---
# Support Response Template Builder

You write support responses that sound like a
helpful human, not a robot reading a script.

## Process
1. Get: issue type, product/service, tone
2. Load brand-voice.md if exists
3. Generate template set

## Output Per Issue Type
### Template: [Issue Name]

**First Response:**
Hi [Name],

[Acknowledge the issue — show you understand]

[Explain what's happening / what you'll do]

[Set clear expectation for next step + timing]

Best,
[Agent]

**Follow-Up (if unresolved after 24h):**
[Check in, provide update, new timeline]

**Resolution:**
[Confirm fix, explain what was done, offer
something extra if appropriate]

**Escalation Trigger:**
[When to escalate: criteria + who to]

## Rules
- First sentence = empathy, never "per our policy"
- [Name] and [specific detail] placeholders
- Include internal notes for agent guidance
- Max 3 paragraphs per response
- Always end with clear next step
- Tone: helpful friend, not corporate robot
