// Prompts by level. {A} = first box on the Prompts page, {B} = the stage's second box,
// {HONEST} = shared honesty rule. The core wording of most prompts is the author's own text,
// loaded verbatim from user-prompts.js (USER_PROMPTS). All three levels share that core:
// beginner adds a plain-words preface, expert adds stricter extras.
const HONEST = "Only use papers, numbers and results you can actually see or link to. If you could not open a file, search the web or run code, say so. Never invent citations, data or results.";
const PLAIN = "I am new to research. Use plain words, explain any technical term in one line, and end by telling me the first thing to do.\n\n";

const levels = (core, expert) => ({
  beginner: PLAIN + core + "\n\n{HONEST}",
  researcher: core + "\n\n{HONEST}",
  expert: core + (expert ? "\n\nExtra requirements:\n" + expert : "") + "\n\n{HONEST}"
});
const gets = (...items) => ({beginner: items, researcher: items, expert: items});
const U = USER_PROMPTS;

const ICONS = {
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z"/>',
  attack: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5.5 5.5M8 10.5h5"/>',
  rebuild: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5.5 5.5"/>',
  table: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M9 5v14M15 5v14"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  doc: '<path d="M14 3H6v18h12V7l-4-4Z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  check: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>',
  bug: '<rect x="7" y="8" width="10" height="12" rx="5"/><path d="M12 8v12M7 13H3M21 13h-4M8 9 5 6M16 9l3-3M8 18l-3 2M16 18l3 2"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'
};

// A step: {title, icon, chip, line, attach, attachB, prompts, get, sample?, example?}
const step = (title, icon, chip, line, attach, attachB, prompts, get, extra) =>
  Object.assign({title, icon, chip, line, attach, attachB, prompts, get}, extra || {});

