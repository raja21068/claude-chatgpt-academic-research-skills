# Upload the Student Research Workflow website

Target repository: https://github.com/raja21068/claude-chatgpt-academic-research-skills
Target branch: `main`

This package contains the new `website/` directory and the updated root `README.md`.

## Option A — apply the included patch (recommended)

From a clean clone of the repository:

```bash
git switch main
git pull --ff-only
git am student-research-workflow.patch
git push origin main
```

## Option B — copy files manually

Copy `website/` into the repository root, replace the root `README.md` with the one in this package, then:

```bash
git add README.md website/
git commit -m "Add Student Research Workflow website"
git push origin main
```

The package was checked against the repository's current README and the patch applies cleanly. The ChatGPT GitHub integration currently returns HTTP 403 for write operations, so no GitHub commit has been pushed by ChatGPT.
