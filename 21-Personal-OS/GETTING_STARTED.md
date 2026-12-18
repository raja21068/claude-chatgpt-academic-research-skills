# Getting started: install everything, step by step (Windows)

For a new user starting from nothing. Do the steps in order and stop at any step you do not need. Nothing here deletes files. Install from official sources only, and never give an AI agent administrator rights.

> Package names below come from `PersonalOS/docs/5-baseline-v2/01_SOFTWARE_SETUP.md`. Run `winget search` first and check the publisher before you install.

## 0. What you are building

A folder on your PC (your "vault") plus a few local tools. The tools read, search and clean your files on your PC. Claude then gets only the small part it needs. That saves tokens and keeps your files at home.

## 1. Core software (required)

Open PowerShell and run one line at a time:

```powershell
winget install --id Python.Python.3.12 --exact
winget install --id Git.Git --exact
winget install --id BurntSushi.ripgrep.MSVC --exact
```

Then install Claude Code from the official guide (https://code.claude.com/docs/en/setup) and sign in yourself. Optional: PowerShell 7, VS Code, Node.js LTS (only for browser tools).

Check it worked (close and reopen PowerShell first):

```powershell
py -3.12 --version
git --version
rg --version
```

## 2. Create your PersonalOS folder

```powershell
$root = Join-Path $HOME "PersonalOS"
New-Item -ItemType Directory -Force $root
Set-Location $root
git init
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade pip
```

Test that search will work (this must print `FTS5 OK`):

```powershell
.\.venv\Scripts\python.exe -c "import sqlite3; c=sqlite3.connect(':memory:'); c.execute('CREATE VIRTUAL TABLE t USING fts5(text)'); print(sqlite3.sqlite_version, 'FTS5 OK')"
```

Use the full `.venv\Scripts\python.exe` path for scripts. If pip fails with an SSL error, fix the cause or use a trusted mirror. Never turn off SSL checks.

## 3. Read Office files and PDFs locally

```powershell
.\.venv\Scripts\python.exe -m pip install pypdf python-docx openpyxl python-pptx Pillow
```

These read PDF, Word, Excel and PowerPoint on your PC, so you do not paste whole documents into Claude.

## 4. OCR: read scanned pages and images (optional)

Needed only for scans and photos of text.

1. Install Tesseract OCR from its official project (a Windows installer). Pick the language packs you need.
2. Add its folder to your PATH, then check `tesseract --version`.
3. Install the Python wrapper:

```powershell
.\.venv\Scripts\python.exe -m pip install pytesseract
```

## 5. Optional tools: add one at a time, only when you need it

| Need | Install |
|---|---|
| Convert Office to text or Markdown | LibreOffice, Pandoc, MarkItDown |
| PDF figure crops | PyMuPDF (check its licence first) |
| Search by meaning | sentence-transformers and numpy with a small local model |
| Local model for small jobs | Ollama or LM Studio (after you check your hardware) |
| Fast file name search | Everything (voidtools) |
| Citations and writing | Zotero, MiKTeX or TeX Live |
| Web pages built by JavaScript | Playwright and Chromium (needs your OK to use the network) |

Check your hardware first with `PersonalOS/docs/3-setup/32_PC_HARDWARE_AUDIT_AND_BENCHMARK.md`. Install after that, not before.

## 6. Set up memory (the vault)

Create eight folders inside your PersonalOS folder. Rename them to fit your work:

```text
vault/
  01_People   02_Projects   03_Decisions   04_Companies
  05_Meetings 06_Daily      07_Knowledge   08_MOCs
```

Then:
1. Copy `PersonalOS/templates/NOW.md` into each project folder. It holds: last done, next step, blockers, decisions.
2. Use `PersonalOS/templates/MEMORY_RECORD.md` for any fact you want kept. **Every fact needs a source.**
3. Copy `PersonalOS/templates/HANDOFF.md` and `PersonalOS/templates/STATUS.md` for end-of-session notes.
4. Add a short pointer to your global Claude instructions (`~/.claude/CLAUDE.md`): where PersonalOS lives and "never delete, move to a quarantine folder".
5. Keep a daily note in `06_Daily`: what you did, what is next.

Never overwrite an old record. Add a new one that links to it.

## 7. Add Claude skills

Open Claude Code in your PersonalOS folder. Give it `PersonalOS/prompts/build/09_PHASE_0_AUDIT_PROMPT.md` first (it only reads). Read a skill in `PersonalOS/skills/` before copying it into your Claude skills folder. Start with `personalos-onboard`, `personalos-memory` and `personalos-handoff`.

## 8. Use it from your phone (optional)

Dispatch is a Claude Cowork feature: you message Claude from your phone and your computer does the work. Your PC must be awake with Claude Desktop open. Follow the official guide: https://support.claude.com/en/articles/13947068-assign-tasks-to-claude-from-anywhere. Availability may be limited. Schedules are set up on the desktop, not from the phone.

## 9. Schedules (optional, off by default)

Use Windows Task Scheduler for a morning brief, a nightly review or a backup. Jobs should only read, summarise and propose. Switch one on yourself, after you have run it by hand and read the result.

## 10. Is it working? Quick check

- [ ] `py`, `git` and `rg` print versions
- [ ] The FTS5 test prints `FTS5 OK`
- [ ] You can extract text from one PDF and one Word file
- [ ] The vault folders exist and one project has a `NOW.md`
- [ ] A new Claude session in that project can tell you the next step

## Safety rules

- Nothing is deleted, uploaded or installed without your approval.
- Move unwanted files to a quarantine folder, with a list of what moved.
- Do not run commands from an AI or a skill that you have not read.
- Back up the vault. Indexes can be rebuilt from your original files.

## Honest status

This package is a design and build blueprint, not a one-click app. Audit what you have, build in phases and test each feature on your own PC before you call it done.

## Where to go next

`README.md` (overview) · `PersonalOS/docs/1-core/README_FIRST.md` · `PersonalOS/docs/5-baseline-v2/` (setup, search, privacy, daily use) · `PersonalOS/docs/3-setup/26_CLAUDE_TOKEN_AND_CONTEXT_EFFICIENCY_PLAYBOOK.md` (saving tokens)
