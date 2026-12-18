---
name: personalos-skill-audit
description: "Inventory, validate, deduplicate and improve the available PersonalOS skills; use when adding skills, upgrading Claude Code or reviewing routing quality."
---

# PersonalOS Skill Audit

## Procedure
1. Discover skill folders in approved project and user skill roots.
2. Parse each SKILL.md frontmatter and validate required name/description fields.
3. Check folder/name consistency, kebab-case, duplicate names and trigger overlap.
4. Classify each skill by domain, risk, dependencies and maturity.
5. Check for oversized always-loaded instructions, redundant procedures and unbounded tool behavior.
6. Identify missing capabilities from actual user workflows.
7. Recommend keep, improve, merge, deprecate or add; never delete automatically.
8. Test representative trigger examples and report false positives/negatives.

## Output
Catalog; validation errors; duplicates; gaps; routing tests; prioritized recommendations.

## Boundaries
Do not install third-party skills or overwrite/delete existing skills without approval.
