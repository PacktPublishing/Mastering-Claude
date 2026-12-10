# Higgsfield Video Prompt Architect — Skill for Claude Code

A Claude Code skill that turns vague video briefs into premium, model-aware prompts for **Higgsfield AI video models**, with deep specialization in male subjects (cinematic narrative, lifestyle motion, talking heads, b-roll, image-to-video). Sister skill to `higgsfield-prompt-architect` (images).

Optimized for:

- **Veo 3.1** (`veo3_1`) — best general-purpose, image-to-video, prompt adherence
- **Kling v3.0** (`kling3_0`) — generates audio, physics-heavy motion, square 1:1
- **Seedance 2.0** (`seedance_2_0`) — 21:9 cinemascope, genre tags, 1080p
- **Minimax Hailuo** (`minimax_hailuo`) — 10-second clips, long contemplative takes
- **Wan 2.7** (`wan2_7`) — fast iteration, 1080p, balanced
- **Cinematic Studio 3.0** (`cinematic_studio_3_0`) — Higgsfield's signature look, minimal config

Also covers women, products, and scenes — the prompting framework is universal.

---

## What's inside

```
higgsfield-video-prompt-architect/
├── SKILL.md                          # Main skill definition
├── README.md                         # This file
├── references/
│   ├── veo-3-1.md                    # Veo 3.1 quirks, params, anti-patterns
│   ├── kling-3.md                    # Kling v3.0 audio control, physics
│   ├── seedance-2.md                 # Seedance 2.0 genre tags, 21:9
│   ├── minimax-hailuo.md             # Hailuo 10s, sub-models
│   ├── wan-and-cinematic.md          # Wan 2.7 + Cinematic Studio 3.0 combined
│   ├── camera-moves.md               # 12 essential camera moves with phrasing
│   ├── motion-vocabulary.md          # Subject motion + atmospheric motion library
│   └── model-selection.md            # Decision tree for picking a model
├── templates/
│   ├── portrait-character.md         # Talking heads, character, persona
│   ├── lifestyle-action.md           # Lifestyle b-roll, activity, motion
│   ├── cinematic-narrative.md        # Narrative cinema frames
│   ├── product-commercial.md         # Product spins, hero shots, brand
│   ├── image-to-video.md             # Animating still images (most important file)
│   └── b-roll-transitions.md         # Transitions, mood inserts, cutaways
└── examples/
    └── before-after.md               # 6 worked vague-to-specific transformations
```

---

## Key things this skill teaches Claude

1. **The eight-part video blueprint** (Subject → Motion → Camera move → Wardrobe → Setting → Lighting → Lens → Style)
2. **Duration economy** — 5–8s = ONE clear beat, never multiple
3. **Camera-move discipline** — ONE move per clip
4. **Per-model parameter quirks** — `--input_image` (Veo, singular) vs `--medias` (most others) vs `--input_images` (Hailuo, plural)
5. **Audio handling** — only Kling generates sound
6. **Genre tags** — Seedance's `genre` flag does heavy lifting
7. **Image-to-video preservation anchors** — "Same subject as reference, exact likeness preserved"

---

## Installation

### Prerequisites

1. **Higgsfield CLI installed** (set up by the sister skill or independently):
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

Drop the **unzipped** folder into your Claude skills directory:

**macOS / Linux — user-level (recommended):**
```bash
mkdir -p ~/.claude/skills
cp -r higgsfield-video-prompt-architect ~/.claude/skills/
```

**Project-level (only available inside one project):**
```bash
mkdir -p .claude/skills
cp -r higgsfield-video-prompt-architect .claude/skills/
```

**Windows:**
```powershell
mkdir $HOME\.claude\skills -ErrorAction SilentlyContinue
Copy-Item -Recurse higgsfield-video-prompt-architect $HOME\.claude\skills\
```

Restart Claude Code. The skill will appear in your available skills list and trigger automatically on video-related requests.

**Always unzip first.** Claude reads the folder, not the zip.

---

## Usage

Once installed, just ask normally:

- "Make me a vertical video of a man at a bar"
- "Animate this photo so he turns his head"
- "Create a cinemascope clip for a luxury brand"
- "Generate a 10-second contemplative shot"
- "Write a video prompt for a product reveal"

Claude will:

1. Pick the right model (Veo / Kling / Seedance / Hailuo / Wan / Cinematic Studio)
2. Apply the eight-part video blueprint
3. Show you the prompt and a copy-pasteable CLI command with the **correct model-specific flags**
4. Run the CLI to generate, **only if** you say "generate it" / "run it" / "go"

---

## How it pairs with the image skill

| Want | Use |
|------|-----|
| Still image | `higgsfield-prompt-architect` (image skill) |
| Video clip | `higgsfield-video-prompt-architect` (this skill) |
| Image-to-video workflow | First skill to make the image → second skill to animate it |

Both skills can be installed simultaneously. They trigger on different request shapes (image-related vs video-related) so they won't conflict.

---

## Updating the skill

Edit any file inside `higgsfield-video-prompt-architect/` and restart Claude Code. Plain Markdown — no build step.

To add a new template family, drop a new file in `templates/` and add a one-line pointer to `SKILL.md` under "Files in this skill — load on demand".

---

## Distributing to your students

The folder is fully self-contained. You can:

- Zip the folder and share the `.zip`
- Push it to a private repo and have students `git clone` into `~/.claude/skills/`
- Bundle it inside your own course materials

No external dependencies beyond the Higgsfield CLI itself.

---

## Credits

Skill structure follows the Anthropic Claude Code skill format.
Sister of `higgsfield-prompt-architect` (image-prompt sibling skill).
