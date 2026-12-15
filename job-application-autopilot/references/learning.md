# Continuous learning loop

The agent gets better with every application by writing what it learns to plain files in `my-data/`. Files are exact, portable between AI tools, and easy for the user to read, edit or undo. Do not rely on chat history or assistant memory for anything that must be reused.

## What to learn, from where

| Source (medium) | What to capture | Where it goes |
|---|---|---|
| Job postings | Keywords, required credentials, pay ranges, closing dates | `jobs/<job>.json`, `tracker.csv`; recurring keywords -> sector `skills` |
| Application forms | New screening questions and the user's answers | `answers.md` |
| Portal behaviour | Steps, selectors, traps, fixes, load times | `lessons.md` (personal) or `references/portals.md` (general) |
| Resume parsers | Fields they get wrong for this user | `lessons.md` -> "Parser fixes" |
| Inbox (email) | Receipts, interview invites, assessments, rejections | `tracker.csv` status and date |
| Portal status pages | Stage changes ("Hiring Manager Review", "Declined") | `tracker.csv` |
| User feedback | Edits to letters, corrected answers, new rules, preferences | the source template, `answers.md`, `rules.md` |
| Follow-up replies | Which channel and timing got answers | `lessons.md` -> "Follow-ups" |
| Interviews and assessments | Questions asked, what went well | `lessons.md` -> "Interview notes"; strengthen sector bullets |
| Labour market | Which sectors reply, typical pay, new employers | `lessons.md` -> "Targeting"; adjust sectors and search terms |
| Documents the user shares | New certificates, courses, jobs | `profile.json` (with the user's confirmation) |

## The loop (run after each application and after each batch)
1. **Capture** - write new facts to the right file immediately, in one line each, with the date.
2. **Promote** - a lesson seen twice becomes a rule: move it into `rules.md`, `answers.md`, a sector file or the portal playbook.
3. **Measure** - every 10 applications, or weekly, summarize from `tracker.csv`: reply rate per sector, per portal and per pay band.
4. **Adapt** - change sector headlines, summaries, keywords and search targets toward what gets replies. Retire sectors with no replies after a fair sample (about 10 applications).
5. **Prune** - keep `lessons.md` short: merge duplicates and delete lessons that no longer apply (portals change).
6. **Report** - tell the user in one short list what changed and why.

## Rules for learning
- Learn facts only from the user, from official pages or from what actually happened. Never invent experience or credentials to match postings.
- Ask the user before changing `profile.json` facts (dates, titles, credentials).
- A new answer to a screening question is stored only after the user gives or confirms it.
- Keep personal data in `my-data/`. Only general, non-personal lessons go back into the public skill.

## Running on a schedule
If the agent platform supports scheduled tasks, set one up (for example weekdays at a quiet hour) with the instruction: *"Run job-application-autopilot: check inbox and portal statuses, update tracker, send due follow-ups, find new matching jobs, apply at my autonomy level, update lessons, and send me the batch report and blocked items."*
