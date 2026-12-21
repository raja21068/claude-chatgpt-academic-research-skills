# Student Research Workflow — website

Live site: **https://raja21068.github.io/claude-chatgpt-academic-research-skills/**

A static website (plain HTML, CSS and JavaScript, no build step) that guides students through six evidence-driven research stages: idea discovery, literature and journal mapping, research and experimentation, manuscript writing, independent scientific and editorial review, and journal submission. Each has a verification gate and human decision. ResearchLedger records evidence continuously. Seven existing prompt modules support the six stages; use the protocol prompts before experimentation and manuscript-writing prompts after validation.

## Pages

| File | What it is |
|---|---|
| `dist/index.html` | Home: "How it works" diagram, the six-stage evidence-driven research formula, and a 5-minute practice review |
| `dist/idea-prompts.html` | Prompts for every step in Beginner / Researcher / Expert versions, advisory score checks for Idea and Peer review, sample answers, answer check and score-over-rounds chart |
| `dist/cases.html` | Two worked examples told as 6-card picture stories |
| `dist/prompts.html` | All prompt templates (for advanced users) |

Stages and level wording live in `dist/level-prompts-data.js`. The author's own prompts are copied verbatim into `dist/user-prompts.js`; edit them there. Sample answers live in `dist/demo/sample-*.md` and are made up to show the format.

## Run it locally

```bash
cd website/dist
python -m http.server 8765
```

Then open http://127.0.0.1:8765/

## Update the live site

The site is served by GitHub Pages from the `gh-pages` branch, which holds a copy of `website/dist`. After committing changes to `main`, publish them with:

```bash
git subtree push --prefix website/dist origin gh-pages
```

GitHub usually updates the page within a minute or two.

## Project memory

The Prompts page saves the topic, the details box, the place you stopped and one result per step in the browser
(`dist/project-memory.js`). Saved results are added to later prompts; peer review and other new-chat prompts never
receive them. "Download my project" writes one Markdown file that can be opened again.

Test the logic from this folder:

    node --test tests/project-memory.test.js

