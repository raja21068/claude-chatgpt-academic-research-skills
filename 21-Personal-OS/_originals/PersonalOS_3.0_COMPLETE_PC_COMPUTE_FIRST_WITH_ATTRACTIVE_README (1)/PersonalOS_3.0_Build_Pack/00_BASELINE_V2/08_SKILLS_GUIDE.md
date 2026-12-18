# 8 — Skills guide

The `skills/` folders contain newly authored portable SKILL.md instructions. They are templates, not executable implementations. Each skill must check whether the required PersonalOS command is implemented and tested; if not, report the limitation or perform an approved read-only fallback.

Core: personalos-search, personalos-file-organize, personalos-projects, personalos-handoff, personalos-memory, personalos-prompts, personalos-artifacts, personalos-maintenance.
Optional: document-compare, reproducibility-check, personalos-web-extract.

After reviewing each file, copy selected folders into a project's `.claude/skills/` or user `~/.claude/skills/`. Prefer project-scoped installation first. Example PowerShell from the starter directory:
```powershell
$dest = Join-Path $HOME ".claude\skills"
New-Item -ItemType Directory -Force $dest
# Inspect existing destination before copying. Do not overwrite an existing skill.
Copy-Item -LiteralPath ".\skills\personalos-search" -Destination $dest -Recurse
```
Only copy if the destination skill does not exist. Verify installed Claude Code skill conventions and restart/reload if needed. For Codex, adapt instructions to its supported skill conventions or use AGENTS.md plus the CLI; do not blindly copy hooks.

Optional third-party skills: MarkItDown, Playwright, citation management, diagram tools, research-writing workflows. Obtain them from original trusted sources, inspect license, pin version/commit, inspect scripts, dependencies, network access and write permissions, run in restricted fixtures. Installing a skill is not permission to run arbitrary commands. Proprietary document skills from another account are not redistributed here.
