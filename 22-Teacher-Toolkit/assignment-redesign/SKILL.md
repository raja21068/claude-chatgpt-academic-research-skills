---
name: assignment-redesign
description: "Redesigns an existing assignment for a course where students have AI, turning a single take-home product into staged work with a visible process (drafts, a process log, a short oral or in-class check, a reflection). Grounded in 2026 faculty reporting and teaching-centre guidance; honest that no assignment is AI-proof and that AI detectors are unreliable. Use when the user says \"AI-proof my assignment\", \"redesign this assignment\", \"students are using ChatGPT for this\", or pastes an assignment and asks how to keep it meaningful."
argument-hint: '[assignment text or file] [--policy allowed|limited|none] [--class-size N]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# Assignment Redesign

Rework an existing assignment so the thinking shows: staged work, a process record, and a short live check, instead of a single take-home product AI can write.

## Context: $ARGUMENTS

## Grounded in
- **Faculty are already doing this, and it is a lot of work.** A 2026 Chronicle of Higher Education poll found more than 80% of responding faculty had tried to AI-proof assignments and 65% had caught students using AI to cheat; respondents' main complaint was the labour that redesign takes. Inside Higher Ed's 2026 reporting describes a shift away from AI detectors toward assignment redesign.
- **Detectors are not a safe fallback.** Liang et al. (2023, *Patterns* 4(7)) found seven GPT detectors misclassified non-native English writing as AI-generated at an average rate of 61.3%. Vendor studies dispute the size of this bias, but no detector is reliable enough to be the only evidence against a student.
- **There is no AI-proof assignment.** Colorado State University's teaching centre states this directly. The realistic goal, as a 2026 West Virginia University conference paper frames it, is to make AI use *insufficient* on its own rather than impossible: the parts that earn credit should need the student's own visible reasoning.
- **Staging works because it shows process.** Caltech's teaching centre recommends breaking an assignment into dependent stages so problems surface early; MIT's programming-course guidance uses a short live defence for the same reason. Both are ideas from teaching-centre practice, not controlled trials, and the skill says so.

## What you need from the user (ask once, briefly, if missing)
The assignment as students see it, the learning objective(s) it is meant to assess, the class size, how much instructor time per student you can spend on a live check (even 3 minutes), and your AI policy for this assignment (allowed, limited, or not allowed).

## Steps
1. **Name what the assignment is really for.** Rewrite its objective as one sentence starting "Students can...". Everything below must protect that objective, not just make cheating harder.
2. **Find the weak points.** List which parts an AI tool could produce end to end from the prompt alone (a generic essay, a standard proof, a textbook-style program). Those parts should earn less of the grade.
3. **Stage it.** Split the work into 3-4 dependent checkpoints (for example: proposal, annotated draft, final, reflection), each building on the student's own previous stage so later stages can't be produced without the earlier ones.
4. **Make process visible.** Add one lightweight record of process: a short process log, version history, or a brief annotation of one key decision and why it was made. Keep it short enough that students actually do it honestly.
5. **Add a live check sized to the class.** A 3-5 minute conversation, an in-class whiteboard step, or a two-question oral follow-up about the student's own submission. For large classes, sample a random subset or use in-class written checks. State the time cost per student.
6. **Tie it to local context.** Where possible, require something AI cannot know: the class's own data, a discussion from a specific session, a local case, the student's own earlier work.
7. **Align with the AI policy.** If AI is allowed, say which stages it may be used in and how it is disclosed. If not, say so plainly, and do not rely on a detector for enforcement.
8. **Rebalance the marks.** Re-weight so the visible-reasoning parts (process, live check, reflection) carry real credit, and give the rubric line for each.
9. **Self-critique before returning:** (a) Does every new stage still assess the original objective, or did I add busywork? (b) Is the extra workload, for students and for the instructor, stated honestly and realistic for this class size? (c) Have I implied anywhere that the result is AI-proof or that a detector can be trusted? Fix what fails, then state in one line what changed on this pass.

## Worked mini-example
**Original:** "Write a 2,000-word essay on the causes of the 2008 financial crisis." (100%, take-home)

**Weak point:** a chatbot can write a passable version of this from the prompt alone.

**Redesigned:**
| Stage | What the student submits | Weight |
|---|---|---|
| 1. Proposal | One causal claim they will defend, plus two sources they found themselves | 10% |
| 2. Annotated draft | Draft with 3 margin notes: where their view changed and why | 25% |
| 3. Final essay | Revised essay | 40% |
| 4. Live check (4 min) | Explain one claim and answer one "what if" question about their own essay | 25% |

Instructor cost: about 4 minutes per student for stage 4 (about 2 hours for 30 students). The essay can still be AI-assisted if the policy allows it, but 60% of the grade now depends on the student's own visible reasoning.

## Output format
```
# Redesigned: <assignment name>
Objective: Students can ...
## Weak points in the original
## New structure (stages, what is submitted, weight)
## Live check: format, questions, time per student
## AI use for this assignment (what is allowed, how to disclose)
## Rubric lines for the new parts
## Workload: student and instructor, honestly estimated
## What changed on self-check
```

## Quality bar
- Never claims the redesign is AI-proof, and never recommends a detector as evidence on its own.
- Every stage traces back to the stated objective.
- Instructor time is estimated per student and in total for the given class size.
- The AI-use rule for each stage is stated in plain words.
