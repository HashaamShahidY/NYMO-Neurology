// NYMO Neurology: site settings, menus, page data and copy.
// Homepage copy is the brief's own wording. Inner pages are written from the brief's feature list.
// Content rules (brief), please keep:
//   - No medicine or brand names. Say "anti-seizure medicines", "rescue medication", "high-risk medicines".
//     The one exception is valproate, on /epilepsy-care-plans-safety-reviews/ only.
//   - Never say the software predicts, detects or prevents seizures, or reduces epilepsy deaths.
//     It helps clinicians record and review.
//   - AI drafts letters and summaries only. A clinician approves everything.
//   - NYMO records driving advice. It does not decide who may drive.
//   - Say "person with epilepsy", "seizure" and "carer".
//   - No ADHD or autism search terms (they belong to NYMO Neuro).
import type { PhotoRef } from "@/components/site/Photo";
import type { IconName } from "@/components/core/icons";

export type Card = { icon?: IconName; t: string; p: string; l: [string, string]; img?: PhotoRef };
export type Feature = [icon: IconName, title: string, text: string];
export type Faq = [question: string, answer: string];
export type NavItem = [label: string, href: string, desc: string];
export type NavGroup = { id: string; label: string; accent?: boolean; promo?: { text: string; href: string; cta: string }; items: NavItem[] };
export type MockName =
  | "timeline" | "diary" | "trend" | "caseload" | "referrals" | "careplan" | "safety" | "driving" | "medsafety" | "headache"
  | "parkinsons" | "longterm" | "exam" | "tests" | "dose" | "portal" | "ai" | "reports";
export type Row = { h2: string; p: string[]; ticks?: string[]; callout?: string; mock: MockName };
export type InnerPage = {
  slug: string; group: string | null; h1: string; title: string; meta: string; lead: string;
  problem: { h2: string; p: string[] };
  rows: Row[];
  featuresH2: string; features: Feature[];
  /** Show the six-step patient journey */
  journey?: boolean;
  related: string[]; faqs: Faq[];
};

export const SITE = {
  name: "NYMO Neurology",
  origin: process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://neurology.nymoclinic.co.uk", // subdomain to be confirmed (brief)
  phone: "0330 088 7169",
  tel: "+443300887169",
  email: "", // to be confirmed by NYMO
  login: "https://app.nymoclinic.co.uk/login", // existing NYMO login: brief says URL to be confirmed
  company: "Nymo Health Ltd",
  // Companies House record; the address is also on NYMO's own Neuro policy pages
  companyNo: "16492528",
  address: "The Exchange, 26 Haslucks Green Road, Shirley, B90 2EL",
  year: 2026,
  slim: "For neurologists and epilepsy services",
  strap: "Specialist clinical software for neurology and epilepsy providers.",
  notice: "NYMO provides software to neurology and epilepsy services. We do not give medical advice or provide treatment. If you are a patient, please contact your clinic or GP. If someone is having a seizure that lasts more than 5 minutes, call 999.",
};

// Footer column 6. Brief: add each link when that site is live, so those without one have no href yet.
export const SUITE: [string, string | null][] = [
  ["NYMO Clinic", "https://www.nymoclinic.co.uk/"],
  ["NYMO Neuro (ADHD and autism)", "https://www.nymoneuro.co.uk/"],
  ["NYMO Diagnostics", null],
  ["NYMO Pain Management", null],
  ["NYMO Care", "https://www.nymocare.co.uk/"],
];

export const ASSURANCE: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129", "Independently penetration tested"];
export const TRUST: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129 clinical safety", "Independently penetration tested"];

/* ---------------- addresses ---------------- */
const EPI = "/epilepsy-clinic-software/", DIARY = "/seizure-diaries/", PLANS = "/epilepsy-care-plans-safety-reviews/";
const MIG = "/migraine-headache-clinic-software/", PARK = "/parkinsons-movement-disorders/", LONG = "/long-term-condition-monitoring/";
const PRAC = "/neurology-practice-management-software/", TESTS = "/neurological-assessments-investigations/", MEDS = "/medication-management-prescribing/";
const PORT = "/patient-carer-portals/", AI = "/ai-documentation-reporting/", SEC = "/security-compliance-integrations/";

/* ---------------- header menu, in the order the brief sets ---------------- */
export const NAV: NavGroup[] = [
  {
    id: "epilepsy", label: "Epilepsy", accent: true,
    promo: { text: "Running an epilepsy service? See how NYMO supports care plans, diaries and safety reviews", href: EPI, cta: "Epilepsy clinic software" },
    items: [
      ["Epilepsy clinic software", EPI, "First-seizure referrals, reviews, specialist nurses and reporting"],
      ["Seizure monitoring and diaries", DIARY, "Seizure records, phone diaries, witness video and trend charts"],
      ["Care plans and safety reviews", PLANS, "Care plans, rescue medication plans, safety and driving discussions"],
    ],
  },
  {
    id: "conditions", label: "Conditions",
    items: [
      ["Migraine and headache", MIG, "Headache diaries, days per month and response to treatment"],
      ["Parkinson’s and movement disorders", PARK, "Timed medicine schedules, symptom diaries and falls"],
      ["Long-term condition monitoring", LONG, "Multiple sclerosis and other conditions: relapses, scores and due dates"],
    ],
  },
  {
    id: "platform", label: "Platform",
    items: [
      ["Practice management", PRAC, "Referrals, appointments, team meetings and invoicing"],
      ["Assessments and investigations", TESTS, "Examination templates, rating scales, and EEG, scan and test tracking"],
      ["Medication and prescribing", MEDS, "Prescribing, dose-change plans, monitoring and shared care"],
      ["Patient and carer portals", PORT, "Booking, forms, diaries, carer access and messages"],
      ["AI documentation and reporting", AI, "Letters and summaries for you to approve, plus service reports"],
    ],
  },
];
export const NAV_LINKS: [string, string][] = [["Security", SEC], ["Pricing", "/pricing/"]];

