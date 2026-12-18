# AI-Use Disclosure Statement

### Describe honestly how you used AI on an assignment, thesis, or paper, and get a clear disclosure statement that matches your course or journal rules.

## Why this skill

Student surveys in 2026 agree on two things: almost every student already uses AI, and what they say they want most is AI that helps them learn rather than doing the work for them. This skill is built for that. It adds a cited evidence base, a worked example, and a self-critique pass before it returns anything, the same two-pass pattern used by this repo's `9-Proof-checker` skill.

## Grounded in
- **Students are using AI without clear rules.** HEPI's 2026 survey found 94% of UK students use generative AI for assessed work, while Gallup found more than half of US students say their school discourages (42%) or prohibits (11%) AI use. Disclosure is how students stay honest in that gap.
- **Journals require disclosure, and AI can't be an author.** COPE's 2023 position on authorship and AI tools says AI tools cannot be listed as authors and that authors must disclose how they used them, typically in the methods or acknowledgements. ICMJE's 2023 recommendations say the same for medical journals.
- **Disclosure does not make forbidden use allowed.** If a course bans AI for a task, a well-written statement does not fix that. This skill flags the conflict instead of writing around it.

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
