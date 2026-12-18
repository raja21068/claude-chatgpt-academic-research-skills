# PersonalOS 3.0 — Vision and Product Principles

## 1. Product vision

PersonalOS 3.0 is a Windows-first, local-first Personal Knowledge Operating System. It helps its owner understand ongoing work, preserve important knowledge, connect information across projects, conduct traceable research and make progress through controlled automation.

The intended user experience is:

- The user does not need to remember where every relevant file is stored.
- The system can explain where a project left off and what remains unresolved.
- Related documents, decisions, conversations, research and outputs can be discovered together.
- Memory records retain provenance and distinguish verified facts from statements, inferences and hypotheses.
- Workflows can be resumed after interruption and their outputs can be verified.
- The user remains in control of sensitive data and consequential actions.

## 2. Product outcomes

1. **Remember:** retain useful project state, decisions, lessons and reusable knowledge.
2. **Understand:** retrieve compact context about projects, goals, blockers and dependencies.
3. **Connect:** expose relationships among files, projects, claims, papers and artifacts.
4. **Research:** organize literature and evidence with source-level traceability.
5. **Execute:** coordinate repeatable workflows and AI assistants through shared interfaces.
6. **Improve:** detect stale information, failed jobs, indexing gaps and opportunities for review.

## 3. Existing capabilities to preserve

The original PersonalOS setup describes:

- `pmem` CLI.
- `project_map.json` and `INDEX.md`.
- Project-specific `NOW.md`, decisions and `log.jsonl`.
- `lessons/lessons.jsonl`.
- SessionStart and Stop hooks.
- Guard policies and write-root restrictions.
- File mover, quarantine manifests and undo.
- Custom skills for projects, handoffs, file organization and web extraction.
- Prompt library indexing.
- Verification and PC inventory tools.

These are baseline capabilities. The implementation audit must verify their actual state before changing them.

## 4. Design principles

### One authoritative foundation
Use one canonical registry for structured metadata and relationships. Original files remain authoritative for their content. Do not create two independently writable copies of the same record.

### Local-first, optional remote AI
File discovery, storage, metadata, lexical search, project continuity and recovery must work locally. Remote model calls must be explicit and governed by the user's selected operating mode.

### Evidence-aware memory
Every consequential memory must identify its source, evidence class, creation time and current status. Repetition does not turn an inference into a fact.

### Explainable retrieval
Search results and recommendations should expose why they were returned, where the source is located, which version was used and whether it is current.

### Human control
Recommendations may be proactive. Consequential actions require approval. No silent deletion, external upload, publishing, installation or real-file mutation.

### Incremental implementation
Prefer small, testable changes. Keep a deterministic fallback for optional AI features.

### Recoverability
Backups, manifests, migrations, rollback and restore tests are core product features, not optional cleanup.

## 5. Operating modes

### Local Core
Local files, registry, indexing, project memory, deterministic search and recovery operate without remote model calls.

### Hybrid AI
Local retrieval supplies only approved context to a selected remote assistant. The UI and logs must make the data boundary clear.

### Strict Offline
No remote model requests. Use deterministic processing and optional local models. The system must disclose which features are unavailable without a local model.

## 6. Non-goals for the initial release

- Always-on autonomous agents.
- Automatic cleanup or deletion.
- Cloud synchronization.
- Mandatory vector database.
- Mandatory graph database.
- Mobile application.
- Replacing every existing script or skill.
- Requiring an LLM for basic search or project continuity.

## 7. Definition of success

PersonalOS 3.0 is successful when it improves measured retrieval quality, project continuity, source traceability, workflow repeatability and recovery without weakening privacy or safety. Feature count alone is not a success metric.
