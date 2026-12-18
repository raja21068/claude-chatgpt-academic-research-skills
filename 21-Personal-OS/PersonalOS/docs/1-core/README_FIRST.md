# PersonalOS 3.0 Build Pack

**Purpose:** Evolve the existing PersonalOS and the Fresh Start v2.0 specification into a Windows-first, local-first Personal Knowledge Operating System.

## Start here

1. Read `00_BASELINE_V2/README.md` and the other baseline documents.
2. Read `01_PERSONALOS_3_VISION_AND_PRINCIPLES.md`.
3. Read `02_TARGET_ARCHITECTURE.md`.
4. Read `03_DATA_MODEL_AND_STORAGE.md`.
5. Read `04_MEMORY_AND_KNOWLEDGE_GRAPH.md`.
6. Read `05_UNIVERSAL_SEARCH_AND_RESEARCH.md`.
7. Read `06_WORKFLOWS_AGENTS_AND_AUTOMATION.md`.
8. Read `07_WINDOWS_SECURITY_PRIVACY_AND_RECOVERY.md`.
9. Read `08_MIGRATION_AND_IMPLEMENTATION_ROADMAP.md`.
10. Give Claude Code or another implementation agent `09_PHASE_0_AUDIT_PROMPT.md`.
11. Do not authorize implementation until the read-only audit and migration plan are reviewed.

## Package contents

| File | Purpose |
|---|---|
| `00_BASELINE_V2/` | Original v2 starter-kit Markdown files, skills and templates, retained as baseline |
| `01_PERSONALOS_3_VISION_AND_PRINCIPLES.md` | Product vision, goals, non-goals and design principles |
| `02_TARGET_ARCHITECTURE.md` | Target layered architecture and module boundaries |
| `03_DATA_MODEL_AND_STORAGE.md` | Canonical registry, entities, IDs, migrations and source-of-truth rules |
| `04_MEMORY_AND_KNOWLEDGE_GRAPH.md` | Memory lifecycle, evidence, confidence and graph relationships |
| `05_UNIVERSAL_SEARCH_AND_RESEARCH.md` | Search pipeline, indexing, retrieval and research intelligence |
| `06_WORKFLOWS_AGENTS_AND_AUTOMATION.md` | Workflow engine, agent roles, approvals and resumability |
| `07_WINDOWS_SECURITY_PRIVACY_AND_RECOVERY.md` | Windows-specific constraints, privacy, permissions and recovery |
| `08_MIGRATION_AND_IMPLEMENTATION_ROADMAP.md` | Phases, gates, priorities, deliverables and acceptance criteria |
| `09_PHASE_0_AUDIT_PROMPT.md` | Copy-ready read-only audit prompt |
| `10_PHASE_1_FOUNDATION_PROMPT.md` | Copy-ready prompt for Phase 1, to use only after approval |
| `11_ACCEPTANCE_TESTS_AND_METRICS.md` | Quality gates, benchmark design and release criteria |
| `12_DECISIONS_AND_OPEN_QUESTIONS.md` | Decisions to confirm before implementation |

## Important status

This is a **build specification**, not a finished application. It does not claim that PersonalOS 3.0 has been implemented or tested. All proposed commands, modules, schemas and targets must be checked against the actual repository and target Windows PC.

## Non-negotiable build rules

- Audit the existing system before changing it.
- Preserve working PersonalOS features and user data.
- Do not overwrite the current database or project registry.
- Use synthetic fixtures for destructive and recovery tests.
- Never delete user files.
- Never silently move, rename or overwrite files.
- Require approval for installations, global configuration changes, scheduled jobs and real file mutations.
- Keep local deterministic search working if AI models are unavailable.
- Record test evidence before marking a feature `TESTED`.
- Stop at every phase gate and wait for approval.
