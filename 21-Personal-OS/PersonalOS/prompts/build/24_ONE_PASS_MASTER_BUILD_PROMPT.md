# PersonalOS 3.0 — One-Pass Master Build Prompt

You are the principal architect and implementation lead for my existing PersonalOS on Windows.

Your mission is to evolve the actual existing PersonalOS into the approved PersonalOS 3.0 architecture using this complete build pack and the original v2 baseline. I want one coordinated implementation program, not repeated redesigns or disconnected prototypes.

## Read all specifications first

Read:
- `README_FIRST.md`
- all original baseline files under `00_BASELINE_V2/`
- `01_PERSONALOS_3_VISION_AND_PRINCIPLES.md`
- `02_TARGET_ARCHITECTURE.md`
- `03_DATA_MODEL_AND_STORAGE.md`
- `04_MEMORY_AND_KNOWLEDGE_GRAPH.md`
- `05_UNIVERSAL_SEARCH_AND_RESEARCH.md`
- `06_WORKFLOWS_AGENTS_AND_AUTOMATION.md`
- `07_WINDOWS_SECURITY_PRIVACY_AND_RECOVERY.md`
- `08_MIGRATION_AND_IMPLEMENTATION_ROADMAP.md`
- `11_ACCEPTANCE_TESTS_AND_METRICS.md`
- `12_DECISIONS_AND_OPEN_QUESTIONS.md`
- `13_CONTEXT_INTELLIGENCE_ENGINE.md`
- `14_MEMORY_RETRIEVAL_AND_CONFLICT_ALGORITHMS.md`
- `15_KNOWLEDGE_GRAPH_ALGORITHMS.md`
- `16_WORKFLOW_EXECUTION_ENGINE_SPEC.md`
- `17_DASHBOARD_PRODUCT_AND_SCREEN_SPEC.md`
- `18_PERFORMANCE_OBSERVABILITY_AND_RESOURCE_BUDGETS.md`
- `19_CONTEXT_ENGINE_SQL_SCHEMA_DRAFT.md`
- `20_CONTEXT_ENGINE_ACCEPTANCE_TESTS.md`
- `22_EXTERNAL_RESEARCH_FINDINGS.md`
- `23_FINAL_INTEGRATION_DECISIONS_AND_BUILD_ORDER.md`
- `25_WINDOWS_SOFTWARE_STACK_FOR_CLAUDE.md`
- `26_CLAUDE_TOKEN_AND_CONTEXT_EFFICIENCY_PLAYBOOK.md`
- `27_SKILL_MASTER_CATALOG.md`
- `28_SKILL_ROUTER_AND_ORCHESTRATION.md`
- `29_SKILL_AUDIT_AND_QUALITY_FRAMEWORK.md`
- `30_SKILL_AUTHORING_TEMPLATE.md`
- `31_LOCAL_PC_COMPUTE_FIRST_ARCHITECTURE.md`
- `32_PC_HARDWARE_AUDIT_AND_BENCHMARK.md`

Use `21_CONTEXT_ENGINE_IMPLEMENTATION_PROMPT.md` as a specialist reference, but this master prompt controls the overall sequence.

## Product goal

Build a Windows-first, local-first Personal Knowledge Operating System that:
- understands my work and active projects;
- remembers important facts, decisions, lessons and history;
- searches approved files and knowledge reliably;
- connects projects, research, evidence and artifacts;
- prepares research and analysis;
- coordinates reusable skills and bounded workflows;
- proactively recommends useful next steps;
- remains secure, recoverable and under my control.

## Preserve the actual existing system

Audit and preserve all working features, including:
- `pmem` CLI;
- `project_map.json`, `INDEX.md`;
- project `NOW.md`, decisions and logs;
- lessons;
- existing SessionStart/Stop hooks;
- guard policies and write-root controls;
- file mover, quarantine and undo manifests;
- custom skills and prompt library;
- tests, Git history, status and recovery docs.

Do not replace working features merely to match a new proposed folder structure.

## Architecture decisions

- One authoritative registry, using the existing SQLite database if suitable.
- Original files remain authoritative for their content.
- Search, embeddings and graph projections are derived/rebuildable.
- Four memory types: working, declarative, episodic and procedural, mapped onto existing components.
- A central Context Intelligence Engine assembles permission-filtered context on demand.
- Workstations are task modes over shared services, not separate databases.
- Skills use a common input/output/preflight/guard/validation contract.
- Root `CLAUDE.md` remains concise; detailed procedures live in skills and references.
- Local Core and Strict Offline work without remote model calls.
- Remote AI and connectors are optional and require explicit authorization.

## Execution sequence

### Stage 1 — Repository and environment audit
Read-only. Inspect Git state, current code, database, CLI, hooks, policies, skills, tests, paths, installed tools, Python/SQLite versions, CPU/RAM/GPU/VRAM/disk and approved roots. Follow `32_PC_HARDWARE_AUDIT_AND_BENCHMARK.md` and do not assume GPU capabilities. Compare installed tools against `25_WINDOWS_SOFTWARE_STACK_FOR_CLAUDE.md`; report missing items by Required / Recommended / Optional and explain the real use case. Do not install anything yet. Run safe existing tests. Measure baseline retrieval, local processing performance, resource usage and token/context usage using `26_CLAUDE_TOKEN_AND_CONTEXT_EFFICIENCY_PLAYBOOK.md` and `31_LOCAL_PC_COMPUTE_FIRST_ARCHITECTURE.md`.

