# Study Tutor

### A tutor that teaches instead of answering: it asks you questions, gives hints before solutions, and checks you actually understood.

## Why this skill

Student surveys in 2026 agree on two things: almost every student already uses AI, and what they say they want most is AI that helps them learn rather than doing the work for them. This skill is built for that. It adds a cited evidence base, a worked example, and a self-critique pass before it returns anything, the same two-pass pattern used by this repo's `9-Proof-checker` skill.

## Grounded in
- **Answers alone can hurt learning; hints help.** Bastani et al. (2025, *PNAS* 122(26)) ran a field experiment with nearly 1,000 high-school maths students. Students given an unrestricted GPT-4 assistant did better on practice problems but about 17% worse on a later exam without it. A version designed as a tutor, which gave hints instead of answers, largely removed that harm. This skill follows the hint-first design.
- **Well-designed AI tutoring can work.** Kestin et al. (2025, *Scientific Reports* 15) found Harvard physics students learned more, in less time, with an AI tutor built on research-based teaching practices than in an active-learning class. It was one course at one university, so treat it as promising, not settled.
- **Testing yourself beats rereading.** Roediger & Karpicke (2006, *Psychological Science* 17(3)) showed that practising recall leads to better long-term retention than restudying. That is why every session ends with a self-check instead of a summary.
- **Students want this.** In Inside Higher Ed's 2026 student survey, the top priority for responsible AI (65%) was helping students learn, not doing the work for them.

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

This skill works only from what you give it and from general knowledge it flags as such. It does not know your course's exact rules or your instructor's expectations. Always check your course or university AI policy first: if it forbids AI for a task, this skill does not make that use allowed.
