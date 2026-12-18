# PersonalOS 3.0 — Target Architecture

## 1. Architecture overview

Use a layered architecture with shared services and one authoritative data foundation.

```text
USER EXPERIENCE
  CLI (pmem) | Local Dashboard | AI Assistants | Workflow UI
                         |
INTELLIGENCE ORCHESTRATION
  Intent routing | Context planning | Permission checks
  Task planning | Approval handling | Result validation
                         |
SPECIALIZED ENGINES
  Memory | Search | Knowledge Graph | Projects
  Research | Workflows | Agents | Artifacts | Diagnostics
                         |
SHARED DATA FOUNDATION
  SQLite registry | FTS5 | File/version registry
  Memory records | Relationships | Job queue | Audit log
                         |
APPROVED LOCAL SOURCES
  Projects | Documents | PDFs | Office files | Archives
  Authorized conversation exports | Prompts | Skills
```

The diagram describes logical boundaries, not a requirement to create separate services or processes. Begin as a modular Python application. Split processes only when measured operational needs justify it.

## 2. Layer responsibilities

### User experience
- Preserve the existing `pmem` CLI.
- Add command groups incrementally.
- Build a local dashboard only after CLI behavior is stable.
- Provide a common context interface for Claude Code, Codex and local agents.
- Ensure the CLI remains usable if the dashboard is unavailable.

### Intelligence orchestration
- Interpret user intent.
- Resolve project and source context.
- Apply permission checks before retrieval and action.
- Select deterministic tools or optional AI capabilities.
- Track task state, dependencies and approvals.
- Validate outputs before marking tasks complete.

### Specialized engines
Each engine owns a clear domain interface. Engines must not create competing authoritative registries.

- Memory: durable knowledge and project context.
- Search: retrieval and ranking.
- Knowledge graph: typed relationships.
- Projects: status, decisions and handoffs.
- Research: papers, evidence and citations.
- Workflows: resumable task execution.
- Agents: assistant/skill adapters.
- Artifacts: generated output lineage.
- Diagnostics: integrity, performance and recovery checks.

### Shared data foundation
- SQLite for canonical structured metadata and relationships.
- FTS5 for lexical retrieval.
- Stable IDs for logical assets, locations and content versions.
- Migrations and transaction boundaries.
- Persistent jobs and audit records.
- Derived indexes that can be rebuilt.

## 3. Module boundaries

Define small Python interfaces before implementing modules. Suggested interfaces:

```python
class Registry:
    def get_asset(self, asset_id): ...
    def get_location(self, location_id): ...
    def get_version(self, version_id): ...

class SearchService:
    def search(self, query, filters=None, limit=10): ...

class MemoryService:
    def retrieve(self, query, project_id=None, budget=None): ...
    def propose(self, candidate): ...

class GraphService:
    def related(self, entity_id, relation_types=None): ...
    def path(self, source_id, target_id): ...

class WorkflowService:
    def inspect(self, workflow_id): ...
    def propose_run(self, workflow_id, inputs): ...

class PermissionService:
    def authorize_read(self, source): ...
    def authorize_action(self, action, target): ...
```

These are interface sketches, not existing functions. Match actual repository conventions during Phase 0.

## 4. Event and job processing

Use a persistent, bounded job queue for expensive or interruptible tasks:

- file discovery;
- hashing;
- document extraction;
- OCR;
- embedding;
- graph enrichment;
- report generation;
- scheduled reconciliation, if approved.

A job should record:
- stable job ID;
- job type and version;
- input IDs and source versions;
- status;
- attempts;
- creation and update timestamps;
- error summary;
- output references.

Jobs must be resumable, cancellable and idempotent where practical. Use a dead-letter state after bounded retries. Do not create an always-running daemon by default.

## 5. CLI compatibility

Preserve existing commands and output behavior where practical. New commands should be additive and documented only after implementation.

Proposed groups:
- `pmem memory`
- `pmem find`
- `pmem graph`
- `pmem research`
- `pmem task`
- `pmem workflow`
- `pmem agent`
- `pmem artifact`
- `pmem context`
- `pmem health`
- `pmem backup`

## 6. Cross-agent integration

PersonalOS owns canonical memory. Assistants retrieve context from the shared CLI/API and propose changes through approved interfaces.

Claude Code:
- retain existing skills and hooks after audit;
- use compact session context;
- configure hooks only after checking the installed version's protocol;
- back up and merge settings rather than replacing them.

Codex:
- use a concise project `AGENTS.md` pointing to the shared CLI and policy;
- do not assume Claude hooks apply to Codex.

Local agents:
- use a documented local interface;
- keep remote and local model routing explicit.

## 7. Architecture decisions to defer

Do not decide in advance to add:
- a separate graph database;
- a vector database;
- HNSW;
- a web framework;
- a task broker;
- multiple always-running agents.

Benchmark and inspect actual repository requirements first.
