# Assignment Redesign

### Rework an existing assignment so the thinking shows: staged work, a process record, and a short live check, instead of a single take-home product AI can write.

## Why this skill

Faculty surveys in 2026 keep finding the same thing: most instructors have already tried to change their assignments because of AI, and the most common complaint is how much work that takes. This skill does the first draft of that work. It adds a cited evidence base, a worked example, and an explicit self-critique pass before it returns anything, the same two-pass pattern (draft, then adversarial re-check) used by this repo's `9-Proof-checker` skill. You make the final call on every judgment that is actually yours to make.

## Grounded in
- **Faculty are already doing this, and it is a lot of work.** A 2026 Chronicle of Higher Education poll found more than 80% of responding faculty had tried to AI-proof assignments and 65% had caught students using AI to cheat; respondents' main complaint was the labour that redesign takes. Inside Higher Ed's 2026 reporting describes a shift away from AI detectors toward assignment redesign.
- **Detectors are not a safe fallback.** Liang et al. (2023, *Patterns* 4(7)) found seven GPT detectors misclassified non-native English writing as AI-generated at an average rate of 61.3%. Vendor studies dispute the size of this bias, but no detector is reliable enough to be the only evidence against a student.
- **There is no AI-proof assignment.** Colorado State University's teaching centre states this directly. The realistic goal, as a 2026 West Virginia University conference paper frames it, is to make AI use *insufficient* on its own rather than impossible: the parts that earn credit should need the student's own visible reasoning.
- **Staging works because it shows process.** Caltech's teaching centre recommends breaking an assignment into dependent stages so problems surface early; MIT's programming-course guidance uses a short live defence for the same reason. Both are ideas from teaching-centre practice, not controlled trials, and the skill says so.

## What this folder contains

| File | Use it with | What it does |
|---|---|---|
| `SKILL.md` | Claude Code, or any agent runner that reads a `SKILL.md` | The full skill, with steps, evidence, a worked example and a quality checklist. |
| `PROMPT.md` | ChatGPT, Claude.ai, or any plain chat assistant | The same method as one prompt you paste in. |

## Quick start

1. Open `PROMPT.md` if you use a plain chat assistant, or point Claude Code at `SKILL.md`.
2. Give it what the "What you need from the user" list asks for. The list is short on purpose.
3. Check the output against the "Quality bar", and check that the self-critique step reported what it changed.

## Limits

This skill drafts from what you give it. It does not know your institution's rules, your students individually, or facts not in the material you paste in. Where it would have to guess, it says so instead of inventing an answer. Where the underlying research is contested, the evidence section says so.
