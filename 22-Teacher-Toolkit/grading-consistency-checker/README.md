# Grading Consistency Checker

### Check a stack of already-graded submissions against the rubric and each other, and flag where two similar answers got different marks.

## Why this skill

Teachers report spending disproportionate time on exactly this kind of work, and surveys of college faculty find most want more training here, not less of it by hand. This version adds a cited evidence base, a worked example, and an explicit self-critique pass before it returns anything — the same two-pass pattern (draft, then adversarial re-check) used by this repo's `9-Proof-checker` skill. You make the final call on every judgment that is actually yours to make (a borderline grade, a policy exception, a struggling student).

## Grounded in
Within-session grader drift (scoring the same quality of work differently depending on where it falls in a stack — from fatigue, from contrast with the submission graded just before, or from unconscious anchoring to early submissions) is a well-documented risk in performance-based grading, and it is exactly the kind of error a single grader cannot easily see from inside their own grading session. This skill exists because the fix (an independent second pass) is cheap when a second pass is an AI re-score against the stated rubric, but it was previously impractical to do by hand at scale.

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
