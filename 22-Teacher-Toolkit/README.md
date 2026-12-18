<div align="center">

# Teacher Toolkit

### Nine skills for the work around teaching, not around writing a paper

**Rubrics, quizzes, assignment redesign for the AI era, lesson plans, a syllabus, grading consistency, feedback, an AI-use policy, and accessible versions of your own material. Each one drafts from what you give it, nothing is invented about your students or your institution.**

</div>

---

## Why this folder exists

Everything else in this repository is built for the researcher's side of academic work: writing, reviewing and presenting a paper. This folder is for the other half of the job, teaching, which the rest of the repo does not cover at all.

Faculty surveys keep finding the same gap: most teachers already use AI to build materials, but far fewer have had any real training in how, and the areas they ask for help with most are grading consistency, lesson and assessment design, and a clear AI-use policy for their own classroom. These nine skills are built directly against that gap, and each is cited against real research rather than generic "best practice" claims (see each skill's own "Grounded in" section) — including being honest where that research is contested, such as AI-detector false-positive rates and the actual evidence behind Universal Design for Learning. Each skill also runs a self-critique pass before returning its draft, the same two-pass pattern this repository's `9-Proof-checker` skill uses.

## What this folder contains

| Skill | Use it when | What you get |
|---|---|---|
| [`rubric-builder/`](rubric-builder) | You have an assignment and no rubric, or an old vague one | An analytic rubric, cell by cell, with ambiguous wording flagged and fixed |
| [`quiz-exam-generator/`](quiz-exam-generator) | You need test questions from your own lecture material | Tagged questions (by Bloom's level and objective), real distractors, a full answer key, a coverage report |
| [`assignment-redesign/`](assignment-redesign) | Students can hand your assignment to a chatbot and get a passable answer | The same assignment, staged so the thinking shows: drafts, a process record, a short live check, re-weighted marks, and an honest workload estimate (never "AI-proof") |
| [`lesson-plan-designer/`](lesson-plan-designer) | You're planning one class session | A minute-by-minute plan built backward from what students should walk out able to do |
| [`syllabus-designer/`](syllabus-designer) | You're designing or revising a whole course | A full syllabus: objectives, week-by-week map, assessment weights, and a policy section (including an AI-use policy) |
| [`grading-consistency-checker/`](grading-consistency-checker) | You've already graded a batch and want a second pass | A report on submissions scored inconsistently with each other or with the rubric's own wording |
| [`feedback-generator/`](feedback-generator) | You need to turn a score into feedback the student reads | Specific, rubric-tied feedback under a length cap, consistent with the grade given |
| [`ai-policy-builder/`](ai-policy-builder) | Your syllabus has no real AI policy, or just one vague line | A per-assignment-type policy: what's allowed, what must be disclosed, how, and what happens if it isn't |
| [`differentiated-materials/`](differentiated-materials) | One lesson needs to reach students at different levels | Reading-level, English-language-learner, accessible, and scaffolded versions of the same material, same learning objective in every version |

## What this is not

It does not grade your students for you, decide a borderline case, or write your institution's policy from scratch — it fills in a draft, flags anywhere it had to guess, and leaves every judgment call that is actually yours (a specific student, a specific exception, a specific institutional rule) to you.

## Quick start

1. Open the skill folder for the task you need.
2. **In ChatGPT or Claude (browser):** use `PROMPT.md` — paste it into a new chat, then follow up as described.
3. **In Claude Code:** point it at the folder's `SKILL.md`, or copy it into `.claude/skills/`.
4. Read the output against that skill's "quality bar" before you use it with a real class.

## Sources this folder was built from

Assignment redesign: [Inside Higher Ed (Aug 2026)](https://www.insidehighered.com/news/tech-innovation/artificial-intelligence/2026/08/05/ai-detectors-are-out-new-approaches-are), [Chronicle of Higher Education](https://www.chronicle.com/article/with-ai-in-the-classroom-professors-are-walking-a-tightrope), [Colorado State TILT](https://tilt.colostate.edu/how-do-i-ai-proof-my-assignments/), [Caltech CTLO](https://ctlo.caltech.edu/documents/31838/AI_Resistant_Assignments.pdf).

Faculty-need findings: [Digital Education Council Global AI Faculty Survey (2026)](https://www.digitaleducationcouncil.com/resource-library-items/digital-education-council-global-ai-faculty-survey), [Elon University / AAC&U faculty AI survey (Jan 2026)](https://imaginingthedigitalfuture.org/wp-content/uploads/2026/01/Elon-AACU-faculty-AI-survey-full-report-1-21-26.pdf).
