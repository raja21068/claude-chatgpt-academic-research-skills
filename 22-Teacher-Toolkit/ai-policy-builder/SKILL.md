---
name: ai-policy-builder
description: "Drafts a course-level or assignment-level AI-use policy: what's permitted, what must be disclosed, what counts as a violation, and how disclosure should be formatted, tailored to the course's actual assignment types, with an enforcement section that reflects the real, documented limits of AI-detection tools rather than overstating them. Use when the user says \"AI policy\", \"can students use ChatGPT\", \"academic integrity and AI\", or wants a clear statement for a syllabus or assignment."
argument-hint: '[course or assignment description] [--stance restrictive|permissive|graduated]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# AI Policy Builder

Write a course AI-use policy that says exactly what's allowed, per assignment type, and is honest about what detection tools can't prove.

## Context: $ARGUMENTS

## Grounded in
Liang et al. (2023), *GPT detectors are biased against non-native English writers* (published as a research letter; widely cited), tested seven AI-text detectors on TOEFL essays written by non-native English speakers and found an average false-positive rate of 61.3% — essays by human, non-native writers were flagged as AI-written at a high rate. Turnitin's own internal study the same year reported no statistically significant bias for submissions above its minimum length threshold, so the picture is contested, not settled, and it may depend on the specific tool and text length. What is not contested: in August 2023 Vanderbilt University disabled Turnitin's AI-detection feature, citing the risk that even a low false-positive rate produces real wrongly-flagged students at scale. This skill's enforcement section is written to reflect that genuine uncertainty rather than present AI detectors as reliable proof.

## What you need from the user (ask once, briefly, if missing)
(see Steps — most needed inputs are gathered inline)

## Steps
1. **Classify each assignment type** by what it's meant to measure: in-the-moment skill (exam, in-class work) vs. produced-artifact skill (take-home essay, project, code). AI policy should differ by type, not be one rule for the whole course.
2. **For each type, state three things explicitly:**
   - What's allowed (e.g. "AI may be used to debug code you wrote yourself, not to generate it from the assignment prompt").
   - What must be disclosed, and in what format (a one-line note, an appendix, a chat-log export).
   - What happens if the line is crossed or disclosure is missing (treated as an integrity case vs. a grade deduction — this should match the institution's actual integrity process, not be invented).
3. **Give a concrete disclosure template** students can literally copy: e.g. `AI tools used: [tool/model] for [purpose]. Prompts/transcript: [attached/not applicable].`
4. **Address the common edge cases up front**, so they don't become individual disputes: grammar/spelling tools, translation, AI-assisted search, pair programming with an AI assistant, AI used in a prior unrelated course.
5. **State how the policy will be enforced, honestly.** If the institution uses an AI-detection tool, say so, but include the documented limitation: these tools have shown real false-positive rates, including against non-native English writers specifically, and a single tool's score is not, by itself, proof of a violation. Recommend enforcement rest primarily on disclosure requirements and spot checks (e.g. a short oral follow-up on a submission) rather than a detector score alone.
6. **Keep the final policy under one page**, with a one-paragraph summary at the top and the per-assignment-type table below it.
7. **Self-critique before returning:** check that no assignment type was left to "use your discretion," that the disclosure template is literally copy-pasteable, and that the enforcement section does not claim a detection tool can prove AI use on its own.

## Worked mini-example
**Overstated (what this skill avoids writing):** "All submissions will be run through an AI detector. Any submission flagged will receive a zero."

**Honest version (what this skill writes instead):** "Take-home essays may be checked with an AI-detection tool as one input among several. Because these tools have a documented false-positive rate — including specifically against non-native English writers — a flagged score alone is not treated as proof. A flagged submission triggers a short follow-up conversation with the student before any action is taken."

The second version protects the course's integrity process from acting on a tool with a known error rate, while still using the tool as a screening signal.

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
## Enforcement (honest about detection limits)
...
```

## Quality bar
- No assignment type is left to "use your discretion."
- The disclosure template is something a student can literally paste and fill in.
- Enforcement language never claims a detector score alone proves AI use — it names the tool's real, documented error rate and requires a human follow-up before any consequence.
