# PersonalOS 3.0 — PC Hardware Profile and Local Compute Benchmark

## Purpose
Determine what the actual Windows PC can do before selecting local models, embedding models, OCR engines or GPU libraries. Do not prescribe a model size from assumptions.

## Phase 0 — Read-only hardware discovery

Collect:
- Windows edition/build;
- CPU model, logical cores and RAM;
- GPU model(s), driver and dedicated/shared memory;
- available disk space and storage type;
- Python version and SQLite FTS5 availability;
- installed local model runners and models;
- current PersonalOS corpus size and representative file types.

Example PowerShell discovery commands:

```powershell
Get-ComputerInfo | Select-Object WindowsProductName, WindowsVersion, OsBuildNumber
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors
Get-CimInstance Win32_ComputerSystem | Select-Object TotalPhysicalMemory
Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion, AdapterRAM
Get-Volume | Select-Object DriveLetter, FileSystemLabel, Size, SizeRemaining
python --version
python -c "import sqlite3; c=sqlite3.connect(':memory:'); c.execute('CREATE VIRTUAL TABLE x USING fts5(t)'); print('FTS5 OK', sqlite3.sqlite_version)"
```

Some Windows APIs report GPU memory incompletely or incorrectly. Treat reported values as hints and verify using vendor/runtime tools when installed.

## Benchmark suite

Run on a representative, approved synthetic or copied corpus:

1. File inventory and hashing.
2. PDF/Office extraction.
3. FTS5 indexing and query latency.
4. Optional embedding generation.
5. Optional vector lookup and reranking.
6. Optional OCR.
7. Optional local model classification/summarization.
8. Context-package generation.

For each benchmark capture:
- dataset size and file types;
- tool/library/model versions;
- elapsed time;
- peak RAM;
- CPU utilization;
- GPU utilization and VRAM if measurable;
- disk I/O;
- output quality and error rate;
- whether Claude was called and approximate context/tokens used.

## Resource profiles

Use configurable concurrency and resource ceilings. Initial settings should be conservative and tuned from measurement:
- Quiet: 1–2 worker processes, no GPU model loaded.
- Balanced: modest CPU pool, GPU only for short supported tasks.
- Performance: bounded higher concurrency, GPU permitted when power and resource headroom exist.
- Offline: network disabled; approved local tools only.

These are starting profiles, not fixed hardware guarantees. Adapt to actual core count, RAM, VRAM, power state and concurrent workload.

## Decision table

| Hardware/result | Recommended approach |
|---|---|
| No supported GPU | CPU preprocessing, FTS5, optional small CPU embeddings |
| GPU with limited VRAM | CPU extraction + small batch GPU embeddings; avoid loading large LLMs |
| GPU with adequate VRAM | Benchmark embeddings/reranker and small local models |
| High RAM, fast SSD | Larger bounded caches and incremental local indexes |
| Low RAM | Streaming extraction, smaller batches, no resident large model |
| Local model quality poor | Keep local deterministic preprocessing; escalate reasoning to Claude |

## Installation gate

After hardware audit, present a short list:
- already installed and verified;
- missing but essential;
- optional with measurable expected benefit;
- not recommended for this hardware.

Request approval before installing packages, drivers, model runtimes, model weights or changing system configuration.
