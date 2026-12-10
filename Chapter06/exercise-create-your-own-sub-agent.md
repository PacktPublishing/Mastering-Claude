# Exercise: Create Your Own Sub-Agent

Build a helpful sub-agent and test it on your project.

1. Open any project in VS Code and start Claude Code.
2. Run `/agents` and create a new project-level agent called `project summariser`. Its job is to look through your project and write a simple summary of what the app does, what features it has, and what files are in the project.
3. Test it by asking the main agent: `Please use the project summariser agent to give me a full overview of this project`
4. Read through the summary. Does it match what you actually built? If anything is missing, tell the main agent and let it update the summary.

**Bonus:** Create a second agent called `feature suggester` that looks at your project and suggests three new features you could add next.
