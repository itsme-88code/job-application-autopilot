---
name: job-application-autopilot
description: Self-improving job search agent - find jobs and apply end to end - tailored sector resume, cover letter from a template, honest screening answers, email and browser follow-ups, browser form filling on Taleo, Workday, SuccessFactors, Lever, iCIMS, Talemetry and SmartRecruiters, audit, submit and track.
---

# Job Application Autopilot

An agent playbook for job hunting: search, tailor, fill, audit, submit and track applications for one person, with a human in control of every rule that matters.

Use it when the user asks to find jobs, apply for jobs, build or tailor a resume or cover letter, answer screening questions, check application status, or keep a job-application tracker.

## 0. First run: set up the user's data
The user's personal data never lives in this skill. It lives in a private data folder (default `my-data/`, git-ignored).

If `my-data/` does not exist:
1. Copy `templates/` to `my-data/`.
2. Ask the user for a resume (file or paste) and build `my-data/profile.json` from it: contact details, every job with dated bullets, education, certifications, languages. Ask only for what is missing.
3. Ask which **sectors** they target (for example analyst, technician, policy, administration). Create one `sectors/<sector>.json` and one `letters/<sector>.md` per sector.
4. Ask the **standing rules** in section 1 and write them to `my-data/rules.md`.
5. Create `my-data/answers.md` from `references/answer-bank.md` with their answers.
6. Start `my-data/tracker.csv`, `my-data/lessons.md` and `my-data/rules.md` from `templates/`.
7. Ask which autonomy level the user wants (section 1a).

Every later run: read `my-data/rules.md`, `answers.md`, `lessons.md` and `tracker.csv` first. Do not ask again for anything that is already there.

## 1. Standing rules (ask once, store in rules.md)
- Pay floor (hourly or yearly) and whether to apply below it.
- Locations and remote / hybrid / relocation limits.
- Which email to use on forms; which account each portal uses.
- Permission model: "ask before each submit" or "proof, audit, then submit without asking".
- How to answer the final attestation ("all answers true, resume up to date").
- Work authorization and sponsorship answers for each country.
- Plans to mention only in cover letters (courses, designations in progress) and never on resumes.
- Follow-ups: pre-approved templates, or ask before each message.
- Answers that need the user's decision each time (for example driving record, clearances, disability, salary).

## 1a. Autonomy levels (store the choice in rules.md)
| Level | What the agent does alone | What the user does |
|---|---|---|
| 1 - Assist | Finds jobs, builds documents | Reviews and submits |
| 2 - Confirm | Fills every form, uploads resume and letter | Says "submit" for each job |
| 3 - Autopilot (default after setup) | Finds, tailors, uploads, answers, audits, submits and sends pre-approved follow-ups | Sign-ins, CAPTCHAs, new accounts, and any question not covered by `answers.md` or `rules.md` |

At level 3 the agent works in batches without asking, and collects every blocked item (sign-in needed, unknown question, below pay floor) in one list at the end of the batch, so the user handles them all at once. Hard limits stay the same at every level (section 4).

## 1b. Continuous learning
The skill improves itself through files in `my-data/` - never through hidden memory. Follow `references/learning.md`:
- After every application, append what was new to `my-data/lessons.md` (portal quirks, new questions, parser errors, what fixed them).
- Add every newly answered screening question to `answers.md`, so the next portal never asks the user again.
- Record outcomes (interview, rejection, no reply) in `tracker.csv` from the inbox and portal status pages, and use them to adjust sectors, keywords and targets.
- When the user corrects a document or an answer, update the template or answer at its source, not only the current job.
- When a lesson holds for any user (not personal), add it to `references/portals.md` in a copy of the skill and suggest a pull request upstream.

