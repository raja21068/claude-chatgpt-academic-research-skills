# Lesson Plan Designer

### Build a single class session, minute by minute, backward from what students should walk out able to do — with active learning built in, not bolted on.

## Why this skill

Teachers report spending disproportionate time on exactly this kind of work, and surveys of college faculty find most want more training here, not less of it by hand. This version adds a cited evidence base, a worked example, and an explicit self-critique pass before it returns anything — the same two-pass pattern (draft, then adversarial re-check) used by this repo's `9-Proof-checker` skill. You make the final call on every judgment that is actually yours to make (a borderline grade, a policy exception, a struggling student).

## Grounded in
Freeman et al. (2014), *Active learning increases student performance in science, engineering, and mathematics*, PNAS 111(23). A meta-analysis of 225 studies found average exam/concept-inventory scores rose about 0.47 standard deviations under active learning versus straight lecturing, and failure rates were about 1.95 times higher under traditional lecturing. The effect held across STEM disciplines and class sizes. This is why step 2 below caps uninterrupted lecture blocks and requires a retrieval or application check tied to each objective, rather than leaving active learning as an optional add-on at the end.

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