/* ---------------- photos (Unsplash licence: public/images/CREDITS.md) ---------------- */
export const PH = {
  hero: ["hero-neurology-consultation", "A doctor holding up a head X-ray and explaining it to an older patient"],
  epilepsy: ["epilepsy-clinic-appointment", "A specialist taking notes while talking with a patient across a desk"],
  diary: ["seizure-diary-on-phone", "A person sitting at home with headphones on, smiling at their phone"],
  plans: ["care-plan-family", "A clinician going through a folder with a young person and their parents"],
  migraine: ["headache-clinic-consultation", "A patient listening to a clinician, with a brain scan open on a laptop"],
  parkinsons: ["movement-disorder-review", "An older person talking with a doctor on a sofa at home"],
  longterm: ["long-term-condition-review", "A consultant explaining the next steps to a patient"],
  practice: ["neurologist-at-desk", "A consultant typing at a desk in a consulting room"],
  tests: ["reviewing-scan-results", "Two clinicians looking at head scans on a computer"],
  meds: ["medication-discussion", "A doctor talking with an older patient, with medicines on the desk"],
  portal: ["patient-portal-at-home", "An older couple using a laptop together at home"],
  ai: ["writing-clinic-letter", "A clinician typing on a keyboard beside a stethoscope"],
  security: ["clinic-team-computer", "Two clinicians reading a tablet together"],
} satisfies Record<string, PhotoRef>;

export const PAGE_PHOTOS: Record<string, PhotoRef> = {
  [EPI]: PH.epilepsy, [DIARY]: PH.diary, [PLANS]: PH.plans, [MIG]: PH.migraine, [PARK]: PH.parkinsons, [LONG]: PH.longterm,
  [PRAC]: PH.practice, [TESTS]: PH.tests, [MEDS]: PH.meds, [PORT]: PH.portal, [AI]: PH.ai, [SEC]: PH.security,
};

/* ---------------- homepage ---------------- */
export const AUDIENCES: Card[] = [
  { t: "Independent neurologists", p: "Run your private practice, from referral to letter, with less admin.", l: ["Practice management", PRAC], img: PH.practice },
  { t: "Epilepsy clinics", p: "Support people with epilepsy between appointments, not just during them.", l: ["Epilepsy clinic software", EPI], img: PH.epilepsy },
  { t: "Neurological assessment providers", p: "Structure assessments, track investigations and send reports on time.", l: ["Assessments and investigations", TESTS], img: PH.tests },
  { t: "Specialist neurological services", p: "Coordinate consultants, nurses and therapists across conditions and sites.", l: ["Long-term condition monitoring", LONG], img: PH.security },
];

export const EPILEPSY_CARE: Feature[] = [
  ["alert", "First-seizure referrals", "Flag suspected first seizures so they are booked urgently."],
  ["record", "Seizure records", "Record seizure type, frequency, triggers and recovery in a consistent way."],
  ["mobile", "Seizure diaries", "Patients and carers log seizures on their phone, with witness video if they wish."],
  ["clipboard", "Care plans", "Create individual care and rescue medication plans to share with families and schools."],
  ["users", "Specialist nurse caseloads", "Manage reviews, phone calls and advice-line contacts in one list."],
  ["repeat", "Transition to adult services", "Plan and record the move from children’s to adults’ care."],
];

export const DIARY_TICKS = ["Quick seizure logging on any phone", "Optional video from a witness", "Trend charts over weeks and months", "Diaries shared only with the patient’s consent"];

export const SAFETY: { h3: string; p: string; mock: MockName }[] = [
  { h3: "Seizure safety and risk discussions", p: "National guidance asks epilepsy services to talk with people about safety, including the rare risk of sudden death in epilepsy. NYMO gives you a place to record each discussion and when it is next due.", mock: "safety" },
  { h3: "Driving advice", p: "Record that the person was told about their legal duty to tell the DVLA after a seizure, and when.", mock: "driving" },
  { h3: "High-risk medicine safety programmes", p: "Set reminders for annual reviews, keep signed risk forms, and record second-specialist sign-off where it is required.", mock: "medsafety" },
];

