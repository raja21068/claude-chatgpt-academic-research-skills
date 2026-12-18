# 1 — Software setup (Windows)

Use a normal user account. Do not grant administrator access to an AI agent. Install from official sources. Package IDs below are starting points; use `winget search` and inspect publisher and package identity before installation. Software versions change; these commands are not verified against a live Windows installation in this kit.

## Core software
| Software | Purpose | Suggested Windows package |
|---|---|---|
| Python 3.12 (or compatible supported 3.x) | CLI, SQLite, extraction | Python.Python.3.12 |
| Git and Git Bash | Local version control | Git.Git |
| Claude Code | Optional implementation/agent interface | Anthropic.ClaudeCode |
| ripgrep | Fast text/code fallback | BurntSushi.ripgrep.MSVC |
| PowerShell 7 | Optional modern shell | Microsoft.PowerShell |
| VS Code | Optional editor | Microsoft.VisualStudioCode |
| Node.js LTS | Only if using JS tools or browser skills | OpenJS.NodeJS.LTS |
| uv | Optional Python environment manager | astral-sh.uv |

Example PowerShell (run individually after confirming package identity):
```powershell
winget search --id Python.Python.3.12 --exact
winget install --id Python.Python.3.12 --exact
winget install --id Git.Git --exact
winget install --id BurntSushi.ripgrep.MSVC --exact
```
For Claude Code, follow the official setup at https://code.claude.com/docs/en/setup and authenticate yourself. No paid API key is required by the proposed local search software; model access and subscriptions are separate.

## Prepare a local environment
Choose a new empty directory. Example:
```powershell
$root = Join-Path $HOME "PersonalOS"
New-Item -ItemType Directory -Force $root
Set-Location $root
git init
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade pip
.\.venv\Scripts\python.exe -c "import sqlite3; c=sqlite3.connect(':memory:'); c.execute('CREATE VIRTUAL TABLE t USING fts5(text)'); print(sqlite3.sqlite_version, 'FTS5 OK')"
git --version
rg --version
```
Use the explicit virtual-environment Python executable for scripts and hooks; activation is optional. If FTS5 is unavailable, resolve the Python/SQLite build before continuing. Never weaken SSL verification.

## Local document extraction packages (after approval)
```powershell
.\.venv\Scripts\python.exe -m pip install pypdf python-docx openpyxl python-pptx Pillow
```
Python standard library covers JSON, CSV, TXT, Markdown, ZIP metadata, hashing and SQLite. Use a dependency lock file once a working environment has been tested.

## Optional modules: install only when needed
| Need | Tools |
|---|---|
| Fast NTFS filename lookup | Everything (voidtools), local CLI/SDK integration if approved |
| File event notifications | watchdog; periodic reconciliation remains mandatory |
| Scanned PDFs/image text | Tesseract OCR, pytesseract; optional PDF renderer |
| PDF figure crops | PyMuPDF (check licensing and suitability), or approved renderer |
| Office conversion | LibreOffice, Pandoc, MarkItDown (use minimal extras) |
| Semantic retrieval | sentence-transformers, numpy; choose a small local model |
| Approximate vector search | hnswlib or compatible FAISS build, only after benchmark |
| Visual similarity | local CLIP-compatible model, Pillow |
| Near-duplicate text | datasketch or simple MinHash implementation |
| Research writing | Zotero, MiKTeX or TeX Live, Pandoc |
| Browser extraction | Playwright, Chromium; explicit network authorization |
| Archives | 7-Zip |
| Diagrams/media | draw.io, Inkscape, FFmpeg, optional |

Install model weights from trusted sources with licenses and pinned revisions; downloading them needs internet once. Disable remote-code execution in model loaders. Never install every optional tool by default.

## Verification
Run version checks for installed tools and import tests for selected Python packages. Record exact versions, install command, exit status and date. Reopen the terminal if PATH has changed. Keep credentials outside the repository. Do not copy global Claude settings from another PC.
