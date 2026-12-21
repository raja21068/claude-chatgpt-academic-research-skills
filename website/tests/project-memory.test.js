// Run from the website folder:  node --test tests/project-memory.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const DIST = path.join(__dirname, "..", "dist");
const source = (name) => fs.readFileSync(path.join(DIST, name), "utf8");

function fakeStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
    keys: () => [...map.keys()]
  };
}

// Load the real browser scripts into one sandbox, as the pages do.
function page(storage = fakeStorage(), extra = []) {
  const window = {};
  const context = vm.createContext({window, localStorage: storage, document: {addEventListener() {}}, setTimeout});
  for (const name of ["user-prompts.js", "level-prompts-data.js", "project-memory.js", ...extra]) {
    vm.runInContext(source(name), context, {filename: name});
  }
  return {window, storage, memory: window.ProjectMemory, stages: vm.runInContext("LEVEL_STAGES", context)};
}

const stageOf = (stages, id) => stages.find((s) => s.id === id);
const plain = (value) => JSON.parse(JSON.stringify(value)); // drop sandbox prototypes

function projectWith(memory, results, more = {}) {
  return {...memory.emptyProject(), results, ...more};
}

test("the first prompt of a later step carries the saved results of earlier steps", () => {
  const {memory, stages} = page();
  const project = projectWith(memory, {idea: "IDEA-BRIEF-TEXT", literature: "BENCHMARK-TEXT"});
  const out = memory.compose("PROMPT", stageOf(stages, "draft"), 0, project, stages);
  assert.ok(out.text.startsWith("PROMPT\n"));
  assert.ok(out.text.includes("IDEA-BRIEF-TEXT"));
  assert.ok(out.text.includes("BENCHMARK-TEXT"));
  assert.ok(out.text.indexOf("IDEA-BRIEF-TEXT") < out.text.indexOf("BENCHMARK-TEXT"));
  assert.deepEqual(plain(out.used.map((u) => u.id)), ["idea", "literature"]);
});

test("a saved review goes into the writing prompt for the fix round", () => {
  const {memory, stages} = page();
  const project = projectWith(memory, {review: "R1 Critical: no baseline"});
  assert.ok(memory.compose("P", stageOf(stages, "draft"), 1, project, stages).text.includes("R1 Critical: no baseline"));
});

test("no new-chat prompt ever receives saved results, so every reviewer starts fresh", () => {
  const {memory, stages} = page();
  const everything = Object.fromEntries(stages.map((s) => [s.id, "SECRET-" + s.id]));
  let checked = 0;
  for (const stage of stages) {
    stage.steps.forEach((step, i) => {
      if (stage.id !== "review" && !step.newChat) return;
      checked++;
      assert.equal(memory.compose("P", stage, i, projectWith(memory, everything), stages).text, "P", `${stage.id} prompt ${i + 1}`);
    });
  }
  assert.ok(checked >= 2);
});

test("nothing is added when carrying is off, nothing is saved, or the result is blank", () => {
  const {memory, stages} = page();
  const draft = stageOf(stages, "draft");
  assert.equal(memory.compose("P", draft, 0, memory.emptyProject(), stages).text, "P");
  assert.equal(memory.compose("P", draft, 0, projectWith(memory, {idea: "  \n "}), stages).text, "P");
  assert.equal(memory.compose("P", draft, 0, projectWith(memory, {idea: "X"}, {carry: false}), stages).text, "P");
});

test("the page can say where a step's result will be used", () => {
  const {memory, stages} = page();
  assert.deepEqual(plain(memory.usedIn("review", stages)), ["Protocol & manuscript, prompt 2"]);
  assert.ok(memory.usedIn("idea", stages).includes("Literature & journal mapping, prompt 1"));
});

test("results, details and the stopping point survive a reload", () => {
  const storage = fakeStorage();
  const first = page(storage);
  const project = first.memory.emptyProject();
  project.results.idea = "brief";
  project.details.code = "Python";
  project.pos.draft = 1;
  project.last = {stage: "draft", step: 1};
  assert.equal(first.memory.saveProject(storage, project), true);
  assert.deepEqual(plain(page(storage).memory.loadProject(storage)), plain(project));
});

test("damaged or blocked storage gives an empty project instead of an error", () => {
  const {memory} = page();
  assert.deepEqual(plain(memory.loadProject(fakeStorage({"level-prompts:project": "{not json"}))), plain(memory.emptyProject()));
  const blocked = {getItem() { throw new Error("blocked"); }, setItem() { throw new Error("blocked"); }};
  assert.deepEqual(plain(memory.loadProject(blocked)), plain(memory.emptyProject()));
  assert.equal(memory.saveProject(blocked, memory.emptyProject()), false);
});

test("a downloaded project file is readable and restores everything", () => {
  const storage = fakeStorage({
    "level-prompts:topic": "Library visit forecasting",
    "level-prompts:loop:idea": "3",
    "level-prompts:rounds": JSON.stringify([{h: 5, value: 82, max: 100, pct: 82, step: "Idea", date: "2026-12-04"}])
  });
  const a = page(storage);
  const project = a.memory.emptyProject();
  project.results.idea = "Brief with <!--PROJECT-DATA:{} --> inside and a > b";
  project.last = {stage: "idea", step: 3};
  a.memory.saveProject(storage, project);
  const file = a.memory.exportFile(a.memory.snapshot(storage, a.stages), a.stages, "2026-12-04");
  assert.ok(file.includes("# My research project"));
  assert.ok(file.includes("Library visit forecasting"));
  assert.ok(file.includes("Idea discovery"));

  const target = fakeStorage();
  const b = page(target);
  b.memory.restore(target, b.memory.importFile(file, b.stages));
  assert.deepEqual(plain(b.memory.snapshot(target, b.stages)), plain(a.memory.snapshot(storage, a.stages)));
});

