---
name: syllabus-designer
description: Drafts a course syllabus: course description, learning objectives, week-by-week topic map, assessment weighting, and policies (late work, academic integrity, AI use, accessibility). Use when the user says "write a syllabus", "design a course", "course outline", or names a course title and length.
argument-hint: '[course title] [--weeks 15] [--level intro|advanced] [--credit-hours N]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Syllabus Designer

Draft a full-course syllabus backward from learning objectives, with a week-by-week map and an AI-use policy already in it.

## Context: $ARGUMENTS

## What you need from the user (ask once, briefly, if missing)
1. Course title, level, length in weeks, and roughly how many contact hours per week.
2. 3-6 course-level learning objectives, or the topics to reverse-engineer them from.
3. Prerequisites, if any.
4. Institution's required policy text (late-work, accommodations, integrity office), if they have standard wording to insert verbatim; otherwise a placeholder is produced and flagged.

## Steps
1. **Write course-level objectives first** ("by the end of this course, students can ___"), 3-6 of them, each verifiable by an assignment or exam question.
2. **Backward-map weeks to objectives.** Build the week-by-week table so each objective is covered by name in at least one week, and note which week it is first assessed.
3. **Weight assessments to match emphasis**, not convenience: if an objective is "can design an experiment", there should be an assignment that requires designing one, not only a multiple-choice question about it.
4. **Sequence prerequisites before the content that needs them**, and flag any week that silently assumes a skill not yet taught.
5. **Draft the policy section**, including:
   - Late work and extensions (a specific, stated rule, not "case by case").
   - Academic integrity, with the institution's specific language if supplied.
   - **An AI-use policy, stated explicitly, not left implicit** (see `ai-policy-builder` for a dedicated, deeper pass on this one section — this skill drafts a short version inline).
   - Accessibility / accommodations statement.
   - Grading scale and how it maps to letter grades.
6. **Produce a one-page "at a glance" version** (objectives, week topics, assessment weights, grading scale) in addition to the full syllabus, for students who skim.
7. **Flag anything you could not verify**: office hours, exact dates, specific institutional policy wording — mark these `[CONFIRM: ...]` rather than inventing them.

## Output format
```
# <Course Title>
## Course description / objectives
## Week-by-week map (table: week | topic | readings | assessment due)
## Assessment weighting
## Policies (late work, integrity, AI use, accessibility)
## Grading scale
## One-page summary
```

## Quality bar
- Every course-level objective appears in the week map AND in at least one assessment.
- No invented dates, office hours, or institutional policy text — those are marked `[CONFIRM: ...]`.
- The AI-use policy is explicit (what's allowed, what must be disclosed, what isn't), never left as "use common sense."

