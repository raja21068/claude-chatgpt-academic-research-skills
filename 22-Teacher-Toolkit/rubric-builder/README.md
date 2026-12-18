# Rubric Builder

### Turn a vague assignment into a rubric students can read before they start, and you can grade from in minutes.

## Why this skill

Teachers report spending disproportionate time on exactly this kind of work, and surveys of college faculty find most want more training here, not less of it by hand. This version adds a cited evidence base, a worked example, and an explicit self-critique pass before it returns anything — the same two-pass pattern (draft, then adversarial re-check) used by this repo's `9-Proof-checker` skill. You make the final call on every judgment that is actually yours to make (a borderline grade, a policy exception, a struggling student).

## Grounded in
Jonsson, A., & Svingby, G. (2007). *The use of scoring rubrics: Reliability, validity and educational consequences.* Educational Research Review, 2(2), 130-144. This systematic review of 75 empirical studies found reliability is *probably* improved by rubrics, and specifically by rubrics that are **analytic** (scored criterion by criterion, not one holistic score) and **task-specific** (written for this assignment, not a generic template), ideally paired with **exemplars** or rater training. Validity evidence was thinner than reliability evidence — a rubric that is easy to apply consistently is not automatically measuring the right thing, which is why step 1 below checks every criterion against what the assignment actually asks for.

## What this folder contains

| File | Use it with | What it does |
|---|---|---|
| `SKILL.md` | Claude Code, or any agent runner that reads a `SKILL.md` | The full skill, with steps, evidence, a worked example and a quality checklist, runnable as an agent. |
| `PROMPT.md` | ChatGPT, Claude.ai, or any plain chat assistant | The same method, as a single prompt you paste in and follow up on by hand. |

## Quick start

1. Open `PROMPT.md` if you're using a plain chat assistant, or point Claude Code at `SKILL.md` if you have it set up as a skill.
2. Follow the "what you need from the user" list at the top — it's short on purpose.
3. Read the output against the "quality bar" at the end, and check that the self-critique step actually ran (it should report what, if anything, it changed on review) before you use it with a real class.

## Limits

This skill drafts from what you give it. It does not know your institution's actual policies, your students individually, or facts not in the material you paste in — anywhere it would have to guess at those, it says so instead of inventing them. Where the underlying research is contested rather than settled, the evidence section above says so rather than overclaiming.