test("a file without project data is rejected with a clear message", () => {
  const {memory, stages} = page();
  assert.throws(() => memory.importFile("# Just some notes", stages), /not a project file/i);
  assert.throws(() => memory.importFile("<!--PROJECT-DATA:{broken -->", stages), /damaged/i);
});

test("an edited project file cannot inject markup or unknown fields", () => {
  const {memory, stages} = page();
  const data = {
    topic: 42,
    project: {results: {idea: "ok", nonsense: "no", draft: {x: 1}}, pos: {idea: 99, draft: -1}, last: {stage: "<img>", step: 0}},
    rounds: [
      {h: 1, value: 7, max: 10, pct: 70, step: "<img src=x onerror=alert(1)>", date: "\"><script>"},
      {h: 2, value: "<b>", max: 10, pct: 70, step: "Idea", date: "2026-12-04"}
    ],
    loops: {idea: "<svg>", nonsense: 4, review: 2}
  };
  const clean = plain(memory.importFile(`<!--PROJECT-DATA:${JSON.stringify(data).replace(/>/g, "\\u003e")} -->`, stages));
  assert.equal(clean.topic, "");
  assert.deepEqual(clean.project.results, {idea: "ok"});
  assert.deepEqual(clean.project.pos, {});
  assert.equal(clean.project.last, null);
  assert.equal(clean.rounds.length, 1);
  assert.doesNotMatch(clean.rounds[0].step + clean.rounds[0].date, /[<>"]/);
  assert.deepEqual(clean.loops, {review: 2});
});

test("starting a new project removes the project but keeps the chosen level", () => {
  const storage = fakeStorage({"level-prompts:level": "expert", "level-prompts:topic": "t", "level-prompts:rounds": "[]", "level-prompts:loop:idea": "2", "level-prompts:project": "{}", "other-app": "keep"});
  const {memory, stages} = page(storage);
  memory.clear(storage, stages);
  assert.deepEqual(storage.keys().sort(), ["level-prompts:level", "other-app"]);
});

test("if opening a file fails part way, the project already in the browser is kept", () => {
  const storage = fakeStorage({"level-prompts:topic": "my old topic", "level-prompts:loop:idea": "2"});
  const real = storage.setItem;
  let failed = false;
  storage.setItem = (k, v) => {
    if (k === "level-prompts:rounds" && !failed) { failed = true; throw new Error("quota"); }
    real(k, v);
  };
  const {memory, stages} = page(storage);
  const incoming = {...memory.snapshot(fakeStorage(), stages), topic: "new topic"};
  assert.throws(() => memory.restore(storage, incoming, stages), /quota/);
  assert.equal(storage.getItem("level-prompts:topic"), "my old topic");
  assert.equal(storage.getItem("level-prompts:loop:idea"), "2");
});

test("saving a result does not claim the student reached a later prompt", () => {
  const {memory} = page();
  const project = memory.emptyProject();
  memory.setResult(project, "literature", "notes");
  assert.deepEqual(plain(project.last), {stage: "literature", step: 0});
  project.pos.draft = 2;
  memory.setResult(project, "draft", "plan");
  assert.deepEqual(plain(project.last), {stage: "draft", step: 2});
  memory.setResult(project, "draft", "   ");
  assert.equal("draft" in project.results, false);
});

test("the home page Copy buttons use the same saved project", () => {
  const storage = fakeStorage();
  const {window, memory} = page(storage, ["steps-actions.js"]);
  const project = memory.emptyProject();
  project.results.idea = "IDEA-BRIEF-TEXT";
  project.details.literature = "Education data journals";
  memory.saveProject(storage, project);
  const text = window.stepPromptText("literature", 0);
  assert.ok(text.includes("IDEA-BRIEF-TEXT"));
  assert.ok(text.includes("Education data journals"));
});


test("the evidence-driven formula retains the seven existing prompt module IDs and six working audit shortcuts", () => {
  const {stages} = page(fakeStorage(), ["steps-actions.js"]);
  assert.deepEqual(plain(stages.map(s => s.id)), ["idea", "literature", "draft", "code", "results", "review", "journal"]);
  const html = source("index.html");
  assert.equal((html.match(/class="ef-stage"/g) || []).length, 6);
  assert.equal((html.match(/class="ef-gate"/g) || []).length, 6);
  const shortcuts = [...html.matchAll(/class="sm-copy" data-stage="([^"]+)" data-i="(\d+)"/g)];
  assert.equal(shortcuts.length, 6);
  for (const [, id, i] of shortcuts) assert.ok(stageOf(stages, id).steps[Number(i)].prompts.beginner);
  assert.match(stageOf(stages, "idea").gate.passText, /Advisory/);
  assert.match(stageOf(stages, "review").gate.passText, /Advisory/);
});

