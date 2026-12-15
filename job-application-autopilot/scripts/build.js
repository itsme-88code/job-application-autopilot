#!/usr/bin/env node
/*
 * job-application-autopilot - resume and cover letter builder
 *
 * One resume per SECTOR + one cover-letter TEMPLATE per sector.
 * A job file only adds the small per-job differences.
 *
 * Usage:
 *   node build.js --data ../my-data --job ../my-data/jobs/acme-analyst.json [--out out] [--resume-only|--letter-only]
 *
 * Data folder layout (see ../templates for examples):
 *   profile.json            contact, experience, education, certifications, languages
 *   sectors/<sector>.json   headline, summary, skills, which bullets to use
 *   letters/<sector>.md     cover letter template with {{placeholders}}
 *   jobs/<job>.json         employer, title, reference, sector, custom paragraph, extra keywords
 */
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, AlignmentType, LevelFormat, BorderStyle,
  TabStopType, Table, TableRow, TableCell, WidthType,
} = require("docx");

// ---------- args ----------
const args = process.argv.slice(2);
const arg = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const flag = (k) => args.includes(k);
const DATA = path.resolve(arg("--data", "my-data"));
const JOB = arg("--job");
const OUT = path.resolve(arg("--out", "out"));
if (!JOB) { console.error("Missing --job <file.json>"); process.exit(1); }

const readJSON = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const P = readJSON(path.join(DATA, "profile.json"));
const J = readJSON(path.resolve(JOB));
const S = readJSON(path.join(DATA, "sectors", `${J.sector}.json`));
fs.mkdirSync(OUT, { recursive: true });

// ---------- style ----------
const FONT = P.style?.font || "Calibri";
const ACCENT = P.style?.accent || "1F3A5F";
const TW = 10080; // text width, US Letter with 0.75in margins (DXA)
const run = (t, o = {}) => new TextRun({ text: t, font: FONT, size: 21, ...o });
const P_ = (children, o = {}) => new Paragraph({ children, ...o });
const nameP = () => P_([run(P.name, { size: 32, bold: true, color: ACCENT, characterSpacing: 20 })], { alignment: AlignmentType.CENTER, spacing: { after: 40 } });
const contactP = () => P_([run([P.location, P.phone, P.email, P.linkedin].filter(Boolean).join(" | "), { size: 19 })], { alignment: AlignmentType.CENTER, spacing: { after: 60 } });
const heading = (t) => P_([run(t.toUpperCase(), { bold: true, size: 22, color: ACCENT, characterSpacing: 10 })],
  { spacing: { before: 160, after: 80 }, keepNext: true, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 2 } } });
const para = (t) => P_([run(t)], { spacing: { after: 60, line: 264 } });
const bullet = (t) => P_([run(t)], { numbering: { reference: "b", level: 0 }, spacing: { after: 30, line: 252 } });
const roleLine = (l, r, before = 80) => P_([run(l, { bold: true }), run("\t" + (r || ""))],
  { keepNext: true, spacing: { before, after: 0 }, tabStops: [{ type: TabStopType.RIGHT, position: TW }] });
const orgLine = (t) => P_([run(t, { italics: true, color: "444444" })], { keepNext: true, spacing: { after: 30 } });

function skillsTable(items) {
  const cols = 3, w = Math.floor(TW / cols), none = { style: BorderStyle.NONE };
  const rows = [];
  for (let i = 0; i < items.length; i += cols) rows.push(new TableRow({ children: Array.from({ length: cols }, (_, j) => new TableCell({
    width: { size: w, type: WidthType.DXA }, borders: { top: none, bottom: none, left: none, right: none },
    margins: { top: 20, bottom: 20, left: 60, right: 60 },
    children: [P_(items[i + j] ? [run("▪  ", { color: ACCENT, size: 18 }), run(items[i + j], { size: 20 })] : [])],
  })) }));
  return new Table({ width: { size: w * cols, type: WidthType.DXA }, columnWidths: Array(cols).fill(w), rows });
}

function makeDoc(children) {
  return new Document({
    creator: P.name, lastModifiedBy: P.name, title: "", description: "",
    numbering: { config: [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•",
      alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 240 } } } }] }] },
    styles: { default: { document: { run: { font: FONT, size: 21 } } } },
    sections: [{ properties: { page: { size: { width: 12240, height: 15840 },
      margin: { top: 1008, bottom: 1008, left: 1080, right: 1080 } } }, children }],
  });
}

