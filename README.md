# Mastering Claude – Code Files

This repository contains the files used in the book, organized by chapter. Chapters that are not listed here do not use any downloadable files; their prompts and steps are in the book.

Placeholders such as `[Your Name]`, `[Your Brand]`, and `Your Brand` mark the places to add your own details.

## Chapter 1 – Claude and Its Ecosystem
- `sales_dashboard_data.csv` – sample data for the Claude for Excel example
- `office-skills/` – two example Skills for Office files: `brand-excel-formatter` and `brand-pptx-redesigner`

## Chapter 2 – Getting Work Done with Claude Cowork
- `web-app-builder-prompt.md` – the prompt used to plan and build a web app with Claude
- `flashespanol/` – the finished Spanish flashcards web app (Node.js + Express). Run `npm install` and `npm start`, then open the local URL shown in the terminal.

## Chapter 3 – Claude Skills
- `skills/` – the Skills used in the chapter: `world-news-briefing`, `quiz-creator`, and `ai-infographic-generator`
- `skill-packages/` – the same Skills packaged as `.skill` files, ready to upload to Claude
- `example-skills/` – additional example Skills you can study, adapt, and upload

## Chapter 4 – Extending Claude with Plugins
- `communication-plugin/` – the communication plugin for Gmail and Slack, with two Skills (`announcement-drafter`, `inbox-prioritizer`) and two commands (`check-inbox`, `post-announcement`)

## Chapter 5 – Claude Code Basics
- `claude-code-starter-kit/` – a ready-to-use `.claude/` folder with a CLAUDE.md template, safety hooks, Skills (`commit-msg`, `explain-code`, `code-review`, `test-writer`), a rule for test files, and a reviewer subagent. Copy the `.claude/` folder into your project and customize CLAUDE.md.
- `claude-code-decision-flowchart.md` – when to use CLAUDE.md, rules, Skills, hooks, subagents, MCP servers, and plugins

## Chapter 6 – Claude Code Advanced: Planning, Subagents, and Skills
- `plan-mode-financial-tracker-prompts.md` – the prompts used to plan, build, test, and review the financial tracker app
- `exercise-create-your-own-sub-agent.md` – a short exercise for creating and testing a subagent

## Chapter 7 – Claude Code Advanced: Building and Automating a Business Website
- `brew-and-co-part1-website-prompts.md` – the prompts used to build and deploy the Brew & Co website
- `brew-and-co-part2-chatbot-reservations-prompts.md` – the prompts used to add the AI chatbot and the reservation form with n8n

## Chapter 8 – Project: Build Your Second Brain with Claude Code and Obsidian
- `links.md` – Karpathy's knowledge-base design, the Obsidian Web Clipper, and the sample articles clipped into the vault

## Chapter 9 – Mastering Claude Design
`claude-design-projects/` – projects exported from Claude Design. Open the `.html` files in a browser; the `*-standalone.html` files work offline in a single file.
- `supplements-brand/` and `brewbot/` – first designs
- `nightform-design-system/` – the Nightform brand design system
- `nightform-slide-deck/` and `nightform-landing-page/` – assets built with the design system
- `solar-system-3d/` – the interactive 3D visual
- `social-carousel/` – the social media carousel

## Chapter 10 – Design with Claude Code
- `loam-website/` – the Loam tea shop website, with its brand guidelines and media assets. Open `index.html` in a browser, or deploy the folder with Vercel as described in the chapter.

## Chapter 11 – Connecting Claude to Your Tools (Part 1)
- `playwright-test/snake.html` – the sample page used to test Playwright CLI with Claude Code

## Chapter 12 – Connecting Claude to Your Tools (Part 2)
- `diagram-design-skill/` – the diagram design Skill used with Excalidraw
- `Diagram.excalidraw` – a sample diagram you can open at excalidraw.com

## Bonus Chapter 4 – More Claude Integrations
- `higgsfield-prompt-architect/` and `higgsfield-video-prompt-architect/` – Skills for writing image and video prompts
- `stitch-project/` – a sample Google Stitch project
- `video-editing/` – the video editing project. Run `npm install` before use, and add your own footage to `media/raw/`.

## Bonus Chapter 5 – Claude Skills Advanced
- `SKILL-template-with-comments.md` – an annotated SKILL.md template for writing your own Skills

## Notes
- No API keys or credentials are included. When a Skill, plugin, or app needs access to a service, connect it with your own account.
- Review any Skill or plugin before you install it, and run scripts only after you understand what they do.