export const CONDITIONS: Card[] = [
  { t: "Migraine and headache", p: "Headache diaries, headache days per month and response to treatment.", l: ["Migraine and headache", MIG], img: PH.migraine },
  { t: "Parkinson’s and movement disorders", p: "Timed medicine schedules, symptom and “on/off” diaries, and falls.", l: ["Parkinson’s and movement disorders", PARK], img: PH.parkinsons },
  { t: "Multiple sclerosis and long-term conditions", p: "Relapses, disability scores and monitoring that is due.", l: ["Long-term condition monitoring", LONG], img: PH.longterm },
];

export const JOURNEY: [step: string, text: string][] = [
  ["Refer", "Receive referrals from GPs, insurers and patients, with urgent cases flagged."],
  ["Prepare", "Send questionnaires and diaries before the first appointment."],
  ["Assess", "Use neurological examination templates and rating scales."],
  ["Investigate", "Request EEGs, scans and tests, and track every result."],
  ["Treat", "Prescribe, plan dose changes and share care with the GP."],
  ["Review", "Follow diaries and due dates, and book reviews on time."],
];

export const PORTAL_LIST = ["Book and manage appointments", "Complete forms before the visit", "Keep seizure, headache and symptom diaries", "See care plans and letters", "Send secure messages to the clinic", "Give a carer access, with the patient’s agreement"];

export const PRACTICE: [string, string][] = [
  ["Appointments", "In-person and video clinics across several sites."],
  ["Team meetings", "Multidisciplinary meeting agendas, outcomes and actions."],
  ["Invoicing", "Self-pay, insurer billing and pre-authorisations."],
  ["Reporting", "Caseloads, waiting times, overdue reviews and safety-review completion."],
];

export const PRODUCTS: [name: string, text: string, badge: string, core: boolean][] = [
  ["NYMO Clinic", "Booking, records and day-to-day practice management.", "Cl", true],
  ["NYMO Smart AI", "Letters and summaries drafted for your approval.", "AI", true],
  ["NYMO Pay", "Invoices and patient payments.", "Pay", false],
  ["NYMO Workforce", "Rotas and team management.", "Wf", false],
];
// Name and logo (public/integrations/<logo>.svg, see CREDITS.md there). No logo for NHS services:
// the NHS identity may only be shown with permission.
export const INTEGRATIONS: [name: string, logo: string | null][] = [
  ["NHS services including EPS and the NHS Spine", null], ["Laboratory connections", null],
  ["Zoom", "zoom"], ["Google Calendar", "google-calendar"], ["Outlook", "outlook"], ["Xero", "xero"], ["Stripe", "stripe"],
];

export const SECURITY_LINE = "Patient data is held in the UK, access is controlled by role, and every action is recorded in an audit trail.";
export const SECURITY: { t: string; p: string }[] = [
  { t: "Held in the UK", p: "Patient data is held in the UK." },
  { t: "Access by role", p: "Consultants, nurses, therapists and administrators see what their role needs." },
  { t: "A full audit trail", p: "Every action is recorded, so you can see who did what and when." },
  { t: "Consent for sharing", p: "Diaries and carer access are shared only with the patient’s agreement." },
];

// Homepage FAQs (brief section 14)
export const FAQS: Faq[] = [
  ["What is NYMO Neurology?", "It is clinical software for UK neurology and epilepsy services. It covers referrals, diaries, care plans, investigations, prescribing, portals and letters."],
  ["Is it suitable for an epilepsy clinic?", "Yes. Epilepsy is at the centre of the product, with seizure records, diaries, care plans, safety reviews and nurse caseloads."],
  ["Can patients and carers record seizures?", "Yes. They can log seizures on their phone, and the clinic sees trends over time."],
  ["Can we record safety and driving discussions?", "Yes. You can record each discussion, what was advised and when the next review is due."],
  ["Does it support medicine safety programmes?", "Yes. You can set review reminders and keep signed risk forms with the patient record."],
  ["Can we use it for migraine, Parkinson’s and MS?", "Yes. Each condition has its own templates, diaries and monitoring."],
  ["Does the AI make clinical decisions?", "No. It drafts letters and summaries for a clinician to check and approve."],
  ["How is data protected?", "Data is held in the UK, access is controlled by role and activity is recorded in an audit trail. Our security page lists our current assurance."],
  ["How long does it take to get started?", "We map your services, set up your templates and train your team. Timing depends on the size of your practice."],
  ["How much does it cost?", "The price depends on your team size and the features you need. Request a quote and we will explain the options."],
];

/* ---------------- inner pages ---------------- */
const FAQ_START = FAQS[8], FAQ_COST = FAQS[9];

