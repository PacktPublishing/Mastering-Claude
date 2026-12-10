# Which Extension Do I Use? – Claude Code Decision Flowchart

Ask yourself the question on the left, then use the answer on the right.

| If you think… | Example | Use | How it works |
|---|---|---|---|
| "I want Claude to ALWAYS follow this rule, every session" | Never use console.log, always use TypeScript strict mode | **CLAUDE.md** | Always loaded, every session |
| "I want rules that only apply to CERTAIN files" | Different rules for test files vs production code | **Rules** | `.claude/rules/*.md`, path-specific |
| "I keep typing the same prompt over and over" | Generate commit messages, review code, write tests | **Skill** | `/command`, reusable prompt |
| "I need to GUARANTEE something never happens" | Block `rm -rf`, auto-lint on save, prevent force push | **Hook** | 100% deterministic, shell scripts |
| "I want Claude to do a task in isolation, without polluting context" | Research 50 files, deep code review, explore codebase | **Subagent** | Own context, reports back |
| "I want MULTIPLE agents working at the same time" | Three agents reviewing security, performance, and tests in parallel | **Agent Team** | Coordinated, git worktrees |
| "I want Claude to connect to an external tool or API" | GitHub, database, Slack, Figma, browser automation | **MCP Server** | stdio / sse / http transport |
| "I want to package and share my setup with others" | Distribute Skills, hooks, and agents as one installable bundle | **Plugin** | Namespaced, npm/GitHub |

**Key insight:** CLAUDE.md and hooks are deterministic: they run every time, with no exceptions. Skills and agents are probabilistic: Claude uses judgment about when to apply them.

**Quick summary:** CLAUDE.md = memory · Rules = conditional · Skills = /commands · Hooks = guardrails
