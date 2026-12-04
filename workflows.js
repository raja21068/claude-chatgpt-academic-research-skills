const repo = "https://github.com/raja21068/claude-chatgpt-academic-research-skills";
const github = (path, mode = "tree") => repo + "/" + mode + "/main/" + path.split("/").map(encodeURIComponent).join("/");
const release = (path) => ({label: "Download skill ZIP", url: github(path, "raw")});
const stages = [
  {
    id: "idea", title: "Generate ideas, score them, attack them, and loop", nav: "Research idea", intro: "Read your papers, generate ideas, score the best one, try to destroy it, then revise and score again until it passes or you kill it.",
    skill: "Idea Discovery V5",
    links: [{label:"Follow the worked idea lesson",url:"cases.html#idea-case"},release("1- idea generation/idea-discovery-v5.zip"), {label: "Read the setup instructions", url: github("1- idea generation/Instrucations.txt","blob")}],
    inputs: ["3–10 papers on your topic", "Available data, time, and computing resources", "Web search turned on"],
    steps: ["Attach your papers and the agent, then run prompt 1 (generate) and pick one idea.", "Run prompt 2 (score /100) and prompt 3 (novelty attack, novelty matrix, Reviewer #1).", "Run prompt 4 (revise or kill). Loop 2 → 3 → 4 until total is 80+, novelty 14+/20, no prior-work collision and no Fatal criticism."],
    output: "Final idea brief with a topic-trend check", check: "The loop gate on the Prompts page passes, and you opened the closest competing paper yourself.",
    fields: ["Topic or problem", "Time, data and resource constraints"],
    example: ["Can a simple model predict next-day campus library visits?", "Four weeks; public daily counts if available; laptop only."],
    tasks: [
      {name:"Generate testable ideas", body:"Extract problem, method, datasets, metrics, assumptions and limitations from the supplied papers, find research gaps, then propose three ideas, each with a hypothesis, technical novelty, expected improvement, failure cases and evaluation strategy."},
      {name:"Score and attack one idea", body:"Score the idea with these weights: importance 15, evidence for the gap 15, novelty 20, scientific insight 15, feasibility 10, impact 10, evaluation 10 and reproducibility 5. Then find papers that make it not novel and list the top 10 reasons it could be rejected, each Fatal, Major or Minor."}
    ]
  },
  {
    id: "literature", title: "Find two benchmark papers and learn from them", nav: "Benchmark paper", intro: "Find two recent, closely related papers from rank-1 journals with impact factor above 10, decide what to copy, learn and refine, then do a heavy literature review.",
    skill: "Paper Finder",
    links: [{label:"Open the Paper Finder guide",url:github("16-Paper-Finder-Search (Input 1 Paper + List of Your Favourite Journals )/paper-finder/paper-finder/README.md","blob")},{label:"Browse Paper Finder files",url:github("16-Paper-Finder-Search (Input 1 Paper + List of Your Favourite Journals )/paper-finder/paper-finder")}],
    inputs: ["The final idea brief from Stage 1", "Seed papers or preferred journals", "Web search or a literature database"],
    steps: ["Run the benchmark prompt and check each impact factor and rank on an official source.", "Download both papers and run the copy, learn and refine prompt.", "Run the literature review prompt and open the closest papers yourself."],
    output: "Two benchmark papers, an upgrade plan and related work", check: "Both benchmarks are real, recent and close to your question, and unverified numbers are marked.",
    fields: ["Final idea or draft", "Field and preferred journals"],
    example: ["Next-day library attendance forecasting with calendar features.", "Forecasting and information systems journals; last 3 years."],
    tasks: [
      {name:"Find benchmark papers",body:"Find two recent papers closely related to my work, from rank-1 journals with impact factor above 10 and strong structure. Give links and the source of every impact factor. Say which condition is unmet if fewer than two qualify."},
      {name:"Learn from the benchmarks",body:"From the supplied benchmark papers, list what to copy, what to learn and what to refine in my paper. Propose foundational changes that keep the idea and architecture intact. Never copy text, figures or data."}
    ]
  },
  {
    id: "draft", title: "Write the first draft in the benchmark's style", nav: "First manuscript draft", intro: "Combine your final idea, the benchmark paper and the writing agent into a first draft, then freeze the experiment plan.",
    skill: "Paper Writing Agent V2",
    links: [release("3- paper-writing/1.paper-writing-agent-V2.zip"),{label:"Open the paper-writing folder",url:github("3- paper-writing")}],
    inputs: ["Final idea brief and upgrade plan", "The benchmark PDFs and verified bibliography", "Any results or review comments you already have"],
    steps: ["Attach the writing agent and the benchmark paper, then ask for a blueprint.", "Run the formatting-style prompt to write the draft. Missing results stay marked pending.", "Turn the draft into a dated experiment and ablation plan."],
    output: "First draft and dated experiment plan", check: "No benchmark text or figures were copied, and every missing result is marked pending.",
    fields: ["Final idea and method", "Target format and planned comparisons"],
    example: ["Predict next-day attendance from lagged counts and weekday. Compare with the same weekday from the previous week.", "Journal article in LaTeX; chronological split; MAE by day type."],
    tasks: [
      {name:"Draft in the benchmark style",body:"Using the attached writing agent and benchmark paper, write a draft that follows the benchmark's structure, drafting conventions and figure and table design without copying its text, figures or data. Mark every missing result pending."},
      {name:"Plan the experiments",body:"Convert the idea into a YAML experimental plan with datasets, model, baselines, training, metrics, ablations and expected outcomes labelled as hypotheses. Explain what each ablation proves."}
    ]
  },
  {
    id: "code", title: "Get code that runs, then check it", nav: "Code and experiments", intro: "Build the smallest runnable experiment, inspect its outputs, and improve the code with recorded changes.",
    skill: "Research Code Agent V5",
    links: [release("2- code generation/research-code-agent-v5.zip"),{label:"Open the code generation folder",url:github("2- code generation")}],
    inputs: ["Dated experiment plan and data access details", "Existing code or an empty project folder", "For updates, the failing command, error, or run log"],
    steps: ["Extract the agent. Open your project in your coding environment and provide the agent instructions, experiment plan, and existing files if you have them.", "Generate the simplest baseline first. Review the code, run a small smoke test, and confirm that splits, metric calculations, and output files match the plan.", "When something breaks, switch to the update prompt and include the exact command and error. Save the change, rerun checks, and record the code version, configuration, data version and run outputs."],
    output: "Reproducible code, run log, and results files", check: "A clean run produces traceable metrics. If code or analysis changed after seeing outcomes, log the change and distinguish exploratory runs.",
    fields: ["Experiment plan or repository context", "Environment, failing command or requested change"],
    example: ["Read daily attendance from CSV. Run a same-weekday baseline and compare it to a simple lag-based model.", "Python on CPU. Keep a chronological holdout and save predictions plus metrics."],
    tasks: [
      {name:"Write the first runnable version",body:"Implement the smallest end-to-end experiment with a baseline, reproducible configuration, explicit data split, metric computation, and saved predictions. Give exact setup and run commands. Add a smoke test and leakage checks. Report actual test outcomes only for commands you executed."},
      {name:"Update or debug existing code",body:"Reproduce the reported error if the environment allows it. Identify the root cause and propose the smallest defensible code change. Preserve the planned analysis unless a change is scientifically necessary. Rerun relevant checks and report the diff, command, outcome and remaining uncertainty."}
    ]
  },
  {
    id: "results", title: "Fill the paper with numbers you can trace", nav: "Results and figures", intro: "Generate tables and figures from saved outputs, then update the manuscript so its claims match the experiment.",
    skill: "Paper Writing Agent V2",
    links: [release("3- paper-writing/1.paper-writing-agent-V2.zip"),{label:"Browse figure-generation skills",url:github("8-Paper-Figure-Generation")}],
    inputs: ["The manuscript skeleton", "Metrics, predictions, and experiment logs", "Plotting scripts, configuration, and code version"],
    steps: ["Give the writing skill your draft and real run artifacts. Map every planned table row and figure to its source file and run ID.", "Regenerate tables and plots with code, then update the Results, Abstract, Discussion, and Limitations. Report null or negative results where relevant.", "Spot-check numbers against the source files and keep incomplete analyses marked pending."],
    output: "Results-backed manuscript and artifact map", check: "Every quantitative claim can be traced to a recorded run and checked against the corresponding artifact.",
    fields: ["Draft sections or artifact filenames", "Run IDs and comparisons to report"],
    example: ["draft.md, metrics.csv, predictions.csv and run_config.yaml", "Use baseline and model runs on the same chronological holdout. Leave missing analyses pending."],
    tasks: [
      {name:"Write results from actual runs",body:"Build tables and figures from the supplied run artifacts. Map each value to a file, run ID, split and metric. Update the abstract, results and limitations with evidence-backed language. Report uncertainty when supported. Keep missing results pending and avoid selective reporting."},
      {name:"Audit claims and artifacts",body:"Audit each quantitative claim in the draft against the saved predictions, metrics or logs. Return a claim-to-artifact table with location, value, source file, run ID and discrepancy. Identify claims that require correction or remain unverified."}
    ]
  },
  {
    id: "review", title: "Get a deep referee review, then repeat in a new chat", nav: "Peer review", intro: "The most important step. One referee prompt with the Beihang Referee agent. After fixing the issues, run it again in a new temporary chat, as a different reviewer.",
    skill: "Beihang Referee",
    links: [{label:"Follow the worked review lesson",url:"cases.html#review-case"},{label:"Try the practice walkthrough",url:"#how-to"},release("4- academic-paper-reviewer/beihang-referee-main.zip"),{label:"Read the review prompt",url:github("4- academic-paper-reviewer/Prompt.txt","blob")},{label:"Read the teaching example",url:github("20- Paper Review Agent/Example/Example_Review_Report.md","blob")}],
    inputs: ["Current manuscript PDF and supplement", "Target journal or review focus", "The Beihang Referee zip"],
    steps: ["Open a new temporary chat, attach the paper and the Beihang Referee zip, and run the referee prompt.", "Check the page anchors, then fix every issue in your manuscript.", "Run the same prompt in another new temporary chat. Repeat until the rating is 7.5+/10 with no critical issue."],
    output: "Referee report with ratings and numbered issues", check: "A new-chat reviewer rates it 7.5 or higher with no critical issue open, and you checked the evidence locations. An AI rating is an opinion, not proof.",
    fields: ["Manuscript or revised files", "Target journal, review focus or previous concerns"],
    example: ["manuscript.pdf and supplement.pdf", "Review methods, result traceability and scope of claims."],
    tasks: [
      {name:"Run a referee review",body:"Act as a senior peer reviewer. Critique journal fit, construct clarity, novelty, evidence, mechanism and testability with page anchors. Rate the paper out of 10 on 20 or more categories and give an overall rating and numbered issues."}
    ]
  },
  {
    id: "journal", title: "Choose the best home, fit the paper, then submit", nav: "Journal and submission", intro: "Screen 50 journals for the best fit rather than the most prestige, revise to the journal's aim and scope, audit the paper, and submit it yourself.",
    skill: "Paper Finder",
    links: [{label:"Browse Paper Finder files",url:github("16-Paper-Finder-Search (Input 1 Paper + List of Your Favourite Journals )/paper-finder/paper-finder")}],
    inputs: ["The reviewed paper and supplement", "Your constraints: fees, speed, quartile", "The journal's aim, scope and author guidelines"],
    steps: ["Screen 50 journals and pick one target and two backups; verify scope and fees on official pages.", "Revise once more to the journal's aim and scope, then run the pre-submission audit in a new chat.", "Prepare the cover letter and checklist. Submit yourself."],
    output: "Journal choice and submission package", check: "Every journal fact is verified on an official page, and you pressed submit yourself.",
    fields: ["Title and abstract", "Constraints: fees, speed, quartile"],
    example: ["Event-aware next-day library visit forecasting.", "No publication fee; Q1 or Q2."],
    tasks: [
      {name:"Find the best-fit journal",body:"Screen 50 candidate journals for fit. Prefer the best home over prestige. Give scope match, similar recent papers, metrics with source and year, fees and desk-reject risk. Recommend one target and two backups."},
      {name:"Fit the paper to the journal",body:"Revise title, abstract, framing and format to the journal's aim and scope without adding claims. List changes and unmet requirements."}
    ]
  }
];
