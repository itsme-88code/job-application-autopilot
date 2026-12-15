# Follow-ups by email and browser

A short, polite follow-up at the right time can move an application forward. This guide tells the agent when to follow up, through which channel, and what to send.

## When to follow up
| Situation | Timing | Channel |
|---|---|---|
| Application submitted, no reply | 7-10 business days after submit, or 3-5 days after the closing date | Email to the recruiter or hiring contact named in the posting |
| Status page unchanged for a long time | 2-3 weeks | Portal message (if the portal has one) or email |
| After an interview | Within 24 hours | Email thank-you to each interviewer |
| After an interview, no decision | On the date they gave, or 7 business days | Email |
| Offer or assessment deadline | 2 days before the deadline if anything is unclear | Email |
| Networking (no contact in posting) | Once, after applying | LinkedIn message to the recruiter or hiring manager (connection note under 300 characters) |

Do not follow up when the posting says "no phone calls or emails", when the organization (for example many governments) says it contacts only short-listed candidates, or more than twice for one application.

## Finding the contact
1. The posting itself (recruiter name, "Recruitment Consultant", email).
2. The confirmation email from the portal (reply-to address, recruiter signature).
3. The employer's careers or HR contact page.
4. LinkedIn: "<employer> recruiter" or "<employer> talent acquisition" in the job's location.
Never guess an email address; use only an address seen on an official page, a received email, or one the user gives.

## Sending
- **Email:** use the user's connected email tool (for example a Gmail or Outlook connector) or the webmail in the browser. Reply in the existing thread when one exists.
- **Browser:** portal message centres, LinkedIn messages, or a contact form on the employer's site.
- **Permission:** sending a message in the user's name needs the user's approval. At setup, ask whether the user pre-approves follow-ups that use the templates below without changes (store in `rules.md` as `Follow-ups: pre-approved templates` or `ask each time`). If the platform requires a confirmation for each message, prepare all drafts in one batch and ask once.
- After sending, write the date, channel and contact in `tracker.csv` (`follow_up_1`, `follow_up_2`, `contact`).

## Templates (keep under 120 words; fill every placeholder)

**1. No reply after applying**
> Subject: {{job_title}} ({{reference}}) - application follow-up
>
> Dear {{contact_name}},
>
> I applied for the {{job_title}} position ({{reference}}) on {{applied_date}} and wanted to confirm that my application was received. I remain very interested in the role, especially {{one_specific_point}}. I am happy to provide any further information.
>
> Thank you for your time,
> {{name}} | {{phone}}

**2. Thank-you after an interview**
> Subject: Thank you - {{job_title}} interview
>
> Dear {{contact_name}},
>
> Thank you for meeting with me today about the {{job_title}} role. I enjoyed learning about {{topic_discussed}}, and it confirmed my interest in the position. {{one_sentence_value}}
>
> Best regards,
> {{name}}

**3. Decision check after an interview**
> Subject: {{job_title}} - next steps
>
> Dear {{contact_name}},
>
> I hope you are well. I am following up on my interview for the {{job_title}} position on {{interview_date}}. I remain very interested and would be glad to answer any further questions.
>
> Kind regards,
> {{name}}

**4. LinkedIn note (under 300 characters)**
> Hi {{contact_name}}, I just applied for the {{job_title}} role at {{employer}}. My background in {{area}} fits the posting well, and I'd welcome connecting.

## Learning from follow-ups
Record which follow-ups got replies (by employer type and channel) in `lessons.md` -> "Follow-ups", and adjust timing and channel. Stop following up with employers that never reply to follow-ups.
