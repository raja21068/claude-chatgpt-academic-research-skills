---
name: grading-consistency-checker
description: Audits a batch of graded submissions (scores plus the rubric used) for consistency: flags submissions with similar content but different scores, scores that don't match the rubric's own cell descriptions, and drift over the grading session. Use when the user says "check my grading", "am I being consistent", "grading consistency", or supplies a rubric plus a set of scored submissions.
argument-hint: '[rubric] [submissions + scores] [--threshold moderate|strict]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Grading Consistency Checker

Check a stack of already-graded submissions against the rubric and each other, and flag where two similar answers got different marks.

## Context: $ARGUMENTS

## What you need from the user
1. The rubric used (or ask to build one first with `rubric-builder` if none exists).
2. The scored submissions: for each, either the full text or a summary of what it contains per criterion, plus the score given.
3. Optional: the order they were graded in (consistency often drifts across a long grading session).

## Steps
1. **Re-score independently.** For each submission, read it against the rubric cell by cell, without looking at the grade already given, and produce your own score.
2. **Compare.** Flag any submission where your independent score differs from the recorded score by more than one level on any criterion.
3. **Find same-content, different-score pairs.** Cluster submissions that satisfy the same rubric cells (e.g. both "meets" on criterion 2) but received different scores overall. These are the clearest fairness problems.
4. **Check for order effects.** If a grading order is given, check whether scores for comparable work drift later in the stack (stricter when tired, or more lenient — both happen).
5. **Check cell-language drift.** If the same justification wording ("good analysis") was used to award different scores to different students, flag it — a sign the rubric cell itself is ambiguous (route this back to `rubric-builder`).
6. **Do not silently re-grade.** Report disagreements and let the teacher decide; the goal is to surface inconsistency, not to override the teacher's judgment on borderline cases.
7. **Summarize the severity.** For each flagged case: which criterion, how large the gap, and a suggested resolution (re-grade, average, or confirm the original stands because of something the audit missed).

## Output format
```
# Grading consistency report
Submissions reviewed: N   Flags: K

## Flag 1 — Submissions #4 and #11
Both meet "criterion 2: Meets" and "criterion 3: Exceeds" per the rubric text,
but #4 scored 14/20 and #11 scored 18/20.
Suggested action: re-check #4's criterion 3 score.

## Order-effect check
Average score, first third: 15.2 | middle third: 14.8 | last third: 12.1 — flagged.

## Ambiguous rubric cells (same justification, different scores)
"good analysis" was used to justify both an Exceeds and a Meets score — recommend tightening this cell.
```

## Quality bar
- Never changes a grade itself; it reports and recommends.
- Every flag names the specific rubric criterion and cites the rubric's own wording.
- Distinguishes "this looks inconsistent" from "this is wrong" — borderline judgment calls are reported, not asserted as errors.

