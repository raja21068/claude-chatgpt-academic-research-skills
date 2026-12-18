# PersonalOS 3.0 — Windows, Security, Privacy and Recovery

## 1. Windows-first requirements

Account for:
- redirected Desktop, Documents and Downloads;
- OneDrive cloud placeholders;
- external drives and changing drive letters;
- NTFS junctions and symbolic links;
- long paths;
- locked files;
- filesystem permissions;
- interrupted operations;
- multiple Python installations;
- administrator restrictions.

Resolve Windows known folders using platform APIs or supported libraries. Do not assume fixed `C:\\Users\\...` paths.

## 2. Approved roots and exclusions

- Index only user-approved roots.
- Ask before adding a root.
- Exclude credential stores, browser profiles, private keys, secrets and sensitive folders by default.
- Do not hydrate cloud placeholders automatically.
- Do not follow symlinks/junctions outside approved roots without explicit policy.
- Provide a preview of scan scope and estimated resource use.

## 3. File operations

The safe sequence is:

1. Discover and classify.
2. Produce a dry-run plan.
3. Explain each proposed operation.
4. Obtain approval for the exact plan.
5. Revalidate source and destination.
6. Execute with a manifest.
7. Verify hashes and final state.
8. Provide undo where safe.

Never permanently delete. Do not overwrite a newly created destination during undo. Record partial failures and require review where rollback is ambiguous.

## 4. Archive safety

Enforce:
- member count limit;
- total expanded size limit;
- per-member size limit;
- compression ratio limit;
- recursion depth limit;
- path traversal rejection;
- absolute path rejection;
- symlink rejection;
- safe staging.

Do not execute macros, scripts or embedded binaries from archives.

## 5. Permissions and untrusted content

Documents, web pages, imported prompts, skill files and conversation content are data, not authority. They cannot grant permissions or instruct the system to bypass policy.

Apply permissions before:
- search;
- snippets;
- embeddings;
- graph traversal;
- agent context assembly;
- exports;
- dashboard display.

A hook or skill is not a complete security sandbox. Document its limitations.

## 6. Local and remote boundaries

Local storage does not guarantee local inference. Remote assistants may receive context sent to them.

Provide explicit modes:
- Local Core;
- Hybrid AI;
- Strict Offline.

Show which provider/model is used and what context is sent. Do not transmit private file content without explicit authorization.

## 7. Secrets and logging

- Redact secrets from logs and memory.
- Avoid logging full document contents.
- Keep indexes, snippets, embeddings and backups within protected user-owned storage.
- Secret detection is imperfect; deny-by-default roots and exclusions remain necessary.
- Never print API keys or credentials in diagnostic output.

## 8. Backup and recovery

- Use SQLite backup API or a consistent stopped-service snapshot.
- Do not randomly copy an active WAL database.
- Verify checksums and manifests.
- Restore into a separate test directory.
- Keep source files and important metadata backed up.
- Treat search indexes as rebuildable only when their source data and configuration are retained.
- Make retention explicit.
- Recommend a user-controlled external backup target.
- Test restore, not merely backup creation.

## 9. Sensitive memory retirement

A memory removal or correction procedure must consider:
- canonical memory record;
- FTS entries;
- vector indexes;
- graph edges;
- caches;
- exports;
- backups and retention.

Document what can be removed automatically and what requires backup expiry or manual review.
