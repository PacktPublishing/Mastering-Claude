#!/usr/bin/env python3
"""
Your Brand – Excel Auto-Formatter
------------------------------------------
Takes any .xlsx / .csv file and applies brand styling:
  • Dark navy header row with gold bold text
  • Alternating light blue / white row shading
  • Bold "totals" rows (detected automatically or last row)
  • Auto-fit column widths (capped at 45 chars)
  • Calibri font throughout
  • Freeze top row, enable auto-filter
  • Optional title banner above the data

Usage:
  python format.py input.xlsx output_formatted.xlsx [options]

Options:
  --title TEXT       Add a branded title row above the headers (e.g. "Q1 Revenue Report")
  --sheet NAME       Sheet name or index to format (default: first sheet)
  --all-sheets       Format ALL sheets in the workbook
  --no-autofilter    Disable the auto-filter dropdown on headers
  --no-alternating   Use plain white rows instead of alternating shading
"""

import sys
import re
import argparse
import pandas as pd
from openpyxl import load_workbook, Workbook
from openpyxl.styles import (
    Font, PatternFill, Alignment, Border, Side, numbers
)
from openpyxl.utils import get_column_letter


# ─────────────────────────────────────────────
# Brand Palette
# ─────────────────────────────────────────────
NAVY       = '0B1F3A'   # header background
NAVY_DARK  = '071425'   # title banner background
GOLD       = 'F5A623'   # header text & accents
WHITE      = 'FFFFFF'
ALT_BLUE   = 'EAF1FB'   # alternating row fill
TOTAL_FILL = 'D6E4F0'   # totals row highlight
BORDER_CLR = 'C5D5E8'   # subtle grid lines


def _thin_border():
    s = Side(style='thin', color=BORDER_CLR)
    return Border(left=s, right=s, top=s, bottom=s)


def _is_totals_row(row_values):
    """Return True if any cell looks like a totals/summary label."""
    for v in row_values:
        if isinstance(v, str) and re.search(r'\btotal|subtotal|sum|grand\b', v, re.I):
            return True
    return False


def format_sheet(ws, args, title_text=None):
    """Apply branding to a single worksheet."""

    # ── Detect data bounds ──────────────────
    max_row = ws.max_row
    max_col = ws.max_column
    if max_row == 0 or max_col == 0:
        return

    data_start_row = 1  # where headers live (may shift if we insert title)

    # ── Optional title banner ────────────────
    if title_text:
        ws.insert_rows(1)
        ws.insert_rows(1)
        title_cell = ws.cell(row=1, column=1, value=title_text)
        title_cell.font      = Font(bold=True, size=16, color=GOLD, name='Calibri')
        title_cell.fill      = PatternFill('solid', start_color=NAVY_DARK)
        title_cell.alignment = Alignment(horizontal='left', vertical='center',
                                         indent=1)
        # Merge across all columns
        if max_col > 1:
            ws.merge_cells(
                start_row=1, start_column=1,
                end_row=1,   end_column=max_col
            )
        ws.row_dimensions[1].height = 36

        # Empty spacer row
        for c in range(1, max_col + 1):
            ws.cell(row=2, column=c).fill = PatternFill('solid', start_color=NAVY_DARK)
        ws.row_dimensions[2].height = 6

        data_start_row = 3      # headers now on row 3
        max_row += 2            # account for inserted rows

    # ── Header row ──────────────────────────
    header_fill  = PatternFill('solid', start_color=NAVY)
    header_font  = Font(bold=True, color=GOLD, name='Calibri', size=11)
    header_align = Alignment(horizontal='center', vertical='center',
                              wrap_text=True)
    header_border = _thin_border()

    header_row = ws[data_start_row]
    ws.row_dimensions[data_start_row].height = 30
    for cell in header_row:
        cell.fill      = header_fill
        cell.font      = header_font
        cell.alignment = header_align
        cell.border    = header_border

    # ── Auto-filter ─────────────────────────
    if not args.no_autofilter:
        ws.auto_filter.ref = ws.cell(row=data_start_row, column=1).coordinate + \
                             ':' + ws.cell(row=data_start_row, column=max_col).coordinate

    # ── Freeze panes ────────────────────────
    ws.freeze_panes = ws.cell(row=data_start_row + 1, column=1)

    # ── Data rows ────────────────────────────
    alt_fill   = PatternFill('solid', start_color=ALT_BLUE)
    total_fill = PatternFill('solid', start_color=TOTAL_FILL)
    body_font  = Font(name='Calibri', size=10)
    body_align = Alignment(vertical='center')
    body_border = _thin_border()

    for row_idx in range(data_start_row + 1, max_row + 1):
        row = ws[row_idx]
        row_values = [c.value for c in row]

        is_total = _is_totals_row(row_values)
        use_fill = total_fill if is_total else (
            alt_fill if (not args.no_alternating and (row_idx - data_start_row) % 2 == 0)
            else PatternFill()
        )

        ws.row_dimensions[row_idx].height = 18
        for cell in row:
            cell.fill   = use_fill
            cell.border = body_border
            cell.font   = Font(name='Calibri', size=10,
                               bold=True if is_total else False)
            cell.alignment = body_align

    # ── Auto-fit column widths ────────────────
    for col in ws.columns:
        col_letter = get_column_letter(col[0].column)
        max_len = max(
            (len(str(cell.value)) if cell.value is not None else 0 for cell in col),
            default=8
        )
        ws.column_dimensions[col_letter].width = min(max(max_len + 4, 10), 45)


# ─────────────────────────────────────────────
# Main
# ─────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(
        description='Apply brand formatting to an Excel spreadsheet'
    )
    parser.add_argument('input',  help='Input .xlsx or .csv file')
    parser.add_argument('output', help='Output .xlsx file path')
    parser.add_argument('--title',          default='',   help='Title banner text')
    parser.add_argument('--sheet',          default='0',  help='Sheet name or index')
    parser.add_argument('--all-sheets',     action='store_true')
    parser.add_argument('--no-autofilter',  action='store_true')
    parser.add_argument('--no-alternating', action='store_true')
    args = parser.parse_args()

    # ── Load file ────────────────────────────
    ext = args.input.rsplit('.', 1)[-1].lower()

    if ext == 'csv':
        df = pd.read_csv(args.input)
        with pd.ExcelWriter(args.output, engine='openpyxl') as writer:
            df.to_excel(writer, sheet_name='Data', index=False)
        print(f"📂  Converted CSV → Excel  ({len(df)} rows)")
    else:
        import shutil
        shutil.copy2(args.input, args.output)
        print(f"📂  Loaded Excel file")

    wb = load_workbook(args.output)

    # ── Choose which sheets to format ────────
    if args.all_sheets:
        sheets_to_format = wb.sheetnames
    else:
        try:
            idx = int(args.sheet)
            sheets_to_format = [wb.sheetnames[idx]]
        except (ValueError, IndexError):
            if args.sheet in wb.sheetnames:
                sheets_to_format = [args.sheet]
            else:
                sheets_to_format = [wb.sheetnames[0]]

    for sheet_name in sheets_to_format:
        ws = wb[sheet_name]
        title_text = args.title if args.title else None
        format_sheet(ws, args, title_text=title_text)
        print(f"  ✔  Formatted sheet: '{sheet_name}'")

    wb.save(args.output)
    print(f"\n✅  Done! Formatted file saved → {args.output}")


if __name__ == '__main__':
    main()
