# Higgsfield Prompt Architect — Skill for Claude Code

A Claude Code skill that turns vague image briefs into premium, model-aware prompts for **Higgsfield AI**, with deep specialization in male subjects (portraits, editorial, lifestyle, cinematic, action). It also runs the prompts through the `higgsfield` CLI when asked.

Optimized for:

- **`gpt_image_2`** (GPT Image 2) — stylized illustration, posters, anything with legible text in the image
- **`nano_banana_2`** (Nano Banana Pro) — photo-realism, portraits, fashion, lifestyle, reference-image edits

Also works for women, products, and other subjects — the prompting framework is universal.

---

## What's inside

```
higgsfield-prompt-architect/
├── SKILL.md                          # Main skill definition (Claude reads this)
├── README.md                         # This file
├── references/
│   ├── gpt-image-2.md                # GPT Image 2 quirks, params, anti-patterns
│   ├── nano-banana-2.md              # Nano Banana Pro quirks, reference-image patterns
│   ├── lighting.md                   # Named lighting setups, direction × quality
│   ├── lens-camera.md                # Focal length / aperture / framing cheatsheet
│   └── male-archetypes.md            # 12 reusable male character archetypes
├── templates/
│   ├── portrait-headshot.md          # 7 portrait templates
│   ├── editorial-fashion.md          # 8 fashion campaign templates
│   ├── lifestyle-environmental.md    # 10 lifestyle in-context templates
│   ├── cinematic-narrative.md        # 8 cinematic narrative-frame templates
│   └── action-movement.md            # 8 movement / action templates
└── examples/
    └── before-after.md               # 6 worked vague-to-specific transformations
```

---

## Installation

### Prerequisites

1. **Higgsfield CLI installed.** If you do not have it yet:
   ```bash
   mkdir -p "$HOME/.npm-global"
   npm config set prefix "$HOME/.npm-global" --location=user
   npm install -g @higgsfield/cli
   export PATH="$HOME/.npm-global/bin:$PATH"
   higgsfield auth login
   higgsfield account status
   ```
   Add `export PATH="$HOME/.npm-global/bin:$PATH"` to your `~/.zshrc` (macOS) or `~/.bashrc` (Linux) so the CLI stays on PATH.

2. **Claude Code installed.**

### Install the skill

Drop this entire `higgsfield-prompt-architect/` folder into your Claude skills directory:

**macOS / Linux — user-level (recommended):**
```bash
mkdir -p ~/.claude/skills
cp -r higgsfield-prompt-architect ~/.claude/skills/
```

**Project-level (this skill is only available inside one project):**
```bash
mkdir -p .claude/skills
cp -r higgsfield-prompt-architect .claude/skills/
```

**Windows:**
```powershell
mkdir $HOME\.claude\skills -ErrorAction SilentlyContinue
Copy-Item -Recurse higgsfield-prompt-architect $HOME\.claude\skills\
```

Restart Claude Code. The skill will appear in your available skills list and trigger automatically on image-related requests.

---

## Usage

Once installed, just ask normally:

- "Make me a vertical cinematic image of a man in the rain"
- "Write a prompt for a fashion campaign"
- "Generate a LinkedIn-style headshot"
- "Take this photo of me and make me look like a CEO" (attach the file)
- "Create a magazine cover with the title 'OLYMPUS'"

Claude will:

1. Pick the right model (`gpt_image_2` or `nano_banana_2`)
2. Write a polished prompt using the seven-part blueprint
3. Show you the prompt and a copy-pasteable CLI command
4. Run the CLI to generate, **only if** you say "generate it" / "run it" / "go"

---

## The seven-part blueprint (in short)

Every premium prompt is built in this order:

1. **Subject anchor** — concrete noun phrase
2. **Action / pose** — what they're doing
3. **Wardrobe & styling** — fabrics, fit, condition
4. **Setting** — location, time, weather
5. **Lighting** — direction + quality
6. **Camera & lens** — focal length, aperture, angle, framing
7. **Stylistic anchors** — film stock, camera body, color grade

Skipping a section produces generic results. See `SKILL.md` for the full doctrine.

---

## Updating the skill

Edit any file inside `higgsfield-prompt-architect/` and restart Claude Code. The skill is plain Markdown — no build step.

To add a new template family, drop a new file in `templates/` and add a one-line pointer to `SKILL.md` under "Files in this skill — load on demand".

---

## Distributing to your students

The folder is fully self-contained. You can:

- Zip the folder and share the `.zip`
- Push it to a private repo and have students `git clone` into `~/.claude/skills/`
- Bundle it inside your own course materials

There are no external dependencies beyond the Higgsfield CLI itself.

---

## Credits

Skill structure follows the Anthropic Claude Code skill format.
