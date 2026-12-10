# Plan Mode & Financial Tracker – Prompts

Every prompt used to plan, build, test, and review the financial tracker app, organized by stage.

Claude Code modes (switch with **Shift + Tab**):
- **Plan Mode** – Claude reads your code but makes no changes. Use it for planning and reviewing.
- **Accept Edits Mode** – Claude creates and edits files automatically. Use it when you are ready to build.
- **Ask Before Edits** – Claude asks permission before every change. This is the default mode.

## 1. Planning – describe the project (Plan Mode)

Switch to Plan Mode first. Claude reads your project folder, asks clarifying questions, and creates a full implementation plan without writing any code yet.

```
Hey, I'd like to build a personal budget tracker app. Users should be able to add their income and expenses with categories like food, rent, transport, entertainment and so on. I want a dashboard that shows the total income, total expenses and the remaining balance. It would also be great to have a simple chart that shows spending by category so users can see where their money is going.
```

## 2. Build – start the build from the plan (Accept Edits Mode)

After reviewing and approving the plan, switch to Accept Edits mode.

```
I really like this plan. Please go ahead and implement it.
```

## 3. Test & fix – report a bug (Accept Edits Mode)

After testing the app in your browser, describe any issues in plain English. This is an example; adapt it to the issue you find.

```
Hey, I just tested the app and I noticed that the spending chart doesn't update when I add a new expense. It only shows the correct data after I refresh the page. Can you fix this so the chart updates automatically whenever a new transaction is added?
```

## 4. Review – run deep dive agents (Plan Mode, second session)

Open a second Claude Code session in a new terminal window, switch to Plan Mode, drag the implementation plan file into the conversation, and use this prompt. Claude starts three background agents that each review a different part of the codebase.

```
Hey, please can you use three deep dive agents to review the implementation and make sure everything is actually complete and that there aren't any bugs or major gaps in the code.
```

## Skipping permission prompts (optional)

Once you trust what Claude Code is doing, you can start it in a mode that skips all permission prompts:

```
claude --dangerously-skip-permissions
```

This is not recommended for beginners, and only in an isolated environment. Keep permission checks on while you are learning, so you can see what Claude is doing at each step.

## Keyboard shortcuts and commands

| Shortcut | What it does |
|---|---|
| Shift + Tab | Cycle between modes: Ask Before Edits → Accept Edits → Plan Mode |
| Ctrl + T | Show or hide the to-do progress list during a build |
| Alt + T (Windows) | Toggle thinking mode on or off |
| /config | Open settings, including thinking mode |
| /plan | Show the location of the saved implementation plan file |
| Escape | Return to the main conversation from a background task |
| Down Arrow → Enter | View currently running background tasks |

## The Plan Mode workflow

1. Switch to Plan Mode (Shift + Tab until you see "plan mode").
2. Describe your project. Claude asks clarifying questions and creates a plan.
3. Review the plan and check that all your features are included.
4. Switch to Accept Edits mode.
5. Tell Claude to build. Claude implements everything from the plan.
6. Test in your browser, and report issues in plain English.
7. Run deep dive agents in a second session to review the code.
8. Tell Claude to fix any critical issues found.
