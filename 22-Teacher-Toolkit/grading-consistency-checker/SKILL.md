---
name: grading-consistency-checker
description: "Audits a batch of graded submissions (scores plus the rubric used) for consistency: flags submissions with similar content but different scores, scores that don't match the rubric's own cell descriptions, and drift over the grading session (a documented phenomenon in grading research). Use when the user says \"check my grading\", \"am I being consistent\", \"grading consistency\", or supplies a rubric plus a set of scored submissions."
argument-hint: '[rubric] [submissions + scores] [--threshold moderate|strict]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Grading Consistency Checker

Check a stack of already-graded submissions against the rubric and each other, and flag where two similar answers got different marks.

## Context: $ARGUMENTS

## Grounded in
Within-session grader drift (scoring the same quality of work differently depending on where it falls in a stack — from fatigue, from contrast with the submission graded just before, or from unconscious anchoring to early submissions) is a well-documented risk in performance-based grading, and it is exactly the kind of error a single grader cannot easily see from inside their own grading session. This skill exists because the fix (an independent second pass) is cheap when a second pass is an AI re-score against the stated rubric, but it was previously impractical to do by hand at scale.

## What you need from the user (ask once, briefly, if missing)
(see Steps — most needed inputs are gathered inline)

## Steps
1. **Re-score independently.** For each submission, read it against the rubric cell by cell, without looking at the grade already given, and produce your own score.
2. **Compare.** Flag any submission where your independent score differs from the recorded score by more than one level on any criterion.
3. **Find same-content, different-score pairs.** Cluster submissions that satisfy the same rubric cells (e.g. both "meets" on criterion 2) but received different scores overall. These are the clearest fairness problems.
4. **Check for order effects.** If a grading order is given, check whether scores for comparable work drift later in the stack (stricter when tired, or more lenient — both happen).
5. **Check cell-language drift.** If the same justification wording ("good analysis") was used to award different scores to different students, flag it — a sign the rubric cell itself is ambiguous (route this back to `rubric-builder`).
6. **Do not silently re-grade.** Report disagreements and let the teacher decide; the goal is to surface inconsistency, not to override the teacher's judgment on borderline cases.
7. **Self-critique before returning:** for every flag raised, re-read both submissions once more and confirm the flag survives — a flag that turns out to reflect a genuine, rubric-justified difference should be dropped, not reported as an error.
8. **Summarize the severity.** For each surviving flag: which criterion, how large the gap, and a suggested resolution (re-grade, average, or confirm the original stands because of something the audit missed).

## Worked mini-example
**Rubric cell, criterion 3, "Meets":** "States the main pattern with one supporting measure, no limitation discussed."

**Submission #4** (scored 14/20, criterion 3 marked "Meets"): states the pattern and a supporting measure, no limitation. Matches the "Meets" cell exactly.

**Submission #11** (scored 18/20, criterion 3 also marked "Meets"): identical structure — pattern, one measure, no limitation. Also matches "Meets," not "Exceeds."

**Flag:** both submissions satisfy the same rubric cell on criterion 3, yet received different overall scores. On self-critique, check whether a *different* criterion explains the 4-point gap (it may); if no other criterion explains it, the flag survives and is reported.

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
- Distinguishes "this looks inconsistent" from "this is wrong" — a flag that survives self-critique's re-check only, not every initial disagreement.
