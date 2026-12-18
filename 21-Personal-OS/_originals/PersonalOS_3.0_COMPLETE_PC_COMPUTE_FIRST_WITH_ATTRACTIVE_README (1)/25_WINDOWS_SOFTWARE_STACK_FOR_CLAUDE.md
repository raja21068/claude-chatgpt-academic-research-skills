# PersonalOS 3.0 — Windows Software Stack for Claude Code

**Purpose:** Choose a small, reliable Windows toolchain that helps Claude inspect, search, build, test and maintain PersonalOS with less wasted context. This is a recommendation and verification checklist, not an instruction to install everything.

## Important distinction

Installing more software does not directly reduce model tokens. Token efficiency mainly comes from reducing irrelevant context, huge command outputs, repeated file reads, unnecessary tool definitions and long sessions. Software helps indirectly when it lets Claude retrieve precise results locally and deterministically.

## Tier 0 — Essential foundation

| Tool | Why PersonalOS needs it | Priority |
|---|---|---|
| Python 3.12+ | Existing CLI, hooks, indexing, extraction and tests | Required |
| Git + Git Bash | Local history, diffs, safe rollback and change review | Required |
| ripgrep (`rg`) | Fast targeted text/code search; avoids dumping whole trees | Required |
| SQLite with FTS5 | Local structured registry and full-text search | Required |
| Claude Code | Primary coding and agent interface | Required |
| PowerShell 7 | Consistent Windows automation shell | Recommended |
| uv | Fast, reproducible Python environment and dependency management | Recommended |

Use the existing `01_SOFTWARE_SETUP.md` for the base installation and FTS5 verification. Do not reinstall tools that already work.

## Tier 1 — High-value productivity tools

| Tool | Benefit | Install only if |
|---|---|---|
| Everything (voidtools) | Very fast Windows filename/path lookup | Large NTFS drives make file discovery slow |
| fd | Simple fast file discovery with ignore support | `rg --files` is insufficient |
| jq | Filter JSON and JSONL without sending entire files to Claude | Scripts frequently inspect large JSON data |
| fzf | Interactive narrowing of large candidate lists | Human-in-the-loop CLI selection is useful |
| 7-Zip | Reliable archive inspection and extraction | Archive workflows are part of the real workload |
| VS Code | Edit, inspect diffs and navigate code | A GUI editor is desired |

Do not install all Tier 1 tools automatically. `rg --files`, Python and SQLite may already cover most needs.

## Tier 2 — Document and research extraction

| Tool | Benefit | Install only if |
|---|---|---|
| pypdf | Extract PDF text and metadata | PDF research is frequent |
| python-docx | Read/write DOCX | Word files are frequent |
| openpyxl | Read/write XLSX | Excel files are frequent |
| python-pptx | Read/write PPTX | PowerPoint files are frequent |
| MarkItDown (minimal required extras) | Convert supported office/PDF sources to Markdown | Unified text extraction is useful; test output quality |
| Tesseract OCR | Extract text from scanned pages | Scanned PDFs/images are common |
| Playwright + Chromium | Authorized browser extraction and testing | Browser-only sources or UI tests are required |
| Zotero | Research library and citation management | Academic reference management is part of the workflow |
| Pandoc | Document conversion | Conversion formats are needed |

Prefer format-specific libraries for deterministic extraction. Use MarkItDown as an optional adapter, not as the only source of truth. Preserve original files and page/slide/sheet locators.

## Tier 3 — Search and local AI enhancements (benchmark first)

| Tool | Benefit | Caution |
|---|---|---|
| sentence-transformers + a small embedding model | Semantic retrieval for conceptually similar text | Model download, disk/RAM and indexing cost |
| hnswlib or FAISS | Approximate nearest-neighbor search | Add only when corpus benchmarks justify it |
| PyMuPDF | PDF layout and page/figure extraction | Review licensing and use case |
| datasketch / MinHash | Near-duplicate detection | Validate false-positive rate |
| local reranker | Improve ordering of semantic candidates | Adds inference latency and resource use |

Do not add a vector database, embedding model, reranker or local LLM just because it is fashionable. First establish a labeled search benchmark. Keep FTS5 as a deterministic fallback.

## Tier 4 — Optional specialist tools

- draw.io: architecture and workflow diagrams.
- Inkscape: vector graphics.
- FFmpeg: media processing.
- MiKTeX or TeX Live: LaTeX research writing.
- LibreOffice: office conversion and headless document workflows.

Install only for an actual project requirement.

## Recommended minimal stack for this PersonalOS

Start with:
1. Python 3.12+
2. Git + Git Bash
3. Claude Code
4. ripgrep
5. SQLite FTS5
6. uv
7. PowerShell 7

Add `Everything`, `jq`, `fd` and document libraries only when the audit identifies a real bottleneck. Keep browser automation, OCR, embeddings and local models optional.

## Safe PowerShell verification

Run checks before installing anything:

```powershell
python --version
py --list
git --version
rg --version
sqlite3 --version
pwsh --version
uv --version
claude --version
```

Not every executable is required to be on PATH. Verify Python's bundled SQLite FTS5 separately:

```powershell
python -c "import sqlite3; c=sqlite3.connect(':memory:'); c.execute('CREATE VIRTUAL TABLE t USING fts5(content)'); print('SQLite FTS5 OK', sqlite3.sqlite_version)"
```

For each missing required tool:
1. Search the exact package ID using `winget search`.
2. Confirm publisher and package identity.
3. Present the install command.
4. Ask for approval before installation.
5. Record version, date, command and exit code.
6. Re-run verification.

Do not run bulk installation commands without approval. Do not grant Claude administrator privileges. Keep secrets outside the repository.

## Token-efficiency impact

- `rg` / `fd` / Everything: narrow candidate files before reading.
- `jq`: extract only relevant JSON fields.
- Python scripts: summarize logs, inventories and test output locally.
- SQLite FTS5: retrieve matching chunks instead of loading entire libraries.
- Document parsers: extract relevant pages/sections and preserve locators.
- Git: show concise diffs instead of rereading entire files.

These tools reduce unnecessary context only when the workflow is designed to return concise, relevant output.


## PC-compute-first additions

PersonalOS should prefer local CPU/RAM/SSD processing for deterministic work. GPU acceleration and local model runtimes are optional and must be selected only after reading:
- `31_LOCAL_PC_COMPUTE_FIRST_ARCHITECTURE.md`
- `32_PC_HARDWARE_AUDIT_AND_BENCHMARK.md`

Potential optional components, hardware-dependent:
- NVIDIA: compatible CUDA-enabled libraries only when the installed GPU/driver supports them.
- AMD/Intel: use a compatible DirectML, OpenVINO or vendor-supported runtime only after verification.
- Local model runner: Ollama or LM Studio, only for bounded tasks after hardware and quality benchmarks.
- Local embeddings: sentence-transformers or another supported local embedding runtime.
- OCR: Tesseract or another local OCR engine; GPU acceleration is optional.

Do not install GPU drivers, CUDA toolkits, model weights or local model runners as part of a blind setup. Audit hardware first, verify compatibility, benchmark CPU fallback, then request approval.