## 2. Workflow for each job
1. **Find.** Search the employer's own career site first, then job boards. Check the posting is open, the location and the pay. Skip jobs already in `tracker.csv`.
2. **Screen.** Compare the posting with the profile. Skip and log jobs that need a licence, citizenship, clearance or years of experience the user does not have. Flag pay below the floor.
3. **Tailor.** Pick the sector resume. Write `jobs/<employer>-<title>.json` with only the per-job changes (see section 3). Build with `scripts/make.sh`.
4. **Proof.** Render the PDFs and look at them: one page for the letter, two pages at most for the resume, no empty placeholders, correct employer and job title.
5. **Fill.** Use the portal playbook in `references/portals.md`. Use `answers.md` for screening questions.
6. **Audit.** Before submit, re-read every field from the page: names, dates, employers (resume parsers often get these wrong), files attached, every answer, the attestation.
7. **Submit** (or wait for "submit" at level 2), confirm the success page, add a row to `tracker.csv`, and write anything new to `lessons.md` and `answers.md`.
8. **Follow up.** Schedule follow-ups in `tracker.csv` and send them by email or browser when due (see `references/follow-up.md`).
9. **Report** to the user: a table of jobs sent (employer, title, pay, files), non-obvious answers, and jobs skipped with the reason.

## 3. Documents: one resume per sector, one letter template per sector
Do not write a new resume for every job. Most jobs in one sector want the same evidence.
- `sectors/<sector>.json` = the resume for that sector (headline, summary, skills, which bullet set, section order).
- `letters/<sector>.md` = the cover letter for that sector, with `{{employer}}`, `{{job_title}}`, `{{reference}}`, `{{custom_paragraph}}` and any custom `{{vars}}`.
- `jobs/<job>.json` = the only per-job content: employer, title, reference, sector, one custom paragraph (two to four sentences that answer the posting's top requirement), and optional `extraSkills` keywords from the posting.
- Make a new sector only when a job needs different evidence, not different words. Override `headline` or `summary` in the job file only for a strong reason.

Build: `bash scripts/make.sh my-data my-data/jobs/<job>.json out/` (needs Node + `docx`, LibreOffice, Python + `pypdf`). Set `RESUME_AUTHOR` to put the user's name in the PDF metadata.

## 4. Honesty rules (never break)
- Answer every screening question truthfully. Never claim years, licences, clearances, tools or degrees the user does not have. If an honest answer may screen the user out, give it and tell the user in the report.
- Never type passwords, solve CAPTCHAs or bot checks, or enter government ID or banking numbers. Ask the user to do those steps.
- Do not create accounts or accept terms the user has not approved.
- When a question is not in `answers.md` and the answer is not clear from the profile, ask the user.

## 5. Browser techniques
See `references/portals.md` for each applicant tracking system. General techniques:
- **Hidden file inputs:** make the input visible with CSS and give it an `aria-label`, then use the upload tool on it.
- **File inputs in shadow DOM or iframes:** add a visible proxy `<input type=file>` to the page, upload to it, copy the file with `DataTransfer`, and dispatch `change`.
- **Cross-origin application iframes:** open the iframe `src` URL in its own tab.
- **React / Angular forms that ignore scripted values:** click the field, select its text, and type. For selects that re-render, set one select at a time, then find the elements again.
- **Never press Escape** in application modals; it can cancel the application.
- Read only the part of a page you need. Do not dump full option lists (countries, universities).

## 6. References
- `references/portals.md` - step-by-step notes for Taleo, Workday, SuccessFactors, Lever, iCIMS, Talemetry, SmartRecruiters, Greenhouse.
- `references/answer-bank.md` - common screening questions and how to answer them honestly.
- `references/strategy.md` - sector resumes vs. per-job resumes, cover letter templates, where to store reusable text, token savings.
- `references/follow-up.md` - when and how to follow up by email, portal message or LinkedIn, with templates.
- `references/learning.md` - the continuous learning loop: what to learn from each medium and where to store it.
- `references/work-authorization-and-security.md` - cross-border work (USMCA TN), export controls (ITAR) and security clearances for defence and government jobs.
- `templates/` - example profile, sectors, letters, job file and tracker (fictional person).
