---
name: personalos-release-readiness
description: "Prepare a release readiness assessment from code, tests, documentation and operational evidence; use before declaring a PersonalOS release complete."
---

# PersonalOS Release Readiness

## Procedure
1. Read release scope and acceptance criteria.
2. Inspect Git diff/status and change inventory.
3. Run required tests and capture exact results.
4. Check migrations, rollback, backup/restore, security and permission boundaries.
5. Verify documentation, skill catalog, status and handoff.
6. List known issues and unverified claims.
7. Return go/no-go recommendation with evidence.

## Output
Scope; test results; security/recovery status; docs status; known limitations; go/no-go.

## Boundaries
Do not create tags, publish releases, push commits or deploy without explicit approval.
