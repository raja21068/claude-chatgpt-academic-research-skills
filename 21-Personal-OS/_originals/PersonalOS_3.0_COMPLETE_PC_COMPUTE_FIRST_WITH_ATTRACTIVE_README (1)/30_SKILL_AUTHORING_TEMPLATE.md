# PersonalOS 3.0 — Standard Skill Authoring Template

Use this template when creating a new skill. Keep the `SKILL.md` body focused; move long schemas, examples and reference material into linked files that are loaded only when needed.

```yaml
---
name: example-skill
description: "What this skill does and when to use it. Include concrete user intents."
---
```

## Purpose
One coherent outcome.

## Preflight
- Locate canonical PersonalOS root.
- Read only relevant profile/project/context summary.
- Verify required commands and integrations exist and are tested.
- Check permissions and operating mode.

## Inputs
List required and optional inputs. State how to handle ambiguity.

## Procedure
Numbered, bounded steps. Prefer deterministic local tools for exact operations.

## Output contract
Specify required sections, artifacts, source locators and status.

## Validation
Define what must be checked before claiming success.

## Safety and boundaries
List approval gates, prohibited actions and safe fallback behavior.

## Token efficiency
Use progressive disclosure, targeted retrieval, bounded output and no redundant context.

## Maintenance
Record owner, version, last reviewed date and change summary in catalog metadata or adjacent changelog.
