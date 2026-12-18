# PersonalOS 3.0 — Phase 0 Read-Only Audit Prompt

Act as the principal software architect and Windows local-first information systems engineer responsible for evolving my existing PersonalOS into PersonalOS 3.0.

## Read first

Read the complete PersonalOS 3.0 Build Pack, especially:
- `README_FIRST.md`
- `01_PERSONALOS_3_VISION_AND_PRINCIPLES.md`
- `02_TARGET_ARCHITECTURE.md`
- `03_DATA_MODEL_AND_STORAGE.md`
- `04_MEMORY_AND_KNOWLEDGE_GRAPH.md`
- `05_UNIVERSAL_SEARCH_AND_RESEARCH.md`
- `06_WORKFLOWS_AGENTS_AND_AUTOMATION.md`
- `07_WINDOWS_SECURITY_PRIVACY_AND_RECOVERY.md`
- `08_MIGRATION_AND_IMPLEMENTATION_ROADMAP.md`
- the original v2 baseline documents under `00_BASELINE_V2/`.

Also inspect the actual existing PersonalOS repository and its current Git state.

## Mission

Determine how to evolve the current system into a Windows-first, local-first Personal Knowledge Operating System without destroying or duplicating existing capabilities.

## Phase 0 is READ-ONLY

You may inspect files and run safe read-only tests. Do not:
- edit or create files in the existing PersonalOS root;
- modify the database;
- move, rename, overwrite or delete files;
- install software;
- change global Claude/Codex settings;
- register hooks;
- schedule jobs;
- scan unapproved roots;
- send data to remote services.

You may create audit reports only in a separate, user-approved audit output directory. If no such directory is approved, present findings in the session and ask before writing reports.

## Audit tasks

1. Record repository path, Git status and current branch.
2. Inventory scripts, modules, skills, hooks, policies, tests and commands.
3. Inspect the current SQLite database, schema, indexes and journal mode without changing it.
4. Inspect current search implementation and run existing safe search tests.
5. Inspect `pmem`, project map, NOW pages, decisions, logs and lessons.
6. Inspect file mover, quarantine manifests and undo behavior.
7. Inspect memory and agent integration.
8. Inspect backup and recovery procedures.
9. Inspect dependencies and Windows compatibility.
10. Identify duplicate functionality and undocumented assumptions.
11. Run existing tests and record exact command, output, date and exit status.
12. Measure baseline search latency and retrieval quality if a benchmark exists.
13. Compare actual implementation with the v2 baseline and 3.0 target architecture.
14. Identify missing, partial, broken and untested features.
15. Propose a migration strategy that preserves existing IDs and data.

## Required reports

Prepare:
- `PERSONALOS_3_AUDIT.md`
- `PERSONALOS_3_ARCHITECTURE.md`
- `PERSONALOS_3_GAP_ANALYSIS.md`
- `PERSONALOS_3_SECURITY_REVIEW.md`
- `PERSONALOS_3_MIGRATION_PLAN.md`
- `PERSONALOS_3_ROADMAP.md`

Each finding must identify its evidence: path, symbol, schema/table, test or command output. Mark uncertain findings as unknown.

## Required classification

For every relevant feature, classify it as:
- EXISTING AND TESTED
- EXISTING BUT NOT TESTED
- PARTIAL
- MISSING
- BROKEN
- NOT APPLICABLE
- UNKNOWN

Do not infer implementation from documentation alone.

## Final response and gate

Present:
1. What already works.
2. What is missing.
3. What should be preserved.
4. What should be improved.
5. What should not be built yet.
6. Migration risks.
7. Recommended Phase 1 scope.
8. Tests and acceptance criteria.
9. Estimated effort and dependencies.

Stop and wait for my explicit approval. Do not begin Phase 1.
