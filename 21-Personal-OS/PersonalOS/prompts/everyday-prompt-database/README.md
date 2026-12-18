# PersonalOS Everyday Prompt Database

## Included files

- `PersonalOS_Everyday_Prompts.sqlite` — searchable SQLite database.
- `prompts.csv` — portable export of all starter templates.
- `schema.sql` — schema overview.
- `search_prompts.py` — local search utility.

## Build summary

- Categories: 24
- Original starter prompt templates: 90
- External source records: 12
- SQLite FTS5: enabled
- Integrity check: ok
- Prompt validation status: `unbenchmarked`

## Important distinction

This is a usable starter database, not a full mirror of all third-party prompt text in the linked repositories. Prompt text in the `prompts` table consists of original reusable templates written for this starter database. The `sources` table records relevant external libraries, skills and references discovered during research. It does not copy their full contents.

The source catalog includes mixed-license datasets and sources with unclear or restricted rights. Verify license and provenance per asset before importing third-party text. In particular:
- `ai-boost/awesome-prompts` describes multiple upstream sources and licenses; preserve each CSV row's `source` and `license` fields if importing.
- `ai-boost/awesome-image-video-prompts` is marked GPL-3.0 at repository level, but individual upstream prompt rights still need review.
- `NEXORA-Prompt-Library` describes its prompts as educational/personal-use material; do not assume commercial reuse rights.
- Sources marked `license_not_verified` or `license_scope_verify` are reference-only until reviewed.

## Search examples

```bash
python search_prompts.py "product photography"
python search_prompts.py "video captions"
python search_prompts.py "brand identity"
python search_prompts.py "flowchart" --category charts_graphs_diagrams
```

Each record includes an ID, category, subcategory, description, prompt text, input placeholders, expected output, tags, model compatibility, source kind, rights status, validation status and version.

`model_agnostic_unbenchmarked` means the prompt has not been tested across models. `unbenchmarked` is not a quality score.

## Next step

Import third-party prompt text in separate batches only after confirming source license and per-asset provenance. Preserve original repository, path, commit SHA, file hash and upstream author/source for every imported prompt.
