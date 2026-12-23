# Source notes and integration scope

Base: user's saved `research-code-agent-v5.zip`; original existing V5
scaffolds, references, templates and tests retained, with workflow
integration changes explicitly documented in README.

Reviewed 2026-12-23:

1. K-Dense-AI/scientific-agent-skills, [exploratory-data-analysis](https://github.com/K-Dense-AI/scientific-agent-skills/blob/main/skills/exploratory-data-analysis/SKILL.md).
   Retrieved skill blob SHA c461f99dea057872298ce6f04e7c090a83d80d01;
   metadata version 1.4, MIT. Adopted the ideas of authorized local data,
   bounded/aggregate-only reports, declared observation units and split
   isolation, train-only transformation fitting, and scoped EDA. V6's
   original implementation supports derived CSV/TSV split manifests only;
   no claims of upstream's broad file-format capabilities.
2. wanshuiyin/Auto-claude-code-research-in-sleep, [ablation-planner](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep/blob/main/skills/ablation-planner/SKILL.md).
   Retrieved skill blob SHA bd5960d5b9a6f05f2fe8f6160b44154a2cf11092.
   Adopted reviewer-driven component isolation, hypotheses, expected
   outcomes, prioritization, feasibility, config-first runs, and recording
   negative results. V6 extends these with matched declared settings, frozen
   configuration references and a budget check. Its independent review
   workflow does not require the upstream Codex MCP integration.

No upstream executable code or verbatim skill files were copied into V6;
new protocols and scripts are original implementations of the relevant
ideas. The inherited V5 package may retain pre-existing third-party notices;
do not attribute those as newly created work. No external software
was installed or remote data uploaded.
