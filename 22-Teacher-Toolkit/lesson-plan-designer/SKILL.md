---
name: lesson-plan-designer
description: Designs one class session (50-180 minutes) with a minute-by-minute timeline, backward from stated learning objectives, mixing instruction with active-learning checks. Use when the user says "plan a lecture", "lesson plan for", "design a class on", or names a topic and a session length.
argument-hint: '[topic] [--minutes 75] [--objectives "..."] [--level intro|advanced]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Lesson Plan Designer

Build a single class session, minute by minute, backward from what students should walk out able to do.

## Context: $ARGUMENTS

## What you need from the user (ask once, briefly, if missing)
1. Topic and session length.
2. 2-4 learning objectives ("by the end, students can ___"). If not given, draft them from the topic and confirm.
3. What came before this session (so you don't re-teach or assume too much) and what comes after.
4. Class format: lecture hall, seminar, lab, online.

## Steps
1. **Start from the objectives, not the content.** For each objective, decide what evidence would show a student has met it (a question they can answer, a problem they can solve).
2. **Chunk the session into 10-15 minute blocks.** No block is a pure lecture longer than ~15 minutes without a change of activity (question, pair discussion, mini-problem, poll).
3. **Open with a hook or a retrieval check** (1-2 questions from last session) — 5-10 minutes.
4. **Sequence content from concrete to abstract** where the topic allows: an example or a problem before the general rule, not after.
5. **Place at least one active-learning check per learning objective**: a question students answer (show of hands, think-pair-share, a short problem), placed right after the content it tests, not only at the end.
6. **Build in a stuck point.** Note where students commonly get confused on this topic, and what question or example unsticks them.
7. **End with a synthesis, not new content:** a 2-3 minute recap tied explicitly back to the stated objectives, and a one-line bridge to next session.
8. **Flag timing risk.** Mark which blocks can be cut first if the session runs long, and which cannot.

## Output format
```
# Lesson plan: <topic> (<minutes> min)
Objectives: 1) ... 2) ...

| Time | Activity | Does what | Objective |
|---|---|---|---|
| 0:00-0:08 | Retrieval check | 2 questions from last class | review |
| ... | ... | ... | ... |

## If running long, cut first: ...
## Common stuck point: ... → unstick with: ...
```

## Quality bar
- Every learning objective has at least one check for understanding placed where it is taught, not only at the end.
- No single block of straight lecture exceeds ~15 minutes.
- The plan names what to cut if time runs short.

