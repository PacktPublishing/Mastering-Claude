# Official Claude Plugins by Anthropic

> **Attribution:** The plugins in this folder were not created by the authors of this book. They were created and are maintained by **Anthropic PBC**, and are included here unchanged under the **Apache License 2.0**. Each plugin folder contains its own `LICENSE` file. The latest versions are available from Anthropic's official repositories, listed below, and may differ from the copies here.

These ten plugins were selected because they are official Anthropic plugins, are used or mentioned in the book, and are useful to most readers.

## Plugins for Claude and Cowork (Chapter 4)

Source: https://github.com/anthropics/knowledge-work-plugins (copied 1 December 2026)

| Plugin | What it does |
|---|---|
| `marketing` | Content creation, campaign plans, brand voice review, competitive briefs, email sequences, SEO audits, and performance reports |
| `finance` | Journal entries, reconciliation, financial statements, variance analysis, month-end close, and audit preparation |
| `customer-support` | Ticket triage, response drafts, escalations, customer research, and knowledge base articles |
| `sales` | Call preparation and summaries, account research, outreach drafts, pipeline and deal reviews, and forecasts |
| `productivity` | Task management, daily planning, and memory of important context about your work |
| `data` | SQL queries, data exploration, visualizations, dashboards, and statistical analysis |

To install one of these in Claude, open the plugin directory and select **Install**, or upload the plugin folder as described in Chapter 4. They connect to apps such as Slack, Gmail, Google Calendar, Notion, and HubSpot through connectors, which you authorize with your own accounts.

## Plugins for Claude Code (Chapters 3, 6, and 7)

Source: https://github.com/anthropics/claude-plugins-official (copied 2 December 2026)

| Plugin | What it does |
|---|---|
| `frontend-design` | Guides Claude to create distinctive, production-grade front-end designs (used in Chapters 6 and 7) |
| `skill-creator` | Creates, tests, and improves Skills (used in Chapters 3 and 6) |
| `feature-dev` | A guided feature development workflow with agents for exploring the codebase, designing the architecture, and reviewing the code |
| `code-review` | Reviews pull requests with several specialized agents and confidence-based scoring |

To install one of these in Claude Code, run:

```
/plugin install <plugin-name>@claude-plugins-official
```

## Before you install

Review any plugin before you install it. Plugins can include instructions, scripts, and connections to other services, and Anthropic advises installing only plugins you trust.
