#!/usr/bin/env python3
"""
generate_quiz_pdf.py - Generate a formatted quiz PDF from a JSON definition.

Usage:
  python3 generate_quiz_pdf.py \
    --title "My Quiz" \
    --subtitle "Topic description" \
    --output /path/to/output.pdf \
    --quiz-json /path/to/quiz_data.json
"""

import argparse
import json
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    PageBreak, HRFlowable, KeepTogether
)
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY


# ── Color palette ────────────────────────────────────────────────────────────
DARK_BLUE   = colors.HexColor("#1A2744")
MID_BLUE    = colors.HexColor("#2C4A8E")
ACCENT      = colors.HexColor("#4A90D9")
LIGHT_BG    = colors.HexColor("#F0F4FA")
CORRECT_BG  = colors.HexColor("#E8F5E9")
CORRECT_FG  = colors.HexColor("#2E7D32")
BORDER      = colors.HexColor("#C5CDE0")
BODY_TEXT   = colors.HexColor("#2D2D2D")
MUTED       = colors.HexColor("#6B7280")


def build_styles():
    base = getSampleStyleSheet()

    styles = {
        "quiz_title": ParagraphStyle(
            "quiz_title",
            parent=base["Title"],
            fontSize=26,
            textColor=DARK_BLUE,
            spaceAfter=4,
            fontName="Helvetica-Bold",
            alignment=TA_CENTER,
        ),
        "quiz_subtitle": ParagraphStyle(
            "quiz_subtitle",
            parent=base["Normal"],
            fontSize=13,
            textColor=MID_BLUE,
            spaceAfter=6,
            fontName="Helvetica",
            alignment=TA_CENTER,
        ),
        "instructions": ParagraphStyle(
            "instructions",
            parent=base["Normal"],
            fontSize=10,
            textColor=BODY_TEXT,
            fontName="Helvetica-Oblique",
            alignment=TA_CENTER,
            spaceAfter=4,
        ),
        "section_header": ParagraphStyle(
            "section_header",
            parent=base["Heading2"],
            fontSize=13,
            textColor=colors.white,
            fontName="Helvetica-Bold",
            spaceBefore=14,
            spaceAfter=8,
        ),
        "question_num": ParagraphStyle(
            "question_num",
            parent=base["Normal"],
            fontSize=10.5,
            textColor=MID_BLUE,
            fontName="Helvetica-Bold",
            spaceAfter=2,
        ),
        "question_text": ParagraphStyle(
            "question_text",
            parent=base["Normal"],
            fontSize=11,
            textColor=BODY_TEXT,
            fontName="Helvetica",
            spaceAfter=5,
            leading=16,
        ),
        "option": ParagraphStyle(
            "option",
            parent=base["Normal"],
            fontSize=10.5,
            textColor=BODY_TEXT,
            fontName="Helvetica",
            leftIndent=18,
            spaceAfter=3,
            leading=15,
        ),
        "answer_label": ParagraphStyle(
            "answer_label",
            parent=base["Normal"],
            fontSize=10,
            textColor=CORRECT_FG,
            fontName="Helvetica-Bold",
            spaceAfter=2,
        ),
        "answer_text": ParagraphStyle(
            "answer_text",
            parent=base["Normal"],
            fontSize=10,
            textColor=CORRECT_FG,
            fontName="Helvetica",
            leftIndent=14,
            spaceAfter=2,
            leading=14,
        ),
        "explanation": ParagraphStyle(
            "explanation",
            parent=base["Normal"],
            fontSize=9.5,
            textColor=MUTED,
            fontName="Helvetica-Oblique",
            leftIndent=14,
            spaceAfter=10,
            leading=13,
        ),
        "short_answer_box_label": ParagraphStyle(
            "short_answer_box_label",
            parent=base["Normal"],
            fontSize=9,
            textColor=MUTED,
            fontName="Helvetica-Oblique",
            leftIndent=18,
            spaceAfter=3,
        ),
        "answer_key_title": ParagraphStyle(
            "answer_key_title",
            parent=base["Title"],
            fontSize=20,
            textColor=DARK_BLUE,
            fontName="Helvetica-Bold",
            alignment=TA_CENTER,
            spaceAfter=8,
        ),
        "footer": ParagraphStyle(
            "footer",
            parent=base["Normal"],
            fontSize=8,
            textColor=MUTED,
            fontName="Helvetica",
            alignment=TA_CENTER,
        ),
    }
    return styles


def section_header_flowable(title, styles):
    """Renders a colored band section header."""
    data = [[Paragraph(title, styles["section_header"])]]
    t = Table(data, colWidths=[6.5 * inch])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), MID_BLUE),
        ("ROWBACKGROUNDS", (0, 0), (-1, -1), [MID_BLUE]),
        ("LEFTPADDING", (0, 0), (-1, -1), 12),
        ("RIGHTPADDING", (0, 0), (-1, -1), 12),
        ("TOPPADDING", (0, 0), (-1, -1), 7),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
        ("ROUNDEDCORNERS", [4]),
    ]))
    return t


def answer_line_flowable(n=3):
    """Blank answer lines for short answer questions."""
    lines = []
    for _ in range(n):
        lines.append(HRFlowable(width="85%", thickness=0.5, color=BORDER, spaceAfter=14, spaceBefore=2))
    return lines


