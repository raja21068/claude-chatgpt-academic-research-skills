---
name: rubric-builder
description: Builds an analytic grading rubric (criteria x performance levels) from an assignment description and learning objectives. Checks for ambiguous language, overlapping criteria and ungradeable wording. Use when the user says "build a rubric", "grade this assignment", "rubric for my assignment", or pastes an assignment prompt and asks how to assess it.
argument-hint: '[assignment description or file] [--levels N] [--weighted]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Rubric Builder

Turn a vague assignment into a rubric students can read before they start, and you can grade from in minutes.

## Context: $ARGUMENTS

## What you need from the user (ask once, briefly, if missing)
1. The assignment itself (prompt, instructions, or a short description).
2. The course level (intro undergrad, advanced undergrad, graduate) and roughly how long students have.
3. The 2-5 things that matter most for THIS assignment (if not given, infer from the assignment text and say what you inferred).
4. Number of performance levels wanted (default 4: Exceeds / Meets / Approaching / Beginning).
5. Whether criteria should be weighted equally or by percentage (default: equal).

## Steps
1. **Extract criteria.** Read the assignment and pull out 4-6 criteria that can each be judged from the submission alone (no mind-reading). Bad criterion: "shows understanding." Good criterion: "explains why the chosen method fits the data, with at least one alternative considered and rejected."
2. **Write the top and bottom levels first.** For each criterion, describe the best realistic submission and the submission that technically meets the minimum but is weak. Write the middle levels by interpolating, not by guessing.
3. **Make every cell gradable from the artifact.** Each cell must describe something visible in the submission (count, presence, specificity), not an internal state ("tried hard", "clearly cares").
4. **Check for ambiguity.** Flag any cell that two graders could read differently. Common offenders: "good", "adequate", "some", "mostly". Replace with a concrete signal: a count, a named element, a comparison.
5. **Check for overlap.** Two criteria should not reward the same evidence twice (e.g. "clarity" and "organization" often collapse into one).
6. **Add a zero-credit row** for work not attempted or not submitted, and a short note on how to handle good-faith attempts that miss the brief entirely.
7. **Output two things:**
   - A Markdown/HTML table: rows = criteria (with weight if requested), columns = performance levels.
   - A one-paragraph "how to use this rubric" note for TAs: what to skim first, what to read closely, what disagreements to escalate.
8. **Self-check before returning:** read every cell once more and ask "could a new TA apply this without asking me a question?" If any cell fails, rewrite it.

## Output format
```
# Rubric: <assignment name>
| Criterion (weight) | Exceeds | Meets | Approaching | Beginning |
|---|---|---|---|---|
| ... | ... | ... | ... | ... |

## Notes for graders
...
```

## Quality bar
- No cell uses "good", "clear", "appropriate" without saying what makes it so.
- Every criterion is something the assignment actually asks for (trace each criterion back to the prompt).
- The rubric fits on one page for a typical assignment.

