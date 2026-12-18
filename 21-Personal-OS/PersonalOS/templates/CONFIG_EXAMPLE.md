# Configuration example (not active)
Choose root, approved read roots and separately approved write roots. Start empty until the user confirms.
```json
{
  "root": "<USER_SELECTED_ROOT>",
  "read_roots": [],
  "write_roots": [],
  "exclude_globs": ["**/.git/**", "**/node_modules/**", "**/.venv/**", "**/.env", "**/credentials/**"],
  "offline_mode": true,
  "semantic_enabled": false,
  "visual_enabled": false,
  "watcher_enabled": false,
  "automatic_moves": false,
  "automatic_deletion": false
}
```
Resolve actual paths and validate exclusions; example patterns alone are not an access-control implementation. Establish disk/RAM/CPU budgets after inventory.
