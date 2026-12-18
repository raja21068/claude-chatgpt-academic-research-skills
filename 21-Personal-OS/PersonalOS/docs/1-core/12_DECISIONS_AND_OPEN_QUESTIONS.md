# PersonalOS 3.0 — Decisions and Open Questions

This file tracks decisions that must be confirmed during Phase 0 and implementation. Do not silently assume answers.

## A. Product and operating mode

| Question | Initial recommendation | Status |
|---|---|---|
| Windows-first? | Yes | User-selected |
| Local-first storage? | Yes | User-selected |
| Remote AI allowed? | Optional, explicit Hybrid mode | To confirm |
| Strict offline mode required? | Support as a mode | To confirm |
| Dashboard required in first milestone? | No; stabilize CLI first | Proposed |

## B. Data and storage

| Question | Initial recommendation | Status |
|---|---|---|
| Canonical registry | Existing SQLite if fit; migrate only if needed | Audit |
| Project NOW pages | Preserve | Required |
| Decisions and lessons | Preserve existing canonical representation | Audit |
| Search indexes | Derived and rebuildable | Proposed |
| Conversation imports | Explicit user-selected exports only | Required |
| Backups | User-approved local/external target | To confirm |

## C. Search and AI

| Question | Initial recommendation | Status |
|---|---|---|
| FTS5 token + trigram | Keep/use where supported | Audit |
| Embeddings | Optional local embeddings | Proposed |
| HNSW | Only after benchmark | Deferred |
| OCR | Optional, resource-limited | Proposed |
| Visual search | Later phase | Deferred |
| Remote reranking | Not by default | Deferred |

## D. Automation

| Question | Initial recommendation | Status |
|---|---|---|
| Always-on daemon | No | Proposed |
| Scheduled jobs | Approval required | Required |
| Autonomous file moves | No; exact plan approval | Required |
| Agent coordination | Start with skills and bounded workflows | Proposed |
| Proactive recommendations | Yes, non-destructive | User vision |

## E. Security

| Question | Initial recommendation | Status |
|---|---|---|
| Default scan scope | Deny-by-default; approved roots only | Required |
| Sensitive data | Exclude by default | Required |
| External uploads | Explicit approval | Required |
| Global hooks | Back up and merge only after approval | Required |
| File deletion | Never automate | Required |

## F. Phase 0 outputs to fill in

- Existing repository path:
- Current Git branch/status:
- Python version:
- SQLite version and FTS5 availability:
- Current database path/schema:
- Current CLI commands:
- Current test results:
- Current search benchmark:
- Approved roots:
- Excluded roots:
- Backup destination:
- Existing hook configuration:
- Existing skills:
- Existing unresolved failures:

## G. Decision log format

For each decision, record:
- ID;
- date;
- question;
- options considered;
- chosen option;
- rationale;
- risks;
- evidence;
- approval status;
- supersedes/related decision.

Do not mark a decision approved unless the user explicitly approves it.
