# PersonalOS 3.0 — Master Skill Catalog

**Purpose:** One discoverable inventory of PersonalOS skills. This catalog is for humans and the skill-router; Claude should load only the invoked skill body, not this entire catalog on every task.

## Existing baseline skills (preserve and audit)

| Skill | Tier | Purpose |
|---|---|---|
| `document-compare` | Optional | Compare document versions. |
| `personalos-artifacts` | Core | Register and retrieve generated artifacts. |
| `personalos-file-organize` | Core | Safely classify and organize approved files. |
| `personalos-handoff` | Core | Verify work and update project handoff. |
| `personalos-maintenance` | Core | Index, storage, backup and recovery health. |
| `personalos-memory` | Core | Retrieve, propose, correct and retire memories. |
| `personalos-projects` | Core | Locate and resume projects. |
| `personalos-prompts` | Core | Find, assess and manage prompts and skills. |
| `personalos-search` | Core | Search files, memories, prompts and conversations. |
| `personalos-web-extract` | Optional | Save permitted web material with provenance. |
| `reproducibility-check` | Optional | Audit research reproducibility. |

## Added skills in this upgrade

| Skill | Tier | Purpose |
|---|---|---|
| `personalos-onboard` | Core | PersonalOS Onboarding |
| `personalos-command-center` | Core | PersonalOS Command Center |
| `personalos-context-build` | Core | PersonalOS Context Build |
| `personalos-knowledge-graph` | Core | PersonalOS Knowledge Graph |
| `personalos-research` | Core | PersonalOS Research |
| `personalos-literature-review` | Core | PersonalOS Literature Review |
| `personalos-evidence-synthesis` | Core | PersonalOS Evidence Synthesis |
| `personalos-citation-audit` | Core | PersonalOS Citation Audit |
| `personalos-writing` | Core | PersonalOS Writing |
| `personalos-voice-profile` | Advanced | PersonalOS Voice Profile |
| `personalos-daily-plan` | Core | PersonalOS Daily Plan |
| `personalos-weekly-review` | Core | PersonalOS Weekly Review |
| `personalos-meeting-prep` | Core | PersonalOS Meeting Prep |
| `personalos-decision-record` | Core | PersonalOS Decision Record |
| `personalos-task-triage` | Core | PersonalOS Task Triage |
| `personalos-project-kickoff` | Core | PersonalOS Project Kickoff |
| `personalos-workflow-run` | Core | PersonalOS Workflow Run |
| `personalos-system-audit` | Core | PersonalOS System Audit |
| `personalos-skill-audit` | Core | PersonalOS Skill Audit |
| `personalos-backup-restore` | Core | PersonalOS Backup and Restore |
| `personalos-search-benchmark` | Advanced | PersonalOS Search Benchmark |
| `personalos-data-ingest` | Core | PersonalOS Data Ingest |
| `personalos-archive-review` | Advanced | PersonalOS Archive Review |
| `personalos-web-research` | Core | PersonalOS Web Research |
| `personalos-document-review` | Core | PersonalOS Document Review |
| `personalos-release-readiness` | Advanced | PersonalOS Release Readiness |

## Skill count and status

- Existing baseline skill definitions: 11.
- New skill definitions added: 26.
- Total catalogued skill definitions: 37.
- These are instruction files, not proof that the underlying PersonalOS commands/services exist.
- Each skill must verify required capabilities before use and disclose missing implementations.
- Third-party skills are not bundled or installed by this pack.

## Recommended activation tiers

### Always discoverable
Keep only concise name/description metadata available for routing. Do not preload all SKILL.md bodies.

### Core operational skills
`personalos-command-center`, `personalos-context-build`, `personalos-projects`, `personalos-search`, `personalos-memory`, `personalos-writing`, `personalos-handoff`, `personalos-maintenance`, `personalos-system-audit`, `personalos-workflow-run`.

### Research and knowledge
`personalos-research`, `personalos-web-research`, `personalos-literature-review`, `personalos-evidence-synthesis`, `personalos-citation-audit`, `personalos-knowledge-graph`, `personalos-data-ingest`, `personalos-reproducibility-check`.

### Planning and production
`personalos-daily-plan`, `personalos-weekly-review`, `personalos-meeting-prep`, `personalos-task-triage`, `personalos-decision-record`, `personalos-project-kickoff`, `personalos-voice-profile`, `personalos-document-review`, `personalos-document-compare`, `personalos-artifacts`.

### Governance and system quality
`personalos-onboard`, `personalos-skill-audit`, `personalos-backup-restore`, `personalos-search-benchmark`, `personalos-release-readiness`, `personalos-file-organize`, `personalos-prompts`, `personalos-archive-review`, `personalos-web-extract`

## Installation policy
- Keep the canonical portable skills under `PersonalOS_3.0_Build_Pack/skills/`.
- During Phase 0, compare them with actual `.claude/skills/` and `~/.claude/skills/`.
- Install project-scoped first, after reviewing collisions.
- Never overwrite an existing skill with the same name automatically.
- User-level installation requires separate approval.
- Keep third-party skill code out until provenance, license, dependencies and scripts are reviewed.
