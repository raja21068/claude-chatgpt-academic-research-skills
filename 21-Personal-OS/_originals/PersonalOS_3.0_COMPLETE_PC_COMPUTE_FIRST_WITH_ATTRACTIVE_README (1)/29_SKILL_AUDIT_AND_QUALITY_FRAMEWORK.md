# PersonalOS 3.0 — Skill Audit and Quality Framework

## Purpose
Keep the skill library useful, safe, discoverable and token-efficient. Audit before adding new skills or installing third-party packs.

## Inventory checks
- Discover project and user skill roots separately.
- Record skill name, path, version, owner/source, description, dependencies and last review.
- Detect duplicate names and overlapping triggers.
- Compare each skill with real user workflows and existing PersonalOS commands.
- Preserve original skills and their provenance.

## Structural validation
For each skill:
- `SKILL.md` exists with exact case.
- YAML frontmatter parses.
- `name` matches the folder and uses lowercase kebab-case.
- `description` is concise, non-empty and explains what/when.
- Instructions are actionable and scoped.
- References/scripts are linked and used.
- No secrets or personal data are embedded.
- No unsupported assumptions about commands, APIs or tools.

## Quality review
Score each dimension 0–2:
1. Discoverability: clear trigger, low ambiguity.
2. Scope: one coherent outcome.
3. Inputs: required context is explicit.
4. Procedure: steps are deterministic where possible.
5. Output: result contract is clear.
6. Safety: permissions and approvals are explicit.
7. Provenance: sources and versions are retained.
8. Efficiency: progressive disclosure and bounded outputs.
9. Validation: success criteria and failure behavior exist.
10. Maintenance: owner/version/review metadata exists.

Interpretation:
- 17–20: strong;
- 13–16: usable with improvements;
- 9–12: redesign;
- 0–8: quarantine from activation pending review.

## Trigger testing
Create representative prompts for each skill:
- positive examples that should trigger;
- negative examples that should not;
- ambiguous examples where router should ask or choose a safer path.

Measure correct routing, missed routing, unnecessary activation and overlap.

## Third-party skill security review
Before adding an external skill:
1. Identify original repository and maintainer.
2. Check license and redistribution rights.
3. Pin a release or commit.
4. Inspect all scripts and dependency declarations.
5. Identify network access, shell commands and write paths.
6. Run in a synthetic restricted fixture.
7. Record provenance and risk.
8. Obtain approval before installation or activation.

## Lifecycle
Use statuses: `proposed`, `reviewed`, `approved`, `installed`, `tested`, `deprecated`, `quarantined`.
Never mark installed/tested from the existence of a Markdown file alone.

## Audit output
Produce:
- inventory;
- structural errors;
- duplicates/overlaps;
- missing skills;
- security findings;
- token/context issues;
- recommended keep/improve/merge/deprecate/add actions;
- exact approval requirements.

Do not delete or overwrite skills automatically.
