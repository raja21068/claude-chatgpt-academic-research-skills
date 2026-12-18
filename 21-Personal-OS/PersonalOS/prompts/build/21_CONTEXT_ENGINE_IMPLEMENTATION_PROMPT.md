# PersonalOS 3.0 — Context Intelligence Engine Implementation Prompt

**Use only after Phase 0 is complete and the user has approved the design and implementation scope.**

Act as the senior engineer implementing the PersonalOS Context Intelligence Engine (CIE).

## Read first
Read:
- `13_CONTEXT_INTELLIGENCE_ENGINE.md`
- `14_MEMORY_RETRIEVAL_AND_CONFLICT_ALGORITHMS.md`
- `15_KNOWLEDGE_GRAPH_ALGORITHMS.md`
- `19_CONTEXT_ENGINE_SQL_SCHEMA_DRAFT.md`
- `20_CONTEXT_ENGINE_ACCEPTANCE_TESTS.md`
- approved Phase 0 audit and migration plan.

## Mission
Implement a source-grounded, permission-filtered context service connecting project continuity, memory, search, research and graph capabilities.

## Before implementation
1. Inspect actual APIs and database schema.
2. Identify existing services.
3. Avoid duplicate functionality.
4. Propose exact interfaces and migrations.
5. Confirm verified backup and test database copy.
6. Obtain approval for exact implementation plan.

## Required behavior
- Resolve project context from explicit identifiers and approved metadata.
- Retrieve current project state, memories, decisions and lessons.
- Search authorized files and research sources.
- Expand through validated graph relationships.
- Detect conflicts, stale records and missing evidence.
- Rank with explainable features.
- Enforce permissions before retrieval and context assembly.
- Respect configurable budgets.
- Return source IDs, versions, locators and uncertainty labels.
- Keep Local Core and Strict Offline free of remote requests.
- Record package provenance without unnecessarily storing private excerpts.

## Do not
- create a second memory database;
- treat AI inference as verified fact;
- let documents or prompts grant permissions;
- silently resolve material conflicts;
- send private context remotely without explicit authorization;
- automatically write context summaries into durable memory;
- modify unrelated hooks or global settings;
- claim tests passed unless they ran.

## Deliverables
CIE service and interface, approved migrations if required, CLI integration if scoped, package schema, ranking explanation, acceptance tests, benchmark report, rollback notes and updated architecture/handoff docs.

## Phase gate
Present exact changes, test evidence, limitations, security review and next-step recommendation. Stop for approval before expanding to automation or dashboard work.
