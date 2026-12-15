# Strategy: sector resumes, letter templates and saving tokens

## One resume per job vs. one resume per sector

| | One resume per job | One resume per sector (recommended) |
|---|---|---|
| Fit to the posting | Highest | High - jobs in one sector want the same evidence |
| Files to manage | One or two per application | One per sector (usually 3-6 total) |
| Risk of mistakes | Higher (many versions drift apart) | Lower (one source of truth per sector) |
| Agent time and tokens | High: a full rewrite each time | Low: only a short job file |
| ATS keyword match | Best | Close - add 2-4 posting keywords with `extraSkills` |

**Rule:** make a new sector only when a job needs different *evidence* (other jobs, bullets or certifications first), not different *words*.

## Cover letters: template + one custom paragraph
Letters in one sector differ mostly in the employer, title, reference number and one paragraph that answers the posting's main requirement. So:
- Keep one `letters/<sector>.md` template.
- Per job, write only `customParagraph` (two to four sentences, specific to the posting) in the job file.
- The PDF is still generated per job, because portals need a file to upload. You can delete it after submitting; the job file can rebuild it any time.

## Where to keep reusable text
| Option | Good for | Problems |
|---|---|---|
| Files in the data folder (recommended) | Templates, answers, tracker | None - versioned, portable, works with any AI agent |
| AI assistant memory | Short preferences ("pay floor $X") | Size limits, may be summarized or lost, not portable between tools, hard to edit exactly |
| Re-typing in each chat | - | Costs the most tokens and gives inconsistent text |

Store long text (letter templates, answers, profile) in files. Use assistant memory only for short pointers, for example "my job-search data is in `my-data/`".

## Token-saving habits
- Start a new chat for each batch of applications; long chats cost more for every message.
- Read the tracker first and skip jobs already applied for.
- Read only the parts of a page you need; never dump long option lists.
- Use the portal playbooks instead of exploring each site from scratch.
- Build documents with the script; do not paste full resumes into the chat.
