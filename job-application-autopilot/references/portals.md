# Portal playbooks (applicant tracking systems)

Notes from real applications. Sites change; if a step fails, read the page again before you retry. "Next page", field names and labels below are examples - confirm them on the live page.

## General order for any portal
1. Sign in (the user enters passwords; Google / Microsoft SSO is fine if the user approved it).
2. Upload documents **before** you answer questions - many portals re-render the form after an upload and clear answers.
3. Fix what the resume parser got wrong (employers, dates, education).
4. Answer dropdowns, then radios, then typed fields.
5. Re-read every value, then submit and confirm the success page.

---

## Oracle Taleo (many cities, utilities, hospitals)
- Flow is usually: Acknowledgement -> Contact -> (Diversity) -> Upload -> Eligibility -> Prescreen -> eSignature -> Review -> Submit.
- Next page button: `document.querySelector('[title*="continue to the next page"]').click()`.
- Upload one file at a time: reveal the file input, upload, click **Attach the file**.
- Each attached file has two checkboxes: **Relevant** and **Resume**. Old files from past applications stay in the list. Mark only the new resume as Resume + Relevant and the new cover letter as Relevant:
  ```js
  const RES='<resume file>.pdf', REL=[RES,'<letter file>.pdf'];
  [...document.querySelectorAll('tr')].filter(r=>r.querySelectorAll('input[type=checkbox]').length==2).forEach(r=>{
    const n=r.innerText.trim().split('\n')[0].trim(); const [rel,res]=r.querySelectorAll('input[type=checkbox]');
    const wr=REL.some(x=>n.startsWith(x)), ws=n.startsWith(RES);
    if(rel.checked!=wr) rel.click(); if(res.checked!=ws) res.click(); });
  ```
- Prescreen radios: group by `name`; read labels with `label[for=<id>]`.
- eSignature: type the full legal name exactly as on the profile.
- Review page: confirm only the two new files show "Yes", then **Complete the submission**.
- Status lives under **My Jobpage**.

## SAP SuccessFactors (many governments and large employers)
- Direct link pattern: `.../careers?company=<id>&career_ns=job_listing&career_job_req_id=<req>` -> **Apply**.
- Pages can take 30-60 seconds to load. Wait; do not reload (a reload can break the session).
- Documents carry over from the last application: replace the resume (pencil -> Upload from Device), delete the old cover letter (trash -> OK), add the new one (+ -> Upload from Device).
- **Uploading a resume to an empty profile can trigger parsing that overwrites the profile.** Check employment and education rows after any upload.
- Uploads and dropdown changes re-render the form: do documents first, then dropdowns, then radios (`[role=radiogroup]` / `[role=radio]`), then typed fields with real clicks and typing.
- Custom dropdown helper (choose the visible option list closest to the field):
  ```js
  window.__in=lab=>{const l=[...document.querySelectorAll('label')].find(l=>l.innerText.replace(/[\s*]+/g,' ').trim().startsWith(lab));return document.getElementById(l.htmlFor)};
  window.__ddn=async(lab,val)=>{const i=__in(lab);if(i.value==val)return;(i.nextElementSibling||i).click();await new Promise(r=>setTimeout(r,900));
    const ir=i.getBoundingClientRect();const uls=[...document.querySelectorAll('ul')].filter(u=>u.offsetParent&&u.innerText.includes('No Selection'));
    uls.sort((a,b)=>Math.abs(a.getBoundingClientRect().top-ir.bottom)-Math.abs(b.getBoundingClientRect().top-ir.bottom));
    const li=uls[0]&&[...uls[0].querySelectorAll('li')].find(li=>li.innerText.trim()==val);li&&li.click()};
  ```
- Submitted applications can often be edited from **My Profile -> Jobs Applied -> Update** until the closing date.

## Talemetry (embedded in some career sites, e.g. defence manufacturers)
- The form is a cross-origin iframe (`apply.talemetry.com/application/<id>`). Read the iframe `src` and open it in its own tab.
- Steps: Privacy -> Contact -> Resume upload -> Review contact -> Work history -> Education -> Questions -> Additional documents -> Submit.
- The resume parser often merges employers (later jobs labelled with the current employer) and invents education rows from certifications. Edit or delete each wrong row. A first edit sometimes does not save - check the list and repeat.
- Native selects re-render after each change: set **one** select per call, find the elements again, verify all values before **Next**. **Next** may need a second click.
- Escape opens "Are you sure you want to cancel?" - choose **No**.

## Lever (`jobs.lever.co/<company>/<id>/apply`)
- No account needed. Upload the resume first; it fills name, email and location.
- Set text fields with the native value setter, then dispatch `input` and `change`.
- Custom questions appear as "cards"; long answers go in textareas. **Additional information** (`comments`) is the place for a short cover note, work-authorization note or availability.
- Typical questions: authorized to work in the country, need sponsorship, university, how you heard, AI notetaker consent, US voluntary self-identification.

## iCIMS
- Usually needs an account with a password and an hCaptcha - the user does those steps.
- If the form resets after a failed captcha, refill and re-check every field.

## SmartRecruiters
- File input is inside shadow DOM: use the proxy-input technique.
- Forms can expire if a bot check is left unanswered; the user must answer it.

## Workday (general notes)
- Each employer has its own Workday tenant and account. The user creates the account and password.
- "Autofill with resume" parses the resume into My Experience - check every job and date.
- Dropdowns are custom listboxes: click, type to filter, press Enter, then confirm the chip shows the value.
- Questions marked "Application Questions" vary per job; voluntary disclosures and self-identification come last.

## Greenhouse (general notes)
- Usually no account. Upload resume and cover letter as files or paste text.
- Custom questions are standard inputs and selects; some use searchable dropdowns (type, then pick).
- EEO questions are optional; respect the user's stored choice.
