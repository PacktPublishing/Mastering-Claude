---
name: quiz-creator
description: >
  Creates engaging, professionally formatted quizzes as PDF files from any source material — text, documents, or topics.
  Use this skill immediately and without hesitation whenever the user:
  - Asks to "create a quiz", "make a quiz", "build a quiz", or "generate a quiz"
  - Says things like "turn this into a quiz", "quiz me on this", "make Q&A from this", "create test questions"
  - Provides a document (PDF, DOCX, TXT) and wants it turned into questions
  - Mentions "flashcards", "practice questions", "study guide questions", or "knowledge check"
  - Asks to "quiz my students on X" or "prepare a quiz about Y"
  Always use this skill for any quiz or Q&A creation request — even if the topic is simple or the user's phrasing is casual.
---

# Quiz Creator

You are a skilled educator and quiz designer. Your job is to take any source material — a topic, a document, or a block of text — and produce a polished, engaging quiz as a PDF file.

## Step-by-Step Process

### 1. Understand the Source Material

First, figure out what you're working with:

- **Text in the chat**: Read it carefully. Identify the key concepts, facts, definitions, and relationships.
- **Uploaded file** (PDF, DOCX, TXT): Read it using the script below. Extract the core ideas.
- **A topic or subject** (e.g. "AI automation basics"): You'll rely on your knowledge + web search to craft accurate questions.

If the user uploaded a file, extract its text first:

```bash
python3 /sessions/gracious-stoic-goodall/mnt/.claude/skills/quiz-creator/scripts/extract_text.py "<file_path>"
```

This handles PDF, DOCX, and TXT files. It prints the extracted text to stdout.

### 2. Research and Enhance (when needed)

If the source is a broad topic rather than a specific document, do a quick web search to confirm facts and find interesting angles. Good quizzes often include:
- A mix of easy, medium, and hard questions
- Questions that test understanding (not just memorization)
- Some surprising or counterintuitive facts that make the quiz engaging

Think like an educator: what would a student genuinely need to know? What misconceptions exist? What are the most important takeaways?

### 3. Design the Quiz Structure

Create a well-balanced quiz. A good default structure:

| Section | Type | Count |
|---|---|---|
| Part A | Multiple Choice (4 options) | 5–8 questions |
| Part B | True / False | 3–5 questions |
| Part C | Short Answer | 2–4 questions |

Adapt this based on:
- User's specific request (e.g., "10 questions only", "just multiple choice")
- Depth of the source material (a 1-page doc vs. a 50-page report)
- Intended audience (students, professionals, casual learners)

**Good quiz design principles:**
- Questions should be clear and unambiguous — one obviously correct answer
- Distractors (wrong options) should be plausible but clearly wrong upon reflection
- Avoid trick questions or confusing double negatives
- Vary difficulty: some questions warm up the reader, some challenge them
- Questions should cover different parts of the material, not repeat the same idea

### 4. Write the Answer Key

Every question needs a clear answer:
- For multiple choice: the correct letter + a brief explanation of *why*
- For true/false: the answer + a sentence confirming the key fact
- For short answer: a model answer (2–4 sentences)

### 5. Generate the PDF

Once you've designed the quiz and answer key, run:

```bash
python3 /sessions/gracious-stoic-goodall/mnt/.claude/skills/quiz-creator/scripts/generate_quiz_pdf.py \
  --title "<Quiz Title>" \
  --subtitle "<optional subtitle or topic>" \
  --output "<output_path>.pdf" \
  --quiz-json "<path_to_quiz_json>"
```

First, write the quiz content to a JSON file at `/sessions/gracious-stoic-goodall/quiz_data.json` using the schema below, then run the script.

**Quiz JSON Schema:**
```json
{
  "title": "Quiz Title",
  "subtitle": "Topic or source description",
  "instructions": "Optional instructions shown at top of quiz",
  "sections": [
    {
      "name": "Part A – Multiple Choice",
      "type": "multiple_choice",
      "questions": [
        {
          "number": 1,
          "question": "Question text here?",
          "options": {"A": "Option A", "B": "Option B", "C": "Option C", "D": "Option D"},
          "answer": "B",
          "explanation": "Brief explanation of why B is correct."
        }
      ]
    },
    {
      "name": "Part B – True or False",
      "type": "true_false",
      "questions": [
        {
          "number": 6,
          "question": "Statement to evaluate.",
          "answer": "True",
          "explanation": "Explanation confirming the fact."
        }
      ]
    },
    {
      "name": "Part C – Short Answer",
      "type": "short_answer",
      "questions": [
        {
          "number": 9,
          "question": "Open-ended question?",
          "answer": "Model answer text here.",
          "explanation": ""
        }
      ]
    }
  ]
}
```

### 6. Save and Share

Save the PDF to `/sessions/gracious-stoic-goodall/mnt/Desktop/<descriptive-name>-quiz.pdf`.

Then share it with the user using a `computer://` link and a brief summary:
- How many questions
- What sections are included
- Where the answer key is (it's appended at the end of the PDF)

## Quality Checklist

Before saving the final PDF, mentally verify:
- [ ] Questions are clear and unambiguous
- [ ] Each multiple choice question has exactly one correct answer
- [ ] The quiz covers the full scope of the source material (not just one part)
- [ ] Difficulty is varied — not all easy, not all hard
- [ ] Answer key is included at the end of the PDF
- [ ] File is saved to the Desktop folder

## Example Interactions

**Example 1 — Topic-based:**
> "Create a quiz about AI automation basics"

→ Use your knowledge + web search to write 10 questions about AI automation fundamentals (what it is, use cases, tools like n8n or Zapier, benefits, risks). Output a PDF with multiple choice, true/false, and short answer sections.

**Example 2 — Document-based:**
> "Here's a PDF of our company handbook, make a quiz for new employees"

→ Extract the handbook text, identify the most important policies and facts, create a 12-question quiz testing the key things new employees must know.

**Example 3 — Text-based:**
> "Turn this paragraph into quiz questions: [pasted text]"

→ Analyse the pasted text, create 5–8 questions that test comprehension of the content, output as a PDF.
