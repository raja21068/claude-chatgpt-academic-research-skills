---
name: rubric-builder
description: "Builds an analytic grading rubric (criteria x performance levels) from an assignment description, grounded in the rubric-design research (task-specific analytic rubrics with exemplars improve scoring reliability). Flags ambiguous, overlapping or ungradeable cells and fixes them, then self-checks the result. Use when the user says \"build a rubric\", \"grade this assignment\", \"rubric for my assignment\", or pastes an assignment prompt and asks how to assess it."
argument-hint: '[assignment description or file] [--levels N] [--weighted]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Rubric Builder

Turn a vague assignment into a rubric students can read before they start, and you can grade from in minutes.

## Context: $ARGUMENTS

## Grounded in
Jonsson, A., & Svingby, G. (2007). *The use of scoring rubrics: Reliability, validity and educational consequences.* Educational Research Review, 2(2), 130-144. This systematic review of 75 empirical studies found reliability is *probably* improved by rubrics, and specifically by rubrics that are **analytic** (scored criterion by criterion, not one holistic score) and **task-specific** (written for this assignment, not a generic template), ideally paired with **exemplars** or rater training. Validity evidence was thinner than reliability evidence — a rubric that is easy to apply consistently is not automatically measuring the right thing, which is why step 1 below checks every criterion against what the assignment actually asks for.

## What you need from the user (ask once, briefly, if missing)
(see Steps — most needed inputs are gathered inline)

## Steps
1. **Extract criteria.** Read the assignment and pull out 4-6 criteria that can each be judged from the submission alone (no mind-reading). Bad criterion: "shows understanding." Good criterion: "explains why the chosen method fits the data, with at least one alternative considered and rejected."
2. **Write the top and bottom levels first.** For each criterion, describe the best realistic submission and the submission that technically meets the minimum but is weak. Write the middle levels by interpolating, not by guessing.
3. **Make every cell gradable from the artifact.** Each cell must describe something visible in the submission (count, presence, specificity), not an internal state ("tried hard", "clearly cares").
4. **Check for ambiguity.** Flag any cell that two graders could read differently. Common offenders: "good", "adequate", "some", "mostly". Replace with a concrete signal: a count, a named element, a comparison.
5. **Check for overlap.** Two criteria should not reward the same evidence twice (e.g. "clarity" and "organization" often collapse into one).
6. **Add a zero-credit row** for work not attempted or not submitted, and a short note on how to handle good-faith attempts that miss the brief entirely.
7. **Match specificity to purpose** (per Jonsson & Svingby): if this rubric is for a grade that counts (summative), favor fewer levels and tighter, task-specific cells for reliability; if it's for a draft the student will revise (formative), allow slightly more general cells so the same rubric still applies to the revision.
8. **Self-critique before returning.** Re-read every cell once and ask: (a) could a new TA apply this without asking me a question? (b) does every criterion trace back to something the assignment prompt actually asks for? (c) do any two criteria reward the same evidence? Fix anything that fails, then state in one line what you changed on this pass.

## Worked mini-example
**Assignment fragment:** "Analyze the dataset and present your findings."

**Bad, un-fixed criterion:** `Analysis — shows good understanding of the data.`
This fails step 3 (not gradable from the artifact) and step 4 (ambiguous "good").

**After the fix:**
| Analysis (25%) | Exceeds | Meets | Approaching | Beginning |
|---|---|---|---|---|
| | States the main pattern in the data, gives one quantitative measure supporting it, and names a limitation of that measure. | States the main pattern with one supporting measure, no limitation discussed. | States a pattern but with no supporting measure, or a measure not tied to the stated pattern. | No pattern identified, or analysis absent. |

Every cell names something a grader can point to in the submission (a stated pattern, a named measure, a named limitation) — nothing is graded from how hard it reads like the student tried.

## Output format
```
# Rubric: <assignment name>
| Criterion (weight) | Exceeds | Meets | Approaching | Beginning |
|---|---|---|---|---|
| ... | ... | ... | ... | ... |

## Notes for graders
...
## What changed on self-check
...
```

## Quality bar
- No cell uses "good", "clear", "appropriate" without saying what makes it so.
- Every criterion is something the assignment actually asks for (trace each criterion back to the prompt).
- The rubric fits on one page for a typical assignment.
- Specificity matches purpose: tighter for a summative grade, slightly more general for a rubric meant to survive a revision.
