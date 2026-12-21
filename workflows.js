const repo = "https://github.com/raja21068/claude-chatgpt-academic-research-skills";
const github = (path, mode = "tree") => repo + "/" + mode + "/main/" + path.split("/").map(encodeURIComponent).join("/");
const release = (path) => ({label: "Download skill ZIP", url: github(path, "raw")});
const stages = [
  {
    id: "idea", title: "Discover meaningful, testable research questions", nav: "Research idea", intro: "Generate questions, actively challenge their significance and feasibility, then revise or abandon ideas that do not survive an evidence-based check.",
    skill: "Idea Discovery V5",
    links: [{label:"Follow the worked idea lesson",url:"cases.html#idea-case"},release("1- idea generation/idea-discovery-v5.zip"), {label: "Read the setup instructions", url: github("1- idea generation/Instrucations.txt","blob")}],
    inputs: ["3–10 papers on your topic", "Available data, time, and computing resources", "Web search turned on"],
    steps: ["Attach your papers and the agent, then run prompt 1 (generate) and pick one idea.", "Run prompt 2 (score /100) and prompt 3 (novelty attack, novelty matrix, Reviewer #1).", "Run prompt 4 (revise or kill). Use scores only as diagnostics. Independently examine contrary evidence, the testable question and feasibility; revise or abandon if the evidence is insufficient."],
    output: "Final idea brief with a topic-trend check", check: "The human researcher has checked the problem significance, testability, feasibility and closest competing evidence. Record the decision; the score alone cannot pass the gate.",
    fields: ["Topic or problem", "Time, data and resource constraints"],
    example: ["Can a simple model predict next-day campus library visits?", "Four weeks; public daily counts if available; laptop only."],
    tasks: [
      {name:"Generate testable ideas", body:"Extract problem, method, datasets, metrics, assumptions and limitations from the supplied papers, find research gaps, then propose three ideas, each with a hypothesis, technical novelty, expected improvement, failure cases and evaluation strategy."},
      {name:"Score and attack one idea", body:"Score the idea with these weights: importance 15, evidence for the gap 15, novelty 20, scientific insight 15, feasibility 10, impact 10, evaluation 10 and reproducibility 5. Then find papers that make it not novel and list the top 10 reasons it could be rejected, each Fatal, Major or Minor."}
    ]
  },
  {
    id: "literature", title: "Map the literature and suitable journals", nav: "Literature & journal mapping", intro: "Search for the closest work, including studies that challenge your novelty. Compare contributions and identify an appropriate journal audience early. Choose relevant benchmarks rather than imposing an impact-factor cutoff.",
    skill: "Paper Finder",
    links: [{label:"Open the Paper Finder guide",url:github("16-Paper-Finder-Search (Input 1 Paper + List of Your Favourite Journals )/paper-finder/paper-finder/README.md","blob")},{label:"Browse Paper Finder files",url:github("16-Paper-Finder-Search (Input 1 Paper + List of Your Favourite Journals )/paper-finder/paper-finder")}],
    inputs: ["The final idea brief from Stage 1", "Seed papers or preferred journals", "Web search or a literature database"],
    steps: ["Search for closest competing work using synonyms, adjacent fields and older foundational papers. Verify sources and select relevant benchmarks.", "Read and compare the strongest competitors against your proposed contribution. Map possible journals by scope and recent relevant articles, not prestige.", "Run the literature review prompt in a fresh context, explicitly searching for evidence that refutes the gap; verify primary sources yourself."],
    output: "Search log, novelty comparison, verified sources and provisional journal shortlist", check: "The closest prior work and contradictory evidence have been examined, the contribution is distinct or independently valuable, and the provisional journal audience is appropriate. Record uncertainty rather than claiming proof of novelty.",
    fields: ["Final idea or draft", "Field and preferred journals"],
    example: ["Next-day library attendance forecasting with calendar features.", "Forecasting and information systems journals; last 3 years."],
    tasks: [
      {name:"Find benchmark papers",body:"Search for the closest competing and contradictory literature, including older or less prestigious venues. Compare the mechanism, research question, evidence and unresolved limitations. Verify every cited source and journal scope; make a novelty matrix and provisional journal shortlist. Mark inaccessible evidence unverified."},
      {name:"Learn from the benchmarks",body:"From the supplied benchmark papers, list what to copy, what to learn and what to refine in my paper. Propose foundational changes that keep the idea and architecture intact. Never copy text, figures or data."}
    ]
  },
  {
    id: "draft", title: "Prepare the protocol, then write from verified evidence", nav: "Protocol & manuscript writing", intro: "Use the planning prompts in research Stage 3 to freeze the protocol, then return to manuscript writing in Stage 4 after experiments have been validated.",
    skill: "Paper Writing Agent V2",
    links: [release("3- paper-writing/1.paper-writing-agent-V2.zip"),{label:"Open the paper-writing folder",url:github("3- paper-writing")}],
    inputs: ["Final idea brief and upgrade plan", "The benchmark PDFs and verified bibliography", "Any results or review comments you already have"],
    steps: ["Before coding, use the blueprint and experiment-plan prompts to define a dated, falsifiable protocol and fair comparisons.", "After conducting and validating the experiments, return to the manuscript-writing prompt with the verified results and evidence map.", "Link each major claim to a source or run. Report negative results, limitations and uncertainty; remove unsupported claims."],
    output: "Dated experiment protocol, then evidence-backed manuscript", check: "Every major claim must be traceable to reliable sources or reproducible outputs. An unfinished protocol or placeholder is not a result.",
    fields: ["Final idea and method", "Target format and planned comparisons"],
    example: ["Predict next-day attendance from lagged counts and weekday. Compare with the same weekday from the previous week.", "Journal article in LaTeX; chronological split; MAE by day type."],
    tasks: [
      {name:"Draft in the benchmark style",body:"Using the attached writing agent and benchmark paper, write a draft that follows the benchmark's structure, drafting conventions and figure and table design without copying its text, figures or data. Mark every missing result pending."},
      {name:"Plan the experiments",body:"Convert the idea into a YAML experimental plan with datasets, model, baselines, training, metrics, ablations and expected outcomes labelled as hypotheses. Explain what each ablation proves."}
    ]
  },
  {
    id: "code", title: "Design, implement, test and validate the hypothesis", nav: "Code and experiments", intro: "Run the frozen experiment protocol, actively test competing explanations and preserve failures as well as successes.",
    skill: "Research Code Agent V5",
    links: [release("2- code generation/research-code-agent-v5.zip"),{label:"Open the code generation folder",url:github("2- code generation")}],
    inputs: ["Dated experiment plan and data access details", "Existing code or an empty project folder", "For updates, the failing command, error, or run log"],
    steps: ["Extract the agent. Open your project in your coding environment and provide the agent instructions, experiment plan, and existing files if you have them.", "Generate the simplest baseline first. Review the code, run a small smoke test, and confirm that splits, metric calculations, and output files match the plan.", "When something breaks, switch to the update prompt and include the exact command and error. Save the change, rerun checks, and record the code version, configuration, data version and run outputs."],
    output: "Reproducible code, run log, and results files", check: "The researcher has checked the results, baseline fairness, uncertainty and failure cases independently. A clean run alone is not validation. Record any post-outcome deviations as exploratory and revise claims accordingly.",
    fields: ["Experiment plan or repository context", "Environment, failing command or requested change"],
    example: ["Read daily attendance from CSV. Run a same-weekday baseline and compare it to a simple lag-based model.", "Python on CPU. Keep a chronological holdout and save predictions plus metrics."],
    tasks: [
      {name:"Write the first runnable version",body:"Implement the smallest end-to-end experiment with a baseline, reproducible configuration, explicit data split, metric computation, and saved predictions. Give exact setup and run commands. Add a smoke test and leakage checks. Report actual test outcomes only for commands you executed."},
      {name:"Update or debug existing code",body:"Reproduce the reported error if the environment allows it. Identify the root cause and propose the smallest defensible code change. Preserve the planned analysis unless a change is scientifically necessary. Rerun relevant checks and report the diff, command, outcome and remaining uncertainty."}
    ]
  },
  {
    id: "results", title: "Validate findings and trace every claim", nav: "Results and figures", intro: "Generate tables and figures from saved outputs, then update the manuscript so its claims match the experiment.",
    skill: "",
    links: [],
    inputs: ["The manuscript skeleton", "Metrics, predictions, and experiment logs", "Plotting scripts, configuration, and code version"],
    steps: ["Give the AI your draft and real run artifacts. Map every planned table row and figure to its source file and run ID.", "Regenerate tables and plots with code, then update the Results, Abstract, Discussion, and Limitations. Report null or negative results where relevant.", "Spot-check numbers against the source files and keep incomplete analyses marked pending."],
    output: "Results-backed manuscript and artifact map", check: "Every quantitative claim can be traced to a recorded run and checked against the corresponding artifact.",
    fields: ["Draft sections or artifact filenames", "Run IDs and comparisons to report"],
    example: ["draft.md, metrics.csv, predictions.csv and run_config.yaml", "Use baseline and model runs on the same chronological holdout. Leave missing analyses pending."],
    tasks: [
      {name:"Write results from actual runs",body:"Build tables and figures from the supplied run artifacts. Map each value to a file, run ID, split and metric. Update the abstract, results and limitations with evidence-backed language. Report uncertainty when supported. Keep missing results pending and avoid selective reporting."},
      {name:"Audit claims and artifacts",body:"Audit each quantitative claim in the draft against the saved predictions, metrics or logs. Return a claim-to-artifact table with location, value, source file, run ID and discrepancy. Identify claims that require correction or remain unverified."}
    ]
  },
  {
    id: "review", title: "Get a deep referee review, then repeat in a new chat", nav: "Peer review", intro: "Use Beihang Referee in a separate verification context to critique the scientific evidence and editorial fit. A fresh chat is useful but does not guarantee independence or correctness.",
    skill: "Beihang Referee",
    links: [{label:"Follow the worked review lesson",url:"cases.html#review-case"},{label:"Try the practice walkthrough",url:"#how-to"},release("4- academic-paper-reviewer/beihang-referee-main.zip"),{label:"Read the review prompt",url:github("4- academic-paper-reviewer/Prompt.txt","blob")},{label:"Read the teaching example",url:github("20- Paper Review Agent/Example/Example_Review_Report.md","blob")}],
    inputs: ["Current manuscript PDF and supplement", "Target journal or review focus", "The Beihang Referee zip"],
    steps: ["Open a new temporary chat, attach the paper and the Beihang Referee zip, and run the referee prompt.", "Check the page anchors, then fix every issue in your manuscript.", "Rerun the audit in a fresh context. Resolve evidence gaps by returning to research, not cosmetic writing. Record unresolved limitations and the human decision."],
    output: "Referee report with ratings and numbered issues", check: "The researcher verifies the evidence locations, closes critical and material major issues and confirms editorial readiness. An AI rating is advisory, not proof.",
    fields: ["Manuscript or revised files", "Target journal, review focus or previous concerns"],
    example: ["manuscript.pdf and supplement.pdf", "Review methods, result traceability and scope of claims."],
    tasks: [
      {name:"Run a referee review",body:"Act as a senior peer reviewer. Critique journal fit, construct clarity, novelty, evidence, mechanism and testability with page anchors. Rate the paper out of 10 on 20 or more categories and give an overall rating and numbered issues."}
    ]
  },
  {
    id: "journal", title: "Choose the best home, fit the paper, then submit", nav: "Journal and submission", intro: "Screen 50 journals for the best fit rather than the most prestige, revise to the journal's aim and scope, audit the paper, and submit it yourself.",
    skill: "",
    links: [],
    inputs: ["The reviewed paper and supplement", "Your constraints: fees, speed, quartile", "The journal's aim, scope and author guidelines"],
    steps: ["Screen 50 journals and pick one target and two backups; verify scope and fees on official pages.", "Revise once more to the journal's aim and scope, then run the pre-submission audit in a new chat.", "Prepare the cover letter and checklist. Submit yourself."],
    output: "Journal choice and submission package", check: "Verify current journal policies, scope, claims, citations, data/code availability, authorship, ethics and AI disclosure. The human author makes the submission decision.",
    fields: ["Title and abstract", "Constraints: fees, speed, quartile"],
    example: ["Event-aware next-day library visit forecasting.", "No publication fee; Q1 or Q2."],
    tasks: [
      {name:"Find the best-fit journal",body:"Screen 50 candidate journals for fit. Prefer the best home over prestige. Give scope match, similar recent papers, metrics with source and year, fees and desk-reject risk. Recommend one target and two backups."},
      {name:"Fit the paper to the journal",body:"Revise title, abstract, framing and format to the journal's aim and scope without adding claims. List changes and unmet requirements."}
    ]
  }
];

