---
name: brand-excel-formatter
description: >
  Instantly apply your brand styling to any Excel spreadsheet or CSV file.
  Use this skill immediately whenever the user wants to: make a spreadsheet look
  professional, apply brand colors to Excel, style a sheet with navy and gold, format
  headers or columns, make a table look branded, clean up how a spreadsheet looks, or
  says anything like "format this sheet", "make this look good", "apply our style to
  this Excel", "brand this spreadsheet", or "style this table in our brand". Also trigger when
  an .xlsx or .csv file is uploaded and the user wants it formatted, styled, or
  presentation-ready. Do NOT wait for the exact phrase "use the formatter" — if making
  an Excel file look polished and on-brand is clearly the goal, activate this skill.
---

# Brand Excel Auto-Formatter

Applies your brand styling to any spreadsheet in one command.

**What gets applied:**
- Dark navy header row (`#0B1F3A`) with bold gold text (`#F5A623`)
- Alternating light blue / white row shading for easy reading
- Auto-detected "totals" rows highlighted in a distinct shade
- Calibri font throughout, consistent 10–11pt sizing
- Auto-fit column widths (capped at 45 characters)
- Frozen header row + auto-filter dropdowns
- Optional branded title banner above the data

---

## Brand Palette (Excel)

| Name          | Hex       | Used for                         |
|---------------|-----------|----------------------------------|
| Dark Navy     | `#0B1F3A` | Header background, title banner  |
| Gold          | `#F5A623` | Header text, title text          |
| Alt Blue      | `#EAF1FB` | Even row shading                 |
| Totals Shade  | `#D6E4F0` | Automatically detected total rows|
| Border        | `#C5D5E8` | Subtle grid lines                |

---

## Workflow

### Step 1 — Get the file

Ask the user to upload the `.xlsx` or `.csv` file if they haven't already.
Save it as `input.xlsx` (or `input.csv`) in the working directory.

### Step 2 — Decide options

Ask (or infer from context):

| The user says…                              | Use                              |
|---------------------------------------------|----------------------------------|
| "add a title at the top"                    | `--title "Your Title Here"`      |
| "format all tabs" / "all sheets"            | `--all-sheets`                   |
| "only the second sheet" / "Sheet2"          | `--sheet Sheet2`                 |
| "no dropdown filters"                       | `--no-autofilter`                |
| "plain rows, no alternating colors"         | `--no-alternating`               |
| Nothing special / just "format it"          | Run with no extra flags          |

### Step 3 — Install dependency

```bash
pip install openpyxl pandas --break-system-packages -q
```

### Step 4 — Run the formatter

```bash
# Basic — format first sheet, no title
python /path/to/skills/brand-excel-formatter/scripts/format.py \
  input.xlsx \
  output_brand_formatted.xlsx

# With a branded title banner
python /path/to/skills/brand-excel-formatter/scripts/format.py \
  input.xlsx \
  output_brand_formatted.xlsx \
  --title "Q1 2026 – Course Revenue Report"

# Format all sheets
python /path/to/skills/brand-excel-formatter/scripts/format.py \
  input.xlsx \
  output_brand_formatted.xlsx \
  --all-sheets \
  --title "Your Brand"

# Format a specific sheet by name
python /path/to/skills/brand-excel-formatter/scripts/format.py \
  input.xlsx \
  output_brand_formatted.xlsx \
  --sheet "Revenue"
```

Replace `/path/to/skills/brand-excel-formatter/` with the actual skill directory path.

### Step 5 — Quick visual check

Open the file or use `markitdown` to verify the output looks right:

```bash
python -m markitdown output_brand_formatted.xlsx
```

Check that:
- Headers are present and not duplicated
- No columns are missing or shifted
- Title row (if used) spans the full width
- Totals rows were detected correctly (look for rows with "Total" or "Sum" in a cell)

If a totals row wasn't detected, note which row it's in so the user can verify manually.

### Step 6 — Deliver

Save the final file to `/sessions/charming-jolly-heisenberg/mnt/outputs/` and share the link.

---

## Tips

- **CSV files** are automatically converted to `.xlsx` before formatting — the original CSV is not modified.
- **Multiple sheets**: Use `--all-sheets` to brand every tab at once. Each sheet is formatted independently.
- **Totals detection**: Any row containing the words "total", "subtotal", "sum", or "grand" (case-insensitive) is automatically bold-highlighted. This works for most standard reports.
- **Column widths**: Widths are auto-fitted based on the longest value in each column, capped at 45 characters to avoid overly wide columns.
- **Formulas are preserved**: The formatter only changes visual styling — it does NOT touch any data, values, or formulas in the file.
