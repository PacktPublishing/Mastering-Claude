# 🤖 Communication Plugin

Manages communication across Gmail and Slack — prioritizes your inbox and drafts polished announcements so you spend less time on communication busywork.

---

## What It Does

**Inbox Prioritizer** reads your unread emails from the last 24 hours, groups them by urgency (Reply Now / Reply Later / Ignore), and delivers a clean briefing. Saves the briefing as a PDF.

**Announcement Drafter** turns a rough idea or bullet points into a concise, channel-ready Slack announcement. Asks for the channel, tone, and your approval before posting.

---

## Components

| Type | Name | Description |
|------|------|-------------|
| Skill | `inbox-prioritizer` | Fetches, categorizes, and summarizes unread Gmail in the last 24h |
| Skill | `announcement-drafter` | Drafts and posts Slack announcements from rough input |
| Command | `/communication:check-inbox` | Runs the inbox prioritizer workflow |
| Command | `/communication:post-announcement` | Runs the announcement drafter workflow |
| MCP | `gmail` | Gmail connector for fetching and reading emails |
| MCP | `slack` | Slack connector for posting messages to channels |

---

## Setup

### Required Connectors

This plugin requires two connectors. Connect both via the Cowork connectors panel before using:

1. **Gmail** — used to fetch unread emails
2. **Slack** — used to post announcements to channels

Both connectors use OAuth — no API keys or environment variables needed.

---

## Usage

### Check your inbox

Run the command:
```
/communication:check-inbox
```

Optional filters (add as arguments):
- Filter by sender: `/communication:check-inbox from:boss@company.com`
- Urgency only: `/communication:check-inbox urgent only`

Or just describe what you want in natural language:
> "Did I miss anything important in my inbox today?"
> "Check my unread emails"
> "What emails need my attention?"

The skill will trigger automatically from these phrases.

---

### Post a Slack announcement

Run the command:
```
/communication:post-announcement
```

With arguments:
```
/communication:post-announcement We're launching the new feature on Friday. #product formal
```

Or just describe what you want:
> "Write an announcement for the team about the Friday launch"
> "Post something to #general about the office being closed Monday"
> "Draft a Slack message for the team, keep it casual"

---

## Global Rules

- **Tone**: Casual and direct by default across all interactions
- **No sub-agents**: Everything runs in a single conversation — fast and simple
- **PDF output**: The inbox briefing is always exported as a PDF to your outputs folder
- **Approval required**: Announcements are never posted without explicit user confirmation

---

## Author

Built by [Your Name] / [Your Brand]