// ---------- resume ----------
function buildResume() {
  const skills = [...(J.extraSkills || []), ...S.skills].slice(0, S.maxSkills || 12);
  const k = [nameP(), contactP(),
    P_([run(J.headline || S.headline, { size: 20, bold: true, color: "444444" })], { alignment: AlignmentType.CENTER, spacing: { after: 120 } }),
    heading("Profile"), para(J.summary || S.summary), heading("Core Skills"), skillsTable(skills)];

  const education = () => {
    const out = [heading("Education")];
    P.education.forEach((e, i) => { out.push(roleLine(e.title, e.date, i ? 60 : 0)); out.push(orgLine(e.org)); });
    if (S.coursework) out.push(P_([run("Relevant coursework: ", { bold: true }), run(S.coursework)], { spacing: { after: 40 } }));
    return out;
  };
  if (S.educationFirst) k.push(...education());

  k.push(heading("Professional Experience"));
  const ids = S.experience || P.experience.map((e) => e.id);
  for (const id of ids) {
    const r = P.experience.find((e) => e.id === id);
    if (!r) { console.warn("Unknown experience id:", id); continue; }
    k.push(roleLine(r.title, r.date)); k.push(orgLine(r.org));
    const set = r.bullets[S.bullets] || r.bullets.default || [];
    set.forEach((t) => k.push(bullet(t)));
  }
  if (!S.educationFirst) k.push(...education());

  if (P.certifications?.length) {
    k.push(heading("Licences and Certifications"));
    const certs = S.certifications ? P.certifications.filter((c) => S.certifications.includes(c.id)) : P.certifications;
    certs.forEach((c) => k.push(P_([run(c.name), run("\t" + (c.date || ""), { color: "444444" })],
      { spacing: { after: 30 }, tabStops: [{ type: TabStopType.RIGHT, position: TW }] })));
  }
  if (P.languages?.length) { k.push(heading("Languages")); k.push(para(P.languages.join(", "))); }
  return makeDoc(k);
}

// ---------- cover letter ----------
function fill(tpl) {
  const vars = { name: P.name, employer: J.employer, job_title: J.title, reference: J.reference || "",
    custom_paragraph: J.customParagraph || "", date: J.date || new Date().toLocaleDateString("en-CA", { year: "numeric", month: "long" }),
    ...(J.vars || {}) };
  return tpl.replace(/\{\{(\w+)\}\}/g, (_, v) => {
    if (!(v in vars)) { console.warn(`Template variable {{${v}}} has no value`); return ""; }
    return vars[v];
  });
}

function buildLetter() {
  const tpl = fs.readFileSync(path.join(DATA, "letters", `${J.letter || J.sector}.md`), "utf8");
  const blocks = fill(tpl.replace(/<!--[\s\S]*?-->/g, "")).split(/\n\s*\n/).map((b) => b.replace(/\n/g, " ").trim()).filter(Boolean);
  const recipient = J.recipient || ["Hiring Committee", J.employer];
  const re = `Re: ${J.title}${J.reference ? ` (${J.reference})` : ""}`;
  const k = [nameP(), contactP(),
    P_([], { spacing: { after: 200 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 2 } } }),
    P_([run(fill("{{date}}"), { size: 22 })], { spacing: { after: 200 } }),
    ...recipient.map((t) => P_([run(t, { size: 22 })])),
    P_([run(re, { bold: true, size: 22 })], { spacing: { before: 200, after: 200 } }),
    P_([run(J.salutation || "Dear Hiring Committee,", { size: 22 })], { spacing: { after: 160 } }),
    ...blocks.map((t) => P_([run(t, { size: 22 })], { spacing: { after: 160, line: 276 } })),
    P_([run("Sincerely,", { size: 22 })], { spacing: { before: 120 } }),
    P_([run(P.name, { size: 22, bold: true })], { spacing: { before: 360 } })];
  return makeDoc(k);
}

// ---------- write ----------
(async () => {
  const safe = (s) => s.replace(/[^\p{L}\p{N} ._-]/gu, "").replace(/\s+/g, " ").trim();
  const initials = P.initials || P.name.split(/\s+/).map((w) => w[0]).join("");
  const outFiles = [];
  if (!flag("--letter-only")) {
    const f = path.join(OUT, safe(`${initials} Resume - ${S.label || J.sector}`) + ".docx");
    fs.writeFileSync(f, await Packer.toBuffer(buildResume())); outFiles.push(f);
  }
  if (!flag("--resume-only")) {
    const f = path.join(OUT, safe(`${initials} Cover Letter - ${J.title} - ${J.employer}`) + ".docx");
    fs.writeFileSync(f, await Packer.toBuffer(buildLetter())); outFiles.push(f);
  }
  outFiles.forEach((f) => console.log(f));
})();
