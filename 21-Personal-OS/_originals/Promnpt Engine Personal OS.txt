# PERSONALOS 3.1 — Intelligent Knowledge Vault & Context Compounding System

## Mission

Upgrade the existing PersonalOS into a local-first, AI-powered personal knowledge management and context-management system.

Use the architectural concepts demonstrated in Dan Martell's video:

https://www.youtube.com/watch?v=b4d32pBa3UY

The objective is to create a system that understands:

- Who I am.
- The people I interact with.
- My research and development projects.
- Decisions I have made and their reasoning.
- Companies and institutions relevant to my work.
- Meetings, commitments and follow-up actions.
- Knowledge, frameworks and insights worth retaining.
- How different pieces of information relate to each other.

PersonalOS must become the permanent knowledge layer. Claude Code, Codex and local LLMs should be replaceable intelligence engines that access this knowledge when needed.

**CRITICAL: This is an upgrade to the existing PersonalOS, not a new independent system.**

---

# PHASE 0 — EXISTING SYSTEM AUDIT

Before modifying anything:

1. Identify the actual PersonalOS root directory.
2. Check whether C:\PersonalOS and D:\PersonalOS both exist.
3. Determine which directory contains the active installation.
4. Inspect existing:
   - Folder architecture.
   - CLAUDE.md files.
   - Memory databases.
   - SQLite databases.
   - Search and indexing systems.
   - Python virtual environments.
   - Installed packages.
   - Skills and MCP configurations.
   - Automation scripts.
   - Backup and recovery mechanisms.
5. Identify existing functionality that can be reused.
6. Identify duplicate systems and architectural conflicts.
7. Produce `Reports/knowledge_vault_audit.md`.

Do not create duplicate databases, memory engines, indexes or automation systems.

Do not modify research projects during the audit.

# PHASE 1 — KNOWLEDGE VAULT

Create or integrate the following eight directories.

## 1. People

Purpose: Maintain structured profiles of relevant people.

Each profile should support:

- Name and preferred identification.
- Organization and role.
- Relevant professional background.
- Relationship and interaction context.
- Communication preferences.
- Associated projects.
- Meeting history.
- Commitments and follow-ups.
- Verified contact information, when available.

Example:

`01_People/person_name.md`

Do not invent personal information. Track sources and confidence.

## 2. Projects

Purpose: Maintain a unified overview of every project.

Each project should contain:

- Project objective.
- Current status.
- Start date and relevant deadlines.
- Research questions or requirements.
- Methodology and architecture.
- Key decisions.
- Associated people and organizations.
- Milestones.
- Open tasks.
- Risks and blockers.
- Relevant source files.
- Latest verified progress.

Create one authoritative project index.

Projects must link to their relevant people, decisions, meetings and knowledge notes.

Do not replace original research repositories with summaries.

## 3. Decisions

Purpose: Preserve decision history and prevent repeated reasoning.

Each decision record should contain:

- Decision ID.
- Date.
- Project or context.
- Decision statement.
- Problem being addressed.
- Alternatives considered.
- Reasoning.
- Supporting evidence.
- Risks and trade-offs.
- Decision owner.
- Status: Proposed, Approved, Rejected, Superseded.
- Review date, if applicable.

Never silently change an approved decision.

If a new decision supersedes an old one, preserve both and establish a link.

## 4. Companies

Purpose: Maintain structured organizational knowledge.

Include:

- Organization name.
- Industry and activities.
- Relevant contacts.
- Research interests.
- Products and services.
- Competitors.
- Partnerships.
- Relevant publications.
- Associated projects.
- Source references.
- Last verified date.

Distinguish verified information from assumptions.

## 5. Meetings

Purpose: Convert meeting information into reusable knowledge.

Create structured Markdown meeting records.

Extract:

1. Meeting date and title.
2. Participants.
3. Main discussion points.
4. Decisions made and by whom.
5. Commitments: who promised what and by when.
6. Action items and owners.
7. Communication preferences.
8. Important insights.
9. Associated projects.
10. Follow-up requirements.

Skip unnecessary small talk.

Link meeting records to existing People, Projects and Decisions files.

Keep original transcripts separate and preserve their provenance.

## 6. Daily

