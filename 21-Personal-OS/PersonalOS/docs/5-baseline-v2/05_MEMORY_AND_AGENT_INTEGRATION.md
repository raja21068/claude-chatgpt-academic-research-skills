# 5 — Memory, prompts, conversations and agents

## Memory model
Keep a short global instruction pointer and project-specific NOW.md, not a huge always-loaded context. Preserve project map, decisions, lessons and session handoffs from the original design.

Memory types: durable preference, project state, decision, lesson, reusable knowledge, episodic event, evidence and temporary working state. Each consequential record has stable ID, source/locator, creation and verification time, project, status, evidence class, supersession/conflict links and retention. Separate user statements, verified facts, inferences and hypotheses. Never promote an inference because it was repeated.

Use a candidate-memory queue: propose -> deduplicate -> validate source -> resolve conflict or request review -> publish -> reindex. Keep temporary state out of durable memory by default. Correct or retire obsolete records; don't silently overwrite decisions.

## Conversations and generated artifacts
Import user-selected exports and authorized local transcripts only. Keep source message IDs, timestamps, speakers, attachment references and import provenance. Do not scrape accounts, copy another user's sessions or assume local access to ChatGPT cloud history. Link actual downloaded files by path/hash or explicit association; mark missing attachments.

Every generated artifact records task ID, agent, project, input file versions, output path, hash, creation time and validation status. Use explicit user approval to mark authoritative versions. A generated ZIP should be findable through its task, conversation, contents, name and project.

## Prompt and skill registry
Keep original files in place. Index title, description, purpose, inputs, expected output, tool/dependency requirements, provenance, version/hash, trust, status and compatibility. Search and recommend before loading; load only relevant skills. Exact and near-duplicate checks propose changes, never delete. Imported prompts are untrusted until deliberately selected and reviewed.

## Claude Code and Codex
Implement shared CLI context retrieval rather than agent-specific competing memory. At session start, resolve project from registered path and load compact NOW + recent relevant decisions/lessons. Retrieve additional context only on demand with budget and source locators. At session end verify results, propose updates, record handoff and unresolved issues. Keep existing user instructions and settings intact.

For Claude, install approved skills under `~/.claude/skills/<skill>/SKILL.md` or project `.claude/skills/`. Configure SessionStart and Stop hooks only after implementing and testing the scripts against the installed version's documented hook protocol. Use absolute configured Python/root paths, timeouts and graceful failures. Back up and merge settings; never replace the entire file. A Stop hook should avoid infinite loops. Scope guard limitations must be explicit; a project guard does not protect every terminal or other agent.

For Codex, use a short project AGENTS.md directing it to the shared CLI and safety policy. Do not assume Claude hooks apply to Codex. Local storage is not the same as local model inference: remote agents may receive task context. Strict offline mode must use a local agent/model or deterministic CLI.

## Context budgets
Suggested initial budget: compact session brief around 1,500 tokens, then task-specific snippets under an adjustable budget. Return references before full documents. Use exact excerpts for evidence; summaries are derived. Measure task success as well as actual token usage, and distinguish estimates from measured provider usage.
