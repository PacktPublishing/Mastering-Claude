# FitFlow — Fitness Tracker

A premium dark-mode fitness tracking mobile app designed with [Google Stitch](https://stitch.withgoogle.com).

## Stitch Project

- **Project ID:** `4062199459857205884`
- **Stitch Link:** https://stitch.withgoogle.com/project/4062199459857205884
- **Design System:** FitFlow Kinetic Noir (`assets/f22e109590574bb1bcc4ac410c0be660`)

## Screens

| Screen | Stitch ID |
|---|---|
| Dashboard | `e2628a31004e43f1873fd91b08eae4ea` |
| Workout Session (HIIT) | `e4fc13ade3024c2799c4dc02365e452c` |

## Project Structure

```
stitch-project/
├── .agents/
│   └── skills.json          # Stitch skills configuration (points to stitch-skills)
├── .stitch/
│   ├── DESIGN.md            # FitFlow Kinetic Noir design system tokens
│   ├── SITE.md              # App vision, sitemap, and roadmap
│   ├── metadata.json        # Stitch project & screen IDs
│   ├── next-prompt.md       # stitch-loop baton (next screen to generate)
│   └── designs/             # Downloaded HTML & screenshots from Stitch
└── README.md
```

## Skills Available

This project uses the [stitch-skills](https://github.com/google-labs-code/stitch-skills)
plugin suite located at `../stitch-skills/`.

### 🎨 stitch-design
| Skill | Trigger phrase |
|---|---|
| `stitch::generate-design` | "Generate a new screen for..." |
| `stitch::manage-design-system` | "Apply the design system to..." |
| `stitch::code-to-design` | "Convert this code to a Stitch design" |
| `stitch::extract-design-md` | "Extract the design system from /src" |
| `stitch::extract-static-html` | "Capture a static HTML snapshot of..." |
| `stitch::upload-to-stitch` | "Upload this file to Stitch" |

### 🛠️ stitch-build
| Skill | Trigger phrase |
|---|---|
| `react-components` | "Convert Stitch screens to React components" |
| `remotion` | "Generate a walkthrough video of the project" |
| `shadcn-ui` | "Set up shadcn/ui and build..." |

### 🔧 stitch-utilities
| Skill | Trigger phrase |
|---|---|
| `design-md` | "Generate a DESIGN.md from this project" |
| `enhance-prompt` | "Enhance this prompt: '...'" |
| `stitch-loop` | "Continue building the next screen" |
| `taste-design` | "Generate a premium DESIGN.md" |

## Getting Started

```bash
# Skills are pre-installed at:
../stitch-skills/

# To generate the next screen (stitch-loop):
# → The baton is ready in .stitch/next-prompt.md
# → Just ask: "Continue building the next screen"
```