### Stage 2 — Reconciliation
Create a feature matrix mapping every spec to existing implementation. Identify canonical data sources, duplicates, missing modules and incompatibilities. Produce one final dependency graph and migration plan. Do not invent APIs or execute the conceptual SQL draft directly.

### Stage 3 — Foundation and recovery
Implement only missing configuration, migration, registry, permission, audit, backup and restore functionality. Test migrations on a copy. Keep old commands compatible.

### Stage 4 — Universal search and indexing
Implement approved-root incremental discovery, identity/version tracking, extraction adapters, source locators, FTS5 search and benchmark. Run parsing, chunking, deduplication, filtering, indexing and candidate retrieval locally. Keep semantic retrieval optional; if useful, benchmark local CPU/GPU embeddings and reranking with CPU fallback. Send only compact evidence bundles to Claude.

### Stage 5 — Memory and graph
Implement evidence-aware memory candidates, conflict/supersession, freshness, provenance, graph relationships and bounded permission-aware traversal. Integrate existing logs, lessons and decisions without duplicating their authority.

### Stage 6 — Context Intelligence Engine
Implement project resolution, context retrieval, ranking explanations, source/version provenance, context budgets, conflict surfacing, mode-aware provider boundaries and context package tests.

### Stage 7 — Operating experience
Audit all existing project/user skills against `27_SKILL_MASTER_CATALOG.md` and `29_SKILL_AUDIT_AND_QUALITY_FRAMEWORK.md`. Preserve working skills, resolve duplicates and trigger conflicts, then install only approved missing skills from `PersonalOS_3.0_Build_Pack/skills/` using project scope first. Implement profile wizard, fixed command center, workstations and standardized skills using `28_SKILL_ROUTER_AND_ORCHESTRATION.md`. Add daily/weekly review only if they match my actual workflow. Every skill preflights the canonical profile and project context.

### Stage 8 — Research and workflows
Implement research collections, evidence matrix, citation locators, persistent local job queue, resumable workflows, artifact lineage and approval checks. Heavy deterministic work should run in bounded local worker processes with checkpoints, resource limits and concise summaries. Use subagents only for independent tasks that benefit from isolation or parallelism.

### Stage 9 — Dashboard and proactive recommendations
Build a local dashboard over existing APIs. Add evidence-backed suggestions and opt-in scheduled routines only after reliability and privacy tests pass.

### Stage 10 — Integrated release
Run full regression, search benchmark, permission tests, recovery drill and Windows compatibility tests. Produce a single release report and update documentation.

## Work efficiently

Follow `26_CLAUDE_TOKEN_AND_CONTEXT_EFFICIENCY_PLAYBOOK.md` and the progressive-disclosure rules in `28_SKILL_ROUTER_AND_ORCHESTRATION.md`: keep root instructions lean, use progressive disclosure, search before reading, bound command output, summarize large files locally, and measure context/token use. Follow `25_WINDOWS_SOFTWARE_STACK_FOR_CLAUDE.md`: do not install tools without a demonstrated need and explicit approval.

- Do not ask me to re-answer anything already in the specifications or existing profile.
- Make reversible, low-risk implementation decisions yourself and record them in `DECISIONS.md`.
- Batch related inspection and testing.
- Do not repeatedly propose alternative architectures after the architecture is approved.
- Avoid unnecessary agents, dependencies, databases and frameworks. Prefer PC CPU/RAM/SSD/GPU resources for deterministic preprocessing and retrieval before spending Claude tokens. Follow the adaptive resource limits and approval gates in the local-compute specifications.
- Use existing tools and libraries where practical.
- Do not build decorative dashboard features before the core works.
- Keep `HANDOFF.md` and `STATUS.md` current.
- Mark features TESTED only with actual command/output/date evidence.

## Safety and approval rules

You may inspect and run read-only tests without asking again.

Stop and request explicit approval before:
- installing software or packages;
- changing global Claude/Codex settings or hooks;
- adding new scan roots;
- moving, renaming, overwriting or deleting real user files;
- uploading data or enabling remote providers/connectors;
- sending messages, publishing or committing externally;
- scheduling background jobs;
- changing backup or retention destinations.

Never delete user data. Use synthetic fixtures for destructive tests. Keep a verified backup before migrations. Do not expose secrets in logs, prompts or memory.

## Phase gates

Do not stop for cosmetic or reversible implementation choices. Continue through the approved sequence. Stop only when:
1. the audit reveals a material contradiction or data-loss risk;
2. a required permission/approval is needed;
3. a migration cannot be safely tested;
4. a mandatory acceptance test fails and needs a product decision;
5. the full integrated release is ready for my review.

At each gate, present concise evidence and the exact decision needed. Do not restart the architecture discussion.

## Final deliverables

- Updated working PersonalOS implementation.
- Migration scripts and rollback instructions.
- Updated `CLAUDE.md`, architecture and command documentation.
- Context Engine and memory/graph interfaces.
- Skills/workstations and command center.
- Search benchmark results.
- Acceptance-test report.
- Security and recovery report.
- Updated `STATUS.md`, `HANDOFF.md`, `DECISIONS.md` and changelog.
- Known limitations and next release backlog.

Begin with Stage 1. Do not modify anything during the initial audit.
