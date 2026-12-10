#!/usr/bin/env python3
"""
Your Brand – PowerPoint Branding Script
------------------------------------------------
Applies branding to every slide:
  • Dark navy + gold color scheme on titles and accents
  • "Your Brand" branded footer on every slide
  • Optionally performs a full background & shape redesign

Usage:
  python redesign.py input.pptx output.pptx [--full-redesign]
"""

import sys
import argparse
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.oxml.ns import qn
from lxml import etree

# ──────────────────────────────
# Brand Palette
# ──────────────────────────────
BRAND_DARK_NAVY   = RGBColor(0x0B, 0x1F, 0x3A)   # #0B1F3A – primary dark
BRAND_MID_BLUE    = RGBColor(0x1A, 0x3A, 0x5C)   # #1A3A5C – secondary blue
BRAND_GOLD        = RGBColor(0xF5, 0xA6, 0x23)   # #F5A623 – gold accent
BRAND_WHITE       = RGBColor(0xFF, 0xFF, 0xFF)   # white text
BRAND_LIGHT_BG    = RGBColor(0xF0, 0xF4, 0xF8)   # soft off-white background

DEFAULT_FOOTER_TEXT = "Your Brand"
FOOTER_HEIGHT       = Inches(0.32)
FOOTER_FONT_PT      = Pt(9)


# ──────────────────────────────
# Footer
# ──────────────────────────────
def add_brand_footer(slide, slide_width, slide_height, footer_text=DEFAULT_FOOTER_TEXT):
    """Add a branded footer bar at the very bottom of a slide."""
    left   = Emu(0)
    top    = slide_height - FOOTER_HEIGHT
    width  = slide_width
    height = FOOTER_HEIGHT

    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = False

    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER

    run = p.add_run()
    run.text = footer_text

    font = run.font
    font.name  = "Calibri"
    font.size  = FOOTER_FONT_PT
    font.bold  = True
    font.color.rgb = BRAND_GOLD

    # Dark navy background for the footer bar
    fill = txBox.fill
    fill.solid()
    fill.fore_color.rgb = BRAND_DARK_NAVY

    # Set tight margins so the background fills completely
    from pptx.oxml.ns import nsmap
    txBody = tf._txBody
    txBody.set("anchor", "ctr")
    # Set bodyPr margins via lxml
    bodyPr = txBody.find(qn("a:bodyPr"))
    if bodyPr is not None:
        bodyPr.set("marL", "72000")
        bodyPr.set("marR", "72000")
        bodyPr.set("marT", "36000")
        bodyPr.set("marB", "36000")


# ──────────────────────────────
# Title colouring
# ──────────────────────────────
def style_titles_gold(slide):
    """Colour slide title text brand gold."""
    for shape in slide.shapes:
        if not shape.has_text_frame:
            continue
        # Only check placeholder shapes
        if not shape.is_placeholder:
            continue
        try:
            phf = shape.placeholder_format
        except Exception:
            continue
        if phf is None:
            continue
        # idx 0 = title, idx 1 = centre title
        if phf.idx in (0, 1):
            for para in shape.text_frame.paragraphs:
                for run in para.runs:
                    run.font.color.rgb = BRAND_GOLD
                    run.font.bold = True


# ──────────────────────────────
# Full background redesign
# ──────────────────────────────
def _set_slide_background(slide, rgb: RGBColor):
    """Set a solid background colour on a single slide (overrides theme)."""
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = rgb


def full_redesign(prs):
    """
    Applies a deeper brand redesign:
      • Slide 0 (title) → dark navy background, white body text
      • All other slides → light (#F0F4F8) background
      • Shapes/rectangles that look like accent bars → gold
    """
    slides = list(prs.slides)
    for i, slide in enumerate(slides):
        if i == 0:
            _set_slide_background(slide, BRAND_DARK_NAVY)
            # Make all body text white on the title slide
            for shape in slide.shapes:
                if shape.has_text_frame:
                    phf = getattr(shape, "placeholder_format", None)
                    if phf and phf.idx not in (0, 1):   # body text only
                        for para in shape.text_frame.paragraphs:
                            for run in para.runs:
                                run.font.color.rgb = BRAND_WHITE
        else:
            _set_slide_background(slide, BRAND_LIGHT_BG)

        # Recolour any plain filled rectangles/squares to brand gold (accent shapes)
        for shape in slide.shapes:
            if shape.shape_type == 1:  # MSO_SHAPE_TYPE.AUTO_SHAPE
                try:
                    fill = shape.fill
                    if fill.type is not None:
                        fill.solid()
                        fill.fore_color.rgb = BRAND_GOLD
                except Exception:
                    pass   # skip shapes we cannot manipulate


# ──────────────────────────────
# Main
# ──────────────────────────────
def main():
    parser = argparse.ArgumentParser(
        description="Apply your brand styling to a .pptx file"
    )
    parser.add_argument("input",  help="Path to the source .pptx file")
    parser.add_argument("output", help="Path for the branded output .pptx file")
    parser.add_argument(
        "--full-redesign",
        action="store_true",
        help="Also change slide backgrounds and accent shape colours"
    )
    parser.add_argument(
        "--footer-text",
        default=DEFAULT_FOOTER_TEXT,
        help=f'Custom footer label (default: "{DEFAULT_FOOTER_TEXT}")'
    )
    args = parser.parse_args()

    prs = Presentation(args.input)
    slide_width  = prs.slide_width
    slide_height = prs.slide_height

    if args.full_redesign:
        print("🎨  Applying full background + accent redesign…")
        full_redesign(prs)

    for idx, slide in enumerate(prs.slides):
        add_brand_footer(slide, slide_width, slide_height, footer_text=args.footer_text)
        style_titles_gold(slide)
        print(f"  ✔ Slide {idx + 1} branded")

    prs.save(args.output)
    print(f"\n✅  Done! Branded file saved to: {args.output}")


if __name__ == "__main__":
    main()