def build_quiz_section(section, styles, include_answers):
    """Build flowables for one quiz section (questions only)."""
    elements = []
    elements.append(Spacer(1, 6))
    elements.append(section_header_flowable(section["name"], styles))

    q_type = section.get("type", "multiple_choice")

    for q in section["questions"]:
        block = []
        num = q.get("number", "")
        qtext = q.get("question", "")

        block.append(Paragraph(f"<b>Question {num}.</b>", styles["question_num"]))
        block.append(Paragraph(qtext, styles["question_text"]))

        if q_type == "multiple_choice":
            for letter, opt_text in q.get("options", {}).items():
                block.append(Paragraph(f"<b>{letter})</b>  {opt_text}", styles["option"]))
            block.append(Spacer(1, 8))

        elif q_type == "true_false":
            block.append(Paragraph("⬜  <b>True</b>       ⬜  <b>False</b>", styles["option"]))
            block.append(Spacer(1, 8))

        elif q_type == "short_answer":
            block.append(Spacer(1, 4))
            block += answer_line_flowable(3)

        elements.append(KeepTogether(block))

    return elements


def build_answer_key(data, styles):
    """Build the answer key section appended at the end."""
    elements = [PageBreak()]
    elements.append(Paragraph("Answer Key", styles["answer_key_title"]))
    elements.append(HRFlowable(width="100%", thickness=1.5, color=ACCENT, spaceAfter=14))

    for section in data.get("sections", []):
        elements.append(Spacer(1, 6))
        elements.append(section_header_flowable(section["name"], styles))

        for q in section["questions"]:
            block = []
            num = q.get("number", "")
            answer = q.get("answer", "")
            explanation = q.get("explanation", "")

            block.append(Paragraph(f"<b>Q{num}.</b>  {q.get('question', '')}", styles["question_text"]))
            block.append(Paragraph(f"✔  Correct Answer: <b>{answer}</b>", styles["answer_label"]))
            if explanation:
                block.append(Paragraph(explanation, styles["explanation"]))
            else:
                block.append(Spacer(1, 8))

            elements.append(KeepTogether(block))

    return elements


def count_questions(data):
    total = sum(len(s.get("questions", [])) for s in data.get("sections", []))
    return total


def on_page(canvas, doc, title):
    """Draw header/footer on every page."""
    canvas.saveState()
    w, h = letter
    # Top stripe
    canvas.setFillColor(DARK_BLUE)
    canvas.rect(0, h - 0.35 * inch, w, 0.35 * inch, fill=1, stroke=0)
    canvas.setFillColor(colors.white)
    canvas.setFont("Helvetica-Bold", 9)
    canvas.drawCentredString(w / 2, h - 0.25 * inch, title)
    # Footer
    canvas.setFillColor(MUTED)
    canvas.setFont("Helvetica", 7.5)
    canvas.drawCentredString(w / 2, 0.3 * inch, f"Page {doc.page}")
    canvas.restoreState()


def generate(quiz_data, output_path, cli_title=None, cli_subtitle=None):
    title = cli_title or quiz_data.get("title", "Quiz")
    subtitle = cli_subtitle or quiz_data.get("subtitle", "")
    instructions = quiz_data.get("instructions", "")

    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        leftMargin=0.9 * inch,
        rightMargin=0.9 * inch,
        topMargin=0.85 * inch,
        bottomMargin=0.7 * inch,
    )

    styles = build_styles()
    story = []

    # ── Cover block ─────────────────────────────────────────────────────────
    story.append(Spacer(1, 0.3 * inch))
    story.append(Paragraph(title, styles["quiz_title"]))
    if subtitle:
        story.append(Paragraph(subtitle, styles["quiz_subtitle"]))

    total_q = count_questions(quiz_data)
    story.append(Paragraph(f"{total_q} Questions", styles["instructions"]))
    if instructions:
        story.append(Paragraph(instructions, styles["instructions"]))

    story.append(HRFlowable(width="100%", thickness=1, color=ACCENT, spaceAfter=10, spaceBefore=6))

    # ── Name / Date line ─────────────────────────────────────────────────────
    name_data = [
        [
            Paragraph("Name: _______________________________", styles["question_text"]),
            Paragraph("Date: ___________________", styles["question_text"]),
        ]
    ]
    name_table = Table(name_data, colWidths=[4 * inch, 2.5 * inch])
    name_table.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "BOTTOM")]))
    story.append(name_table)
    story.append(Spacer(1, 0.1 * inch))

    # ── Quiz questions ───────────────────────────────────────────────────────
    for section in quiz_data.get("sections", []):
        story += build_quiz_section(section, styles, include_answers=False)

    # ── Answer key ───────────────────────────────────────────────────────────
    story += build_answer_key(quiz_data, styles)

    def on_page_cb(canvas, doc):
        on_page(canvas, doc, title)

    doc.build(story, onFirstPage=on_page_cb, onLaterPages=on_page_cb)
    print(f"PDF saved to: {output_path}")


def main():
    parser = argparse.ArgumentParser(description="Generate a quiz PDF from JSON data.")
    parser.add_argument("--title",     help="Quiz title (overrides JSON title)")
    parser.add_argument("--subtitle",  help="Quiz subtitle (overrides JSON subtitle)")
    parser.add_argument("--output",    required=True, help="Output PDF path")
    parser.add_argument("--quiz-json", required=True, help="Path to quiz JSON file")
    args = parser.parse_args()

    with open(args.quiz_json, "r", encoding="utf-8") as f:
        quiz_data = json.load(f)

    generate(quiz_data, args.output, cli_title=args.title, cli_subtitle=args.subtitle)


if __name__ == "__main__":
    main()