export const INNER: InnerPage[] = [
  {
    slug: EPI, group: "Epilepsy", h1: "Epilepsy clinic software",
    title: "Epilepsy Clinic Software UK | NYMO Neurology",
    meta: "Epilepsy clinic software for UK services. Flag first-seizure referrals, run nurse caseloads, keep one epilepsy patient record and report on overdue reviews.",
    lead: "One place for first-seizure referrals, seizure records, care plans, specialist nurse caseloads and service reports.",
    problem: { h2: "Most epilepsy care happens between appointments", p: [
      "A person with epilepsy may see their consultant a few times a year. The seizures, phone calls, dose changes and worries in between often sit in different notebooks, inboxes and spreadsheets.",
      "NYMO brings them into one epilepsy patient record, so whoever picks up the phone can see the whole picture.",
    ] },
    rows: [
      { h2: "Six months of seizures, seen in one view", mock: "timeline", p: ["Every seizure is a marker on the timeline. Medicine changes sit above them as labelled bands, so the team can talk about what has changed and when."], ticks: ["Seizure type, using standard classification", "Length, triggers, recovery and witness notes", "Entries from patients, carers and staff in one record"] },
      { h2: "First-seizure referrals that stand out", mock: "referrals", p: ["Referrals arrive from GPs, insurers and patients in one list. Mark a suspected first seizure and it moves to the top, ready for urgent booking."], ticks: ["Triage notes kept with the referral", "Urgent cases shown with a clear label", "Nothing left waiting in an inbox"] },
      { h2: "One caseload for your epilepsy specialist nurses", mock: "caseload", p: ["Reviews that are due, calls to return and advice-line contacts sit side by side. Each one is recorded against the person’s record when it is done."], ticks: ["Reviews by due date", "Phone calls and advice-line contacts", "Shared by the whole nursing team"] },
    ],
    featuresH2: "What epilepsy teams use every day",
    features: [
      ["alert", "Urgent booking", "Flag suspected first seizures so they are booked urgently."],
      ["record", "Seizure records", "Type, date, time, length, triggers, recovery and witness notes."],
      ["clipboard", "Care plans", "Individual plans to share with the patient, family, school or care home."],
      ["repeat", "Transition plans", "Plan and record the move from children’s to adults’ services."],
      ["user", "Pregnancy planning reviews", "Flags for people who may become pregnant and are taking high-risk medicines."],
      ["chart", "Service reports", "Caseloads, waiting times, overdue reviews and safety-review completion."],
    ],
    journey: true,
    related: [DIARY, PLANS, PORT],
    faqs: [FAQS[1], ["Can our epilepsy specialist nurses have their own caseload?", "Yes. Nurses can see their reviews, calls and advice-line contacts in one list, and record each one against the patient’s record."], ["Can we plan the move from children’s to adults’ services?", "Yes. You can create a transfer plan, record who is involved and keep the history with the patient’s record."], FAQ_START],
  },
  {
    slug: DIARY, group: "Epilepsy", h1: "Seizure monitoring and patient diaries",
    title: "Seizure Diary Software for Clinics | NYMO Neurology",
    meta: "Seizure diary software for UK epilepsy clinics. Patients and carers log seizures on a phone, and your team sees trends next to each medicine change.",
    lead: "Patients and carers record seizures as they happen. Your team sees the pattern before the appointment starts.",
    problem: { h2: "It is hard to remember three months of seizures", p: [
      "Paper diaries get lost, and some seizures are only seen by someone else. A review can spend its first ten minutes trying to piece together what happened.",
      "With NYMO, the person or their carer makes a short entry on a phone at the time. The clinic sees it in the record.",
    ] },
    rows: [
      { h2: "A diary that takes less than a minute", mock: "diary", p: ["Choose the type of seizure, how long it lasted and add a note. A witness can add a video if the person wishes."], ticks: DIARY_TICKS.slice(0, 2).concat("Triggers, recovery and notes", "Shared only with the patient’s consent") },
      { h2: "Trends next to medicine changes", mock: "trend", p: ["Charts show how often seizures were recorded over weeks and months. Each medicine change is a labelled band behind the chart."], callout: "The charts show what has been recorded. They do not predict or detect seizures." },
      { h2: "A timeline for every person", mock: "timeline", p: ["Choose a month to see each entry, its type and length, and what else changed at the time."] },
    ],
    featuresH2: "What a seizure record can hold",
    features: [
      ["record", "Seizure type", "Recorded in a consistent way, using standard classification."],
      ["calendar", "Date, time and length", "Captured at the time, not from memory."],
      ["search", "Triggers and recovery", "What came before, and how the person felt afterwards."],
      ["user", "Witness notes", "What the family member, carer or colleague saw."],
      ["video", "Witness video", "An optional upload, if the person wishes."],
      ["chart", "Frequency charts", "By week or by month, next to medicine changes."],
    ],
    related: [EPI, PLANS, PORT],
    faqs: [FAQS[2], ["Who can see a patient’s diary?", "The clinic, and any carer the patient has agreed to. Diaries are shared only with the patient’s consent."], ["Does the diary alert someone during a seizure?", "No. It is a record for the clinic to review, not an alarm or an emergency service. If a seizure lasts more than 5 minutes, call 999."], ["Can staff add a seizure for a patient?", "Yes. If someone calls the clinic, a member of staff can add the seizure to the same record."]],
  },
  {
    slug: PLANS, group: "Epilepsy", h1: "Epilepsy care plans and safety reviews",
    title: "Epilepsy Care Plans & Safety Reviews | NYMO Neurology",
    meta: "Create epilepsy care plans and rescue medication plans, and record safety, driving and medicine safety discussions with review dates, in one patient record.",
    lead: "Care plans people can use, and a clear record of the safety conversations national guidance expects.",
    problem: { h2: "Important conversations deserve a proper record", p: [
      "Talking about risk, driving and medicines takes care. If the discussion is buried in a letter, the next clinician may not know it took place, or when it should happen again.",
      "NYMO gives each conversation its own entry, with what was said, who was there and when it is next due.",
    ] },
    rows: [
      { h2: "A care plan everyone can follow", mock: "careplan", p: ["Set out how the person’s seizures usually look, what helps and who to call. Add a rescue medication plan that says who can give it, when, and what to do next."], ticks: ["Shared with the patient, family, school or care home", "Clear steps for the people who are there", "Each version dated and kept"] },
      { h2: "Safety and risk discussions", mock: "safety", p: ["Record discussions about seizure safety and the rare risk of sudden death in epilepsy (SUDEP). Set the date for the next one before the person leaves."], callout: "NYMO helps clinicians record and review these discussions. It does not score or predict risk." },
      { h2: "Driving advice, recorded", mock: "driving", p: ["Record that the person was told about their legal duty to tell the DVLA, who told them and when. NYMO records the advice. It does not decide who may drive."] },
      { h2: "Valproate safety programme", mock: "medsafety", p: ["Set reminders for annual reviews, keep each signed Risk Acknowledgement Form with the record, and note the second specialist’s sign-off where it is required.", "The clinical decisions, and following current MHRA guidance, stay with your specialists."], ticks: ["Annual review reminders", "Risk Acknowledgement Form records", "Second-specialist sign-off"] },
    ],
    featuresH2: "Records for the conversations that matter",
    features: [
      ["clipboard", "Individual care plans", "Written with the person and shared with the people they choose."],
      ["pharmacy", "Rescue medication plans", "Who can give it, when, and what to do next."],
      ["shield", "Safety reviews", "A dated record of each discussion and the next review."],
      ["doc", "Signed forms", "Risk forms kept with the patient’s record."],
      ["user", "Pregnancy planning reviews", "Flags for people who may become pregnant and are taking high-risk medicines."],
      ["chart", "Completion reports", "See which reviews are done and which are overdue."],
    ],
    related: [EPI, DIARY, MEDS],
    faqs: [FAQS[3], ["Can we share a care plan with a school?", "Yes, with the right consent. You can share an individual plan with the family, school or care home, and record who has it."], ["Does NYMO decide whether someone can drive?", "No. It records that the advice was given, by whom and when. Decisions about driving are made by the DVLA."], ["How does the valproate safety programme work in NYMO?", "You set the annual review date, store the signed Risk Acknowledgement Form and record second-specialist sign-off where it is required. NYMO reminds your team when something is due."]],
  },
  {
    slug: MIG, group: "Conditions", h1: "Migraine and headache clinic software",
    title: "Migraine & Headache Clinic Software | NYMO Neurology",
    meta: "Software for UK migraine and headache clinics. Headache diaries on a phone, headache days per month, triggers and response to treatment in one record.",
    lead: "Headache diaries, headache days per month and response to treatment, ready before the review.",
    problem: { h2: "“How many headache days a month?” should be easy to answer", p: [
      "Every headache review needs that number, and most people have to guess it.",
      "A short diary entry each day gives you a count you can both trust.",
    ] },
    rows: [
      { h2: "Headache days, counted for you", mock: "headache", p: ["Patients mark each headache day on their phone. NYMO adds up the month and shows it next to earlier months. Select a day to try it."], ticks: ["Headache days per month", "Possible triggers", "Days when acute medicine was taken"] },
      { h2: "Response to treatment over time", mock: "dose", p: ["Keep the treatment plan, each dose change and the review date next to the diary, so you can see what was tried and what followed."] },
    ],
    featuresH2: "Built around the headache review",
    features: [
      ["calendar", "Headache diaries", "Quick daily entries on a phone."],
      ["chart", "Days per month", "Counted automatically and shown month by month."],
      ["search", "Trigger tracking", "Sleep, stress, food or anything the person wants to note."],
      ["pharmacy", "Treatment response", "What was tried, for how long, and how the diary changed."],
      ["form", "Questionnaires", "Sent before the appointment and scored automatically."],
      ["layout", "Headache templates", "Structured notes your clinic can edit."],
    ],
    related: [MEDS, PORT, LONG],
    faqs: [["Can patients keep a headache diary on their phone?", "Yes. They mark headache days, possible triggers and medicine taken, and your team sees the monthly total."], ["Can we change the headache templates?", "Yes. Each condition has structured notes that your clinic can edit."], FAQS[5], FAQ_START],
  },
  {
    slug: PARK, group: "Conditions", h1: "Parkinson’s and movement disorder management",
    title: "Parkinson’s Clinic Software UK | NYMO Neurology",
    meta: "Software for Parkinson’s and movement disorder clinics. Timed medicine schedules, symptom and on/off diaries, and falls records in one place for your team.",
    lead: "Timed medicine schedules, symptom and “on/off” diaries, and falls, in one record for the whole team.",
    problem: { h2: "With Parkinson’s, timing matters", p: [
      "A dose taken late can change the whole day. Knowing when medicines were taken, and how the person felt in the hours between, helps you plan the next change.",
      "NYMO keeps the schedule, the diary and the falls record together.",
    ] },
    rows: [
      { h2: "The day, hour by hour", mock: "parkinsons", p: ["See each timed dose, then move to the “on/off” diary and the falls record. The person or their carer fills in the diary from a phone."], ticks: ["Timed medicine schedules", "Symptom and “on/off” diaries", "Falls, with what happened and any injury"] },
      { h2: "Carers can take part", mock: "portal", p: ["With the person’s agreement, a carer can add diary entries, see the plan and send messages. The clinic sets what each carer can see."] },
    ],
    featuresH2: "For movement disorder teams",
    features: [
      ["history", "Timed schedules", "Doses at exact times, clear to patients and carers."],
      ["chart", "“On/off” diaries", "How the person moved and felt through the day."],
      ["alert", "Falls records", "Each fall recorded and ready to review."],
      ["users", "Shared care", "Consultants, nurses and therapists in one record."],
      ["layout", "Condition templates", "Structured notes for movement disorders, editable by your clinic."],
      ["calendar", "Review dates", "Know who is due and who is overdue."],
    ],
    related: [LONG, MEDS, PORT],
    faqs: [["Can a carer fill in the diary?", "Yes, if the patient agrees and the clinic gives access."], ["Can we record falls between appointments?", "Yes. The patient, a carer or your team can add a fall, with what happened and any injury."], FAQS[5], FAQ_COST],
  },
  {
    slug: LONG, group: "Conditions", h1: "Long-term condition monitoring",
    title: "Long-Term Neurology Monitoring | NYMO Neurology",
    meta: "Monitor multiple sclerosis and other long-term neurological conditions. Record relapses and disability scores, and see which reviews, scans and tests are due.",
    lead: "Relapses, disability scores and due dates for multiple sclerosis and other long-term neurological conditions.",
    problem: { h2: "Long-term care depends on not missing the next step", p: [
      "People with long-term neurological conditions may see several professionals over many years. Scans, blood tests and reviews all have their own dates.",
      "NYMO keeps the history and the due dates together, so a missed test is easy to see.",
    ] },
    rows: [
      { h2: "Relapses, scores and what is due", mock: "longterm", p: ["Move between the relapse history, disability scores and the monitoring list. Each has a date and the name of the person who recorded it."], ticks: ["Relapse records with symptoms and recovery", "Disability scores over time", "Monitoring due dates, with overdue items flagged"] },
      { h2: "Every scan and test, followed up", mock: "tests", p: ["Request the monitoring a person needs and follow it from request to result. Anything overdue is flagged for your team."] },
    ],
    featuresH2: "Steady support over many years",
    features: [
      ["history", "Relapse records", "Dates, symptoms, treatment and recovery."],
      ["chart", "Disability scores", "Recorded at each review and shown over time."],
      ["calendar", "Due dates", "Scans, blood tests and reviews in one list."],
      ["users", "Team care", "Consultants, nurses and therapists across several sites."],
      ["layout", "Condition templates", "Structured notes for each condition, editable by the clinic."],
      ["chat", "Team meetings", "Agendas, outcomes and actions kept with the record."],
    ],
    related: [PARK, TESTS, MEDS],
    faqs: [["Which conditions can we monitor?", "Multiple sclerosis and other long-term neurological conditions. Each condition can have its own template and monitoring dates."], ["Will we be told when monitoring is overdue?", "Yes. Overdue items are flagged in the monitoring list and appear in your reports."], FAQS[5], FAQ_START],
  },
  {
    slug: PRAC, group: "Platform", h1: "Neurology practice management software",
    title: "Neurology Practice Management Software | NYMO Neurology",
    meta: "Neurology practice management software for UK clinics. Manage referrals, appointments, video clinics, team meetings, insurers and invoices in one system.",
    lead: "Neurology software that runs the practice as well as the record: referrals, appointments, team meetings and invoicing.",
    problem: { h2: "Less time on admin, more time with patients", p: [
      "Private neurology brings referrals from many sources, insurers with their own rules, and clinics on more than one site.",
      "NYMO handles them in the same system as the clinical record, so nothing has to be typed twice.",
    ] },
    rows: [
      { h2: "Referrals sorted as they arrive", mock: "referrals", p: ["See every referral from GPs, insurers and patients. Filter the list, flag what is urgent and book from the same screen."], ticks: ["GP, insurer and self-referrals", "Suspected first seizures flagged for urgent booking", "Pre-authorisation recorded with the referral"] },
      { h2: "Know how your service is running", mock: "reports", p: ["Follow caseloads, waiting times, overdue reviews and safety-review completion without building a spreadsheet."] },
    ],
    featuresH2: "Everything around the consultation",
    features: [
      ["mail", "Referrals and triage", "One list, with urgent cases at the top."],
      ["calendar", "Appointments", "In-person and video clinics across several sites."],
      ["users", "Team meetings", "Multidisciplinary meeting agendas, outcomes and actions."],
      ["card", "Invoicing", "Self-pay, insurer billing and pre-authorisations."],
      ["chart", "Reporting", "Caseloads, waiting times and overdue reviews."],
      ["key", "Roles and access", "Each member of the team sees what their role needs."],
    ],
    journey: true,
    related: [TESTS, AI, EPI],
    faqs: [["Can one consultant use it alone?", "Yes. It suits an independent neurologist as well as a larger group."], ["Can we run clinics on more than one site?", "Yes. You can manage in-person and video appointments across several sites."], ["Does it handle insurers?", "Yes. You can record pre-authorisations and bill insurers, as well as patients who pay for themselves."], FAQ_START],
  },
  {
    slug: TESTS, group: "Platform", h1: "Neurological assessments and investigations",
    title: "Neurology Assessments & Investigations | NYMO Neurology",
    meta: "Neurological examination templates, scored rating scales, and tracking for EEG, MRI, CT, nerve conduction, blood and genetic tests, from request to result.",
    lead: "Consistent examinations, scored questionnaires and every test followed from request to result.",
    problem: { h2: "Requesting a test is easy. Following it up is harder", p: [
      "Results come back at different times, from different places, to different people. The one that never came back is the one nobody notices.",
      "NYMO keeps every request open until a clinician has seen the result.",
    ] },
    rows: [
      { h2: "Never lose track of a test result", mock: "tests", p: ["Request EEGs, MRI and CT scans, nerve conduction studies, blood tests and genetic tests from the patient record. Filter the list to see what is requested, booked, resulted or overdue."], ticks: ["Results sent to the right clinician", "Overdue items flagged with words and an icon", "The full history kept in the record"] },
      { h2: "The same thorough examination, every time", mock: "exam", p: ["Work through cranial nerves, power, reflexes, sensation, coordination and gait. Mark each part as you go and add your findings."] },
    ],
    featuresH2: "From examination to result",
    features: [
      ["clipboard", "Examination templates", "Cranial nerves, power, reflexes, sensation, coordination and gait."],
      ["form", "Rating scales", "Sent before the appointment and scored automatically."],
      ["search", "Investigation requests", "EEG, MRI, CT, nerve conduction, blood and genetic tests."],
      ["alert", "Overdue result alerts", "So nothing you requested is forgotten."],
      ["doc", "Reports", "Assessment reports drafted for a clinician to approve."],
      ["layout", "Condition templates", "Structured notes for each condition, editable by the clinic."],
    ],
    related: [PRAC, AI, LONG],
    faqs: [["Which tests can we track?", "EEG, MRI, CT, nerve conduction studies, blood tests and genetic tests."], ["Does NYMO read the scan or the EEG?", "No. NYMO tracks the request and stores the result. A clinician interprets it."], ["Can patients complete questionnaires before they arrive?", "Yes. You can send them through the portal, and they are scored automatically."], FAQ_COST],
  },
  {
    slug: MEDS, group: "Platform", h1: "Medication management and prescribing",
    title: "Neurology Prescribing Software | NYMO Neurology",
    meta: "Prescribe, plan dose changes step by step, and get reminders for blood tests and reviews linked to each medicine. Send shared care letters to the GP.",
    lead: "Prescribe, plan each dose change, and keep blood tests and reviews linked to the medicine they belong to.",
    problem: { h2: "Dose changes need a plan everyone can follow", p: [
      "Many neurological medicines are started slowly and changed in steps. The patient, the GP and your nurses all need the same instructions.",
      "NYMO sets the plan out once, and shares it with the people who need it.",
    ] },
    rows: [
      { h2: "Dose changes, step by step", mock: "dose", p: ["Set each step and its dates. The patient sees the same plan in the portal, and your team sees which step they are on."], ticks: ["Step-by-step dose plans the patient can see", "Reminders for blood tests and reviews", "Shared care letters for the GP"] },
      { h2: "Extra checks for high-risk medicines", mock: "medsafety", p: ["Some medicines need an annual review, a signed form or a second specialist. Keep all three with the prescription record."], callout: "NYMO supports your prescribing decisions. It does not make them." },
    ],
    featuresH2: "Safer prescribing for complex medicines",
    features: [
      ["pharmacy", "Prescribing", "Private prescriptions, plus links to NHS prescribing where NYMO already connects."],
      ["repeat", "Dose-change plans", "Clear steps for starting, changing or stopping a medicine."],
      ["calendar", "Monitoring reminders", "Blood tests and reviews linked to each medicine."],
      ["mail", "Shared care letters", "Ready for the patient’s GP in a few clicks."],
      ["shield", "Safety programmes", "Annual reviews, signed forms and second-specialist sign-off."],
      ["history", "Medicine history", "What was tried, when, and why it changed."],
    ],
    journey: true,
    related: [PLANS, PORT, TESTS],
    faqs: [["Can patients see their dose-change plan?", "Yes. The plan you set appears in the patient portal, step by step."], ["Does it connect to NHS prescribing?", "NYMO links to NHS services including EPS. We will explain what is available for your service on a demo."], FAQS[4], FAQ_COST],
  },
  {
    slug: PORT, group: "Platform", h1: "Patient and carer portals",
    title: "Neurology Patient & Carer Portals | NYMO Neurology",
    meta: "A portal for neurology patients and carers. Book appointments, complete forms, keep seizure and symptom diaries, see care plans and message the clinic.",
    lead: "Patients and carers can book, complete forms, keep diaries, see their plan and message the clinic.",
    problem: { h2: "Carers often hold half the story", p: [
      "A partner or parent may be the only person who saw a seizure or a fall. A phone call at the wrong time is not always the best way to share it.",
      "The NYMO portals give patients and carers their own way in, with the patient in control.",
    ] },
    rows: [
      { h2: "One portal for the patient, one for the carer", mock: "portal", p: ["Patients see their appointments, forms, diaries, plans and letters. Carers see only what the patient has agreed to."], ticks: PORTAL_LIST.slice(0, 5), callout: "Carer access needs the patient’s consent, and your clinic sets what each carer can see." },
      { h2: "Diaries that feed the record", mock: "diary", p: ["Seizure, headache and symptom entries go straight to the patient’s record, ready for the next review."] },
    ],
    featuresH2: "What patients and carers can do",
    features: [
      ["calendar", "Appointments", "Book, change and see what is coming up."],
      ["form", "Forms", "Complete questionnaires before the visit."],
      ["mobile", "Diaries", "Seizures, headaches and symptoms on any phone."],
      ["clipboard", "Care plans", "The current plan, always to hand."],
      ["doc", "Letters", "Clinic letters shared once a clinician approves them."],
      ["chat", "Secure messages", "A private way to contact the clinic."],
    ],
    related: [DIARY, PLANS, MEDS],
    faqs: [["How does carer access work?", "The patient gives consent, and the clinic decides what the carer can see. Access can be changed or removed at any time."], FAQS[2], ["Is the portal for emergencies?", "No. Messages are for routine contact with the clinic. If a seizure lasts more than 5 minutes, call 999."], FAQS[7]],
  },
  {
    slug: AI, group: "Platform", h1: "AI neurological documentation and reporting",
    title: "AI Clinic Letters for Neurology | NYMO Neurology",
    meta: "NYMO Smart AI drafts neurology clinic letters and summaries for a clinician to check and approve. See caseloads, waiting times and overdue reviews.",
    lead: "NYMO Smart AI drafts letters and summaries. A clinician checks, edits and approves every one.",
    problem: { h2: "Neurology letters are long for a reason", p: [
      "They carry the history, the examination, the plan and the safety advice. They also take up evenings.",
      "NYMO drafts the letter from the consultation, so you start with something to edit instead of an empty page.",
    ] },
    rows: [
      { h2: "From notes to a letter you approve", mock: "ai", p: ["Your notes sit beside the draft. Change the wording, then approve it. Nothing is sent until you do."], callout: "The AI does not diagnose or choose treatment. Clinical decisions stay with your clinicians." },
      { h2: "Reports for the whole service", mock: "reports", p: ["See caseloads, waiting times, overdue reviews and safety-programme completion, and share them with your team."], ticks: ["Caseloads by clinician", "Waiting times", "Overdue reviews", "Safety-review completion"] },
    ],
    featuresH2: "Clear letters and clear reports",
    features: [
      ["doc", "Clinic letters", "Drafted for the GP and the patient."],
      ["record", "Diary summaries", "A short summary of diaries and history before the next review."],
      ["pen", "Your edits", "Change anything before you approve."],
      ["check", "Clear approval", "Each document shows who approved it and when."],
      ["chart", "Service reports", "Caseloads, waiting times and overdue reviews."],
      ["history", "Audit trail", "Drafts, edits and approvals are recorded."],
    ],
    related: [PRAC, TESTS, SEC],
    faqs: [FAQS[6], ["Can a letter be sent without approval?", "No. A clinician checks and approves every document before it is shared."], ["Can it summarise a seizure diary?", "Yes. It can draft a summary of the diary and history for the clinician to check before the next review."], FAQS[7]],
  },
  {
    slug: SEC, group: null, h1: "Compliance, security and integrations",
    title: "Security, Compliance & Integrations | NYMO Neurology",
    meta: "How NYMO Neurology protects patient data: UK hosting, role-based access, audit trails and assurance marks, plus the systems and services it works with.",
    lead: "How NYMO protects patient data, the assurance we hold and the systems it works with.",
    problem: { h2: "Protecting some of the most personal records in healthcare", p: [SECURITY_LINE] },
    rows: [], featuresH2: "", features: [],
    related: [PRAC, AI, PORT],
    faqs: [FAQS[7], ["Who can see a patient’s record?", "Only people whose role needs it. You set the roles, and every action is recorded in the audit trail."], ["Which systems does NYMO work with?", "NHS services including EPS and the NHS Spine, laboratory connections, Zoom, Google Calendar, Outlook, Xero and Stripe."], FAQS[6]],
  },
];

export const ALL_PAGES: [path: string, name: string][] = [
  ["/", "Home"], ...INNER.map((p): [string, string] => [p.slug, p.h1]), ["/pricing/", "Pricing"], ["/book-a-demo/", "Book a demo"],
  ["/privacy-policy/", "Privacy policy"], ["/cookie-policy/", "Cookie policy"], ["/terms/", "Terms"], ["/accessibility/", "Accessibility"],
];
