# Job Application Autopilot - Self-Improving AI Agent Skill for Job Search, Resumes and Cover Letters

**An open-source Agent Skill that lets an AI assistant (Claude, or any agent that reads `SKILL.md` skills) find jobs, tailor your resume and cover letter, fill out applications on Taleo, Workday, SuccessFactors, Lever, iCIMS, Talemetry and SmartRecruiters, and track everything - honestly and with you in control.**

Built from real experience: about 30 applications to city governments, provincial government, tech and defence employers, with every portal problem written down so your agent does not have to rediscover it.

`job search automation` · `auto apply` · `job application follow-up email` · `self-improving agent` · `AI job application` · `resume builder` · `cover letter generator` · `ATS` · `applicant tracking system` · `browser automation` · `Claude skill` · `agent skills`

---

## Why use it
- **One resume per sector, not per job.** Keep 3-6 sector resumes and one cover-letter template per sector. Each new job needs only a short job file with one custom paragraph. Fewer files, fewer mistakes, far fewer tokens.
- **Portal playbooks.** Step-by-step notes for Oracle Taleo, SAP SuccessFactors, Workday, Lever, iCIMS, Talemetry, SmartRecruiters and Greenhouse, including the traps (resume parsers that overwrite your profile, forms that reset, hidden file inputs, iframes, shadow DOM).
- **Honest by design.** The agent never claims experience you do not have, never types passwords or solves CAPTCHAs, and tells you when an honest answer may screen you out.
- **Answer bank.** Answer common screening questions once (work authorization, sponsorship, salary, notice period, driving record) and reuse them everywhere.
- **Tracker.** A CSV log of every application, so the agent never applies twice and can report status.
- **Autopilot mode.** After a short setup, the agent uploads your resume and cover letter, answers known questions and submits on its own. You only handle sign-ins, CAPTCHAs and new questions, collected in one list per batch.
- **Follows up for you.** Tracks when each application needs a follow-up and sends it by email (Gmail/Outlook connector or webmail), portal message or LinkedIn, using short professional templates - including interview thank-you notes.
- **Learns continuously.** Every application, portal quirk, new question, inbox reply and status change is written back to your files, so the agent gets faster and better targeted over time. Can run on a schedule.
- **Your data stays private.** Personal data lives in `my-data/`, which is git-ignored.

## What is inside

```
job-application-autopilot/
├── SKILL.md                       # the agent's instructions
├── references/
│   ├── portals.md                 # ATS playbooks (Taleo, SuccessFactors, Workday, Lever, iCIMS...)
│   ├── answer-bank.md             # screening questions, answered once
│   ├── follow-up.md               # email / browser follow-ups + templates
│   ├── learning.md                # continuous learning loop
│   ├── strategy.md                # sector resumes vs per-job resumes, token savings
│   └── work-authorization-and-security.md   # TN visa, ITAR, security clearances
├── scripts/
│   ├── build.js                   # DOCX resume + cover letter builder (docx-js)
│   └── make.sh                    # build -> PDF -> clean metadata
└── templates/                     # fictional example data to copy into my-data/
    ├── profile.json
    ├── sectors/analyst.json, technician.json
    ├── letters/analyst.md, technician.md
    ├── jobs/example-job.json
    ├── rules.md, lessons.md       # your rules, autonomy level, lessons learned
    └── tracker.csv
```

## Install

**Claude (claude.ai, desktop or mobile):** download this repo as a ZIP, or zip the `job-application-autopilot/` folder, and upload it as a skill in Settings (Capabilities / Skills). Availability depends on your plan and organization settings.

**Claude Code:** copy the folder into your skills directory:
```bash
git clone https://github.com/itsme-88code/job-application-autopilot.git
cp -r job-application-autopilot/job-application-autopilot ~/.claude/skills/
```

**Other agents:** point the agent at `job-application-autopilot/SKILL.md` as its instructions.

For browser form filling, the agent needs a browser tool (for example Claude in Chrome). For document building: Node.js with the `docx` package, LibreOffice and Python with `pypdf`.

## Quick start
1. Ask your agent: *"Set up job-application-autopilot for me"* and give it your current resume. It creates `my-data/` with your profile, sectors, letter templates, rules and answer bank.
2. Ask: *"Find and apply for operations analyst jobs in Calgary paying at least $40/hr."*
3. The agent searches, screens, tailors, fills, audits, submits (or asks first - your choice) and reports a table of what it sent and what it skipped.

Build documents yourself:
```bash
cd job-application-autopilot/scripts
bash make.sh ../templates ../templates/jobs/example-job.json ./out
```

## Example job file
```json
{
  "employer": "City of Example",
  "title": "Operations Analyst",
  "reference": "Job 12345",
  "sector": "analyst",
  "customParagraph": "Your posting asks for someone who can map processes and measure results...",
  "extraSkills": ["Process mapping", "Lean"]
}
```

## Companion skill

**[LinkedIn Profile Autopilot](https://github.com/itsme-88code/linkedin-profile-autopilot)** — audit and rewrite your LinkedIn profile against the same target postings, using the same `my-data/profile.json`, so your resume and LinkedIn match.

## Responsible use
- Apply only to jobs you would accept, and answer every question truthfully.
- Respect each site's terms of use. Do not use this to mass-apply or to bypass bot checks.
- You are responsible for every application submitted in your name. Review the agent's report.
- The work-authorization notes are general information, not legal or immigration advice.

## Contributing
Portals change often. Pull requests are welcome for:
- new or updated portal playbooks (Workday, Greenhouse, Ashby, SAP, PeopleSoft, government portals),
- more sector templates,
- improvements to the builder.

Please never commit real personal data.

## License
MIT - see [LICENSE](LICENSE).
