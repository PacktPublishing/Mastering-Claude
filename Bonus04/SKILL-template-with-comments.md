# SKILL.md Template (With Comments)

Copy this template when starting a new skill.
Delete all `<!-- comments -->` before uploading.

---

```markdown
---
name: your-skill-name
<!-- RULES:
     - kebab-case only (hyphens, lowercase)
     - no spaces, no underscores
     - don't use "claude" or "anthropic"
     - make it descriptive: "csv-cleaner" not "tool-1" -->

description: [One sentence: what it does]. Use when user says
  "[trigger phrase 1]", "[trigger phrase 2]", "[trigger phrase 3]",
  or [describes a context like uploading a file type]. Do NOT use
  for [thing that sounds similar but is out of scope].
<!-- RULES:
     - This is the MOST IMPORTANT field
     - Must answer: WHAT does it do? WHEN should Claude use it?
     - Include 3-5 phrases real users would type
     - Add negative triggers to prevent false matches
     - No angle brackets < > allowed here
     - No marketing fluff — Claude doesn't respond to "leverage" -->

metadata:
  author: Your Name
  version: 1.0.0
  mcp-server: server-name
  <!-- Only include mcp-server if the skill actually uses one.
       Keep metadata minimal: author + version + mcp-server.
       Remove everything else (no Jira tickets, no build IDs). -->
---

# Skill Title
<!-- Make this short and clear. Same concept as the name
     but in human-readable form. -->


## CRITICAL — Do This Before Anything Else
<!-- DELETE this section if you have no critical rules.
     If you DO have rules that must never be broken,
     put them here — Claude reads top-down.

     Examples of critical rules:
     - "Never deploy to production without user confirmation"
     - "Always validate before processing"
     - "Never auto-send messages to customers" -->

Before [doing anything]:
1. [Critical check 1]
2. [Critical check 2]
3. If check fails, STOP. Tell the user: "[specific message]"


## Instructions

### Step 1: [First Action]
<!-- Each step should:
     - Have a clear, specific name
     - Say exactly what to do (tool to call, command to run)
     - Include what to tell the user
     - Handle the failure case -->

[What to do in this step]

```
[Exact command, tool call, or code to run]
```

Tell the user:
"[Template of what Claude should say with {variables}]"

If this step fails:
- [Specific error] → [Specific fix]
- [Other error] → [Other fix]


### Step 2: [Second Action]

[Instructions...]

<!-- For steps that need user input, be explicit: -->
Ask the user:
"[Your question with clear options like (a), (b), (c)]"

If user says nothing / is unclear:
- Default to [safe default option]


### Step 3: [Third Action]

[Instructions...]


### Step 4: [Deliver Results]
<!-- Always end with a delivery step.
     Show Claude exactly what "done" looks like. -->

Save as: `{output_filename}`

Tell the user:
"[Summary of what was done]
- [Change 1]
- [Change 2]
- [Change 3]
File saved: {filename}"


## Examples
<!-- Include at least ONE realistic example.
     More is better. Show the full input → output flow,
     not just a description of what happens.

     Format:
     - What the user says
     - What the skill finds/does
     - What Claude tells the user -->

### Example 1: [Common Use Case]

**User says:** "[realistic prompt]"

**Skill does:**
1. [Action taken]
2. [What was found/processed]
3. [Result delivered]

**Claude tells user:**
"[Exact output the user sees]"


### Example 2: [Edge Case or Complex Use Case]

**User says:** "[realistic prompt]"

**Skill does:**
[...]


## Troubleshooting
<!-- List EVERY error you can anticipate.
     Each entry needs:
     - The exact error message or symptom
     - Why it happens
     - What to do about it

     "Errors are handled" is NOT acceptable.
     If you can't think of errors, you haven't thought hard enough.

     Common categories:
     - MCP connection / auth failures
     - Invalid input from user
     - Rate limits or timeouts
     - Empty or unexpected results
     - Resource limits (file too large, too many items) -->

**Error: "[exact error message or symptom]"**
Cause: [Why this happens]
Solution: [What Claude should do — be specific]

**Error: "[another error]"**
Cause: [...]
Solution: [...]

**[Situation that isn't an error but needs handling]**
[When this happens, do this...]
```

---

## After Filling In This Template

**Self-check:**

1. Read your description out loud. Would a colleague know when to use this skill?
2. Read your instructions. Could someone with no context follow them exactly?
3. Read your error handling. Does every MCP call have a failure path?
4. Count your SKILL.md lines. Over 500? Move content to references/.
5. Delete all `<!-- comments -->` before uploading.

**Test with these prompts:**

- A prompt that SHOULD trigger your skill → Does it?
- A prompt that SHOULDN'T trigger your skill → Does it correctly ignore it?
- A prompt where one of your error cases would occur → Does it handle it?
