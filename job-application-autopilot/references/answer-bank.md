# Screening answer bank

Copy this file to `my-data/answers.md` and fill in the user's answers once. The agent then answers the same questions the same way on every portal. Leave an answer as `ASK` when the user wants to decide each time.

| Question pattern | User's answer | Notes |
|---|---|---|
| Legally eligible / authorized to work in <country>? | | Citizen, permanent resident, permit type |
| Will you now or in the future need visa sponsorship? | | "Yes" if any visa is needed, including treaty visas |
| Citizenship (all countries) | | Security-cleared jobs need every citizenship |
| Highest education completed | | Pick the level, not the field |
| Field of study (short text) | | Keep under the character limit |
| Years of experience in <area> | ASK or rule | Count only real, related experience; round down |
| Years of supervisory / leadership experience | | Formal supervision vs. informal leadership |
| Current or former employee of this organization? | | |
| Current or former government / military employee? | | |
| Relatives working for the employer? | | |
| Conflicts of interest (side business, politics) | | |
| Disciplined or terminated in the last N years? | | |
| Valid driver's licence and clear driver abstract? | ASK | Depends on the user's record and pending tickets |
| Willing to work nights / weekends / on call / travel? | | |
| Willing to undergo security / reliability / criminal record checks? | | |
| Salary expectation | rule | E.g. "top of posted range" or a fixed number |
| Notice period / earliest start date | | |
| How did you hear about this job? | | Usually the employer's career site |
| AI notetaker / recording consent | | Privacy-first default: No |
| Text-message (SMS) marketing consent | | Default: No |
| Email contact for recruiting | | Default: Yes |
| Veteran status / disability / self-identification | | Voluntary; respect the user's choice |
| Final attestation: answers true, resume up to date | rule | Only "Yes" if it is true |

## Rules for experience-range questions
- Read every option before choosing. Ranges overlap differently on each site ("2-3", "3 to less than 5").
- Count paid and self-employed work that matches the question's wording. Do not count unrelated work.
- If the honest answer is below the posting's minimum, answer honestly and tell the user.
