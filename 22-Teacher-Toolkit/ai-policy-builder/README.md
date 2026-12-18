# AI Policy Builder

### Write a course AI-use policy that says exactly what's allowed, per assignment type, and is honest about what detection tools can't prove.

## Why this skill

Teachers report spending disproportionate time on exactly this kind of work, and surveys of college faculty find most want more training here, not less of it by hand. This version adds a cited evidence base, a worked example, and an explicit self-critique pass before it returns anything — the same two-pass pattern (draft, then adversarial re-check) used by this repo's `9-Proof-checker` skill. You make the final call on every judgment that is actually yours to make (a borderline grade, a policy exception, a struggling student).

## Grounded in
Liang et al. (2023), *GPT detectors are biased against non-native English writers* (published as a research letter; widely cited), tested seven AI-text detectors on TOEFL essays written by non-native English speakers and found an average false-positive rate of 61.3% — essays by human, non-native writers were flagged as AI-written at a high rate. Turnitin's own internal study the same year reported no statistically significant bias for submissions above its minimum length threshold, so the picture is contested, not settled, and it may depend on the specific tool and text length. What is not contested: in August 2023 Vanderbilt University disabled Turnitin's AI-detection feature, citing the risk that even a low false-positive rate produces real wrongly-flagged students at scale. This skill's enforcement section is written to reflect that genuine uncertainty rather than present AI detectors as reliable proof.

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
