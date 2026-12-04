// Prompts by level: pick a research step and a level (3). Stages with a `gate` also get a loop check.
const $ = (id) => document.getElementById(id);
const topic = $("in-topic"), res = $("in-res");
let level = "beginner";
let stage = LEVEL_STAGES[0];
const memory = window.ProjectMemory;
const store = () => { try { return localStorage; } catch { return null; } };
let project = memory.loadProject(store()); // what the student typed, saved and where they stopped
const bValues = {...project.details}; // second box is per-stage

const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ICONS.doc}</svg>`;
const escHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function fill(tpl) {
  const a = topic.value.trim() || "[describe your topic or idea]";
  const b = res.value.trim() || "[" + stage.bLabel.toLowerCase() + "]";
  return tpl.replaceAll("{A}", a).replaceAll("{B}", b).replaceAll("{HONEST}", HONEST);
}

// The finished prompt: the student's inputs plus the saved results this prompt should receive.
const promptFor = (i) => memory.compose(fill(stage.steps[i].prompts[level]), stage, i, project, LEVEL_STAGES);

function carriedNote(used) {
  return used.length ? `<p class="ip-carried">✓ Includes your saved: ${used.map((u) => `${u.label} (${u.chars.toLocaleString("en-US")} characters)`).join(", ")}</p>` : "";
}

function save() {
  const ok = memory.saveProject(store(), project);
  if (!ok) $("project-msg").textContent = "Could not save in this browser. Download your project to keep it.";
  return ok;
}

function markAt(i) {
  project.pos[stage.id] = i;
  project.last = {stage: stage.id, step: i};
  save();
  renderStatus();
}

function renderTabs() {
  $("stage-tabs").innerHTML = LEVEL_STAGES.map((s) =>
    `<a href="#${s.id}" class="stage-tab"${s === stage ? ' aria-current="page"' : ""}>${s.nav}${(project.results[s.id] || "").trim() ? ' <span class="tab-saved" title="Result saved">✓</span>' : ""}</a>`).join("");
}

function renderChain() {
  const n = LEVEL_STAGES.indexOf(stage) + 1;
  $("chain-eyebrow").textContent = `Step ${n} of ${LEVEL_STAGES.length} · ${stage.steps.length > 1 ? `how the ${stage.steps.length} prompts connect` : "one prompt"} · ${stage.skill ? "agent: " + stage.skill : "no agent needed"}`;
  $("chain-title").textContent = stage.title;
  $("chain").style.setProperty("--n", stage.steps.length);
  $("chain").innerHTML = stage.steps.map((s, i) => `<li>
      <span class="chain-num">${i + 1}</span>${icon(s.icon)}
      <strong>${s.title}</strong><span>${s.line}</span><em>${s.chip}</em></li>`).join("");
  $("chain-loop").textContent = stage.loop;
}

function renderInputs() {
  $("in-res-label").textContent = stage.bLabel;
  topic.placeholder = stage.aHolder;
  res.placeholder = stage.bHolder;
  res.value = bValues[stage.id] || "";
}

// Beginner mode: one prompt at a time, big copy button, prompt text hidden.
const beginnerPos = {...project.pos};
function renderBeginner() {
  const cur = beginnerPos[stage.id] || 0;
  const next = LEVEL_STAGES[LEVEL_STAGES.indexOf(stage) + 1];
  $("prompt-steps").replaceChildren(...stage.steps.map((s, i) => {
    const card = document.createElement("article");
    if (i !== cur) {
      card.className = "card ip-step ip-mini " + (i < cur ? "is-done" : "is-later");
      card.innerHTML = `<span class="chain-num">${i < cur ? "✓" : i + 1}</span><strong>${s.title}</strong>
        <span class="ip-mini-note">${i < cur ? "Done" : "Comes next"}</span>
        ${i < cur ? `<button type="button" class="button secondary" data-goto="${i}">Open again</button>` : ""}`;
      return card;
    }
    const last = i === stage.steps.length - 1;
    const ready = promptFor(i);
    card.className = "card ip-step ip-now";
    card.innerHTML = `
      <div class="ip-step-head"><span class="chain-num">${i + 1}</span><div><p class="eyebrow">Prompt ${i + 1} of ${stage.steps.length}</p><h3>${s.title}</h3></div></div>
      ${carriedNote(ready.used)}
      <ol class="ip-howto">
        <li><button type="button" class="button primary ip-bigcopy" data-copy="p${i}">Copy prompt ${i + 1}</button><span class="hint" role="status"></span></li>
        <li>Paste it into <a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT ↗</a> or <a href="https://claude.ai/" target="_blank" rel="noopener noreferrer">Claude ↗</a>${s.newChat ? " — in a <strong>new temporary chat</strong>" : i ? " — in the <strong>same chat</strong> as before" : ""}.${s.attachB ? ` ${s.attachB}` : ""}</li>
        <li>Wait for the answer. You should get: ${s.get.beginner.join(" · ")}.</li>
      </ol>
      <details class="ip-show"><summary>Show the prompt text</summary><textarea id="p${i}" readonly rows="12" spellcheck="false"></textarea></details>
      ${s.example ? `<p class="ip-example-line"><button type="button" class="button secondary ip-example" data-file="${s.example.file}">${s.example.label} →</button></p>` : ""}
      ${s.sample ? `<details class="ip-sample"><summary>See a short sample answer</summary>${s.sample}</details>` : ""}
      <div class="ip-next-row">${last
        ? `<strong>That's the last prompt for this step. Save its result below.</strong> ${next ? `<a class="button primary" href="#${next.id}">Go to ${next.nav} →</a>` : `<a class="button primary" href="./">Back to the workflow →</a>`}`
        : `<button type="button" class="button primary" data-goto="${i + 1}">I have the answer → next prompt</button>`}</div>`;
    card.querySelector("textarea").value = ready.text;
    return card;
  }));
}

function renderPrompts() {
  if (level === "beginner") return renderBeginner();
  $("prompt-steps").replaceChildren(...stage.steps.map((s, i) => {
    const card = document.createElement("article");
    const ready = promptFor(i);
    card.className = "card ip-step";
    card.innerHTML = `
      <div class="ip-step-head"><span class="chain-num">${i + 1}</span><div><p class="eyebrow">Prompt ${i + 1} · ${level}</p><h3>${s.title}</h3></div></div>
      <p class="ip-attach"><strong>Attach:</strong> ${s.attach}</p>
      ${carriedNote(ready.used)}
      <div class="ip-grid">
        <div class="ip-prompt">
          <label for="p${i}">Your prompt</label>
          <textarea id="p${i}" readonly rows="14" spellcheck="false"></textarea>
          <div class="prompt-actions"><button type="button" class="button primary" data-copy="p${i}">Copy prompt ${i + 1}</button><a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT ↗</a><a href="https://claude.ai/" target="_blank" rel="noopener noreferrer">Claude ↗</a><span class="hint" role="status"></span></div>
        </div>
        <div class="ip-get">
          <h4>What you get back</h4>
          <ol>${s.get[level].map((g) => `<li>${g}</li>`).join("")}</ol>
          ${s.sample ? `<details class="ip-sample"><summary>See a short example answer</summary>${s.sample}</details>` : ""}
          ${s.example ? `<button type="button" class="button secondary ip-example" data-file="${s.example.file}">${s.example.label} →</button><p class="hint">${s.example.note}${level === "beginner" ? " Your answer will be shorter and simpler." : ""}</p>` : ""}
        </div>
      </div>`;
    card.querySelector("textarea").value = ready.text;
    return card;
  }));
}

function renderNext() {
  const i = LEVEL_STAGES.indexOf(stage);
  const prev = LEVEL_STAGES[i - 1], next = LEVEL_STAGES[i + 1];
  $("stage-next").innerHTML =
    (prev ? `<a class="button secondary" href="#${prev.id}">← ${prev.nav}</a>` : "<span></span>") +
    (next ? `<a class="button primary" href="#${next.id}">Next: ${next.nav} →</a>` : `<a class="button primary" href="./">Back to the workflow →</a>`);
}

// ── Loop gate: is this round good enough, or go round again? ──
const LOOP_KEY = "level-prompts:loop:";
const loopMem = {};
function loopRound(set) {
  if (set !== undefined) { loopMem[stage.id] = set; try { localStorage.setItem(LOOP_KEY + stage.id, set); } catch {} }
  if (loopMem[stage.id]) return loopMem[stage.id];
  try { return Math.max(1, +localStorage.getItem(LOOP_KEY + stage.id) || 1); } catch { return 1; }
}

function renderGate() {
  const box = $("gate"), g = stage.gate;
  box.hidden = !g;
  if (!g) { box.innerHTML = ""; return; }
  box.innerHTML = `<p class="eyebrow">Loop · round <b id="gate-round">${loopRound()}</b></p>
    <h2 id="gate-title">${g.title}</h2><p class="ip-note">${g.intro}</p>
    <form id="gate-form" class="gate-form" novalidate>
      ${g.fields.map((f) => `<label>${f.label}<input type="number" name="${f.id}" min="0" max="${f.max}" step="any" inputmode="decimal"></label>`).join("")}
      ${g.check ? `<label class="gate-check"><input type="checkbox" name="check"> ${g.check}</label>` : ""}
      <div class="prompt-actions"><button type="submit" class="button primary">Check the gate</button><button type="button" class="button secondary" data-gate-reset>Back to round 1</button></div>
    </form>
    <div id="gate-result" class="gate-result" role="status"></div>`;
}

function judgeGate(form) {
  const g = stage.gate, out = $("gate-result"), v = {check: !!form.elements.check?.checked};
  for (const f of g.fields) {
    const raw = form.elements[f.id].value.trim(), n = Number(raw);
    if (!raw || !Number.isFinite(n) || n < 0 || n > f.max) {
      out.className = "gate-result is-ask";
      out.textContent = `Enter “${f.label}” as a number from 0 to ${f.max}.`;
      return;
    }
    v[f.id] = n;
  }
  const pass = g.pass(v), idx = stage.steps, next = LEVEL_STAGES[LEVEL_STAGES.indexOf(stage) + 1];
  const open = (i, label, extra) => `<button type="button" class="button ${extra && g.finalStep !== undefined ? "secondary" : "primary"}" data-open-step="${i}"${extra || ""}>${label}</button>`;
  let actions = "";
  if (g.finalStep !== undefined) actions += open(g.finalStep, `Open prompt ${g.finalStep + 1}: ${idx[g.finalStep].title}`);
  else if (pass && next) actions += `<a class="button primary" href="#${next.id}">Go to ${next.nav} →</a>`;
  if (!pass) actions += open(g.loopTo, `Start round ${loopRound() + 1} at prompt ${g.loopTo + 1}`, " data-new-round");
  out.className = "gate-result " + (pass ? "is-pass" : "is-loop");
  out.innerHTML = `<p><strong>${pass ? "✓ " : "↺ "}${pass ? g.passText : g.failText}</strong></p><div class="prompt-actions">${actions}</div>`;
}

function openStep(i) {
  markAt(i);
  if (level === "beginner") { beginnerPos[stage.id] = i; renderPrompts(); }
  $("prompt-steps").children[i]?.scrollIntoView({block: "start", behavior: "smooth"});
}

$("gate").addEventListener("submit", (e) => { e.preventDefault(); judgeGate(e.target); });
$("gate").addEventListener("click", (e) => {
  if (e.target.closest("[data-gate-reset]")) { loopRound(1); renderGate(); return; }
  const b = e.target.closest("[data-open-step]");
  if (!b) return;
  const i = +b.dataset.openStep;
  if (b.hasAttribute("data-new-round")) { loopRound(loopRound() + 1); renderGate(); }
  openStep(i);
});

// ── Project memory: this step's result, where you stopped, one project file ──
function renderMemory() {
  const slot = memory.SLOTS[stage.id], places = memory.usedIn(stage.id, LEVEL_STAGES);
  $("memory-label").textContent = slot.label;
  $("memory-hint").textContent = slot.hint;
  $("memory-used").textContent = places.length ? `Added automatically to: ${places.join("; ")}.` : "Kept in your project file.";
  $("memory-text").value = project.results[stage.id] || "";
  $("memory-msg").textContent = "";
  renderCount();
}

function renderCount() {
  const n = $("memory-text").value.trim().length;
  $("memory-count").textContent = !n ? "Nothing saved for this step yet."
    : `Saved: ${n.toLocaleString("en-US")} characters.${n > 20000 ? " That is long: keep only what a later step needs." : ""}`;
}

function setResult(text) {
  memory.setResult(project, stage.id, text);
  const ok = save();
  renderCount();
  renderTabs();
  renderStatus();
  return ok;
}

function renderStatus() {
  const saved = LEVEL_STAGES.filter((s) => (project.results[s.id] || "").trim()).length;
  const at = project.last && LEVEL_STAGES.find((s) => s.id === project.last.stage);
  $("project-where").textContent = at
    ? `You stopped at ${at.nav}, prompt ${project.last.step + 1}: ${at.steps[project.last.step].title}. Saved results: ${saved} of ${LEVEL_STAGES.length} steps.`
    : "Nothing saved yet. What you type is saved in this browser only.";
  $("project-go").hidden = !at;
}

$("memory-text").addEventListener("input", (e) => setResult(e.target.value));
$("memory-from-paste").addEventListener("click", () => {
  const text = $("paste-answer").value.trim();
  if (!text) { $("paste-msg").textContent = "Paste an answer first."; return; }
  if ((project.results[stage.id] || "").trim() && !confirm("Replace the result already saved for this step?")) return;
  $("memory-text").value = text;
  const ok = setResult(text);
  renderPrompts();
  $("paste-msg").textContent = ok ? `Saved as: ${memory.SLOTS[stage.id].label}.` : "Could not save in this browser.";
});
$("carry").checked = project.carry;
$("carry").addEventListener("change", (e) => { project.carry = e.target.checked; save(); renderPrompts(); });

$("project-go").addEventListener("click", () => {
  const {stage: id, step} = project.last;
  beginnerPos[id] = step;
  if (stage.id !== id) { stage = LEVEL_STAGES.find((s) => s.id === id); history.replaceState(null, "", "#" + id); renderAll(); }
  else renderPrompts();
  $("prompt-steps").children[step]?.scrollIntoView({block: "start", behavior: "smooth"});
});

const reload = () => { history.replaceState(null, "", location.pathname); location.reload(); };

$("project-download").addEventListener("click", () => {
  const data = {...memory.snapshot(store(), LEVEL_STAGES), project, topic: topic.value, level};
  const date = new Date().toLocaleDateString("en-CA");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([memory.exportFile(data, LEVEL_STAGES, date)], {type: "text/markdown"}));
  link.download = `my-research-project-${date}.md`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  $("project-msg").textContent = `Downloaded ${link.download}.`;
});
$("project-open").addEventListener("click", () => $("project-file").click());
$("project-file").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  try {
    if (file.size > 3_000_000) throw new Error("That file is too large to be a project file.");
    const data = memory.importFile(await file.text(), LEVEL_STAGES);
    if (memory.hasWork(memory.snapshot(store(), LEVEL_STAGES)) &&
      !confirm("Replace the project saved in this browser with the one in this file? Download yours first if you want to keep it.")) return;
    memory.restore(store(), data, LEVEL_STAGES);
    reload();
  } catch (error) {
    $("project-msg").textContent = error.message || "Could not open that file.";
  }
});
$("project-new").addEventListener("click", () => {
  if (!confirm("Start a new project? This removes the saved topic, details, results and score rounds from this browser. Download your project first if you want to keep it.")) return;
  try { memory.clear(store(), LEVEL_STAGES); reload(); }
  catch { $("project-msg").textContent = "Could not clear the saved project in this browser."; }
});

// Another tab (for example the home page Copy buttons) changed the saved project.
window.addEventListener("storage", (e) => {
  if (e.key !== "level-prompts:project") return;
  project = memory.loadProject(store());
  Object.assign(beginnerPos, project.pos);
  renderTabs(); renderPrompts(); renderStatus();
  if (document.activeElement !== $("memory-text")) renderMemory();
});

function renderAll() { renderTabs(); renderChain(); renderInputs(); renderPrompts(); renderGate(); renderMemory(); renderStatus(); renderNext(); }

function fromHash(initial) {
  // Opened without a step in the address: continue where the student stopped.
  const wanted = location.hash.slice(1) || (initial && project.last?.stage);
  const found = LEVEL_STAGES.find((s) => s.id === wanted);
  if (found && found !== stage) { stage = found; renderAll(); if (!initial) $("chain-title").scrollIntoView({block: "center"}); }
  else if (initial) renderAll();
}

document.querySelectorAll(".level").forEach((b) => b.addEventListener("click", () => {
  level = b.dataset.level;
  document.querySelectorAll(".level").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
  try { localStorage.setItem("level-prompts:level", level); } catch {}
  renderPrompts();
}));
topic.addEventListener("input", () => { try { localStorage.setItem("level-prompts:topic", topic.value); } catch {} renderPrompts(); });
res.addEventListener("input", () => {
  bValues[stage.id] = res.value;
  if (res.value) project.details[stage.id] = res.value; else delete project.details[stage.id];
  save();
  renderPrompts();
});
$("fill-example").addEventListener("click", () => { topic.value = stage.exA; res.value = bValues[stage.id] = stage.exB; renderPrompts(); });
window.addEventListener("hashchange", () => fromHash(false));

$("prompt-steps").addEventListener("click", async (e) => {
  const copy = e.target.closest("[data-copy]");
  if (copy) {
    const field = $(copy.dataset.copy), msg = copy.parentElement.querySelector("[role=status]");
    markAt(+copy.dataset.copy.slice(1));
    try { await navigator.clipboard.writeText(field.value); msg.textContent = "Copied. Paste it into your chat."; }
    catch { field.focus(); field.select(); msg.textContent = "Selected. Press Ctrl+C to copy."; }
    return;
  }
  const go = e.target.closest("[data-goto]");
  if (go) {
    beginnerPos[stage.id] = +go.dataset.goto;
    markAt(+go.dataset.goto);
    renderPrompts();
    $("prompt-steps").querySelector(".ip-now")?.scrollIntoView({block: "start", behavior: "smooth"});
    return;
  }
  const ex = e.target.closest(".ip-example");
  if (ex) openExample(ex.dataset.file, ex.textContent.trim().replace(/\s*→$/, ""));
});

// Tiny Markdown renderer for example answers (headings, tables, lists, bold, italics, links).
function inline(s) {
  return escHtml(s).replace(/>/g, "&gt;")
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])\*([^*]+)\*/g, "$1<em>$2</em>");
}
function markdown(md) {
  const lines = md.split(/\r?\n/), out = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!l.trim()) continue;
    if (/^-{3,}\s*$/.test(l)) { out.push("<hr>"); continue; }
    if (l.trim().startsWith("\\[")) {
      const block = [];
      while (i < lines.length) { block.push(lines[i]); if (lines[i].includes("\\]")) break; i++; }
      out.push(`<div class="md-math">${escHtml(block.join("\n")).replace(/>/g, "&gt;")}</div>`);
      continue;
    }
    if (l.startsWith("> ")) { out.push(`<blockquote>${inline(l.slice(2))}</blockquote>`); continue; }
    const h = l.match(/^(#{1,4})\s+(.*)/);
    if (h) { const n = Math.min(h[1].length + 1, 5); out.push(`<h${n}>${inline(h[2])}</h${n}>`); continue; }
    if (l.startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
      i--;
      const cells = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const body = rows.slice(2).map((r) => "<tr>" + cells(r).map((c) => `<td>${inline(c)}</td>`).join("") + "</tr>").join("");
      out.push(`<div class="md-table"><table><thead><tr>${cells(rows[0]).map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div>`);
      continue;
    }
    const li = l.match(/^\s*(-|\d+\.)\s+(.*)/);
    if (li) {
      const tag = li[1] === "-" ? "ul" : "ol", items = [];
      while (i < lines.length && /^\s*(-|\d+\.)\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*(-|\d+\.)\s+/, ""));
      i--;
      out.push(`<${tag}>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</${tag}>`);
      continue;
    }
    out.push(`<p>${inline(l)}</p>`);
  }
  return out.join("");
}
function showTab(visual) {
  $("tab-visual").setAttribute("aria-selected", String(visual));
  $("tab-full").setAttribute("aria-selected", String(!visual));
  $("example-visual").hidden = !visual;
  $("example-body").hidden = visual;
}
$("tab-visual").addEventListener("click", () => showTab(true));
$("tab-full").addEventListener("click", () => showTab(false));

function showAnswer(text, title, file) {
  $("example-dialog-title").textContent = title;
  const raw = $("example-raw");
  raw.hidden = !file;
  if (file) raw.href = file;
  $("example-visual").innerHTML = window.visualizeAnswer(text);
  $("example-body").innerHTML = markdown(text);
  if (text.includes("\\(") || text.includes("\\[")) renderMath($("example-body"));
  showTab(true);
  if (!$("example-dialog").open) $("example-dialog").showModal();
}

async function openExample(file, title) {
  $("example-visual").innerHTML = "<p>Loading…</p>";
  $("example-body").innerHTML = "";
  showTab(true);
  $("example-dialog-title").textContent = title;
  $("example-dialog").showModal();
  try {
    const r = await fetch(file);
    if (!r.ok) throw new Error();
    showAnswer(await r.text(), title, file);
  } catch {
    $("example-visual").innerHTML = `<p>Could not load the example here. <a href="${file}" target="_blank">Open it directly</a>.</p>`;
  }
}

$("paste-go").addEventListener("click", () => {
  const text = $("paste-answer").value.trim();
  if (!text) { $("paste-msg").textContent = "Paste an answer first."; return; }
  $("paste-msg").textContent = addRound(text);
  showAnswer(text, "Your answer", null);
});

// ── Score over rounds (saved in this browser only) ──
const ROUNDS_KEY = "level-prompts:rounds";
const loadRounds = () => { try { return JSON.parse(localStorage.getItem(ROUNDS_KEY) || "[]"); } catch { return []; } };
const saveRounds = (r) => { try { localStorage.setItem(ROUNDS_KEY, JSON.stringify(r)); } catch {} };
const hashText = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; };

function addRound(text) {
  if (/Sample answer, made up/i.test(text)) return "Sample answers are not added to your rounds.";
  const s = window.answerScore(text);
  if (!s) return "No score found in this answer, so it was not added to your rounds.";
  const rounds = loadRounds(), h = hashText(text);
  if (rounds.some((r) => r.h === h)) return "This answer is already in your rounds.";
  rounds.push({h, value: s.value, max: s.max, pct: Math.round((s.value / s.max) * 1000) / 10, step: stage.nav.replace(/^\d+\s·\s/, ""), date: new Date().toISOString().slice(0, 10)});
  saveRounds(rounds);
  renderRounds();
  return `Added as round ${rounds.length}: ${s.value}/${s.max}.`;
}

function renderRounds() {
  const rounds = loadRounds(), box = $("rounds-chart");
  $("rounds-actions").hidden = !rounds.length;
  if (!rounds.length) { box.innerHTML = `<p class="rounds-empty">No rounds yet. Paste your first scored answer above.</p>`; return; }
  const W = 640, H = 230, L = 44, R = 20, T = 20, B = 40;
  const n = rounds.length, x = (i) => L + (n === 1 ? (W - L - R) / 2 : (i * (W - L - R)) / (n - 1)), y = (p) => T + (1 - p / 100) * (H - T - B);
  const grid = [0, 25, 50, 75, 100].map((g) => `<line x1="${L}" x2="${W - R}" y1="${y(g)}" y2="${y(g)}" class="${g === 75 ? "rc-target" : "rc-grid"}"/><text x="${L - 8}" y="${y(g) + 4}" class="rc-axis" text-anchor="end">${g}</text>`).join("");
  const path = rounds.map((r, i) => `${i ? "L" : "M"}${x(i)},${y(r.pct)}`).join(" ");
  const best = rounds.reduce((a, b, i) => (b.pct > rounds[a].pct ? i : a), 0);
  const labelled = new Set([0, n - 1, best]);
  const pts = rounds.map((r, i) => `<g class="rc-pt" tabindex="0"><title>Round ${i + 1} (${r.step}, ${r.date}): ${r.value}/${r.max}</title>
      <circle cx="${x(i)}" cy="${y(r.pct)}" r="14" class="rc-hit"/><circle cx="${x(i)}" cy="${y(r.pct)}" r="5" class="rc-dot"/>
      ${labelled.has(i) ? `<text x="${x(i)}" y="${y(r.pct) - 12}" text-anchor="middle" class="rc-val">${r.value}${r.max !== 100 ? "/" + r.max : ""}</text>` : ""}
      <text x="${x(i)}" y="${H - B + 18}" text-anchor="middle" class="rc-axis">R${i + 1}</text></g>`).join("");
  const first = rounds[0], last = rounds[n - 1], diff = Math.round((last.pct - first.pct) * 10) / 10;
  box.innerHTML = `
    <p class="rounds-summary">${n === 1 ? `Round 1: <strong>${first.value}/${first.max}</strong>. Paste the next round's answer to see the trend.` : `Round 1 → round ${n}: <strong>${diff >= 0 ? "+" : ""}${diff} points</strong> (out of 100). ${last.pct >= 75 ? "Above the 75 line." : "Below the 75 line."} Use your step's loop gate to decide whether to go round again.`}</p>
    <svg viewBox="0 0 ${W} ${H}" class="rc" role="img" aria-label="Score over ${n} rounds, from ${first.pct} to ${last.pct} out of 100">
      ${grid}<text x="${L + 6}" y="${y(75) - 6}" text-anchor="start" class="rc-target-label">75 = strong</text>
      <path d="${path}" class="rc-line"/>${pts}</svg>
    <details class="rounds-table"><summary>See as a table</summary><table><thead><tr><th>Round</th><th>Step</th><th>Date</th><th>Score</th><th>Out of 100</th></tr></thead><tbody>
      ${rounds.map((r, i) => `<tr><td>${i + 1}</td><td>${r.step}</td><td>${r.date}</td><td>${r.value}/${r.max}</td><td>${r.pct}</td></tr>`).join("")}</tbody></table></details>`;
}
$("rounds-undo").addEventListener("click", () => { const r = loadRounds(); r.pop(); saveRounds(r); renderRounds(); });
$("rounds-clear").addEventListener("click", () => { if (confirm("Remove all saved rounds from this browser?")) { saveRounds([]); renderRounds(); } });
renderRounds();

// copy button inside the visual summary's follow-up box
$("example-visual").addEventListener("click", async (e) => {
  const b = e.target.closest("[data-copy-followup]"); if (!b) return;
  const field = b.parentElement.querySelector("textarea"), msg = b.parentElement.querySelector("[role=status]");
  try { await navigator.clipboard.writeText(field.value); msg.textContent = "Copied."; }
  catch { field.focus(); field.select(); msg.textContent = "Selected. Press Ctrl+C."; }
});
$("paste-sample").addEventListener("click", async () => {
  try {
    const r = await fetch("demo/sample-review-revision-plan.md");
    $("paste-answer").value = await r.text();
    $("paste-msg").textContent = "Sample pasted. Now press “Show it visually”.";
  } catch { $("paste-msg").textContent = "Could not load the sample."; }
});
// Equations: load KaTeX on first need; if offline, the raw LaTeX stays readable.
let katexReady;
function loadKatex() {
  if (katexReady) return katexReady;
  const base = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/";
  const css = document.createElement("link");
  css.rel = "stylesheet"; css.href = base + "katex.min.css";
  document.head.append(css);
  const script = (src) => new Promise((ok, fail) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = fail; document.head.append(s); });
  katexReady = script(base + "katex.min.js").then(() => script(base + "contrib/auto-render.min.js"));
  return katexReady;
}
async function renderMath(el) {
  try {
    await loadKatex();
    window.renderMathInElement(el, {delimiters: [{left: "\\[", right: "\\]", display: true}, {left: "\\(", right: "\\)", display: false}], throwOnError: false});
  } catch { /* offline: keep raw LaTeX */ }
}
$("example-close").addEventListener("click", () => $("example-dialog").close());
$("example-dialog").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

try {
  topic.value = localStorage.getItem("level-prompts:topic") || "";
  const saved = localStorage.getItem("level-prompts:level");
  if (saved && ["beginner", "researcher", "expert"].includes(saved)) {
    level = saved;
    document.querySelectorAll(".level").forEach((x) => x.setAttribute("aria-checked", String(x.dataset.level === saved)));
  }
} catch {}
fromHash(true);
