---
name: feedback-generator
description: Writes individual student feedback from a graded submission and its rubric, specific enough to be actionable, consistent with the score given, and reusable at scale via a feedback bank for common issues. Use when the user says "write feedback for this submission", "feedback for my students", or supplies graded work and a rubric.
argument-hint: '[submission + score + rubric] [--tone encouraging|direct] [--max-words 200]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Feedback Generator

Turn a rubric score into feedback a student will actually read and act on: specific, tied to the rubric, and no more than one page.

## Context: $ARGUMENTS

## What you need from the user
1. The submission (or a summary of it), the rubric, and the score given per criterion.
2. Tone preference (default: direct but respectful — specific praise, specific gaps, no padding).
3. Whether this is formative (a draft, more coaching) or summative (a final grade, more closure).

## Steps
1. **Open with one specific, true thing the submission does well.** Not generic praise ("good job") — name the actual sentence, choice, or result.
2. **State the gap between this submission and the next rubric level up, per criterion that didn't max out.** Quote or point to the specific place in the submission where this shows.
3. **Give one next action per flagged criterion**, concrete enough to act on tomorrow ("add a sentence stating your method's main limitation" beats "think more critically").
4. **Keep it consistent with the score.** If the score says "Meets" on a criterion, the feedback must not read like a "Beginning" critique (and vice versa) — check this explicitly before returning.
5. **Cap the length** (default 200 words). Longer feedback is read less, not more carefully.
6. **For formative feedback**, end with one question that invites a revision, not a verdict ("What would it take to make the second claim as strong as the first?").
7. **For summative feedback**, end with a one-line summary tying the grade to the two or three things that mattered most.
8. **Build a feedback bank** for issues that recur across many submissions (same missing citation style, same statistical error) — extract these into reusable snippets so the teacher is not retyping the same correction forty times, but still personalize the opening and the specific example per student.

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

