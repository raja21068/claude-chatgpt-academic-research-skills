---
name: ai-use-disclosure
description: "Helps a student or researcher write an honest AI-use disclosure statement for an assignment, thesis, or manuscript. Asks what tools were used, for which tasks, and what the student checked or changed, then drafts a statement in the format their course, university, or journal asks for, and flags any use the stated policy does not allow. Use when the user says \"how do I disclose AI\", \"write an AI statement\", \"AI declaration for my thesis\", \"journal asks about AI use\", or is unsure whether their AI use was allowed."
argument-hint: '[what you used AI for] [--for assignment|thesis|journal] [--policy file or text]'
allowed-tools: Bash(*), Read, Grep, Glob, Write, Edit
---

# AI-Use Disclosure Statement

Describe honestly how you used AI on an assignment, thesis, or paper, and get a clear disclosure statement that matches your course or journal rules.

## Context: $ARGUMENTS

## Grounded in
- **Students are using AI without clear rules.** HEPI's 2026 survey found 94% of UK students use generative AI for assessed work, while Gallup found more than half of US students say their school discourages (42%) or prohibits (11%) AI use. Disclosure is how students stay honest in that gap.
- **Journals require disclosure, and AI can't be an author.** COPE's 2023 position on authorship and AI tools says AI tools cannot be listed as authors and that authors must disclose how they used them, typically in the methods or acknowledgements. ICMJE's 2023 recommendations say the same for medical journals.
- **Disclosure does not make forbidden use allowed.** If a course bans AI for a task, a well-written statement does not fix that. This skill flags the conflict instead of writing around it.

## What you need from the user (ask once, briefly, if missing)
What the work is (assignment, thesis chapter, journal paper), the AI tools you used, what you used each one for, what you checked or rewrote yourself, and the exact policy text from your course, university, or journal if you have it.

## Steps
1. **Get the policy first.** Ask for the exact course, university, or journal policy. If there is none, say that the statement will follow common practice (COPE-style) and that the student should confirm with the instructor or editor.
2. **List the uses honestly.** For each tool: what it was used for (brainstorming, language editing, code, summarising sources, generating text or figures), on which part of the work, and what the student checked, verified, or rewrote.
3. **Check against the policy.** Mark each use as clearly allowed, needs disclosure, unclear, or not allowed under the stated policy. For anything not allowed or unclear, stop and tell the student plainly, and suggest asking the instructor or editor before submitting. Do not draft a statement that hides or downplays it.
4. **Draft the statement.** Plain, specific language: the tool names, the tasks, which sections they affected, and that the author takes responsibility for the content. Match the length and format the venue asks for (a sentence in acknowledgements, a methods paragraph, or a declaration form).
5. **Nothing extra.** Do not add uses the student didn't report, and do not soften the ones they did.
6. **Self-critique before returning:** (a) Does the statement match exactly what the student said they did, nothing more or less? (b) Is any use flagged as not allowed or unclear also written plainly outside the statement? (c) Would an instructor or editor reading it know which parts of the work AI touched? State what changed.

## Worked mini-example
**Vague (weak):** "AI tools were used in the preparation of this thesis."

**Specific (better):** "I used ChatGPT (GPT-5, OpenAI) to suggest wording improvements in Chapters 1 and 5, and GitHub Copilot to help write data-cleaning code in Chapter 3. I checked every suggestion, rewrote the text in my own words, and tested the code myself. No AI tool was used to generate results, analyse data, or write the literature review. I take full responsibility for the content of this thesis."

## Output format
```
# AI-use disclosure: <work>
## Policy used (quoted, or "none provided: common practice assumed")
## Uses reported (tool, task, section, what you checked)
## Policy check (allowed / needs disclosure / unclear / not allowed)
## Draft statement
## Before you submit (anything to confirm with your instructor or editor)
## What changed on self-check
```

## Quality bar
- The statement contains exactly the uses the student reported.
- Any use that the policy forbids or leaves unclear is flagged outside the statement, in plain words.
- Tool names and affected sections are specific.
- It never suggests wording that hides or minimises AI use.
