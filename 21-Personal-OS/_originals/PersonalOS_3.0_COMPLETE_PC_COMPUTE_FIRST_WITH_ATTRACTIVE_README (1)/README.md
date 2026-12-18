<div align="center">

# PersonalOS 3.0

### Your work. Your knowledge. One local-first system.

**A personal AI operating system designed to remember what matters, find what you need, connect your work, and help you move forward.**

<br/>

![Platform](https://img.shields.io/badge/platform-Windows-0078D4?style=for-the-badge&logo=windows&logoColor=white)
![Approach](https://img.shields.io/badge/approach-Local--First-2E8B57?style=for-the-badge)
![AI](https://img.shields.io/badge/AI-Claude%20Code-6C5CE7?style=for-the-badge)
![Status](https://img.shields.io/badge/status-Build%20Blueprint-orange?style=for-the-badge)

<br/>

**Stop rebuilding context. Start building on it.**

</div>

---

## Why PersonalOS?

Your important work is usually scattered across folders, PDFs, notes, conversations, research papers, project logs, prompts, and half-finished tasks.

PersonalOS is designed to bring those pieces together.

It aims to understand what you are working on, retain important decisions, retrieve relevant knowledge when you need it, and help you take the next useful action—without forcing you to explain your entire history every time.

**The goal is not another chatbot. It is a persistent workspace for your thinking and work.**

## What it is designed to do

<table>
<tr>
<td width="50%" valign="top">

### 🧠 Remember what matters
- Project context and progress
- Important decisions and lessons
- Useful information from documents
- Traceable memory with source links

</td>
<td width="50%" valign="top">

### 🔎 Find information
- Search across approved local folders
- Find documents and relevant passages
- Retrieve by project, topic, or source
- Connect related information

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🔬 Support serious work
- Research and literature reviews
- Evidence and citation checks
- Writing and document review
- Project planning and follow-through

</td>
<td width="50%" valign="top">

### ⚙️ Reduce repetitive work
- Reusable skills and workflows
- Local file processing and indexing
- Automated checks and maintenance
- Approval-controlled actions

</td>
</tr>
</table>

## The idea behind the architecture

PersonalOS follows one simple principle:

> **Let your computer do the processing. Let AI do the reasoning.**

Instead of sending entire folders, documents, and logs into Claude, PersonalOS is designed to search and process information locally first. Claude receives a compact package of relevant evidence and the specific problem that needs reasoning.

```mermaid
flowchart TD
    U([You]) --> C[PersonalOS Command Center]
    C --> X[Context Intelligence]
    X --> M[Memory]
    X --> S[Universal Search]
    X --> K[Knowledge Connections]
    X --> W[Projects & Workflows]
    M --> L[Local PC Compute]
    S --> L
    K --> L
    W --> L
    L --> E[Relevant Evidence Package]
    E --> A[Claude Code]
    A --> O[Reasoning · Decisions · Implementation]
    O --> C
```

### Your PC does the heavy lifting

| Your PC | What it handles |
|---|---|
| **CPU** | File discovery, parsing, indexing, filtering, tests |
| **RAM** | Working data and bounded caches |
| **SSD** | Documents, databases, indexes, and local outputs |
| **GPU** | Optional embeddings, reranking, OCR acceleration, local inference |
| **Claude Code** | Complex reasoning, architecture, coding, and synthesis |

GPU acceleration and local models are optional—not assumptions. PersonalOS should inspect your actual hardware, benchmark workloads, and fall back to CPU when needed.

## Explore the system

| Area | What it is for | Start here |
|---|---|---|
| Memory | Preserve useful context and decisions | `04_MEMORY_AND_KNOWLEDGE_GRAPH.md` |
| Search & research | Find and evaluate information | `05_UNIVERSAL_SEARCH_AND_RESEARCH.md` |
| Context intelligence | Assemble the right context for each task | `13_CONTEXT_INTELLIGENCE_ENGINE.md` |
| Knowledge graph | Discover relationships with provenance | `15_KNOWLEDGE_GRAPH_ALGORITHMS.md` |
| Automation | Run controlled, resumable workflows | `06_WORKFLOWS_AGENTS_AND_AUTOMATION.md` |
| Windows & security | Protect local data and recover safely | `07_WINDOWS_SECURITY_PRIVACY_AND_RECOVERY.md` |
| Local performance | Use CPU, RAM, SSD, and GPU intelligently | `31_LOCAL_PC_COMPUTE_FIRST_ARCHITECTURE.md` |
| Claude efficiency | Reduce unnecessary context and token use | `26_CLAUDE_TOKEN_AND_CONTEXT_EFFICIENCY_PLAYBOOK.md` |
| Skills | Discover and route reusable capabilities | `27_SKILL_MASTER_CATALOG.md` |

<details>
<summary><strong>What is included in this build pack?</strong></summary>

The package contains the original PersonalOS baseline and the expanded 3.0 architecture and implementation material.

- Vision, principles, and target architecture
- Data model, storage, and memory design
- Search, research, and knowledge graph specifications
- Workflow, automation, and dashboard designs
- Windows security, privacy, backup, and recovery guidance
- Phased implementation roadmap and acceptance tests
- One-pass master build prompt
- Windows software and hardware audit guides
- Claude context/token-efficiency playbook
- Skill catalog, router, quality framework, and authoring template
- Portable `SKILL.md` definitions

The skill library contains **37 skill definitions**: 11 retained baseline definitions and 26 additional definitions.

</details>

## Get started

> **Important:** This repository is a design and implementation blueprint. It is not a claim that every described feature is already implemented. Start by auditing your existing PersonalOS before changing it.

### 1. Get the files

```bash
git clone <YOUR_REPOSITORY_URL>
cd <YOUR_REPOSITORY_FOLDER>
```

Or download the ZIP from GitHub and extract it.

### 2. Read the build-pack guide

Open:

```text
PersonalOS_3.0_Build_Pack/README_FIRST.md
```

Then review the architecture and roadmap.

### 3. Run the audit before building

Open Claude Code in your **existing PersonalOS source repository** and provide:

```text
24_ONE_PASS_MASTER_BUILD_PROMPT.md
```

The first step must be a read-only audit. Claude should inspect the current code, database, skills, hooks, tests, installed tools, approved folders, and PC hardware before proposing changes.

### 4. Review before approving

Require a clear report of:

- What already works
- What is incomplete or untested
- What is missing
- What is duplicated or conflicting
- What should be preserved
- What changes are proposed
- How backup and rollback will work

**Do not replace a working system just to match a new folder structure.**

## Build philosophy

<div align="center">

| LOCAL-FIRST | EVIDENCE-FIRST | HUMAN-CONTROLLED |
|:---:|:---:|:---:|
| Your files stay local by default | Memory and claims retain provenance | Consequential actions require approval |

</div>

- **One source of truth:** avoid duplicate databases, registries, and competing memories.
- **Progressive disclosure:** load only the skill and context needed for the current task.
- **Local before model:** use deterministic local tools for search, parsing, counting, and validation.
- **Rebuildable indexes:** derived data should be recoverable from original sources.
- **Measured performance:** benchmark CPU/GPU and retrieval quality instead of guessing.
- **Safe by default:** no silent deletion, uploads, installations, or external actions.

## Current status

**PersonalOS 3.0 is currently a specification and build package.**

| Component | Package status |
|---|---|
| Architecture and roadmap | Documented |
| Windows software guidance | Documented |
| PC compute-first strategy | Documented |
| Token/context efficiency | Documented |
| Skill definitions and routing | Packaged |
| Live implementation | Must be audited |
| Hardware-specific optimization | Requires measurement on the target PC |
| End-to-end acceptance | Pending implementation and testing |

A documented design is not the same as a working feature. Mark capabilities as implemented or tested only after verifying them in the actual environment.

## Who is this for?

PersonalOS is intended for people who work across multiple projects and accumulate valuable context over time—researchers, developers, students, independent builders, and knowledge workers who want a more organized and persistent local workspace.

## Contributing

Ideas, issues, and improvements are welcome. Before adding a feature or skill:

1. Check whether the capability already exists.
2. Explain the problem it solves.
3. Identify its effect on privacy, local resources, and maintenance.
4. Add acceptance tests or measurable success criteria.
5. Update the relevant architecture and skill catalog.

See `30_SKILL_AUTHORING_TEMPLATE.md` before proposing a new skill.

## License

No repository license has been specified yet. Add a license before accepting external contributions or granting reuse rights. Do not assume that third-party references or inherited materials share the same license.

---

<div align="center">

### PersonalOS 3.0

**A workspace that remembers. A system that connects. Tools that help you move forward.**

<sub>Local knowledge · Persistent context · Evidence-first workflows · Human-controlled automation</sub>

</div>
