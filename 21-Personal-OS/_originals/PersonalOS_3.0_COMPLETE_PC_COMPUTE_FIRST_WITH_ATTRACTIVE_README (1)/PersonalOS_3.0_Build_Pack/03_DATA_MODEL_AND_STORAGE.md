# PersonalOS 3.0 — Data Model and Storage

## 1. Source-of-truth rules

| Information | Authority |
|---|---|
| Original document content | Original file |
| Project status narrative | Project `NOW.md` |
| Existing decisions | Existing canonical decision file or record, selected during audit |
| Lessons | Existing canonical lessons store |
| Structured memory | Canonical memory records |
| File locations and versions | SQLite registry |
| Search indexes | Derived and rebuildable |
| Dashboard | Derived view |
| Agent context | Generated on demand |
| Generated artifact | Output file plus artifact lineage record |

Do not allow the same logical record to be edited independently in Markdown and SQLite. If Markdown remains authoritative, SQLite is a searchable projection. If SQLite becomes authoritative for a record type, Markdown exports must be generated views.

## 2. Identity model

Keep these identities distinct:

- `asset_id`: logical item, such as a document or image.
- `location_id`: a particular path or storage location.
- `version_id`: a specific content version.
- `chunk_id`: an extracted section or passage.
- `project_id`: registered project.
- `memory_id`: structured memory record.
- `relation_id`: typed relationship.
- `task_id` / `job_id`: execution identity.

Identical bytes at two paths do not automatically mean the files are the same logical asset. Preserve all locations. Use SHA-256 for content fingerprinting and record filesystem identity where available. Detect moves conservatively; ambiguous matches require review.

## 3. Suggested SQLite tables

Start with only the tables needed for the first approved phase. The following is a target inventory, not a mandate to create all tables immediately.

| Table | Responsibility |
|---|---|
| `assets` | Logical asset metadata |
| `locations` | Paths, volume identity and availability |
| `versions` | Content hash, size, timestamps and extraction version |
| `chunks` | Document sections and source locators |
| `projects` | Project registry |
| `memories` | Structured memory records |
| `decisions` | Decisions and supersession links |
| `lessons` | Reusable problem/fix records |
| `relations` | Typed graph edges |
| `conversations` | Authorized imported conversation metadata |
| `messages` | Message IDs, speakers, timestamps and source links |
| `artifacts` | Generated outputs and input lineage |
| `prompts` | Prompt library metadata |
| `skills` | Skill registry, version and provenance |
| `tasks` | User and workflow tasks |
| `jobs` | Persistent background processing |
| `operations` | File-operation plans and manifests |
| `approvals` | Explicit approval records |
| `audit_events` | Minimal redacted audit trail |
| `index_generations` | Search-index build state |

## 4. Schema rules

- Use migrations for every schema change.
- Enable and test foreign keys.
- Use transactions for multi-record updates.
- Add unique constraints for stable external identifiers.
- Index real query paths, not imagined ones.
- Store extraction, tokenizer and model versions.
- Keep derived indexes rebuildable.
- Avoid storing unnecessary private content in logs.
- Use parameterized SQL.
- Handle database locks and interrupted jobs.
- Test backup and restore against the actual SQLite journal mode.

## 5. Versioning and incremental indexing

Recommended pipeline:

1. Discover a file only under an approved root.
2. Read inexpensive metadata.
3. Compute or verify content hash for new/changed files.
4. Register location and version.
5. Extract content using a versioned adapter.
6. Create structure-aware chunks and locators.
7. Update FTS indexes transactionally.
8. Queue optional OCR or embedding work.
9. Record index generation and extraction status.

Size and modification time are useful change hints but are not cryptographic identity. Reconcile critical files with hashes. Detect files changing during reads and retry.

## 6. File and document locators

Preserve precise locators where available:
- PDF page number;
- DOCX heading and paragraph;
- XLSX sheet and cell range;
- PPTX slide;
- ZIP member path;
- Markdown heading and line range;
- conversation message ID.

Search results should return a real path or archive-member locator, the source version, availability status and a snippet.

## 7. Migration and compatibility

- Back up before schema changes.
- Create a migration inventory from the actual database.
- Never replace an existing database with a newly created empty one.
- Test migrations on a copy.
- Keep a rollback or restore path.
- Preserve project slugs and stable references.
- Rebuild derived indexes only after the canonical data is safe.
