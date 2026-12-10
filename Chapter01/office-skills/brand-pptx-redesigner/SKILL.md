---
name: brand-pptx-redesigner
description: >
  Apply your brand styling to any PowerPoint (.pptx) file. Use this skill
  immediately and without hesitation whenever the user asks to: redesign or rebrand
  slides, add a "Your Brand" footer to a presentation, apply brand colors (dark
  navy + gold) to a deck, make a PowerPoint look on-brand, or clean up/polish slides
  for your brand. Also trigger when the user uploads or references any .pptx file and mentions
  "brand", "branding", "footer", "our colors", "course academy", or wants the slides to
  match your brand style. Don't wait for the phrase "use the redesigner skill" — whenever
  branding a PowerPoint for your brand is clearly the goal, activate this skill.
---

# Brand PowerPoint Redesigner

Applies your brand styling to existing PowerPoint files:

- **Brand footer** — "Your Brand" bar at the bottom of every slide (dark navy background, gold text)
- **Gold titles** — all slide titles are coloured brand gold
- **Optional full redesign** — background colours and accent shapes are also updated

---

## Brand Palette

| Name         | Hex       | Usage                              |
|--------------|-----------|------------------------------------|
| Dark Navy    | `#0B1F3A` | Footer bar, title slide background |
| Mid Blue     | `#1A3A5C` | Secondary panels, body backgrounds |
| Gold Accent  | `#F5A623` | Titles, footer text, accent shapes |
| White        | `#FFFFFF` | Text on dark backgrounds           |
| Soft Off-White | `#F0F4F8` | Content slide backgrounds (full redesign) |

---

## Workflow

### Step 1 — Get the file

Ask the user to upload (or point to) the `.pptx` file they want branded, if they haven't already.
Save it as `input.pptx` in the working directory.

### Step 2 — Decide the redesign depth

Ask (or infer from context):

- **Quick brand** *(default)*: Adds footer + gold titles only. Safest — doesn't touch slide backgrounds or existing layout.
- **Full redesign**: Also changes slide backgrounds (dark navy title slide, soft off-white content slides) and recolours accent shapes gold.

If The user says "redesign", "make it look branded", or "full makeover" → use `--full-redesign`.
If the user says "just add the footer" or "keep the layout" → skip that flag.

### Step 3 — Install dependency

```bash
pip install python-pptx --break-system-packages -q
```

### Step 4 — Run the script

```bash
# Quick brand (footer + gold titles only)
python /path/to/skills/brand-pptx-redesigner/scripts/redesign.py \
  input.pptx \
  output_brand_branded.pptx

# Full redesign (backgrounds + accent shapes too)
python /path/to/skills/brand-pptx-redesigner/scripts/redesign.py \
  input.pptx \
  output_brand_branded.pptx \
  --full-redesign
```

Replace `/path/to/skills/brand-pptx-redesigner/` with the actual skill directory path.

### Step 5 — Visual QA

Convert to images and inspect every slide for issues:

```bash
python /path/to/skills/pptx/scripts/office/soffice.py --headless --convert-to pdf output_brand_branded.pptx
rm -f slide-*.jpg
pdftoppm -jpeg -r 150 output_brand_branded.pdf slide
ls -1 "$PWD"/slide-*.jpg
```

Then visually inspect the generated images. Look for:
- Footer not visible or overlapping content
- Titles not turning gold (this happens when runs have no explicit text — they inherit from the layout; skip or note)
- Content cut off near the footer bar
- Low contrast between footer text and background

If issues are found, fix them manually by editing the slide XML (see the `pptx` skill for XML editing guidance), then re-export.

### Step 6 — Deliver

Save the final file to `/sessions/charming-jolly-heisenberg/mnt/outputs/` and share the link.

---

## Customisation notes

- **Footer text**: Pass `--footer-text "Your Custom Text"` to change what the footer says.
- **Brand colors**: To update the palette, edit the constants at the top of `scripts/redesign.py`. Keep the same variable names — `BRAND_DARK_NAVY`, `BRAND_GOLD`, etc. — so the rest of the script stays intact.
- **Titles not colouring**: If a title's text has no explicit runs (the text lives only in the XML `<a:t>` level without `<a:rPr>`), the run-level colouring won't apply. In that case, do a quick XML edit on that specific slide — set the `<a:rPr>` directly and apply `solidFill` with the brand gold hex.

---

## Quick reference — when to use each flag

| The user says…                                   | Use flag          |
|--------------------------------------------------|-------------------|
| "just add the footer"                            | *(no flag)*       |
| "keep my layout, just brand it"                  | *(no flag)*       |
| "full rebrand", "redesign the slides"            | `--full-redesign` |
| "make it look on-brand", "our colors throughout"      | `--full-redesign` |
| "add footer but keep background"                 | *(no flag)*       |
