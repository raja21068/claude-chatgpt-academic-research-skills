---
name: quiz-exam-generator
description: "Generates quiz or exam questions (MCQ, short answer, problem-based) from lecture notes or learning objectives, tagged by Bloom's level, with real distractors (each tied to a named misconception), a full answer key, and a coverage report. Use when the user says \"make a quiz\", \"write exam questions\", \"test bank\", or pastes lecture notes and asks for assessment questions."
argument-hint: '[lecture notes or topic] [--n 10] [--format mcq|short|mixed] [--difficulty intro|advanced]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Quiz and Exam Generator

Generate exam-ready questions from your own lecture material, tagged by difficulty and learning objective, with a cited answer key.

## Context: $ARGUMENTS

## Grounded in
Retrieval-practice research (Roediger & Karpicke's line of work on the "testing effect") consistently finds that being tested on material, even with no feedback, strengthens long-term retention more than re-reading or re-studying the same material. That is the reason this skill writes real test questions rather than a study-guide summary, and the reason the coverage report below matters: a quiz that re-tests the same two objectives five times is giving students retrieval practice on a narrow slice of the course, not the whole of it.

## What you need from the user (ask once, briefly, if missing)
(see Steps — most needed inputs are gathered inline)

## Steps
1. **Extract testable claims.** Pull out the specific facts, definitions, relationships and procedures the material actually states. Do not invent content not in the source.
2. **Map to Bloom's level** per question: Remember, Understand, Apply, Analyze, Evaluate. Tag each question.
3. **Write multiple-choice questions with real distractors.** Every wrong option must be a plausible mistake (a common misconception, an off-by-one, a confused-but-related concept), not an obviously silly option. State the misconception each distractor targets.
4. **Avoid the usual MCQ traps:** no "all of the above" / "none of the above" unless deliberate; no grammatical cue that gives away the answer; no negatively-phrased stems ("which of the following is NOT...") unless clearly bolded; keep option lengths similar.
5. **Write short-answer / problem questions with a model answer and a partial-credit guide** (what a 50% answer looks like vs a 100% one).
6. **Build the answer key** with, for each MCQ, the correct option AND why each distractor is wrong in one line.
7. **For a high-stakes exam**, run a second pass: for each question ask "could this be answered correctly from test-taking skill alone, without knowing the material?" Rewrite any that fail this.
8. **Self-critique before returning:** re-check that no question is answerable by cue alone, that every distractor names a real misconception rather than being a filler option, and that the coverage report (next) is accurate.
9. **Report coverage**: which learning objectives have 0 questions (gap) and which have more than their share (over-tested), so retrieval practice is spread across the material, not concentrated on what was easiest to write questions about.

## Worked mini-example
**Source fact:** "A binary search runs in O(log n) time because it halves the search space each step."

**Weak distractor (filler, not a misconception):** `O(n^2)` — no student would plausibly derive this from the given fact; it just fills a slot.

**Real distractor (tied to a misconception):** `O(n)` — targets the misconception that halving the space still means checking proportionally fewer *total* elements across all steps combined, rather than that the number of *steps* itself is what shrinks logarithmically.

The answer key line for this option reads: *"O(n) — a common slip is counting total elements checked across all steps rather than the number of steps; binary search still visits at most ~log₂n elements total, not n."*

## Output format
```
# Quiz: <topic>
Q1. [Bloom: Apply] <stem>
   A) ... B) ... C) ... D) ...
   Answer: C — A tests <misconception>, B tests <misconception>, D tests <misconception>.
...
## Coverage report
<objective> — 0 questions  ⚠
## What changed on self-check
...
```

## Quality bar
- Every question traces to something actually in the source material.
- No question is answerable by cue alone (grammar, length, "stands out" option).
- Every distractor is tied to a named, plausible misconception — never a filler option.
- The answer key explains every distractor, not just the right answer.
