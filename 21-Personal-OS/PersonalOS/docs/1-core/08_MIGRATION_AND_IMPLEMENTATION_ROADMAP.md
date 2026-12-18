# PersonalOS 3.0 — Migration and Implementation Roadmap

## 1. Strategy

Evolve the existing PersonalOS in place only after a read-only audit. Preserve working behavior, project history and user data. Do not rewrite the system merely to match a proposed folder layout.

The Fresh Start v2.0 specification remains the baseline for local-first indexing, safe file operations, search, memory, agent integration and acceptance tests. PersonalOS 3.0 adds a coordinated architecture around those foundations.

## 2. Phase overview

| Phase | Scope | Planning estimate |
|---|---|---|
| 0 | Read-only audit and gap analysis | 2–3 days |
| 1 | Core foundation, migrations and safety | 1–2 weeks |
| 2 | Universal file intelligence and search | 2–3 weeks |
| 3 | Memory intelligence and knowledge graph | 2–3 weeks |
| 4 | Research intelligence | 2–3 weeks |
| 5 | Workflow and agent orchestration | 2–3 weeks |
| 6 | Local dashboard | 1–2 weeks |
| 7 | Proactive recommendations | 1–2 weeks |
| 8 | Diagnostics, recovery and optimization | 1–2 weeks |
| 9 | Stabilization and release | 1 week |

These are planning estimates for one primary developer using AI assistance. Actual duration depends on repository condition, available hardware, integrations and test results. Some work can overlap only after shared interfaces are stable.

## 3. Phase 0 — Read-only audit

Inspect:
- repository tree and Git status;
- all current scripts and CLI commands;
- current database and schema;
- FTS/search implementation;
- project map and project pages;
- lessons and decisions;
- hooks and skills;
- guard policies;
- mover, quarantine and undo;
- backups and recovery;
- tests and benchmark fixtures;
- Windows compatibility and dependencies.

Run existing tests without modifying user data. Record baseline performance.

Deliver:
- `reports/PERSONALOS_3_AUDIT.md`
- `reports/PERSONALOS_3_ARCHITECTURE.md`
- `reports/PERSONALOS_3_GAP_ANALYSIS.md`
- `reports/PERSONALOS_3_SECURITY_REVIEW.md`
- `reports/PERSONALOS_3_MIGRATION_PLAN.md`
- `reports/PERSONALOS_3_ROADMAP.md`

Gate: user approves the scope and migration plan.

## 4. Phase 1 — Core foundation

Implement only what the audit confirms is missing:
- configuration and path resolution;
- SQLite migrations;
- stable IDs;
- registry interfaces;
- structured logs;
- permission checks;
- backup and restore;
- test fixtures;
- safe operation manifests.

Gate: migration, integrity, backup, restore and safety tests pass on synthetic data.

## 5. Phase 2 — Universal file intelligence

Implement:
- approved-root discovery;
- incremental indexing;
- stable asset/location/version identities;
- hashing and duplicate grouping;
- extraction adapters;
- source locators;
- FTS5 BM25 and trigram search;
- persistent extraction queue;
- missing/offline file status;
- benchmark suite.

Gate: search and indexing tests pass across new, changed, moved, duplicate, missing, offline, encrypted and corrupt fixtures.

## 6. Phase 3 — Memory and graph

Implement:
- structured memory;
- evidence classes;
- candidate inbox;
- conflict and supersession;
- freshness/review;
- typed relations;
- graph queries;
- compact context retrieval;
- project hook integration.

Gate: memory provenance, conflicts, project continuity and permission-aware retrieval pass.

## 7. Phase 4 — Research intelligence

Implement:
- collections;
- paper metadata and section extraction;
- citation registry;
- evidence matrix;
- methodology comparison;
- figure/caption references;
- reproducibility checklist;
- source-linked report output.

Gate: representative papers can be compared with traceable passages and explicit unknowns.

## 8. Phase 5 — Workflows and agents

Implement:
- workflow definitions;
- persistent jobs;
- task dependencies;
- skill/agent adapters;
- approval records;
- retries and resume;
- output verification;
- artifact lineage.

Gate: a multi-step workflow resumes after interruption without duplicate consequential actions.

## 9. Phase 6 — Dashboard

Build only after CLI and API behavior is stable. Use the same registry and permission checks. Include project overview, search, memory, graph, research, workflows and diagnostics.

Gate: dashboard and CLI return consistent authorized results.

## 10. Phase 7 — Proactive recommendations

Add daily briefing, stalled project detection, stale memory reminders, failed index alerts and suggested next actions. Recommendations must cite their evidence and remain non-destructive by default.

Gate: evaluate recommendation usefulness and false positives with user review.

## 11. Phase 8 — Diagnostics and optimization

Add database integrity, index reconciliation, job queue health, backup verification, resource profiling and recovery drills.

Gate: restore and failure-handling tests pass; performance changes are measured.

## 12. Phase 9 — Release

Produce installation, upgrade, recovery, command and architecture documentation. Publish a test report with tested, failed, not-run and optional features clearly separated.

Gate: all mandatory acceptance tests pass and the user approves release.

## 13. Preserve existing capabilities

Do not remove or replace without evidence:
- `pmem`;
- project map and index;
- project NOW pages;
- decisions, logs and lessons;
- SessionStart/Stop hooks;
- guard policies;
- mover, quarantine and undo;
- custom skills;
- prompt library;
- verification tools;
- local Git history.

## 14. Migration rules

- Back up before any schema change.
- Test migrations on copies.
- Never create a competing empty database.
- Never rewrite project IDs without a mapping.
- Never silently relocate files.
- Keep old interfaces working during transition where practical.
- Record rollback instructions.
- Stop at every phase gate.
