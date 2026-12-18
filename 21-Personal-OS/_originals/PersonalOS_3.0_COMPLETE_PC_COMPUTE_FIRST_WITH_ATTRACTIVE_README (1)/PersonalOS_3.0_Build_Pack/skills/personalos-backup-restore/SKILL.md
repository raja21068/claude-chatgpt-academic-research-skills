---
name: personalos-backup-restore
description: "Create or verify a safe PersonalOS backup and test recovery in an isolated location; use before migrations, upgrades or when backup health is questioned."
---

# PersonalOS Backup and Restore

## Procedure
1. Identify canonical data roots and database files.
2. Check active writers and use a consistent database snapshot method.
3. Create a timestamped backup in the approved destination.
4. Generate and verify checksums and a manifest.
5. Test restore into an isolated temporary location.
6. Run integrity checks and compare expected file/database counts.
7. Record backup and restore evidence.

## Output
Backup location; manifest; checksums; integrity results; restore test; limitations.

## Boundaries
Do not change backup destinations, retention policy or delete old backups without approval. Never test restore over live data.
