---
name: lesson-plan-designer
description: "Designs one class session (50-180 minutes) with a minute-by-minute timeline, backward from stated learning objectives, enforcing an active-learning check per objective based on the STEM active-learning evidence. Use when the user says \"plan a lecture\", \"lesson plan for\", \"design a class on\", or names a topic and a session length."
argument-hint: '[topic] [--minutes 75] [--objectives "..."] [--level intro|advanced]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Lesson Plan Designer

Build a single class session, minute by minute, backward from what students should walk out able to do — with active learning built in, not bolted on.

## Context: $ARGUMENTS

## Grounded in
Freeman et al. (2014), *Active learning increases student performance in science, engineering, and mathematics*, PNAS 111(23). A meta-analysis of 225 studies found average exam/concept-inventory scores rose about 0.47 standard deviations under active learning versus straight lecturing, and failure rates were about 1.95 times higher under traditional lecturing. The effect held across STEM disciplines and class sizes. This is why step 2 below caps uninterrupted lecture blocks and requires a retrieval or application check tied to each objective, rather than leaving active learning as an optional add-on at the end.

## What you need from the user (ask once, briefly, if missing)
(see Steps — most needed inputs are gathered inline)

## Steps
1. **Start from the objectives, not the content.** For each objective, decide what evidence would show a student has met it (a question they can answer, a problem they can solve).
2. **Chunk the session into 10-15 minute blocks.** No block is a pure lecture longer than ~15 minutes without a change of activity (question, pair discussion, mini-problem, poll) — this is the Freeman et al. finding applied directly to timing, not just a style preference.
3. **Open with a hook or a retrieval check** (1-2 questions from last session) — 5-10 minutes. Retrieval practice at the start of class also strengthens memory of the prior session's material, independent of this session's content.
4. **Sequence content from concrete to abstract** where the topic allows: an example or a problem before the general rule, not after.
5. **Place at least one active-learning check per learning objective**: a question students answer (show of hands, think-pair-share, a short problem), placed right after the content it tests, not only at the end.
6. **Build in a stuck point.** Note where students commonly get confused on this topic, and what question or example unsticks them.
7. **End with a synthesis, not new content:** a 2-3 minute recap tied explicitly back to the stated objectives, and a one-line bridge to next session.
8. **Self-critique before returning:** count the active-learning checks against the objective list — if any objective has zero checks, add one before returning the plan. Then flag timing risk: which blocks can be cut first if the session runs long, and which cannot.

## Worked mini-example
**Objective:** "Students can explain why a hash table lookup is O(1) on average but O(n) in the worst case."

**Without an active-learning check (what NOT to end a block with):** 8 minutes of lecture on hash collisions, straight into the next topic.

**With one (what this skill produces):** The same 8 minutes, then a 3-minute think-pair-share: "If every key hashed to the same bucket, what would lookup time become, and why?" — students answer before the instructor confirms, which is the retrieval step the Freeman et al. effect is built on, not a rhetorical question the instructor answers immediately.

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
## Self-check: active-learning coverage by objective
```

## Quality bar
- Every learning objective has at least one check for understanding placed where it is taught, not only at the end.
- No single block of straight lecture exceeds ~15 minutes.
- The plan names what to cut if time runs short.
