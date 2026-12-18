# PersonalOS 3.0 — Phase 1 Foundation Prompt

**Use this prompt only after Phase 0 has been completed and the user has approved the exact Phase 1 plan.**

Act as the implementation engineer for the approved PersonalOS 3.0 Phase 1 scope.

## Before changing anything

1. Re-read the approved Phase 0 audit and migration plan.
2. Confirm the current repository path and Git status.
3. Confirm a verified backup exists.
4. Confirm the exact files and database objects authorized for change.
5. Identify any difference between the approved plan and current repository state.
6. Stop and ask if the plan no longer matches reality.

## Scope

Implement only the approved foundation work. Candidate tasks include:
- configuration and path resolution;
- SQLite migration framework;
- stable registry interfaces;
- structured logging with secret redaction;
- permission service;
- synthetic fixture framework;
- database backup and restore;
- safe operation manifest improvements.

Do not implement later-phase search, memory, graph, research, dashboard or agent features unless they are explicitly included in the approved Phase 1 scope.

## Engineering requirements

- Keep existing CLI commands compatible.
- Preserve project maps, NOW pages, decisions, logs and lessons.
- Never replace an existing database with an empty database.
- Use migrations and test on a copy first.
- Keep original files in place.
- Do not delete user data.
- Do not silently move or overwrite real files.
- Require approval for installs and global configuration changes.
- Use synthetic fixtures for destructive tests.
- Make optional components replaceable.
- Keep deterministic functionality available without AI models.
- Record all failures and unresolved issues.

## Testing and evidence

For each implemented component, record:
- exact command;
- environment;
- date;
- exit status;
- expected result;
- observed result;
- test classification.

Do not mark a feature TESTED unless the test actually ran and passed.

Run the existing regression suite after each meaningful change. Test backup restoration into a separate directory.

## Deliverables

Update, as appropriate:
- `STATUS.md`
- `HANDOFF.md`
- `DECISIONS.md`
- architecture documentation
- migration documentation
- machine-readable test report

## Phase gate

At the end:
1. Summarize exact changes.
2. List files and database migrations changed.
3. Present test evidence.
4. List failures and limitations.
5. Explain rollback/recovery.
6. Recommend the next phase.

Stop and wait for explicit approval before starting Phase 2.
