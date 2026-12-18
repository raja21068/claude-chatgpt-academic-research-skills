# Study Notes and Self-Test

### Turn lecture slides or a reading into short structured notes, flashcards, and a practice quiz you can test yourself with.

## Why this skill

Student surveys in 2026 agree on two things: almost every student already uses AI, and what they say they want most is AI that helps them learn rather than doing the work for them. This skill is built for that. It adds a cited evidence base, a worked example, and a self-critique pass before it returns anything, the same two-pass pattern used by this repo's `9-Proof-checker` skill.

## Grounded in
- **Some study methods work much better than others.** Dunlosky et al. (2013, *Psychological Science in the Public Interest* 14(1)) reviewed ten common techniques. Practice testing and spacing study over time were rated high utility. Highlighting, rereading and summarising were rated low utility. So this skill keeps notes short and puts most of its effort into questions.
- **Retrieval practice.** Roediger & Karpicke (2006, *Psychological Science* 17(3)) found that practising recall produced better retention a week later than restudying the same material.
- **Students already do this with AI.** About 30% of US undergraduates use AI to summarise lectures (Tyton Partners student survey). This skill turns that habit into one that the evidence supports better.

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