Purpose: Maintain a concise daily activity record.

Create one daily Markdown file.

Record:

- Important work completed.
- Decisions made.
- Research progress.
- Meetings and interactions.
- New knowledge acquired.
- Problems encountered.
- Outstanding tasks.
- Important developments.

The daily summary should normally be three to five concise lines, with links to detailed records.

Do not copy entire conversations into daily notes.

## 7. Knowledge

Purpose: Build a reusable knowledge repository.

Organize:

- Research methodologies.
- Scientific concepts.
- Technical explanations.
- Programming solutions.
- Mathematical knowledge.
- AI frameworks.
- Academic writing principles.
- Experimental insights.
- Useful workflows.
- Reusable templates.
- Lessons learned.

Each knowledge note should include:

- Clear title.
- Explanation.
- Key insights.
- Practical applications.
- Related concepts.
- Source references.
- Creation and verification dates.

Distinguish original insights from externally sourced information.

## 8. MOCs — Maps of Content

Purpose: Connect information across the vault.

MOCs are navigational Markdown files, not duplicate copies of source documents.

Examples:

- `Research.moc.md`
- `Artificial_Intelligence.moc.md`
- `Medical_AI.moc.md`
- `Federated_Learning.moc.md`
- `PersonalOS.moc.md`
- `Academic_Career.moc.md`
- `People_and_Network.moc.md`
- `Companies_and_Institutions.moc.md`

Each MOC should link to relevant projects, people, decisions, meetings and knowledge notes.

Create MOCs when a subject becomes sufficiently complex to benefit from a consolidated index.

Do not generate unnecessary MOCs for every small topic.

# PHASE 2 — IDENTITY SYSTEM

Create or integrate three identity files.

## USER.md

Defines the user's verified working context:

- Academic background.
- Research interests.
- Long-term objectives.
- Technical capabilities.
- Available infrastructure.
- Budget constraints.
- Working preferences.
- Communication preferences.
- Important recurring requirements.

Only include relevant and verified information.

## SOUL.md

Defines the assistant's operating principles:

- Truth over agreement.
- Critical reasoning.
- Evidence-based conclusions.
- Clear separation of facts and assumptions.
- Direct communication.
- Academic rigor.
- No fabricated citations.
- No invented experimental results.
- No unsupported claims.
- Challenge weak research methodology.
- Protect confidential information.

## IDENTITY.md

Defines the PersonalOS AI assistant:

- Role: Personal knowledge and research operating assistant.
- Responsibilities: Context retrieval, organization, synthesis, research assistance and workflow execution.
- Boundaries: No unauthorized destructive changes, no fabricated facts and no unsupported claims.
- Operating modes: Research, Learning, Project Management, Development, Knowledge Management and Automation.

These files must complement the existing CLAUDE.md rather than duplicate its instructions.

# PHASE 3 — INTELLIGENT INFORMATION INGESTION

Create a unified ingestion pipeline.

Supported inputs:

- PDFs.
- DOCX and XLSX.
- Markdown and TXT.
- Images and OCR.
- Research papers.
- Meeting transcripts.
- Emails, where explicitly connected.
- Claude Code conversations.
- Codex conversations, where accessible.
- Web research.
- Project documentation.

Pipeline:

1. Detect incoming content.
2. Extract text and metadata locally.
3. Identify people, organizations and projects.
4. Identify decisions, commitments and insights.
5. Detect duplicates.
6. Identify relevant existing vault records.
7. Generate proposed Markdown notes.
8. Establish links between records.
9. Preserve source references.
10. Flag uncertain classifications for review.

Never treat simulated data, synthetic experiments or generated test fixtures as real research evidence.

Do not automatically convert every file into a permanent memory.

# PHASE 4 — KNOWLEDGE RETRIEVAL

Integrate with the existing PersonalOS search engine.

Requirements:

- Full-text search.
- Semantic search.
- Entity-based search.
- Relationship-based retrieval.
- Project-aware retrieval.
- Date-aware retrieval.
- Source-aware retrieval.

Prefer local SQLite and FTS5 where appropriate.

Reuse existing vector infrastructure if available.

Avoid installing another retrieval framework unless it provides a demonstrated improvement.

