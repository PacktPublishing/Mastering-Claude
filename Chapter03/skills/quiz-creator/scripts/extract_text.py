#!/usr/bin/env python3
"""
extract_text.py - Extract text content from PDF, DOCX, or TXT files.
Usage: python3 extract_text.py <file_path>
Prints extracted text to stdout.
"""

import sys
import os


def extract_pdf(path):
    try:
        import pypdf
        reader = pypdf.PdfReader(path)
        text = []
        for page in reader.pages:
            text.append(page.extract_text() or "")
        return "\n\n".join(text)
    except ImportError:
        pass

    try:
        import fitz  # PyMuPDF
        doc = fitz.open(path)
        text = []
        for page in doc:
            text.append(page.get_text())
        return "\n\n".join(text)
    except ImportError:
        pass

    raise RuntimeError("No PDF reading library available. Install pypdf or PyMuPDF.")


def extract_docx(path):
    import docx
    doc = docx.Document(path)
    paragraphs = [p.text for p in doc.paragraphs if p.text.strip()]
    return "\n\n".join(paragraphs)


def extract_txt(path):
    with open(path, "r", encoding="utf-8", errors="replace") as f:
        return f.read()


def main():
    if len(sys.argv) < 2:
        print("Usage: extract_text.py <file_path>", file=sys.stderr)
        sys.exit(1)

    path = sys.argv[1]
    if not os.path.exists(path):
        print(f"Error: File not found: {path}", file=sys.stderr)
        sys.exit(1)

    ext = os.path.splitext(path)[1].lower()

    if ext == ".pdf":
        text = extract_pdf(path)
    elif ext in (".docx", ".doc"):
        text = extract_docx(path)
    elif ext == ".txt":
        text = extract_txt(path)
    else:
        # Try txt as fallback
        text = extract_txt(path)

    print(text)


if __name__ == "__main__":
    main()
