<div align="center">

# Career Ultimate

### More than a CV builder: an honest AI agent for your whole job search

**Check your CV, match it to a job, write the application, find openings, and track every step, without inventing a single fact about you.**

![Skills](https://img.shields.io/badge/skills-16-C8372B?style=for-the-badge)
![Pipeline](https://img.shields.io/badge/resume%20pipeline-12%20stages-1D1F1E?style=for-the-badge)
![Rule](https://img.shields.io/badge/rule-no%20fabrication-2E8B57?style=for-the-badge)

</div>

---

## Why do we need this skill?

A normal "AI CV builder" takes your old CV and rewrites it to sound better. That causes four problems:

| Problem with a plain CV writer | What goes wrong |
|---|---|
| **It invents things.** | Numbers, tools and titles appear that you never had. Employers find out in the interview, or in a background check. |
| **It ignores the job.** | One generic CV goes to every posting and gets filtered out. |
| **It ignores the robot.** | Many companies read CVs with an ATS (applicant tracking system) first. A fancy layout can be unreadable to it, and nobody tells you. |
| **It stops at the document.** | Finding jobs, researching the company, writing the cover letter, messaging people and tracking replies are all still done by hand. |

Career Ultimate treats the job search as a **pipeline**, not a single document, and it keeps every claim tied to evidence you gave it.

## What it does

```mermaid
flowchart LR
    A[Setup<br/>your profile and<br/>work history] --> B[Audit<br/>fix the base CV<br/>once]
    B --> C[Discover and scan<br/>find openings]
    C --> D[Evaluate<br/>A to F score<br/>for each job]
    D --> E[Tailor<br/>CV and cover letter<br/>from evidence]
    E --> F[Apply and outreach<br/>forms and messages]
    F --> G[Track and compare<br/>pipeline and weekly digest]
```

| Step | Skill | Plain-English result |
|---|---|---|
| 1 | `setup` | One-time interview: your CV, preferences and work history become a profile the agent reuses. |
| 2 | `audit` | Checks your base CV before you apply anywhere: ATS read test, style check, evidence check, skills gaps. |
| 3 | `discover`, `scan`, `network-scan` | Finds openings you did not know about, on career pages and at your contacts' companies. |
| 4 | `evaluate` | Scores a posting A to F against your real background, with an honest list of gaps and interview stories. |
| 5 | `research` | A short brief on the company: culture, news, team, smart questions to ask. |
| 6 | `tailor-resume` | A 12-stage pipeline builds a CV for that job, plus an evidence matrix showing where each claim comes from. |
| 7 | `cover-letter` | A letter where every proof point maps to your evidence. |
| 8 | `outreach` | Short LinkedIn or email messages: a hook, proof, and a clear ask. |
| 9 | `apply` | Fills Greenhouse, Lever and Workday forms in your browser from your profile. |
| 10 | `track`, `compare`, `digest`, `pipeline` | Application tracker, side-by-side comparison of offers, weekly summary, and batch processing of many postings. |

## The advantages

- **Honest by design.** The anti-fabrication rules forbid inventing employers, titles, degrees, dates, metrics, tools or publications. Each claim is labelled *Confirmed, Derived, Needs verification, Missing* or *Excluded*. Unknown numbers become `[TODO: verify metric]`, not a guess.
- **Built for the robot and the human.** A parser that imitates Workday, Greenhouse, Taleo, iCIMS and Lever tells you what an ATS would actually read, with BLOCKER, WARNING and INFO levels. Recruiter-psychology rules help the human who reads it next.
- **Measured, not guessed.** A computed match score and a keyword-coverage table show how well your CV fits a posting, so you can see what is missing before you apply.
- **Time saved on repeated work.** Profile, tailoring, forms and tracking are reused for every application.
- **Better decisions.** Evaluate and compare tell you which jobs are worth your time, and which to skip.
- **Cleaner writing.** A style linter and an AI-fingerprint polish pass remove stock phrases that make a CV sound machine-written.
- **You stay in control.** Nothing is submitted without your confirmation (see Safety).

## Who it is for

Students applying for jobs or internships, researchers moving to industry or applying for fellowships, and professionals who want to apply to many roles without sending the same generic CV each time.

## What is in this folder

| Item | What it is |
|---|---|
| `career-ultimate-v7.zip` | **Current version. Start here.** The full plugin: 16 skills, references, scripts, skills database, templates. |
| `PROMPT.md` | A copy-and-paste version for ChatGPT or Claude chat, no install needed. |
| `instrucation.txt` | Short note on the skills database. |
| `main-diagram.png` | Overview diagram. |
| `test/` | The ATS parser, the skills database (about 400 skills from O*NET and ESCO) and the template library, as separate files. |
| `version-history/` | Earlier versions and the projects it was built from. Keep for reference. |

## Quick start

**Option A: Plugin (full power).** Unzip `career-ultimate-v7.zip`, add it to Claude Code as a plugin or skills folder, then say:

1. `set up my profile` and paste your CV.
2. `audit my resume`.
3. Paste a job posting and say `evaluate this`.
4. `tailor my resume` and `write a cover letter`.
5. `track` to see your pipeline. Say `help` any time.

**Option B: Prompt only.** Open `PROMPT.md`, copy it into a new chat, attach your CV and a job posting. You get the evaluation, a tailored CV and a cover letter with the same honesty rules, but no browser automation.

## Safety

- The agent works from what **you** give it. It should ask when something is missing.
- `apply` fills forms; **you** press submit. Never let any tool submit an application, send a message or pay for anything without reading it first.
- Your profile contains personal data. Keep it in a private folder and do not commit it to a public repository.
- Check every final CV yourself. The tool reduces errors; it does not replace your review.

## Credits and licence

Career Ultimate combines ideas and parts of several open-source projects (see `ATTRIBUTION.md` inside the zip). Some parts are marked for personal use. Check each licence before redistributing or selling the package.