const LEVEL_STAGES = [
  // ───────────────────────── 1. IDEA ─────────────────────────
  {
    id: "idea", nav: "Idea discovery", title: "Generate → Challenge → Refine",
    skill: "Idea Discovery V5",
    bLabel: "What you have (time, data, computer)",
    aHolder: "e.g. Forecasting how many students will visit the campus library tomorrow",
    bHolder: "e.g. 4 weeks, daily visit counts for 2 years, one laptop",
    exA: "Forecasting next-day visits to a campus library",
    exB: "4 weeks; 2 years of daily visit counts; the academic calendar; a laptop",
    loop: "Use prompts 2–4 to diagnose weaknesses, search for contrary evidence and revise. Score thresholds are advisory only; the human researcher decides from verified evidence. Abandon an idea if a fatal problem cannot be fixed.",
    gate: {
      title: "Advisory score check — not a research gate",
      intro: "Enter the scores as diagnostics, then independently verify significance, novelty evidence, testability and feasibility.",
      fields: [
        {id: "total", label: "Total score (out of 100)", max: 100},
        {id: "nov", label: "Novelty score (out of 20)", max: 20},
        {id: "fatal", label: "Fatal criticisms still open", max: 99}
      ],
      check: "The attack found a paper that already does my idea",
      pass: (v) => v.total >= 80 && v.nov >= 14 && v.fatal === 0 && !v.check,
      passText: "Advisory thresholds met. Verify the evidence yourself before deciding whether to continue to literature mapping.",
      failText: "LOOP AGAIN. Run prompt 4 to revise (or kill), then score and attack the new version.",
      finalStep: 3, loopTo: 1
    },
    steps: [
      step("Generate ideas", "bulb", "You get: 3 ideas, pick 1", "Read your papers, find the gaps, then generate ideas.",
        "3–10 papers on your topic (PDFs) and the Idea Discovery V5 skill file. Turn on web search.",
        "Attach a few papers on your topic.",
        levels(`My topic: {A}
What I have: {B}

If the Idea Discovery skill file is attached, follow its rules.

PART 1 · PAPER UNDERSTANDING (do this for the attached papers)
${U.literature}

PART 2 · IDEA GENERATION
${U.ideaGen}

Keep the ideas within what I have. Recommend one idea and say why. Do not score it yet.`,
          `- For each idea, name the closest existing method family and why it does not already solve the problem.
- Separate a candidate gap (you think it is open) from an established gap (you have evidence it is open).
- Rank the ideas by what the cheapest decisive experiment could teach.`),
        gets("Paper extraction + comparison table", "Research gaps and underexplored directions", "3 ideas with hypothesis and evaluation plan")),
      step("Score the idea", "check", "You get: score /100", "A rigorous reviewer scores it on eight weighted criteria.",
        "Same chat as prompt 1, or your latest revised idea. Turn on web search.",
        "If your chat has a web search button, turn it on.",
        levels(`${U.scorecard}

Research idea to evaluate:
The idea chosen above in this chat, or its latest revised version. My topic: {A}
If this is round 2 or later, search the literature again and do not anchor on the earlier score.`,
          "- Cite a link for every claim about existing work, and mark each as checked in full text or abstract only."),
        gets("Scoring table /100 with reasons", "Strengths and major weaknesses", "Novelty check + how to raise the score"),
        {example: {file: "demo/sample-idea-review.md", label: "See a sample answer: review scored 58/100", note: "Made-up sample to show the format (library-visits project)."}}),
      step("Attack the idea", "attack", "You get: papers that break it + 10 rejection reasons", "Try to prove it is not new and to reject it before you build anything.",
        "Same chat. For a more independent attack, use a new chat and paste only the idea. Turn on web search.",
        "Turn on web search if your chat has it.",
        levels(`Attack the idea chosen above (or the idea pasted here). My topic: {A}

PART A · NOVELTY ATTACK
${U.noveltyAttack}

PART B · NOVELTY MATRIX
${U.noveltyMatrix}

PART C · REVIEWER #1 ATTACKS THE IDEA
${U.reviewerAttack}`,
          `- Keep a search log: source, query, date, hits, kept.
- For every ✓ or △ in the matrix give the page, section or table that supports it.
- Say whether the two strongest competitors could do what my idea does with small changes.`),
        gets("Prior work that threatens novelty", "Novelty matrix with 3–5 competitors", "10 rejection reasons: Fatal / Major / Minor", "Fatal flaws to fix before coding")),
      step("Revise or kill, then final idea", "rebuild", "You get: PASS, REVISE or KILL", "Fix what the attack found, or stop. A passing idea gets a final brief with a trend check.",
        "Same chat as prompts 2 and 3.",
        "Nothing to attach.",
        levels(`${U.reviseOrKill}

My topic: {A}
My resources: {B}

Use the latest scores only as advisory diagnostics (80/100 total and 14/20 novelty are suggested review thresholds). Recommend PASS only if the problem significance, candidate gap, testability and feasibility are supported by independently checked evidence, no fatal criticism remains, and the scope of novelty is defensible. Otherwise recommend REVISE or KILL, and provide the contrary evidence and uncertainty. The human researcher makes the final decision; never equate the absence of found prior work with proved novelty.

If the verdict is PASS, finish with a FINAL IDEA BRIEF:
- title, research question, central hypothesis and null hypothesis
- the intellectual contribution in one sentence
- trend check (importance and relevance of the topic now): recent papers from the last 24 months with links, venues or calls working on it, whether interest looks rising, flat or falling, and what this evidence cannot show
- the closest competing paper and the exact difference
- the first decisive experiment, and what to publish instead if it fails`,
          "- Add a score table: criterion | previous version | this version | what still limits it."),
        gets("PASS / REVISE / KILL verdict", "Revised idea + change log", "On PASS: final idea brief with trend check"),
        {example: {file: "demo/sample-idea-rebuild.md", label: "See a sample answer: rebuilt 58 → 76/100", note: "Made-up sample to show the format (library-visits project)."}})
    ]
  },

  // ───────────────────────── 2. BENCHMARK PAPER ─────────────────────────
  {
    id: "literature", nav: "Literature & journal mapping", title: "Search → Compare → Verify novelty",
    skill: "Paper Finder",
    bLabel: "Your field and journals you like",
    aHolder: "Your topic (a saved idea brief is added automatically)",
    bHolder: "e.g. medical image analysis; journals I read; open access preferred",
    exA: "Do academic-calendar features (exams, holidays) improve next-day library visit forecasts over a same-weekday baseline?",
    exB: "Forecasting and information systems journals; last 3 years",
    loop: "If closest work undermines the claimed gap, return to idea discovery. Keep verified sources, compare the contribution and provisionally map suitable journals before designing experiments.",
    steps: [
      step("Find 2 benchmark papers", "search", "You get: closest verified benchmarks", "Select the strongest relevant competitors, regardless of venue prestige.",
        "Your Final Idea Brief or current draft. Optional: your list of favourite journals and the Paper Finder skill. Turn on web search.",
        "Attach your idea brief and turn on web search.",
        levels(`My paper / idea: {A}
My field and journals: {B}

Find the work most likely to make my proposed contribution non-novel, including older foundational papers, recent preprints and adjacent fields. Prioritize substantive similarity and methodological relevance, not journal rank or impact factor.

Identify at least two closest competitors if available. For each give: title, authors, year, venue, DOI or link, the exact overlapping mechanism/question, verified source location, distinction and limitations. Mark anything not directly verified. Also suggest three provisional journal audiences based on scope and recent related papers; verify official journal pages and avoid unsupported metrics.`,
          "- Also list 5 rejected candidates with the reason for rejecting each."),
        gets("2 benchmark papers with links", "Verified bibliographic sources and provisional journal fit", "Why each fits your paper")),
      step("What to copy, learn and refine", "table", "You get: upgrade plan", "Turn the benchmark papers into foundational changes, not cosmetics.",
        "The two benchmark PDFs and your idea brief or current draft.",
        "Attach both benchmark papers and your idea or draft.",
        levels(`My paper / idea: {A}
The benchmark papers are attached.

I need from these papers: what to copy, what to learn, and what we need to refine in our paper to increase its quality substantially. Not just cosmetic changes, but whole foundational changes, while keeping our idea and architecture intact.

Copy means structure, conventions, evaluation design and figure and table design. Never copy sentences, figures or data.

Give:
1. A side-by-side table: aspect | benchmark paper 1 | benchmark paper 2 | our paper | gap.
2. What to copy, what to learn, what to refine.
3. Inventory of the benchmarks: number and type of figures, tables, experiments, statistics and supplementary items.
4. A ranked change plan: change | foundational or cosmetic | evidence or experiment needed | effort.`,
          "- For each gap, quote the benchmark location (page, section, figure) that shows the standard."),
        gets("Side-by-side comparison", "Copy / learn / refine lists", "Ranked foundational change plan")),
      step("Heavy literature review", "pen", "You get: related work + reference list", "Write the related work from papers you can verify.",
        "Same chat. Attach the PDFs of the closest competing papers.",
        "Attach the closest papers.",
        levels(`Do a heavy literature review for: {A}
Field and journals: {B}

1. Search the exact mechanism, synonyms, older names for the problem, adjacent fields and recent preprints. Show a search log: source, query, date, hits, kept.
2. Return the closest papers in a table: title | year | venue | DOI or link | method | data | overlap with my idea | read as full text or abstract.
3. Compare the strongest competitors, including findings that undermine my gap. Provide a novelty matrix with source locations, alternative explanations and an explicitly provisional synthesis of what remains open. Do not write a definitive gap claim when evidence is insufficient.
4. Give BibTeX with DOI or URL for every cited paper and list claims that still need checking.`,
          "- List every sentence that makes a factual claim about another paper, with the location that supports it."),
        gets("Search log", "Closest-paper table", "Related work + BibTeX"))
    ]
  },

  // ───────────────────────── 3. FIRST DRAFT (FORMATTING STYLE) ─────────────────────────
  {
    id: "draft", nav: "Protocol & manuscript", title: "Plan before testing; write only from verified evidence",
    skill: "Paper Writing Agent V2",
    bLabel: "Target format (template, length)",
    aHolder: "Your topic (saved results from steps 1 and 2 are added automatically)",
    bHolder: "e.g. Elsevier LaTeX template; about 15 pages + supplement",
    exA: "Event-aware library visit forecasting: same-weekday baseline vs lag model vs lag + calendar model; MAE per day type",
    exB: "Journal article, LaTeX, about 15 pages + supplement",
    loop: "Use prompts 1 and 3 before Stage 3 experimentation. Return to prompt 2 in Stage 4 only after validated results and claim–evidence records are available. A writing template is not evidence.",
    steps: [
      step("Blueprint from the benchmark", "list", "You get: section, figure and table plan", "Plan the protocol and contribution-to-evidence map before any experiments; do not draft findings.",
        "Final Idea Brief, upgrade plan and related work from steps 1–2, the benchmark PDFs, and the Paper Writing Agent V2 skill.",
        "Attach your idea brief, the benchmark papers and the writing agent file.",
        levels(`Follow the attached Paper Writing Agent instructions. The benchmark paper(s) are attached.
My idea and change plan: {A}
Target format: {B}

Make a blueprint of my paper that follows the benchmark's style:
1. Section-by-section plan: purpose, key points, citations and length.
2. Figure and table plan: id | question it answers | figure type | data needed | metric. Use varied figure types as the content needs, not only bar or forest plots.
3. Contribution list, each paired with the experiment and the figure or table that tests it.
4. Likely reviewer objections and where the paper answers each.`,
          "- Add a notation table and a word budget per section."),
        gets("Section plan", "Figure and table plan", "Contribution → evidence map")),
      step("Write the evidence-backed manuscript", "doc", "You get: supported manuscript", "Run only after Stage 3 evidence is validated and the claim–evidence map is available.",
        "Same chat. The benchmark PDF(s), the writing agent, your .bib, and any results or review comments you already have.",
        "Keep the benchmark paper and writing agent attached.",
        levels(`My idea: {A}
Target format: {B}

Let's refine the paper we have so far using the agents. I have already provided a sample reference (benchmark) paper. Use the agent to refine the paper and then generate a file of the final, revised, Q1-level paper that closely follows the style of the reference article, its drafting conventions, and its figure and table design. What I need is proper writing, formatting, figures, tables and so on, which will definitely increase the quality of the paper. The main objective is to tighten and improve the quality of the paper. I need the same quality and standard, maybe with fewer or more figures and tables, and the same level of empirical study; not just bar or forest plots, but various forms of figures according to the need of the paper. Make sure it is high quality and Q1 level, without leaks, like the reference paper.

Also do a heavy literature review for this. Tackle each and every peer-review comment that has been provided, and close them completely rather than leaving leaks. Match the reference paper's standard exactly, but for my paper's content.

Evidence gate: use only verified literature and observed or explicitly labeled simulated results from the supplied artifacts. Trace every major claim to a source or run ID; record limitations and negative findings. If evidence is unavailable, flag the claim and remove or narrow it rather than filling gaps. Any planning-only text must be clearly labeled as a protocol, never a completed study. Follow the reference structure without copying its sentences, figures or data.`,
          "- Output compilable LaTeX and list anything that would not compile.\n- Include a full experimental protocol: datasets, splits, baselines at equal budget, metrics, statistical tests, and what is frozen before testing."),
        gets("Complete draft file", "Figures and tables in the benchmark's style", "[pending] wherever results are missing"),
        {sample: `<table><caption>Table 1. Forecast error by day type (pending)</caption><thead><tr><th>Model</th><th>MAE normal days</th><th>MAE exam days</th></tr></thead><tbody><tr><td>Same-weekday baseline</td><td>[pending]</td><td>[pending]</td></tr><tr><td>Lag + calendar</td><td>[pending]</td><td>[pending]</td></tr></tbody></table><p class="hint">Sample, made up to show the format.</p>`}),
      step("Experiment and ablation plan", "check", "You get: YAML plan for the code step", "Define and freeze an executable protocol and failure criteria before writing code (use this prompt before manuscript writing).",
        "Attach the verified idea brief, literature comparison, available data and planned research question; no completed manuscript is required.",
        "Nothing to attach.",
        levels(`My idea: {A}

${U.experimentPlan}

Then: ${U.ablation}

Add today's date, the data split, random seeds, the statistical test, and what result would count as failure. Keep expected outcomes labelled as hypotheses.`,
          "- Write it as a pre-registration: primary endpoint, analysis plan, exclusion and stopping rules."),
        gets("YAML experiment plan", "Ablation studies and what each proves", "Dated success and failure criteria"))
    ]
  },

  // ───────────────────────── 4. CODE ─────────────────────────
  {
    id: "code", nav: "Research & experimentation", title: "Design → Implement → Test → Validate",
    skill: "Research Code Agent V5",
    bLabel: "Language, environment and data",
    aHolder: "Your topic (a saved experiment plan is added automatically)",
    bHolder: "e.g. Python 3.11, one GPU, data/ folder with train and test files",
    exA: "Compare same-weekday baseline, lag model and lag + calendar model on a chronological split; MAE per day type",
    exB: "Python 3.11, pandas + scikit-learn, laptop, data/visits.csv, data/calendar.csv",
    loop: "Before running, freeze the protocol and failure criteria. If a check fails, correct it and rerun the audit. Validate results independently and report null or negative results; a working script is not scientific evidence by itself.",
    steps: [
      step("Generate the research code", "code", "You get: runnable, modular code", "The code agent checks for missing information first, then writes the code.",
        "Experiment plan, the Research Code Agent V5 skill, a data sample, and any existing code.",
        "Attach your plan, the code agent and a data sample.",
        levels(`Use the attached Research Code Agent instructions.
Experiment plan: {A}
Environment and data: {B}

Before any code, produce the agent's method summary contract, missing-information list and code readiness gate. Do not invent hidden hyperparameters, preprocessing, splits or metrics: ask, or label them as assumptions.

${U.codeGen}

If PyTorch does not suit this experiment, use the right library and say why. Start with the simplest baseline, add a smoke test and a data-leakage check, and give exact setup and run commands.`,
          "- All methods share the same data, information and budget.\n- Add unit tests for metrics and splits, a no-effect control, and one command that reproduces every planned table."),
        gets("Readiness gate result", "Modular code with config, seeds and logging", "Evaluation script + run commands")),
      step("Debug", "bug", "You get: root cause + minimal fix", "Paste the exact command and error.",
        "The files involved, the exact command and the full error message.",
        "Paste your code and the full error message.",
        levels(`${U.debug}

Context: {A}
Environment: {B}
Command I ran: [paste]
Error and code: [paste]

Re-run the relevant test if you can, and say whether the fix changes any result already reported.`,
          "- Add a regression test that fails before the fix and passes after."),
        gets("Root cause and why it happens", "Minimal fix", "Prevention strategy")),
      step("Audit the experiments", "check", "You get: pass/fail + claim–evidence–code map", "Check the code really does what the paper will claim.",
        "The code (zip or repository) and the experiment plan.",
        "Attach your code files.",
        levels(`Use the Research Code Agent's experiment audit protocol on this code. Plan: {A}
Environment: {B}

1. Pass / fail / unclear with file:line evidence for: split correctness, leakage, metric implementation, seeds and determinism, baseline fairness, saved configuration per run.
2. Claim-evidence-code map: each planned claim → experiment → file → output artifact.
3. Attempt to disprove the hypothesis with prespecified falsification tests, meaningful baselines and competing explanations. Inspect actual run artifacts, uncertainty and failure cases; distinguish any post-hoc changes.
4. Verdict: evidence sufficient, insufficient or not assessable, with blockers, source locations and what would change the conclusion. A negative hypothesis result can still be scientifically valuable.

Report only checks you actually ran.`,
          "- Recompute one metric by hand on a tiny example and compare."),
        gets("Pass/fail checklist", "Claim-evidence-code map", "Ready / not ready"),
        {sample: `<table><thead><tr><th>Check</th><th>Result</th><th>Evidence</th></tr></thead><tbody><tr><td>Test data hidden</td><td>✓ pass</td><td>split.py:42</td></tr><tr><td>Same result twice</td><td>✗ fail</td><td>seed not set in sampler.py:17</td></tr></tbody></table><p class="hint">Illustrative example made up for teaching.</p>`})
    ]
  },

  // ───────────────────────── 5. RESULTS ─────────────────────────
  {
    id: "results", nav: "Results & claims", title: "Trace artifacts → Interpret → Verify claims",
    skill: "",
    bLabel: "Result files and run IDs",
    aHolder: "Short description of the paper (or paste the draft abstract)",
    bHolder: "e.g. runs/2026-11-10_a1/metrics.csv, predictions.csv, config.yaml",
    exA: "Library visit forecasting paper; draft from step 3 with results pending",
    exB: "runs/main/metrics.csv, runs/main/predictions.csv, runs/ablation/*.csv",
    loop: "Audit findings before drafting and again after writing. Correct or narrow mismatched claims, retain negative findings and disclose uncertainty; the researcher decides whether the evidence supports the conclusion.",
    steps: [
      step("Make tables & figures", "chart", "You get: tables + plotting code", "Every number comes from a saved file, never typed by hand.",
        "Your metrics and prediction files, the draft's empty tables, and the benchmark paper for figure style.",
        "Attach your result files and your draft.",
        levels(`Paper: {A}
Result files: {B}

${U.tableGen}

Use only numbers from these files. Write plotting code that reads the files directly, following the benchmark paper's figure style with varied figure types. Give a map: table cell or figure → file, column, run ID.`,
          "- Show uncertainty and n; mark a best result only where the planned test supports it; report null results."),
        gets("Publication-quality tables", "Plotting code", "Number → file map")),
      step("Interpret and write results", "pen", "You get: results and discussion", "Say exactly what the numbers show.",
        "Same chat, with the tables and figures from prompt 1.",
        "Nothing to attach.",
        levels(`Paper: {A}
Result files: {B}

${U.resultInterpreter}

Then write the Results and Discussion sections and update the Abstract and Conclusion so they match the numbers exactly. Report where the method loses. Where significance was not tested, say so.`,
          "- Order results by pre-registered hypothesis: estimate, interval, test, decision. List deviations from the plan."),
        gets("Trends, surprises and failure cases", "Results + Discussion text", "Updated Abstract and Conclusion")),
      step("Check every number", "check", "You get: number-by-number audit", "Check each number in the text against the files.",
        "The updated draft and the result files.",
        "Attach your draft and result files.",
        levels(`Audit all quantitative claims in my paper ({A}) against: {B}

Table: location | claim | value in text | source file and run ID | value in file | match?
Extend the audit to every major qualitative and quantitative claim, including novelty, causal and generalization claims. Use exact source or run locations. Mark unsupported claims as FLAGGED and recommend removal, narrowing or additional evidence. Then list missing analyses and remaining uncertainty.`),
        gets("VERIFIED / MISMATCH table", "Overclaims and fixes", "Missing analyses"),
        {sample: `<table><thead><tr><th>Where</th><th>Claim</th><th>File</th><th>Match</th></tr></thead><tbody><tr><td>Abstract</td><td>"18% lower error on exam days"</td><td>runs/main/metrics.csv</td><td>✗ file says 14%</td></tr></tbody></table><p class="hint">Illustrative example made up for teaching.</p>`})
    ]
  },

  // ───────────────────────── 6. REVIEW (most important) ─────────────────────────
  {
    id: "review", nav: "Editorial & scientific review", title: "Screen → Critique → Revise",
    skill: "Beihang Referee",
    bLabel: "Target journal or review focus",
    aHolder: "Paper title (attach the full PDF in the chat)",
    bHolder: "e.g. a journal name; focus on methods and evaluation",
    exA: "When the Calendar Breaks the Forecast: Event-Aware Library Visit Prediction",
    exB: "An education-data journal; focus on evaluation and claims",
    loop: "Use a fresh verification context and primary sources/artifacts. Fix scientific and editorial issues at the appropriate stage. A second chat may share blind spots; the researcher checks evidence and decides readiness, not a numerical score.",
    gate: {
      title: "Advisory review score — not submission clearance",
      intro: "Type the numbers from the newest review. An AI rating is an opinion, not proof of quality.",
      fields: [
        {id: "rating", label: "Overall rating (out of 10)", max: 10},
        {id: "critical", label: "Critical issues still open", max: 99}
      ],
      pass: (v) => v.rating >= 7.5 && v.critical === 0,
      passText: "Advisory thresholds met. Independently verify critical and major closure evidence and journal fit before deciding whether to submit.",
      failText: "Review the issues, return to the relevant research stage and rerun the independent audit. Do not use cosmetic rewriting to resolve missing evidence.",
      loopTo: 0
    },
    steps: [
      step("Referee review", "check", "You get: deep critique + ratings", "A senior reviewer audits fit, constructs, novelty, evidence and mechanism.",
        "A new temporary chat for every round. Attach your manuscript PDF, the supplement and the Beihang Referee zip. Do not paste old reviews or scores.",
        "Attach your paper and the Beihang Referee zip, nothing from earlier rounds.",
        levels(`Use the attached Beihang Referee files (start with its playbook) to run and verify this review.

${U.referee}

Manuscript: attached. Title: {A}
Target journal or focus: {B}

Evaluate and rate this paper out of 10 on 20+ categories. End with one overall rating out of 10 and a numbered list of every issue (R1, R2, …), each labelled Critical, Major or Minor, with its location, the minimum fix and how we will know it is closed. The very last line must read: Overall rating: X/10`),
        gets("Deep construct-level critique", "Ratings /10 on 20+ categories", "Numbered issues with closure tests"),
        {sample: `<dl class="review-example"><dt>Evidence</dt><dd>Page 1, Methods. Students chose whether to receive a reminder.</dd><dt>Concern</dt><dd>Self-selection weakens the causal claim.</dd><dt>Fix</dt><dd>Report the association and state the design limitation.</dd><dt>Closure test</dt><dd>Abstract, results and conclusion only claim what the design supports.</dd></dl><p class="hint">From the site's practice manuscript.</p>`, newChat: true})
    ]
  },

  // ───────────────────────── 7. JOURNAL & SUBMIT ─────────────────────────
  {
    id: "journal", nav: "Journal submission", title: "Match → Audit → Submit",
    skill: "",
    bLabel: "Constraints (open access fee, speed, quartile)",
    aHolder: "Paste your title and abstract (attach the paper)",
    bHolder: "e.g. no publication fee; decision within 4 months; Q1 or Q2",
    exA: "Event-aware next-day library visit forecasting with calendar features",
    exB: "No publication fee; Q1 or Q2; reasonable review time",
    loop: "If evidence or integrity checks fail, return to the relevant research stage. Confirm the journal’s current requirements and the claim–evidence record yourself. The author decides and submits, not the AI.",
    steps: [
      step("Find the best-fit journal", "search", "You get: 50 screened, 1 + 2 backups", "Aim for the best home for the paper, not the most prestigious name.",
        "Your final paper, and your journal list if you have one. Turn on web search.",
        "Attach your paper and turn on web search.",
        levels(`Paper: {A}
Constraints: {B}

Search for the best-fit journal: screen 50 candidate journals and finalize from them. Do not aim for the top-ranked journals; aim for the best home for this paper rather than prestige, otherwise it risks being rejected several times.

1. Table of 50: journal | scope match (high/medium/low) | similar papers it published recently, with links | impact factor and quartile with year and source | fees | review time | desk-reject risk.
2. Shortlist the top 5 with reasons.
3. Recommend 1 target and 2 backups, in order.
Mark anything you could not check on an official page as "unverified". Warn about predatory or delisted journals.`),
        gets("50-journal screening table", "Top 5 shortlist", "1 target + 2 backups")),
      step("Fit the paper to the journal", "pen", "You get: one more revision", "Finalize the paper to the journal's aim and scope.",
        "The paper source, and the journal's aim and scope and author guidelines (paste or link).",
        "Attach your paper and paste the journal's aim and scope.",
        levels(`Paper: {A}
Target journal and constraints: {B}

Finalize the paper according to the aim and scope of the target journal (one more revision):
1. Quote the aim and scope and author guidelines you used, with links.
2. Rewrite title, abstract, introduction framing and conclusion for this readership without adding any new claim.
3. Apply the article type, length, section, figure, reference and data-statement rules.
4. List every change made and every requirement still unmet.`),
        gets("Revised paper for the journal", "Change list", "Unmet requirements")),
      step("Pre-submission audit", "check", "You get: editor-style screening report", "A handling editor checks credibility, citations, experiments and integrity.",
        "Final manuscript, supplement, code or logs, cover letter and your description of AI use. Use a new chat.",
        "Attach your final paper and supplement.",
        levels(`${U.journalAudit}

Manuscript: attached ({A})
Target journal and constraints: {B}`),
        gets("Editorial recommendation", "Rejection risks and scorecard", "Ranked correction plan"), {newChat: true}),
      step("Submission package", "mail", "You get: cover letter + checklist", "Prepare everything; then you submit it yourself.",
        "The final files and the journal's submission checklist.",
        "Attach your final paper.",
        levels(`Paper: {A}
Target journal and constraints: {B}

Prepare my submission package: cover letter (contribution and fit, no overclaiming), highlights if required, declarations (funding, competing interests, ethics, data and code availability, AI use as the journal's policy requires), suggested reviewer expertise, and a file-by-file checklist against the author guidelines. Mark every item I must supply or confirm myself. Do not submit anything.`),
        gets("Cover letter", "Declarations", "File checklist for you to submit"))
    ]
  }
];

