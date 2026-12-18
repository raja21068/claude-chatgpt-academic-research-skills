# PersonalOS 3.0 — Local PC Compute-First Architecture

**Policy:** Prefer local deterministic computation on the user's Windows PC before spending Claude context/tokens. Claude is the reasoning and orchestration layer, not the default data-processing engine.

## 1. Core principle

Use the PC for work that is deterministic, repeatable, parallelizable, data-heavy or privacy-sensitive. Use Claude for ambiguity, synthesis, planning, judgment and complex code changes.

The goal is not to avoid Claude. It is to send Claude a compact, high-quality evidence package instead of raw files, full logs or entire databases.

## 2. Work allocation

| Workload | Preferred executor | Claude's role |
|---|---|---|
| File inventory, hashes, metadata | CPU + Python | Interpret exceptions |
| Exact search and filtering | ripgrep + SQLite FTS5 | Resolve intent and synthesize |
| PDF/Office extraction | Local parser libraries | Interpret selected passages |
| OCR | Local CPU/GPU OCR | Review uncertain extraction |
| Chunking and deduplication | CPU + Python | Set policy and resolve ambiguous duplicates |
| Embedding generation | Local GPU if available; CPU fallback | Select strategy and evaluate |
| Vector nearest-neighbor lookup | Local index on CPU/RAM | Interpret ranked results |
| Reranking | Local GPU/CPU model if benchmarked | Handle hard cases |
| Knowledge graph traversal | SQLite/CPU | Explain meaningful relationships |
| Log summarization and metrics | Python/SQLite | Explain anomalies |
| Unit tests, lint, formatting | Local CPU | Diagnose failures and implement fixes |
| Image resize, OCR prep, media conversion | Local CPU/GPU tools | Interpret results |
| Research synthesis and trade-offs | Claude | Primary responsibility |
| Architecture decisions and complex reasoning | Claude | Primary responsibility |
| Code design and difficult debugging | Claude + local test loop | Primary responsibility |

## 3. Compute tiers

### Tier A — CPU-first, always useful
Use Python, SQLite, FTS5, ripgrep, file hashes, parsers and deterministic scripts. These tools are cheap, predictable and do not require a GPU.

### Tier B — RAM and SSD acceleration
Use:
- SQLite indexes and bounded caches;
- memory-mapped files for large local indexes where appropriate;
- incremental indexing rather than full rescans;
- content-addressed extraction cache;
- compact metadata and precomputed summaries;
- SSD-backed source storage and temporary working directories.

Do not keep the entire corpus in RAM. Use bounded caches and monitor memory pressure.

### Tier C — GPU acceleration, optional
If compatible hardware exists, benchmark GPU use for:
- local embedding generation;
- local reranking;
- OCR acceleration where supported;
- image embeddings and visual similarity;
- local inference for small classification/extraction tasks.

GPU support depends on vendor, driver, runtime, model and library compatibility. Detect actual capability at runtime; do not assume CUDA or NVIDIA. Provide CPU fallback for every optional GPU task.

### Tier D — Local model inference, optional
A local model runner (for example, Ollama or LM Studio) may handle bounded tasks such as:
- first-pass tagging;
- classification;
- metadata extraction;
- short summaries;
- routing suggestions;
- draft transformations on non-sensitive local data.

Use local models only after quality, speed, RAM/VRAM and privacy tests. A smaller local model may be less capable than Claude on complex reasoning. Escalate difficult or uncertain cases to Claude with a concise evidence package.

Do not run multiple large models simultaneously by default.

## 4. Local-first retrieval pipeline

1. Search exact IDs, filenames and paths with deterministic tools.
2. Search lexical content using SQLite FTS5 / ripgrep.
3. Apply project, date, type, permission and version filters locally.
4. Retrieve bounded candidate chunks and source locators.
5. Optionally run local embeddings and reranking.
6. Deduplicate and remove stale/superseded versions.
7. Build a compact context package.
8. Send only the best evidence and unresolved questions to Claude.

FTS5 remains the reliable baseline. Semantic search is additive, not a replacement.

## 5. Adaptive resource manager

At startup and before heavy jobs, inspect:
- CPU logical cores and current utilization;
- total and available RAM;
- GPU vendor, model, VRAM and available VRAM when exposed;
- disk free space and throughput where measurable;
- battery/power state on laptops;
- current job queue and active model processes.

Use configurable profiles:

| Profile | Behavior |
|---|---|
| Quiet | Low CPU concurrency; no GPU model loading; suitable for interactive use |
| Balanced | Moderate CPU workers; GPU only for short supported jobs |
| Performance | Higher worker count and GPU use when power, RAM and thermal conditions allow |
| Offline | No network calls; local tools and approved local models only |

The default should be Balanced. The user can change the profile. Never silently switch to sustained high-load operation.

### Safety limits
- Reserve RAM for Windows and interactive applications.
- Cap worker concurrency; do not use every logical core by default.
- Use bounded queues and backpressure.
- Stop or pause optional jobs under memory pressure, low disk space or thermal throttling signals.
- Do not assume temperature sensors are available.
- Never use administrator privileges merely to improve performance.
- Do not persist private data in model caches without an approved retention policy.

## 6. Local job queue

Heavy work should run as resumable local jobs, not inside one long Claude conversation.

Each job records:
- job ID and task type;
- input file IDs and hashes;
- code/model/tool versions;
- resource profile;
- progress and checkpoints;
- output paths and hashes;
- warnings/errors;
- start/end time;
- whether network access was used.

Jobs must be idempotent or safely resumable. Derived outputs must be rebuildable. Do not silently mutate original source files.

## 7. Claude escalation contract

Claude receives:
- task objective;
- concise local summary;
- top evidence excerpts;
- source IDs and locators;
- confidence/quality indicators;
- conflicts and unresolved questions;
- exact decision requested.

Claude should not receive:
- full directory listings;
- entire PDFs when selected pages suffice;
- full JSONL logs;
- all database rows;
- raw embeddings;
- every retrieved chunk;
- repeated profile/project context already in the session.

## 8. GPU and local-model adoption gate

Do not install or download a model until the audit establishes:
1. Hardware model and available RAM/VRAM.
2. Supported runtime and driver.
3. Exact workload that benefits.
4. Expected model size and disk footprint.
5. CPU baseline and GPU benchmark.
6. Output-quality benchmark against representative examples.
7. Idle/background resource impact.
8. Offline/privacy and retention behavior.

If GPU acceleration is unavailable or slower for a workload, use CPU. If a local model's quality is insufficient, use Claude for that step.

## 9. Measurement

For every representative workload, record:
- wall-clock duration;
- CPU time/utilization;
- peak RAM;
- GPU utilization and peak VRAM if available;
- disk read/write volume;
- Claude context/tokens consumed where observable;
- number of Claude calls;
- output quality and error rate.

Compare:
- baseline Claude-heavy workflow;
- CPU-local preprocessing + Claude;
- GPU-local preprocessing + Claude, if supported;
- local-model-only for eligible bounded tasks.

Choose the fastest reliable path, not the most GPU-intensive path.

## 10. Acceptance criteria

- Common inventory, parsing, filtering and exact search run locally.
- Search returns source locators and bounded excerpts.
- Large extraction/indexing jobs are resumable.
- GPU use is optional and detected rather than assumed.
- Every GPU path has CPU fallback.
- Memory/CPU limits protect interactive use.
- Local model quality is benchmarked before it is trusted.
- Claude receives compact evidence rather than raw corpora.
- Token savings and local resource costs are measured, not guessed.
- No background daemon or scheduled heavy job is enabled without approval.
