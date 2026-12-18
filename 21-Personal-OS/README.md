<div align="center">

# PersonalOS

### Your work. Your knowledge. One local-first system.

**A personal AI operating system that remembers your projects, finds your files, and hands Claude only the evidence it needs.**

![Platform](https://img.shields.io/badge/platform-Windows-0078D4?style=for-the-badge&logo=windows&logoColor=white)
![Approach](https://img.shields.io/badge/approach-Local--First-2E8B57?style=for-the-badge)
![AI](https://img.shields.io/badge/AI-Claude%20Code-6C5CE7?style=for-the-badge)
![Skills](https://img.shields.io/badge/skills-37-C8372B?style=for-the-badge)
![Status](https://img.shields.io/badge/status-Build%20Blueprint-orange?style=for-the-badge)

**Stop re-explaining your work. Start building on it.**

</div>

---

## The problem

If you do research, build software, or run several projects at once, you know this loop:

1. Open a new chat with an AI assistant.
2. Spend ten minutes explaining who you are, what the project is, what you decided last week, and where the files are.
3. Get an answer that ignores half of it, because the chat cannot see your folders.
4. Next session, repeat.

Your context is spread over folders, PDFs, notes, prompts, logs, and old chats. The AI is smart but forgetful, and it reads whatever you paste, which wastes tokens on things that do not matter.

## What PersonalOS gives you

PersonalOS is the layer that sits between **your files** and **your AI**. It keeps the memory, does the searching on your own PC, and gives Claude a short evidence package for each task.

> **Let your computer do the processing. Let AI do the reasoning.**

```mermaid
flowchart LR
    Y([You]) --> P[PersonalOS]
    P --> M[Memory<br/>decisions, project state]
    P --> S[Local search<br/>your approved folders]
    P --> K[Knowledge links<br/>who, what, why]
    M --> E[Small evidence package]
    S --> E
    K --> E
    E --> C[Claude Code<br/>reasoning and writing]
    C --> P
```

## Why you need it: the advantages

| Advantage | What it means for you |
|---|---|
| **Persistent memory** | Decisions, lessons and project status survive between sessions. Each memory links to its source, so you can check it. |
| **"Where was I?" in seconds** | A short `NOW` note per project says what is done, what is next, and what is blocked. |
| **Fewer tokens, better answers** | Searching, parsing and counting run locally. Claude sees a few relevant passages, not whole folders. Lower cost, less noise. |
| **Your files stay on your PC** | Local-first by default. Nothing is uploaded, installed or deleted without your approval. |
| **Evidence before claims** | Research and writing skills trace claims to a source and check citations before you rely on them. |
| **Reusable skills** | 37 ready-made skill definitions (research, review, planning, backup, search) load only when a task needs them. |
| **Replaceable AI** | Your knowledge lives in PersonalOS, not inside one chatbot. Claude Code, Codex or a local model can all use it. |
| **Safe to change** | Backups, rollback plans and an audit-first rule protect a system that already works. |

## With and without PersonalOS

| Situation | Without | With PersonalOS |
|---|---|---|
| New chat about an old project | Explain everything again | The project context is assembled for you |
| "Which paper said that?" | Search folders by hand | Local search returns the passage and its source |
| Long literature review | Paste PDFs into the chat | Local extraction, then Claude reasons over the evidence |
| Weekly planning | Rebuild the picture from memory | Weekly review skill reads your project notes |
| A decision you made in March | Forgotten or re-argued | Stored as a decision record with the reason |
| Cost of using AI | Large pastes, repeated context | Small, targeted context |

## Who it is for

Researchers, students, developers, independent builders and anyone who works across several projects and wants a persistent, private workspace.

**It is probably not for you if** you only use AI for one-off questions, or you want a finished app you can install with one click. See the status section below.

## What is inside

```text
PersonalOS/
├── README.md                    You are here
├── docs/
│   ├── 1-core/                  Vision, architecture, data model, memory, search, workflows, security, roadmap
│   ├── 2-engine/                Context engine, retrieval and graph algorithms, dashboard, SQL draft, tests
│   ├── 3-setup/                 Windows software list, token-saving playbook, PC compute and hardware audit
│   ├── 4-skills/                Skill catalog, router, quality framework, authoring template
│   └── 5-baseline-v2/           The earlier, simpler PersonalOS v2 guide
├── prompts/
│   ├── build/                   Phase 0 audit, Phase 1 foundation, context-engine and one-pass build prompts
│   ├── advanced/                Adaptive Prompt Intelligence Engine (APIE) and the 3.1 knowledge-vault prompt
│   └── everyday-prompt-database/  90 starter prompt templates, searchable with SQLite
├── skills/                      37 portable SKILL.md definitions
└── templates/                   NOW, STATUS, HANDOFF, memory record and config examples
```

### The 37 skills, by job

| Job | Skills |
|---|---|
| **Start and plan** | `personalos-onboard`, `personalos-project-kickoff`, `personalos-daily-plan`, `personalos-weekly-review`, `personalos-task-triage` |
| **Find and research** | `personalos-search`, `personalos-research`, `personalos-web-research`, `personalos-literature-review`, `personalos-evidence-synthesis`, `personalos-web-extract` |
| **Write and check** | `personalos-writing`, `personalos-document-review`, `personalos-citation-audit`, `document-compare`, `reproducibility-check` |
| **Remember** | `personalos-memory`, `personalos-decision-record`, `personalos-knowledge-graph`, `personalos-context-build`, `personalos-handoff`, `personalos-voice-profile` |
| **Keep it healthy** | `personalos-system-audit`, `personalos-skill-audit`, `personalos-maintenance`, `personalos-backup-restore`, `personalos-archive-review`, `personalos-search-benchmark`, `personalos-release-readiness` |
| **Organize and run** | `personalos-command-center`, `personalos-workflow-run`, `personalos-data-ingest`, `personalos-file-organize`, `personalos-artifacts`, `personalos-projects`, `personalos-prompts`, `personalos-meeting-prep` |

## Get started

> **Easiest start:** upload this zip to Claude (Claude Code, Cowork or a Claude project) and say: **"Read START_HERE_FOR_CLAUDE.md and set up PersonalOS for me."** Claude will ask you a few questions, then install and build it step by step, asking before every change.

> **New here? Start with [`PersonalOS/GETTING_STARTED.md`](PersonalOS/GETTING_STARTED.md)**: step-by-step installs for Python, Git, Claude Code, Office and PDF reading, OCR, optional local tools, memory and phone use.

> **Important.** This package is a design and build blueprint. It does not claim that every feature already runs. Audit what you have before changing anything.

1. **Read** `PersonalOS/docs/1-core/README_FIRST.md`, then `PersonalOS/docs/1-core/02_TARGET_ARCHITECTURE.md`.
2. **Audit first.** Open Claude Code in your existing PersonalOS folder (or an empty project) and give it `PersonalOS/prompts/build/09_PHASE_0_AUDIT_PROMPT.md`. This step only reads. It reports what works, what is missing, and what is duplicated.
3. **Review the report.** Approve only what you understand. Do not replace a working system just to match this folder layout.
4. **Build in phases** with `PersonalOS/prompts/build/10_PHASE_1_FOUNDATION_PROMPT.md`, then the one-pass prompt `24_ONE_PASS_MASTER_BUILD_PROMPT.md` when you are ready.
5. **Add skills slowly.** Copy a skill from `skills/` into your Claude skills folder only after reading it. They are instruction templates; check any command they call.
6. **Optional:** use the everyday prompt database: `python PersonalOS/prompts/everyday-prompt-database/search_prompts.py "your topic"`.

## Principles

| LOCAL-FIRST | EVIDENCE-FIRST | HUMAN-CONTROLLED |
|:---:|:---:|:---:|
| Files stay on your PC by default | Memory and claims keep their source | Consequential actions need your approval |

- One source of truth, no duplicate databases.
- Load only the context and skill a task needs.
- Use deterministic local tools for search, parsing, counting and validation.
- Indexes can be rebuilt from the original files.
- Measure performance instead of guessing.
- No silent deletion, upload, install or external action.

## Status

| Part | State |
|---|---|
| Architecture, roadmap, security guidance | Documented |
| Windows software and PC compute guidance | Documented |
| 37 skill definitions and routing | Packaged, not yet audited on your machine |
| Live implementation | You must audit and build it |
| Everyday prompts | Starter set, not benchmarked |
| End-to-end acceptance tests | Pending |

A documented design is not a working feature. Mark something as done only after you have tested it on your own PC.

## Notes

- Documents keep their original numbers (01 to 32), so cross-references inside them still make sense even though they now sit in grouped folders.
- Third-party prompt libraries named in the prompt database are listed as sources only. Check each license before copying their text.
- No license has been chosen yet. Add one before inviting outside contributions.

---

<div align="center">

**A workspace that remembers. A system that connects. Tools that help you move forward.**

<sub>Local knowledge · Persistent context · Evidence-first workflows · Human-controlled automation</sub>

</div>
