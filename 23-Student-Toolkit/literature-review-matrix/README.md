# Literature Review Matrix

### Turn a stack of papers you've already found into a comparison matrix, grouped by concept, with the gaps and disagreements marked.

## Why this skill

Student surveys in 2026 agree on two things: almost every student already uses AI, and what they say they want most is AI that helps them learn rather than doing the work for them. This skill is built for that. It adds a cited evidence base, a worked example, and a self-critique pass before it returns anything, the same two-pass pattern used by this repo's `9-Proof-checker` skill.

## Grounded in
- **Organise by concept, not by author.** Webster & Watson (2002, *MIS Quarterly* 26(2)) argue that a good review is concept-centric, and recommend a concept matrix (papers against key concepts) to see what is covered and what is missing. Writing paper-by-paper summaries is the most common weak review.
- **Never trust a chatbot's citations.** Walters & Wilder (2023, *Scientific Reports* 13) checked references produced by ChatGPT for literature reviews: 55% of GPT-3.5's citations and 18% of GPT-4's were fabricated. So this skill works only from papers you provide and never adds new ones.
- **This is the use PhD students find most acceptable.** In Nature's survey of almost 3,800 PhD students, literature searching and summarising was the AI use most often seen as acceptable, while uploading unpublished data was flagged as a confidentiality risk.
- **The gap is still your call.** The skill points to candidate gaps; deciding which one your thesis addresses is a judgement that belongs to you and your supervisor.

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
