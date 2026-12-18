---
name: ai-policy-builder
description: Drafts a course-level or assignment-level AI-use policy: what's permitted, what must be disclosed, what counts as a violation, and how disclosure should be formatted, tailored to the course's actual assignment types. Use when the user says "AI policy", "can students use ChatGPT", "academic integrity and AI", or wants a clear statement for a syllabus or assignment.
argument-hint: '[course or assignment description] [--stance restrictive|permissive|graduated]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# AI Policy Builder

Write a course AI-use policy that says exactly what's allowed, per assignment type, instead of one vague line in the syllabus.

## Context: $ARGUMENTS

## Why a one-line policy fails
"Use of AI is not permitted" or "AI use is permitted with discretion" both fail in practice: students interpret "discretion" differently, and a blanket ban is unenforceable and untrue of how most students already work. A usable policy is specific **per assignment type**, says exactly what disclosure looks like, and says what happens when it's missing.

## What you need from the user (ask once, briefly, if missing)
1. The course's actual assignment types (problem sets, essays, code, lab reports, exams, presentations...).
2. General stance: restrictive (closed-book parity — AI must match what's allowed on a closed-book exam), permissive (AI as a normal tool, cite it like any source), or graduated (different rules for different assignment types, the common real-world case).
3. Whether the institution has existing integrity-office language that must be included verbatim.

## Steps
1. **Classify each assignment type** by what it's meant to measure: in-the-moment skill (exam, in-class work) vs. produced-artifact skill (take-home essay, project, code). AI policy should differ by type, not be one rule for the whole course.
2. **For each type, state three things explicitly:**
   - What's allowed (e.g. "AI may be used to debug code you wrote yourself, not to generate it from the assignment prompt").
   - What must be disclosed, and in what format (a one-line note, an appendix, a chat-log export).
   - What happens if the line is crossed or disclosure is missing (treated as an integrity case vs. a grade deduction — this should match the institution's actual integrity process, not be invented).
3. **Give a concrete disclosure template** students can literally copy: e.g. `AI tools used: [tool/model] for [purpose]. Prompts/transcript: [attached/not applicable].`
4. **Address the common edge cases up front**, so they don't become individual disputes: grammar/spelling tools, translation, AI-assisted search, pair programming with an AI assistant, AI used in a prior unrelated course.
5. **State how the policy will be enforced**, honestly: name the detection method if one is used (and its real false-positive rate, if known — do not overstate AI-detector reliability) or say explicitly that enforcement relies on disclosure and spot checks, not detection software.
6. **Keep the final policy under one page**, with a one-paragraph summary at the top and the per-assignment-type table below it.

## Output format
```
# AI Use Policy — <course>
**In one line:** <the stance, stated plainly>

| Assignment type | Allowed | Must disclose | Disclosure format | If undisclosed |
|---|---|---|---|---|
| ... | ... | ... | ... | ... |

## Disclosure template
AI tools used: ___  Purpose: ___  Transcript attached: Y/N

## Edge cases
...
## Enforcement
...
```

## Quality bar
- No assignment type is left to "use your discretion."
- The disclosure template is something a student can literally paste and fill in.
- Enforcement language is honest about what AI-detection tools can and cannot reliably do.

