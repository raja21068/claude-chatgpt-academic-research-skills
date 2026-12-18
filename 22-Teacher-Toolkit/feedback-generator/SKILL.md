---
name: feedback-generator
description: "Writes individual student feedback from a graded submission and its rubric, specific enough to be actionable, consistent with the score given, and reusable at scale via a feedback bank for common issues. Use when the user says \"write feedback for this submission\", \"feedback for my students\", or supplies graded work and a rubric."
argument-hint: '[submission + score + rubric] [--tone encouraging|direct] [--max-words 200]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Feedback Generator

Turn a rubric score into feedback a student will actually read and act on: specific, tied to the rubric, and no more than one page.

## Context: $ARGUMENTS

## Grounded in
Feedback research consistently distinguishes feedback that is specific and actionable from feedback that is general praise or general criticism — the former is the kind students can actually use to improve the next submission; the latter mainly affects how a student feels about the grade they already received. This skill is built to produce only the first kind: every line names something specific in the submission and pairs it with a concrete next action, not a general impression.

## What you need from the user (ask once, briefly, if missing)
(see Steps — most needed inputs are gathered inline)

## Steps
1. **Open with one specific, true thing the submission does well.** Not generic praise ("good job") — name the actual sentence, choice, or result.
2. **State the gap between this submission and the next rubric level up, per criterion that didn't max out.** Quote or point to the specific place in the submission where this shows.
3. **Give one next action per flagged criterion**, concrete enough to act on tomorrow ("add a sentence stating your method's main limitation" beats "think more critically").
4. **Keep it consistent with the score.** If the score says "Meets" on a criterion, the feedback must not read like a "Beginning" critique (and vice versa) — check this explicitly before returning.
5. **Cap the length** (default 200 words). Longer feedback is read less, not more carefully.
6. **For formative feedback**, end with one question that invites a revision, not a verdict ("What would it take to make the second claim as strong as the first?").
7. **For summative feedback**, end with a one-line summary tying the grade to the two or three things that mattered most.
8. **Build a feedback bank** for issues that recur across many submissions (same missing citation style, same statistical error) — extract these into reusable snippets so the teacher is not retyping the same correction forty times, but still personalize the opening and the specific example per student.
9. **Self-critique before returning:** re-read the draft feedback once against the submission and the score. If any strength or gap could be copy-pasted onto a different student's work without changing a word, it's too generic — make it specific or cut it.

## Worked mini-example
**Generic (fails self-critique):** "Good effort on the analysis, but could use more depth. Try to think more critically next time."

**Specific (passes):** "Your claim that enrollment dropped due to pricing is well supported by the Q3 figures you cite. The claim in paragraph 3 that this trend will continue isn't yet supported — add one data point from a comparable period, or soften it to a hypothesis. → Next action: add the 2023 comparison figure already in your dataset."

Every sentence in the second version names a specific location in the submission; neither could be pasted onto another student's work unchanged.

## Output format
```
To: <student / submission ID>
Grade: <score>

<one specific strength, quoting the work>

<gap 1, tied to rubric criterion, with the specific location in the submission>
→ next action: ...

<gap 2, if any>
→ next action: ...

<closing line: formative question OR summative one-line summary>
```

## Quality bar
- Every strength and gap names something specific in the submission — no feedback that could apply to any student's work.
- Tone matches the score (don't write harsh feedback under a high grade or glowing feedback under a low one).
- Under the stated word cap.
