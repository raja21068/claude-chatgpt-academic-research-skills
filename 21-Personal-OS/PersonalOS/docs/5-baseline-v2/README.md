# PersonalOS — Fresh Start for Windows
Version 2.0 starter specification | 26 November 2026

PersonalOS is a local-first personal information manager: find files, organize your PC, resume projects, search prompts and imported conversations, and connect evidence to memories. This is a clean setup kit for a new user, not a copy of another person's installation.

## Start here
1. Read [01_SOFTWARE_SETUP.md](01_SOFTWARE_SETUP.md) and install only the core prerequisites.
2. Extract this package into a new folder, e.g. `C:\PersonalOS-Starter`. Choose a separate, writable PersonalOS root, e.g. `D:\PersonalOS` or `$HOME\PersonalOS`.
3. Open Claude Code in the chosen root. Ask it to read `02_MASTER_BUILD_PROMPT.md` from this kit and start Phase 0 only. No existing personal data is needed.
4. Review the proposed scope and file-organization rules. Approve each phase separately.
5. Follow `06_ACCEPTANCE_TESTS.md`. Use `07_DAILY_USE.md` after the commands are implemented and tested.

## Contents
| File | Purpose |
|---|---|
| 01_SOFTWARE_SETUP.md | Core and optional software, setup checks |
| 02_MASTER_BUILD_PROMPT.md | Main Claude Code implementation instruction |
| 03_ARCHITECTURE_AND_SEARCH.md | Data model, indexing, query routing, performance |
| 04_FILE_MANAGEMENT_AND_PRIVACY.md | Desktop/Downloads, safe moves, recovery |
| 05_MEMORY_AND_AGENT_INTEGRATION.md | Memory, conversations, artifacts, hooks |
| 06_ACCEPTANCE_TESTS.md | Release gates and retrieval benchmarks |
| 07_DAILY_USE.md | Practical user workflows and troubleshooting |
| 08_SKILLS_GUIDE.md | Skill installation and trust policy |
| 09_SOURCE_AND_LIMITATIONS.md | Original design versus proposed extensions |
| skills/ | Original, portable Markdown skill instructions |
| templates/ | Blank configuration, project and memory templates |

## What this package is and is not
This is a build specification and reusable skills package. It does not include a finished application, installed dependencies, real indexes, or tested Windows binaries. The implementation agent must create and verify those on the new user's PC. Skills do not automatically install or authorize tools.

All storage, extraction, indexing and retrieval must remain local. Claude Code itself normally communicates with its model provider; using it is not equivalent to fully offline processing. A strict offline user must use local tools/models instead and may still use these specifications. Never send private file contents to a remote agent without explicit permission.

Do not copy someone else's PersonalOS database, project history, account settings, API keys or chat transcripts.
