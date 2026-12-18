# Differentiated and Accessible Materials

### Take one lesson or handout and produce the reading-level, language and format variants your actual class needs, without three times the work — and without overselling what differentiation theory can promise.

## Why this skill

Teachers report spending disproportionate time on exactly this kind of work, and surveys of college faculty find most want more training here, not less of it by hand. This version adds a cited evidence base, a worked example, and an explicit self-critique pass before it returns anything — the same two-pass pattern (draft, then adversarial re-check) used by this repo's `9-Proof-checker` skill. You make the final call on every judgment that is actually yours to make (a borderline grade, a policy exception, a struggling student).

## Grounded in, and an honest caveat
The accessibility variant follows WCAG-style, structure-based guidance (heading hierarchy, alt text, not conveying meaning by color alone) — this is well-established and not theory-dependent. The scaffolded variant leans on the **worked-example effect** from cognitive load theory (Sweller and colleagues): novices learn a procedure faster from a fully worked example followed by a similar problem than from the problem alone, which is why step 4 below requires one worked example immediately before the first unscaffolded problem. For the broader claim that differentiating instruction by itself improves learning (the Universal Design for Learning framework, CAST), the evidence is contested: a 2024 critical review (Boysen) found CAST's own cited studies offer weak support, and a 2025 follow-up found only about 1% of CAST's cited sources were neuroscience despite neuroscience framing much of the guidance. This skill therefore treats UDL as a useful organizing checklist, not as a proven method, and leans on the better-supported pieces (worked examples, WCAG structure) for its actual recommendations.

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
