<div align="center">

# Proof Checker and Proof Writer

### A second pair of eyes for the mathematics in your paper

**Find the gaps in a proof before a reviewer does. Write a missing proof step honestly, or learn that the claim cannot be proved as stated.**

</div>

---

## What is a proof checker?

If your paper has theorems, lemmas or convergence results (common in machine learning theory, optimization, statistics, federated learning and signal processing), reviewers read the proofs line by line. The most common reasons a theory paper is rejected or later corrected are:

- a step that is "obvious" but not justified,
- a theorem used without checking its conditions (for example swapping a limit and an integral without a reason to),
- constants that quietly depend on the dimension or the sample size,
- a claim in the abstract that is stronger than what the proof shows.

A **proof checker** reads your proof the way a strict referee would, lists every gap, helps you repair each one, and then checks again. It does not make your result true. It tells you whether the argument as written holds.

## What this folder contains

| Skill | Use it when | What you get |
|---|---|---|
| `proof-checker/` | You already have a proof in LaTeX and want it verified | A list of issues ranked by severity, fixes with full derivations, a re-review, and an audit report (`PROOF_AUDIT.md`, and a PDF report) |
| `proof-writer/` | You have a theorem or a sketch but not a complete proof | One of three results: (1) a full proof, (2) a corrected claim with its proof, or (3) a report saying why the claim is not currently justified |

## Why we need it

| Without it | With it |
|---|---|
| You re-read your own proof and see what you meant, not what you wrote. | An adversarial reader looks for what is missing. |
| Hidden assumptions surface in peer review, months later. | They are listed now, in a proof-obligation ledger. |
| An "AI-written proof" can sound right and be wrong. | The proof writer must label its status: *provable as stated*, *provable after weakening*, or *not currently justified*. |
| You do not know which gap is fatal and which is cosmetic. | Each issue has a severity (fatal, critical, major, minor) and an impact. |
| Fixing one step can break another. | Every fix is re-reviewed, and the theorem statements are checked again after the repair. |

## How the checker works

1. **Prepare.** Read the proof and list every claim it makes (a micro-claim inventory).
2. **Ledger.** For every theorem used, record whether its hypotheses are actually satisfied.
3. **First review.** An independent reviewer model reads the proof and reports issues from a 20-category list: logic and structure, analysis and measure theory, parameter tracking, and scope of claims.
4. **Counterexample pass.** Try to break each key lemma.
5. **Fix.** Repair each gap with a full derivation, not a hand-wave.
6. **Re-review**, up to three rounds, until the acceptance gate is met.
7. **Report.** A before-and-after audit you can keep with the paper.

**The proof passes only when:** no fatal or critical issue is open; every theorem and lemma has explicit hypotheses and justified steps; every big-O statement says what it depends on; and the counterexample pass has been run.

## Requirements and limits

- The reviewer step calls a second model through **Codex MCP** (the skill names GPT-5.4 at its highest reasoning setting). You need that connection, or you must change the reviewer setting in `SKILL.md`.
- It is an aid, not a certificate. For results that matter, have a human expert read the final proof, and consider a formal tool (Lean or Coq) for the key lemma.
- It works best on LaTeX proofs in a paper folder with a `main.tex`.

## Quick start

1. Copy the `proof-checker` and `proof-writer` folders into your Claude Code skills folder.
2. Check a proof: `/proof-checker path/to/main.tex`
   Slower and deeper: `/proof-checker path/to/main.tex --deep-fix`
3. Write a proof: `/proof-writer "Theorem: [statement]. Assumptions: [list]"`
4. Read `PROOF_AUDIT.md`. Fix or accept each item yourself.

**No install? Use the prompt below in any chat.**

```text
You are a strict referee for mathematical proofs. Read the proof below. Do not fix anything yet.
1. List every claim the proof makes, one per line.
2. For each use of a known theorem, state its hypotheses and say whether the proof shows they hold.
3. List each gap as: location | what is missing | severity (fatal, critical, major, minor).
4. For each key lemma, try to build a counterexample or say why you could not.
5. Check that the theorem statement is not stronger than what the proof shows.
Finish with a verdict: PASS or NOT PASS, and the smallest set of fixes needed.
Proof: [paste the LaTeX or text]
```