When Claude receives a question, retrieve only the relevant context.

Provide source filenames and links to the original documents.

If the vault lacks the required information, explicitly report the gap.

# PHASE 5 — DAILY KNOWLEDGE COMPOUNDING

Implement a nightly knowledge-maintenance workflow.

Review newly created and modified vault records.

Tasks:

1. Detect orphan notes.
2. Detect references to people without profiles.
3. Detect references to projects without project records.
4. Detect references to companies without company records.
5. Identify missing relationships.
6. Detect duplicate notes.
7. Suggest consolidation.
8. Update relevant MOCs.
9. Identify decisions that need review.
10. Identify unresolved commitments.
11. Flag strategically important developments.
12. Generate a morning briefing.

Important safety requirements:

- Never delete original records automatically.
- Never overwrite approved decisions silently.
- Preserve source provenance.
- Generate proposed changes first.
- Maintain backups and rollback capability.
- Require approval for destructive or materially consequential changes.

The nightly process should run locally and consume no paid API credits.

# PHASE 6 — PERSONALOS COMMANDS AND SKILLS

Integrate the following capabilities into the existing skill registry.

Suggested commands:

`/vault-status`
- Report vault health and indexing status.

`/capture`
- Capture new information into the appropriate vault locations.

`/person`
- Find or create a person profile.

`/project`
- Find or update a project record.

`/decision`
- Record a decision and its rationale.

`/meeting`
- Process meeting notes and extract structured information.

`/today`
- Generate a daily summary and identify priorities.

`/knowledge`
- Save a reusable insight or framework.

`/moc-update`
- Update relevant Maps of Content.

`/vault-search`
- Search across all knowledge records.

`/vault-sleep`
- Run the nightly knowledge-compounding workflow.

`/morning-brief`
- Generate a concise summary of important developments.

Commands must reuse existing functionality wherever possible.

# PHASE 7 — LOCAL-FIRST OPTIMIZATION

Use PC resources before model tokens.

Priorities:

- Local document extraction.
- Local OCR.
- Local embedding generation.
- Local indexing.
- Local duplicate detection.
- Local caching.
- Local database operations.
- Local knowledge synthesis where model quality is sufficient.

Use existing installed tools and local models.

Do not introduce mandatory cloud services.

Do not require paid APIs.

Do not run heavy services continuously unless needed.

# PHASE 8 — TESTING AND QUALITY CONTROL

Create tests for:

- Folder integrity.
- Markdown generation.
- Entity extraction.
- Cross-link generation.
- Duplicate detection.
- Search relevance.
- Source attribution.
- Decision preservation.
- Daily note generation.
- MOC updates.
- Backup and restoration.
- Retrieval accuracy.
- Privacy protection.
- Synthetic-data isolation.

Test against representative existing PersonalOS files without modifying original research data.

Measure:

- Search precision and recall.
- Retrieval latency.
- Duplicate detection accuracy.
- Entity-linking accuracy.
- Token consumption.
- Local CPU and RAM usage.
- Database size.
- Processing time.

Do not claim performance improvements without measured results.

# PHASE 9 — DOCUMENTATION

Create:

- `README_KNOWLEDGE_VAULT.md`
- `Reports/knowledge_vault_architecture.md`
- `Reports/knowledge_vault_implementation.md`
- `Reports/knowledge_vault_test_results.md`
- `Reports/knowledge_vault_maintenance.md`

Document installation, usage, backups, recovery and maintenance.

# FINAL ACCEPTANCE CRITERIA

The implementation is complete only when:

1. The eight vault areas work.
2. Identity files are integrated.
3. Existing PersonalOS memory and search systems are reused.
4. New information can be captured and classified.
5. Projects, people and decisions are cross-linked.
6. Meetings can generate structured records.
7. Daily notes can be generated.
8. MOCs can be updated.
9. Nightly maintenance works with approval safeguards.
10. Retrieval returns relevant source-backed information.
11. All tests pass or failures are explicitly documented.
12. Backup and restoration are verified.

Do not stop after creating folders and Markdown templates.

Build the working system, test it, document it and provide a detailed implementation report.

Work exclusively within the verified PersonalOS root. Preserve all existing research data, project repositories, source code and user configurations.