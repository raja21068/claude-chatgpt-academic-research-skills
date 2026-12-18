---
name: syllabus-designer
description: "Drafts a course syllabus using backward design (Wiggins & McTighe): course description, learning objectives, week-by-week topic map, assessment weighting, and policies (late work, academic integrity, AI use, accessibility). Flags anything invented (dates, office hours, institutional wording) rather than guessing. Use when the user says \"write a syllabus\", \"design a course\", \"course outline\", or names a course title and length."
argument-hint: '[course title] [--weeks 15] [--level intro|advanced] [--credit-hours N]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Syllabus Designer

Draft a full-course syllabus backward from learning objectives, with a week-by-week map and an explicit AI-use policy already in it.

## Context: $ARGUMENTS

## Grounded in
Wiggins, G., & McTighe, J., *Understanding by Design* — the backward-design method this skill follows: write the objectives first, decide what evidence (an assignment, an exam question) would show each one was met, and only then plan the weekly content, rather than planning content first and retrofitting objectives to match it afterward. Separately, the AI-use policy section is deliberately explicit rather than a one-line statement, for the reasons laid out in `ai-policy-builder` (a vague AI policy is the single most commonly flagged gap in current course policies).

## What you need from the user (ask once, briefly, if missing)
(see Steps — most needed inputs are gathered inline)

## Steps
1. **Write course-level objectives first** ("by the end of this course, students can ___"), 3-6 of them, each verifiable by an assignment or exam question.
2. **Backward-map weeks to objectives.** Build the week-by-week table so each objective is covered by name in at least one week, and note which week it is first assessed.
3. **Weight assessments to match emphasis**, not convenience: if an objective is "can design an experiment", there should be an assignment that requires designing one, not only a multiple-choice question about it.
4. **Sequence prerequisites before the content that needs them**, and flag any week that silently assumes a skill not yet taught.
5. **Draft the policy section**, including:
   - Late work and extensions (a specific, stated rule, not "case by case").
   - Academic integrity, with the institution's specific language if supplied.
   - **An AI-use policy, stated per assignment type, not one vague line** — run the short version of `ai-policy-builder`'s method inline here; for a deeper pass across many assignment types, use that skill directly.
   - Accessibility / accommodations statement.
   - Grading scale and how it maps to letter grades.
6. **Produce a one-page "at a glance" version** (objectives, week topics, assessment weights, grading scale) in addition to the full syllabus, for students who skim.
7. **Self-critique before returning:** for every course-level objective, confirm it appears in the week map AND in at least one assessment — if either is missing, fix it rather than reporting the gap. Then flag anything you could not verify (office hours, exact dates, specific institutional policy wording) as `[CONFIRM: ...]` rather than inventing it.

## Worked mini-example
**Objective:** "Students can implement and evaluate a basic machine learning pipeline."

**Backward-design failure (content-first, objective bolted on after):** Week 9 covers "evaluation metrics" as a topic, but no assignment ever requires a student to evaluate their own pipeline — the objective and the assessment don't connect.

**Fixed:** Week 9's reading covers evaluation metrics, and the Week 10 assignment explicitly requires reporting precision/recall for the pipeline built in Weeks 6-8, with a rubric criterion for "chose and justified an appropriate metric" — the objective, the week, and the assessment are now the same thread.

## Output format
```
# <Course Title>
## Course description / objectives
## Week-by-week map (table: week | topic | readings | assessment due)
## Assessment weighting
## Policies (late work, integrity, AI use, accessibility)
## Grading scale
## One-page summary
## Self-check: objective → week → assessment traceability
```

## Quality bar
- Every course-level objective appears in the week map AND in at least one assessment.
- No invented dates, office hours, or institutional policy text — those are marked `[CONFIRM: ...]`.
- The AI-use policy is explicit (what's allowed, what must be disclosed, what isn't), never left as "use common sense".
