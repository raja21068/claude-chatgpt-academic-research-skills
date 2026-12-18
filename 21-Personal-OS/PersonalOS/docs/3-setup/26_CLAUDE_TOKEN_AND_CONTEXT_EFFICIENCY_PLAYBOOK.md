# PersonalOS 3.0 — Claude Token and Context Efficiency Playbook

## Core principle

Optimize the information entering Claude's context, not the number of installed tools. Every command should return a small, task-relevant result. Keep source material on disk and retrieve precise excerpts when needed.

## Highest-impact practices

### 1. Keep always-loaded instructions short
- Root `CLAUDE.md`: system purpose, critical safety rules, key paths, build/test commands and pointers.
- Move long procedures into skills.
- Move directory-specific rules into path-scoped `.claude/rules/`.
- Avoid copying architecture documents into every session.
- Keep a concise index that points to detailed references.

Anthropic describes root `CLAUDE.md` as always present in session context, while skill bodies load when invoked and path-scoped rules load only for matching files. Source: https://claude.com/resources/articles/steering-claude-code-skills-hooks-rules-subagents-and-more

### 2. Use progressive disclosure for skills
Each `SKILL.md` should have:
- short name and description for routing;
- concise trigger conditions;
- a short preflight;
- task steps;
- output contract;
- links to optional references loaded only when needed.

Do not place a full manual in every skill. Keep examples, schemas and long reference tables in separate files.

### 3. Search before reading
Preferred workflow:
1. `rg -n` exact terms in approved roots.
2. `rg --files` to identify candidate files.
3. Read only relevant line ranges.
4. Use Python or `jq` to summarize large structured files.
5. Return file path, line range and concise excerpt.

Never recursively dump entire drives, repositories, logs or JSONL files into the model context.

### 4. Make command output quiet and bounded
- Prefer `--quiet`, `--json`, `--limit`, `--max-count`, `--files-with-matches` where supported.
- Pipe long output through a deterministic local summarizer.
- Show failures and final summaries, not thousands of successful lines.
- Keep full logs on disk and return their path plus relevant excerpt.
- Avoid verbose debug output unless diagnosing a failure.

### 5. Use focused sessions
- Run `/context` at the start of a new Claude Code session to inspect loaded context.
- Use `/clear` when switching to an unrelated task.
- Use `/compact` when continuing the same task but earlier conversation is no longer useful; specify what must be retained.
- Use `/usage` when available to inspect usage.
- Rename sessions before clearing if they need to be found later.

Check current Claude Code version and official command availability before depending on a version-specific feature.

Source: https://claude.com/resources/articles/maximizing-the-value-of-your-claude-code-sessions

### 6. Use subagents selectively
Good candidates:
- independent repository audit;
- test failure triage;
- dependency/license review;
- research source comparison;
- isolated code review.

Return short structured summaries with file references. Do not spawn agents for trivial sequential work; parallel agents can increase total token use.

### 7. Prefer deterministic local tools over model reasoning
Use Python/SQLite/rg for:
- counting and filtering;
- exact lookup;
- parsing structured data;
- checksums and file identity;
- duplicate detection;
- schema validation;
- test execution;
- deterministic policy checks.

Use Claude for interpretation, synthesis, design trade-offs and ambiguous decisions.

### 8. Use hooks for deterministic checks
Use hooks for low-cost, repeatable actions such as:
- blocking prohibited writes;
- checking changed files;
- formatting/linting;
- recording concise status;
- preventing risky commands.

Do not make hooks print large inventories or full logs into the conversation. Keep their output short. Avoid model-based hooks for deterministic rules.

## PersonalOS context policy

### Session start
Inject only:
- active project name and root;
- current `NOW.md` summary;
- last meaningful event;
- next step and blockers;
- a small number of directly relevant lessons;
- pointers to search and architecture references.

Do not inject every project, all memories, the whole graph or the entire prompt library.

### During a task
- Retrieve only the current task's relevant evidence.
- Include source IDs, versions and line/page locators.
- Keep an evidence bundle on disk.
- Summarize after each major phase.
- Do not repeat already-known background.

### Session end
Write a compact handoff:
- objective;
- changes made;
- tests run and results;
- unresolved issues;
- exact next action;
- files and source references.

## Context budget policy

Suggested initial budgets (tune using measurements, not fixed truths):
- root instructions: aim for under 150 lines;
- SessionStart project injection: existing baseline target of 1.5k tokens;
- command output: concise summary, with full logs stored separately;
- skill descriptions: one or two sentences;
- skill body: only the procedure needed for that skill;
- context retrieval: rank and cap sources, never load the whole corpus.

## Measurement

Record:
- startup context size;
- context size before and after retrieval;
- number of files read per task;
- command output tokens/bytes;
- repeated source reads;
- number of tool calls;
- completion quality and rework;
- model/provider usage when available.

Compare before/after on the same representative tasks. Do not claim token savings without measurements.

## Anti-patterns

- Huge root `CLAUDE.md`.
- Reading every file "for context".
- Loading every skill or MCP server into every task.
- Sending full logs and raw JSONL to Claude.
- Repeating the entire specification in every prompt.
- Creating many agents for simple work.
- Installing embeddings/vector DBs before measuring FTS5.
- Asking Claude to perform exact counting, sorting or filtering that Python/SQLite can do deterministically.
- Keeping unrelated tasks in one long session.

## Acceptance criteria
- New session context is inspectable and bounded.
- Unrelated task instructions are not loaded.
- Search returns locators and concise excerpts.
- Large logs are summarized locally.
- Hooks do not flood context.
- Context retrieval selects relevant memories and evidence.
- Token/context measurements are recorded before and after optimization.


## PC-first execution rule

Before asking Claude to process a large dataset, ask whether a local deterministic tool can do it first:
- Python for parsing, batching, counting, deduplication and summaries;
- SQLite FTS5 for exact/lexical retrieval;
- ripgrep for targeted code/text search;
- local parsers for PDF/Office extraction;
- CPU/GPU local embeddings for semantic candidate generation when benchmarked;
- local OCR for scanned documents;
- local graph traversal and ranking for relationship retrieval;
- local tests/linters/formatters for code verification.

Claude should receive only a compact evidence bundle, exceptions and decisions requiring reasoning. See `31_LOCAL_PC_COMPUTE_FIRST_ARCHITECTURE.md`.

Do not assume GPU use always saves time or money. Measure CPU vs GPU throughput, VRAM/RAM pressure and output quality. A local LLM is optional and should not replace Claude on difficult reasoning unless quality is demonstrated.
