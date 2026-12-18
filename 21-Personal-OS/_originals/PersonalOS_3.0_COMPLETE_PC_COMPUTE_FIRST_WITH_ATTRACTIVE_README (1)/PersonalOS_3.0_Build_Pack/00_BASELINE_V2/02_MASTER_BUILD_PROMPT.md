# 2 — Master prompt for the implementation agent

Act as a senior local-search engineer, Windows file-management engineer and software architect. Build a fresh PersonalOS installation for this user. Read the entire starter kit first. The goal is a reliable, natural-language-accessible local library, not merely folders of Markdown or an AI chatbot.

## Constraints
Use one canonical registry and one public retrieval interface. Preserve originals in place. Index only user-approved roots, with exclusions and explicit handling of personal/sensitive content. No paid search APIs, hosted storage, remote embeddings, telemetry, or automatic external uploads. For strictly offline use, use a local model or deterministic routing; do not send retrieved content to Claude or Codex. Never silently delete, rename, move, overwrite, install software, change global hooks, or schedule jobs. Do not treat AI output or a filename saying FINAL as verified. Use small, testable changes. Never claim a component works without recorded test evidence.

## Phase 0 — Read-only discovery
Detect OS, filesystem, disk capacity, Python, Git, FTS5, existing tools, and user-approved roots. Resolve actual Windows known-folder paths; account for redirected Desktop/Documents/Downloads, OneDrive placeholders and external drives. Do not hydrate cloud files or scan sensitive directories automatically. Inventory counts, sizes and extensions. Ask user to approve roots, exclusions, index budget, backup location and project list. If an existing PersonalOS is found, audit and preserve it; no replacement.

## Phase 1 — Foundation and safety
Create registry, config, migration scripts, logs, local Git and a test fixture area. Implement allowlisted file operations, dry-run plans, manifest, hash verification and undo. Block destructive or out-of-scope operations. Backup and restore the registry using SQLite's backup API; test on fixtures. Do not enable real file moves yet.

## Phase 2 — Universal library
Implement fast filename/path lookup and incremental discovery, stable IDs for file locations and content versions, file metadata, exact hash duplicate groups, missing/offline status. Preserve existing source paths. Record archive members safely without extracting all of them. Build extraction adapters for TXT, MD, PDF, DOCX, XLSX, PPTX, JSON, CSV and ZIP; unsupported/encrypted/scanned formats must be visible as such. Store page/section/cell/member locators. Use a bounded, persistent job queue; resume after interruptions. Add FTS5 token-based BM25 and trigram search with separate purposes.

## Phase 3 — Search experience
Build a deterministic query router for exact files, fuzzy filenames, document contents, latest versions, dates, projects, conversations, images and related items. Provide metadata filters and a direct-ID retrieval path. Return actual paths or archive-member locators, snippets, match rationale, source provenance, version status and availability. Verify the path and version before opening/exporting. Add progressive fallback: exact -> lexical/fuzzy -> optional semantic -> graph expansion -> explicit uncertainty. Never invent a match.

## Phase 4 — Memory and artifact registry
Create project_map, compact NOW pages, decisions, lessons, logs and a searchable prompt/skill registry. Import only authorized local conversation exports and transcripts, preserving message IDs and attachment mappings. Record generated artifacts with task ID and input versions. Link decisions to evidence and supersession. Implement a compact context command and optional hooks; never ingest private chat history by default.

## Phase 5 — Desktop and Downloads intelligence
Scan one approved root at a time. Classify loose files using metadata and content, present virtual collections first, propose moves with reasons and confidence, exclude active repositories, referenced files and unsafe paths. Show exact byte-identical groups separately from near duplicates. Enable execution only after a successful dry run, explicit user approval of the exact plan, and undo testing. Use review/quarantine rather than deletion.

## Phase 6 — Optional semantic and image search
Benchmark the existing lexical engine first. Add small local text embeddings and exact cosine search. Add HNSW only when latency/memory measurements warrant it; preserve a lexical fallback. Fuse ranked lists with RRF; use hard filters before retrieval and do not demote exact identifier hits. Add caption/OCR search for scientific figures and optional CLIP vectors; link figures to source pages and captions. Use local reranking only if measured benefits justify it.

## Phase 7 — Integration and operations
Expose one CLI/API for Claude Code, Codex, local UI or offline clients. Add a local dashboard only after CLI behavior is verified. Optional bounded file watcher and scheduled reconciliation require approval; no unnecessary daemon. Add safe backup, restore, diagnostics, task history and measured token budgets.

## Deliverables and gates
At every phase maintain STATUS.md (PROPOSED / IMPLEMENTED / TESTED / FAILED), HANDOFF.md, DECISIONS.md and a machine-readable test report. Record commands, outputs, date, environment, failures and unresolved limitations. Stop at the end of each phase for approval. Use the acceptance tests in this kit. No source files from another person's installation should be copied. Build with synthetic fixtures before operating on real files.

Begin with Phase 0 only. Produce a scope report, dependency plan and prioritized implementation plan. Do not scan unapproved roots or modify existing user files.
