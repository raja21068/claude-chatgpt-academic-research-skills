---
name: personalos-onboard
description: "Set up or update the canonical PersonalOS profile and workspace configuration; use when first initializing PersonalOS, changing core preferences, or reviewing onboarding completeness."
---

# PersonalOS Onboarding

## Goal
Create or update the single canonical profile and verify the workspace without creating duplicate sources of truth.

## Procedure
1. Locate the configured PersonalOS root and inspect existing profile/configuration files.
2. Read the current profile and setup guide before asking questions; do not ask for information already present.
3. Check required paths, permissions, CLI version and configuration validity using read-only checks.
4. Present missing or conflicting profile fields only.
5. Draft changes and show exact files/fields to be changed.
6. Obtain approval before writing profile/configuration or changing roots.
7. Validate the saved configuration and record setup status.

## Output
- Existing setup detected
- Missing or conflicting fields
- Proposed changes
- Validation results
- Next setup step

## Boundaries
Do not create a second profile, scan unapproved folders, install software, change global Claude settings or enable remote connectors without approval.
