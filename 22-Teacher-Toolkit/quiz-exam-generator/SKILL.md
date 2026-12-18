---
name: quiz-exam-generator
description: Generates quiz or exam questions (multiple choice, short answer, problem-based) from lecture notes or learning objectives, tagged by Bloom's level and mapped to objectives, with a full answer key and distractor rationale. Use when the user says "make a quiz", "write exam questions", "test bank", or pastes lecture notes and asks for assessment questions.
argument-hint: '[lecture notes or topic] [--n 10] [--format mcq|short|mixed] [--difficulty intro|advanced]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Quiz and Exam Generator

Generate exam-ready questions from your own lecture material, tagged by difficulty and learning objective, with an answer key.

## Context: $ARGUMENTS

## What you need from the user (ask once, briefly, if missing)
1. Source material: lecture notes, slides, a textbook section, or a list of learning objectives.
2. Question count and mix (e.g. "15 MCQ + 3 short answer").
3. Target difficulty / Bloom's level mix (default: 40% recall, 40% application, 20% analysis).
4. Whether this is low-stakes (quiz, allow some ambiguity to resolve in discussion) or high-stakes (exam, must be airtight).

## Steps
1. **Extract testable claims.** Pull out the specific facts, definitions, relationships and procedures the material actually states. Do not invent content not in the source.
2. **Map to Bloom's level** per question: Remember, Understand, Apply, Analyze, Evaluate. Tag each question.
3. **Write multiple-choice questions with real distractors.** Every wrong option must be a plausible mistake (a common misconception, an off-by-one, a confused-but-related concept), not an obviously silly option. State the misconception each distractor targets.
4. **Avoid the usual MCQ traps:** no "all of the above" / "none of the above" unless deliberate; no grammatical cue that gives away the answer; no negatively-phrased stems ("which of the following is NOT...") unless clearly bolded; keep option lengths similar.
5. **Write short-answer / problem questions with a model answer and a partial-credit guide** (what a 50% answer looks like vs a 100% one).
6. **Build the answer key** with, for each MCQ, the correct option AND why each distractor is wrong in one line.
7. **For a high-stakes exam**, run a second pass: for each question ask "could this be answered correctly from test-taking skill alone, without knowing the material?" Rewrite any that fail this.
8. **Report coverage**: which learning objectives have 0 questions (gap) and which have more than their share (over-tested).

## Output format
```
# Quiz: <topic>
Q1. [Bloom: Apply] <stem>
   A) ... B) ... C) ... D) ...
   Answer: C — A tests <misconception>, B tests <misconception>, D tests <misconception>.
...
## Coverage report
<objective> — 0 questions  ⚠
```

## Quality bar
- Every question traces to something actually in the source material.
- No question is answerable by cue alone (grammar, length, "stands out" option).
- The answer key explains every distractor, not just the right answer.

