// NYMO Neurology: product screens with made-up patients, seizure data and medicine names.
// Behaviour: lib/site/behaviour.js. Most screens use three small shared patterns:
//   data-tabs    tab buttons that swap panels        data-filter  buttons that filter rows
//   data-act     one button that swaps "before" for "after" (book, share, record, sign off)
// Safety rules for every screen (brief, WCAG 2.3.1): nothing blinks, moves by itself or uses stripes,
// and status is always words plus an icon, never colour alone.
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/core/Icon";
import type { IconName } from "@/components/core/icons";
import type { MockName } from "@/lib/site/content";

const CLINIC = "Larkfield Neurology";
const DR = "Dr H. Osei";
const NURSE = "Kate Lowe";
/** Deliberately invented so they cannot be mistaken for a real medicine */
const MED_A = "Examplor", MED_B = "Samplene";
const MadeUp = () => <p className="made-up">Made-up patient and medicine names.</p>;

const Bar = ({ app, meta }: { app: string; meta: string }) => (
  <div className="scr-bar"><span className="app"><i aria-hidden="true">N</i>{app}</span><span className="meta">{meta}</span></div>
);
type Kind = "ok" | "warn" | "info" | "grey";
const KIND_ICON: Record<Kind, IconName> = { ok: "check", warn: "alert", info: "calendar", grey: "history" };
/** Status label: words and an icon */
const St = ({ k, icon, children }: { k: Kind; icon?: IconName; children: ReactNode }) => <span className={`pill st pill-${k}`}><Icon name={icon ?? KIND_ICON[k]} />{children}</span>;
/** One action: the button and anything "before" give way to "after" */
const Act = ({ before, label, icon = "check", after, ghost }: { before?: ReactNode; label: string; icon?: IconName; after: ReactNode; ghost?: boolean }) => (
  <span className="act" data-act="">
    {before ? <span data-before="">{before}</span> : null}
    <button type="button" className={`mini-btn${ghost ? " ghost" : ""}`} data-do=""><Icon name={icon} /><span>{label}</span></button>
    <span data-after="" tabIndex={-1} hidden>{after}</span>
  </span>
);
/** Tabs inside a screen */
function Tabs({ id, label, tabs }: { id: string; label: string; tabs: [name: string, body: ReactNode][] }) {
  return (
    <div data-tabs="">
      <div className="seg" role="tablist" aria-label={label}>
        {tabs.map(([n], i) => <button key={n} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>{n}</button>)}
      </div>
      {tabs.map(([n, body], i) => <div key={n} className="tab-panel" role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== 0}>{body}</div>)}
    </div>
  );
}
/** Buttons that filter the rows below. A row lists the filters it belongs to. */
const Filters = ({ label, names }: { label: string; names: [key: string, name: string][] }) => (
  <div className="seg" role="group" aria-label={label}>{names.map(([k, n], i) => <button key={k} type="button" data-f={k} aria-pressed={i === 0}>{n}</button>)}</div>
);

/* ---------------- signature element: the seizure-diary timeline ----------------
   Markers for each seizure, medicine changes as labelled bands, one button per month.
   Data-driven so another NYMO site (the Pain Management pain diary) can reuse it. */
export type TimelineEvent = { m: number; d: number; kind: 0 | 1; min: string; note: string };
export type TimelineBand = { from: number; to: number; label: string; tone: "a" | "b"; lane: number };
const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const FULL = ["July", "August", "September", "October", "November", "December"];
const KINDS = ["focal", "tonic-clonic"];
const EVENTS: TimelineEvent[] = [
  { m: 0, d: 4, kind: 0, min: "1 min", note: "Missed sleep" }, { m: 0, d: 13, kind: 0, min: "1 min", note: "No trigger noted" }, { m: 0, d: 21, kind: 1, min: "3 min", note: "Seen by partner" }, { m: 0, d: 29, kind: 0, min: "2 min", note: "Missed sleep" },
  { m: 1, d: 5, kind: 0, min: "1 min", note: "No trigger noted" }, { m: 1, d: 16, kind: 0, min: "1 min", note: "Stress at work" }, { m: 1, d: 24, kind: 1, min: "2 min", note: "Video from partner" },
  { m: 2, d: 3, kind: 0, min: "2 min", note: "No trigger noted" }, { m: 2, d: 11, kind: 1, min: "3 min", note: "Seen by partner" }, { m: 2, d: 26, kind: 0, min: "1 min", note: "Missed sleep" },
  { m: 3, d: 9, kind: 0, min: "1 min", note: "No trigger noted" }, { m: 3, d: 23, kind: 0, min: "1 min", note: "Missed medicine" },
  { m: 4, d: 6, kind: 0, min: "1 min", note: "No trigger noted" }, { m: 4, d: 19, kind: 0, min: "1 min", note: "Missed sleep" },
  { m: 5, d: 8, kind: 0, min: "1 min", note: "No trigger noted" },
];
const BANDS: TimelineBand[] = [
  { from: 0, to: 2.45, label: `${MED_A} 250 mg`, tone: "a", lane: 0 },
  { from: 2.5, to: 6, label: `${MED_A} 500 mg`, tone: "b", lane: 0 },
  { from: 4.35, to: 6, label: `${MED_B} added`, tone: "a", lane: 1 },
];
const CHANGES = ["", "", `Dose changed on 15 September.`, "", `${MED_B} added on 11 November.`, ""];
const monthText = (m: number) => {
  const e = EVENTS.filter((x) => x.m === m), parts = KINDS.map((k, i) => [e.filter((x) => x.kind === i).length, k] as const).filter(([n]) => n).map(([n, k]) => `${n} ${k}`);
  return `${e.length} ${e.length === 1 ? "seizure" : "seizures"} recorded: ${parts.join(", ")}. ${CHANGES[m] || "No medicine change."}`;
};
const left = (at: number) => `${((at / MONTHS.length) * 100).toFixed(2)}%`;
export function Timeline({ compact = false }: { compact?: boolean }) {
  const start = 2;
  return (
    <div className={`screen tline${compact ? " compact" : ""}`} data-timeline="">
      <Bar app="Seizure diary" meta="Daniel Price · Jul to Dec 2026" />
      <div className="scr-body">
        <div className="tline-key"><span><i className="mk k0" aria-hidden="true" />Focal seizure</span><span><i className="mk k1" aria-hidden="true" />Tonic-clonic seizure</span><span><i className="bd" aria-hidden="true" />Medicine</span></div>
        <div className="tline-plot">
          <div className="tline-bands" aria-hidden="true">
            {BANDS.map((b) => <span key={b.label} className={`band ${b.tone}`} style={{ left: left(b.from), width: left(b.to - b.from), "--lane": b.lane } as CSSProperties}>{b.label}</span>)}
          </div>
          <div className="tline-marks" aria-hidden="true">
            {EVENTS.map((e) => <i key={`${e.m}-${e.d}`} className={`mk k${e.kind}${e.m === start ? " on" : ""}`} data-mk={e.m} style={{ left: left(e.m + (e.d - 0.5) / 31), top: e.kind ? 30 : 8 }} />)}
          </div>
          <div className="tline-months" role="group" aria-label="Choose a month">
            {MONTHS.map((m, i) => <button key={m} type="button" data-month={i} data-text={`${FULL[i]}: ${monthText(i)}`} aria-pressed={i === start} aria-label={FULL[i]}>{m}</button>)}
          </div>
        </div>
        <p className="tline-out" aria-live="polite" data-month-out="">{FULL[start]}: {monthText(start)}</p>
        {compact ? null : (
          <table className="tbl tline-list">
            <caption className="sr">Seizures recorded in the chosen month</caption>
            <thead><tr><th scope="col">Date</th><th scope="col">Type</th><th scope="col">Length</th><th scope="col">Note</th></tr></thead>
            <tbody>{EVENTS.map((e) => <tr key={`${e.m}-${e.d}`} data-month-row={e.m} hidden={e.m !== start}><td>{e.d} {MONTHS[e.m]}</td><td>{e.kind ? "Tonic-clonic" : "Focal"}</td><td>{e.min}</td><td>{e.note}</td></tr>)}</tbody>
          </table>
        )}
        {compact ? null : <MadeUp />}
      </div>
    </div>
  );
}

/** Patient summary card (hero, under the timeline) */
export function SummaryCard() {
  return (
    <div className="screen sumcard">
      <div className="sum-who"><span className="sum-av" aria-hidden="true">DP</span><div><b>Daniel Price, 34</b><small>Focal epilepsy · {DR}</small></div></div>
      <dl>
        <div><dt>Care plan</dt><dd><St k="ok">Shared 2 Dec</St></dd></div>
        <div><dt>Safety review</dt><dd><St k="warn" icon="calendar">Due 14 Jan</St></dd></div>
        <div><dt>EEG</dt><dd><St k="info" icon="doc">Resulted</St></dd></div>
      </dl>
    </div>
  );
}

/* ---------------- patient diary on a phone ---------------- */
const Phone = ({ className = "", title, sub, children }: { className?: string; title: string; sub: string; children: ReactNode }) => (
  <div className={`phone${className ? " " + className : ""}`}><div className="phone-in"><div className="phone-notch" /><div className="ph-head"><b>{title}</b><span>{sub}</span></div><div className="ph-body">{children}</div></div></div>
);
const Choice = ({ label, name, items, on = 0 }: { label: string; name: string; items: string[]; on?: number }) => (
  <div><div className="ph-label">{label}</div><div className="ph-choice" role="group" aria-label={label} data-choice={name}>{items.map((x, i) => <button key={x} type="button" aria-pressed={i === on}>{x}</button>)}</div></div>
);
export function DiaryPhone() {
  return (
    <div className="phones one" data-diary="">
      <Phone title="Log a seizure" sub="Daniel’s diary">
        <Choice name="type" label="What kind?" items={["Focal", "Tonic-clonic", "Not sure"]} />
        <Choice name="len" label="How long?" items={["Under 1 min", "1 to 2 min", "3 to 5 min"]} on={1} />
        <button type="button" className="ph-task" data-video="" aria-pressed="false"><i><Icon name="check" /></i>Add video from a witness</button>
        <button type="button" className="mini-btn ph-btn" data-log=""><Icon name="plus" /><span>Save to my diary</span></button>
        <ul className="ph-log" data-log-list="" aria-live="polite"><li><b>8 Dec, 07:40</b><span>Focal · 1 min</span></li></ul>
        <p className="ph-help"><Icon name="alert" /><span>Lasts more than 5 minutes? Call 999.</span></p>
      </Phone>
    </div>
  );
}

/* ---------------- clinician's trend chart ---------------- */
const W = 560, H = 236, TOP = 46, BASE = 200, L = 30, R = 8;
type Series = { labels: string[]; focal: number[]; tc: number[]; max: number; change: number; before: string; after: string; tick: number };
const TREND: Record<string, Series> = {
  Months: { labels: MONTHS, focal: [3, 2, 2, 2, 2, 1], tc: [1, 1, 1, 0, 0, 0], max: 5, change: 2.5, before: `${MED_A} 250 mg`, after: `${MED_A} 500 mg`, tick: 1 },
  Weeks: { labels: ["5 Oct", "12 Oct", "19 Oct", "26 Oct", "2 Nov", "9 Nov", "16 Nov", "23 Nov", "30 Nov", "7 Dec"], focal: [1, 0, 1, 0, 1, 0, 1, 0, 0, 1], tc: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], max: 3, change: 5.3, before: `${MED_A} 500 mg`, after: `${MED_B} added`, tick: 1 },
};
const Chart = ({ s, name }: { s: Series; name: string }) => {
  const n = s.labels.length, step = (W - L - R) / n, bw = Math.min(40, step * 0.52), y = (v: number) => BASE - (v / s.max) * (BASE - TOP), xc = L + s.change * step;
  return (
    <svg className="trend" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Seizures recorded by ${name}: ${s.labels.map((l, i) => `${l} ${s.focal[i] + s.tc[i]}`).join(", ")}. ${s.after} from the marked change.`}>
      <rect x={L} y={8} width={xc - L - 2} height={BASE - 8} rx="6" className="tb-a" /><rect x={xc} y={8} width={W - R - xc} height={BASE - 8} rx="6" className="tb-b" />
      <text x={L + 10} y={28} className="tb-l">{s.before}</text><text x={xc + 10} y={28} className="tb-l">{s.after}</text>
      {Array.from({ length: s.max + 1 }, (_, v) => <g key={v}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className={v ? "gl" : "gl base"} /><text x={L - 9} y={y(v) + 4} className="ax end">{v}</text></g>)}
      {s.labels.map((l, i) => {
        const x = L + (i + 0.5) * step - bw / 2, f = s.focal[i], t = s.tc[i];
        return (
          <g key={l}>
            {f ? <rect x={x} y={y(f)} width={bw} height={BASE - y(f)} rx="4" className="bar-f" /> : null}
            {t ? <rect x={x} y={y(f + t)} width={bw} height={y(f) - y(f + t) - 2} rx="4" className="bar-t" /> : null}
            {f + t ? <text x={x + bw / 2} y={y(f + t) - 7} className="val">{f + t}</text> : null}
            {n > 6 && i % 2 ? null : <text x={x + bw / 2} y={BASE + 20} className="ax">{l}</text>}
          </g>
        );
      })}
    </svg>
  );
};
export function TrendScreen() {
  return (
    <div className="screen trend-screen">
      <Bar app="Seizure trends" meta={`Daniel Price · ${DR}`} />
      <div className="scr-body">
        <Tabs id="tr" label="Show by" tabs={Object.entries(TREND).map(([k, s]) => [k, <Chart key={k} s={s} name={k === "Months" ? "month" : "week"} />])} />
        <div className="tline-key"><span><i className="sw f" aria-hidden="true" />Focal</span><span><i className="sw t" aria-hidden="true" />Tonic-clonic</span><span><i className="bd" aria-hidden="true" />Medicine in use</span></div>
        <p className="scr-sub">Shows what patients and carers recorded. Shared with Daniel’s consent.</p>
        <MadeUp />
      </div>
    </div>
  );
}

/* ---------------- first-seizure referrals and triage ---------------- */
const REFS: [name: string, from: string, why: string, tags: string, status: ReactNode][] = [
  ["Amira Khan", "GP", "Suspected first seizure", "urgent gp", <Act key="a" before={<St k="warn">Urgent</St>} label="Book" icon="calendar" after={<St k="ok">Booked, Thu 09:30</St>} />],
  ["Owen Clarke", "Insurer", "Headache, second opinion", "insurer", <St key="b" k="info">Pre-authorised</St>],
  ["Leah Byrne", "Self-referral", "Tremor in right hand", "self", <St key="c" k="grey">To triage</St>],
  ["Tom Ashby", "GP", "Suspected first seizure", "urgent gp", <St key="d" k="ok">Booked, Fri 11:00</St>],
];
export function ReferralsScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Referrals" meta={CLINIC} />
      <div className="scr-body">
        <div className="rx-head"><div className="scr-title">New referrals</div><Filters label="Show referrals" names={[["all", "All"], ["urgent", "Urgent"], ["gp", "GP"], ["insurer", "Insurer"]]} /></div>
        <table className="tbl"><thead><tr><th scope="col">Patient</th><th scope="col">Reason</th><th scope="col">Status</th></tr></thead>
          <tbody>{REFS.map((r) => <tr key={r[0]} data-tags={r[3]}><td>{r[0]}<small>{r[1]}</small></td><td>{r[2]}</td><td>{r[4]}</td></tr>)}</tbody></table>
      </div>
    </div>
  );
}

/* ---------------- epilepsy specialist nurse caseload ---------------- */
const Case = ({ rows }: { rows: [who: string, what: string, when: string, label: string, done: string][] }) => (
  <ul className="case">{rows.map((r) => <li key={r[0] + r[1]}><span><b>{r[0]}</b><small>{r[1]} · {r[2]}</small></span><Act label={r[3]} after={<St k="ok">{r[4]}</St>} ghost /></li>)}</ul>
);
export function CaseloadScreen() {
  return (
    <div className="screen">
      <Bar app="Nurse caseload" meta={`${NURSE}, epilepsy nurse`} />
      <div className="scr-body">
        <Tabs id="cs" label="Caseload" tabs={[
          ["Reviews", <Case key="r" rows={[["Daniel Price", "Annual review", "Due 14 Jan", "Book", "Booked"], ["Amira Khan", "First review", "Due 9 Jan", "Book", "Booked"], ["Rosa Martin", "Dose review", "Overdue, 18 Dec", "Book", "Booked"]]} />],
          ["Calls", <Case key="c" rows={[["Leah Byrne", "Call back about results", "Today", "Done", "Call recorded"], ["Tom Ashby", "Questions before EEG", "Tomorrow", "Done", "Call recorded"]]} />],
          ["Advice line", <Case key="a" rows={[["Rosa Martin", "Missed two doses, asked for advice", "10:15", "Record", "Added to record"], ["Carer of Daniel Price", "Asked about the care plan", "11:40", "Record", "Added to record"]]} />],
        ]} />
      </div>
    </div>
  );
}

/* ---------------- care plan and rescue medication plan ---------------- */
export function CarePlanScreen() {
  return (
    <div className="screen">
      <Bar app="Care plan" meta="Rosa Martin, 12 · Version 3" />
      <div className="scr-body">
        <Tabs id="cp" label="Care plan" tabs={[
          ["Care plan", <dl key="p" className="kv"><dt>Usual seizures</dt><dd>Stares and stops talking, about 1 minute</dd><dt>What helps</dt><dd>Stay with Rosa, speak calmly, note the time</dd><dt>Afterwards</dt><dd>Tired for an hour. Let her rest</dd><dt>Who to call</dt><dd>Mum first, then the clinic</dd></dl>],
          ["Rescue plan", <ol key="r" className="plan-steps"><li><b>When</b>At the time written in Rosa’s plan</li><li><b>Who can give it</b>Mum, Dad and two trained school staff</li><li><b>What next</b>Follow the emergency steps in the plan and tell the clinic</li></ol>],
          ["Shared with", <ul key="s" className="case"><li><span><b>Family</b><small>Portal</small></span><St k="ok">Shared 2 Dec</St></li><li><span><b>School</b><small>Agreed with Mum</small></span><Act label="Share plan" icon="link" after={<St k="ok">Shared today</St>} /></li><li><span><b>GP</b><small>Copy with clinic letter</small></span><St k="ok">Sent 2 Dec</St></li></ul>],
        ]} />
        <MadeUp />
      </div>
    </div>
  );
}

/* ---------------- safety discussion record ---------------- */
/** Items that can be ticked, with a running count */
const Checklist = ({ items, done, unit }: { items: string[]; done: number; unit: string }) => (
  <div data-checklist="" data-unit={unit}>
    <div className="checks">{items.map((t, i) => <button key={t} type="button" className="ph-task" aria-pressed={i < done}><i><Icon name="check" /></i>{t}</button>)}</div>
    <p className="scr-sub" aria-live="polite" data-check-out="">{done} of {items.length} {unit}</p>
  </div>
);
export function SafetyScreen() {
  return (
    <div className="screen">
      <Bar app="Safety review" meta={`Daniel Price · ${NURSE}`} />
      <div className="scr-body">
        <div className="scr-title">What we talked about</div>
        <Checklist items={["Safety at home and in water", "Seizures at night", "Sudden death in epilepsy (SUDEP)", "Taking medicines on time"]} done={2} unit="topics recorded" />
        <div className="next-due" data-due=""><span className="ph-label">Next discussion</span><div className="seg" role="group" aria-label="Next discussion in">{[["6 months", "14 Jul 2027"], ["12 months", "14 Jan 2028"]].map(([t, v], i) => <button key={t} type="button" data-value={v} aria-pressed={i === 1}>{t}</button>)}</div><b data-due-out="" aria-live="polite">14 Jan 2028</b></div>
        <Act label="Save to record" icon="record" after={<St k="ok">Saved by {NURSE}</St>} />
      </div>
    </div>
  );
}

/* ---------------- driving advice record ---------------- */
export function DrivingScreen() {
  return (
    <div className="screen">
      <Bar app="Driving advice" meta={`Amira Khan · ${DR}`} />
      <div className="scr-body">
        <dl className="kv"><dt>Seizure</dt><dd>11 December 2026</dd><dt>Advice given</dt><dd>Told about the legal duty to tell the DVLA</dd><dt>Leaflet</dt><dd>Given, and added to the portal</dd><dt>In the letter</dt><dd>Included for Amira and her GP</dd></dl>
        <div className="scr-act"><Act before={<St k="warn">Not recorded yet</St>} label="Record advice given" icon="record" after={<St k="ok">Recorded by {DR}, today</St>} /></div>
        <p className="scr-sub">NYMO records the advice. It does not decide who may drive.</p>
      </div>
    </div>
  );
}

/* ---------------- high-risk medicine safety programme ---------------- */
export function MedSafetyScreen() {
  return (
    <div className="screen">
      <Bar app="Medicine safety programme" meta={`Leah Byrne · ${DR}`} />
      <div className="scr-body">
        <div className="rx-head"><div><div className="scr-title">{MED_B}</div><div className="scr-sub">High-risk medicine</div></div><St k="warn" icon="calendar">Annual review due 3 Feb</St></div>
        <ul className="case">
          <li><span><b>Annual review</b><small>Reminder set for the team and patient</small></span><Act label="Book" icon="calendar" after={<St k="ok">Booked, 28 Jan</St>} ghost /></li>
          <li><span><b>Signed risk form</b><small>PDF, 5 Feb 2026</small></span><St k="ok">Stored</St></li>
          <li><span><b>Second specialist</b><small>Dr A. Nowak</small></span><Act label="Request sign-off" icon="pen" after={<St k="info" icon="mail">Requested today</St>} ghost /></li>
        </ul>
        <MadeUp />
      </div>
    </div>
  );
}

/* ---------------- headache diary ---------------- */
const HEADACHE = new Set([2, 3, 7, 11, 12, 18, 23, 24, 29]), TOOK = new Set([3, 12, 24]);
export function HeadacheScreen() {
  const prev: [string, number][] = [["Aug", 15], ["Sep", 13], ["Oct", 11]];
  return (
    <div className="screen" data-headache="">
      <Bar app="Headache diary" meta="Owen Clarke · November 2026" />
      <div className="scr-body">
        <div className="hd-grid">
          <div>
            <div className="hd-days" role="group" aria-label="Headache days in November. Select a day to change it">
              {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => <button key={d} type="button" aria-pressed={HEADACHE.has(d)} aria-label={`${d} November, headache${TOOK.has(d) ? ", medicine taken" : ""}`} className={TOOK.has(d) ? "took" : undefined}>{d}</button>)}
            </div>
            <div className="tline-key"><span><i className="sw f" aria-hidden="true" />Headache day</span><span><i className="sw ring" aria-hidden="true" />Medicine taken</span></div>
          </div>
          <div className="hd-side"><div className="ph-label">Headache days</div>
            <ul className="hd-bars">{prev.map(([m, n]) => <li key={m}><span>{m}</span><i style={{ width: `${(n / 16) * 100}%` }} /><b>{n}</b></li>)}<li className="now"><span>Nov</span><i data-hd-bar="" style={{ width: `${(HEADACHE.size / 16) * 100}%` }} /><b data-hd-n="" aria-live="polite">{HEADACHE.size}</b></li></ul>
            <p className="scr-sub">Possible trigger noted most: poor sleep</p></div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Parkinson's: timed doses, on/off diary, falls ---------------- */
const DAY: [t: string, s: "On" | "Off" | "Changing"][] = [["7am", "Off"], ["9am", "On"], ["11am", "Changing"], ["1pm", "On"], ["3pm", "Off"], ["5pm", "On"], ["7pm", "On"], ["9pm", "Changing"]];
export function ParkinsonsScreen() {
  return (
    <div className="screen">
      <Bar app="Today" meta="George Ellwood, 71" />
      <div className="scr-body">
        <Tabs id="pk" label="George’s day" tabs={[
          ["Medicines", <ul key="m" className="case">{[["07:00", "Taken 07:05"], ["11:00", "Taken 11:00"], ["15:00", "Taken 15:40, late"]].map(([t, s]) => <li key={t}><span><b>{t}</b><small>{MED_A} 100 mg</small></span><St k={s.includes("late") ? "warn" : "ok"}>{s}</St></li>)}<li><span><b>19:00</b><small>{MED_A} 100 mg</small></span><Act label="Mark as taken" after={<St k="ok">Taken</St>} ghost /></li></ul>],
          ["On/off diary", <div key="d"><ul className="onoff">{DAY.map(([t, s]) => <li key={t} className={s.toLowerCase()}><small>{t}</small><b>{s}</b></li>)}</ul><p className="scr-sub">On: moving well. Off: stiff or slow. Filled in by George’s wife, Joan.</p></div>],
          ["Falls", <ul key="f" className="case"><li><span><b>9 December</b><small>Turned quickly in the kitchen. No injury</small></span><St k="ok">Reviewed</St></li><li><span><b>20 December</b><small>Tripped on a step. Bruised knee</small></span><Act label="Review" after={<St k="ok">Reviewed today</St>} ghost /></li></ul>],
        ]} />
        <MadeUp />
      </div>
    </div>
  );
}

/* ---------------- long-term condition monitoring ---------------- */
export function LongTermScreen() {
  const scores: [string, number][] = [["2023", 2], ["2024", 2.5], ["2025", 2.5], ["2026", 3]];
  return (
    <div className="screen">
      <Bar app="Long-term monitoring" meta="Helen Marsh · Multiple sclerosis" />
      <div className="scr-body">
        <Tabs id="lt" label="Monitoring" tabs={[
          ["Due dates", <ul key="d" className="case"><li><span><b>MRI brain</b><small>Yearly</small></span><St k="info">Booked, 22 Jan</St></li><li><span><b>Blood test</b><small>Every 3 months</small></span><Act before={<St k="warn">Overdue</St>} label="Remind" icon="mail" after={<St k="ok">Reminder sent</St>} ghost /></li><li><span><b>Nurse review</b><small>Every 6 months</small></span><St k="info">Due 2 Mar</St></li></ul>],
          ["Relapses", <table key="r" className="tbl"><thead><tr><th scope="col">Date</th><th scope="col">Symptoms</th><th scope="col">Recovery</th></tr></thead><tbody><tr><td>May 2026</td><td>Blurred vision, left eye</td><td>Full, 6 weeks</td></tr><tr><td>Oct 2024</td><td>Numb right leg</td><td>Mostly, 8 weeks</td></tr></tbody></table>],
          ["Disability score", <div key="s"><ul className="hd-bars wide">{scores.map(([y, n]) => <li key={y}><span>{y}</span><i style={{ width: `${(n / 10) * 100}%` }} /><b>{n.toFixed(1)}</b></li>)}</ul><p className="scr-sub">Out of 10. Recorded by the clinician at each yearly review.</p></div>],
        ]} />
      </div>
    </div>
  );
}

/* ---------------- neurological examination template ---------------- */
export function ExamScreen() {
  return (
    <div className="screen">
      <Bar app="Neurological examination" meta={`Leah Byrne · ${DR}`} />
      <div className="scr-body">
        <Checklist items={["Cranial nerves", "Power", "Reflexes", "Sensation", "Coordination", "Gait"]} done={3} unit="parts recorded" />
        <dl className="kv"><dt>Power</dt><dd>5/5 in all four limbs</dd><dt>Reflexes</dt><dd>Present and equal</dd><dt>Questionnaire</dt><dd>Completed at home, scored automatically</dd></dl>
      </div>
    </div>
  );
}

/* ---------------- investigations: requested, booked, resulted, overdue ---------------- */
export function TestsScreen() {
  const rows: [string, string, string, ReactNode][] = [
    ["Daniel Price", "EEG", "resulted", <St key="1" k="ok">Resulted, 9 Dec</St>],
    ["Amira Khan", "MRI brain", "booked", <St key="2" k="info">Booked, 6 Jan</St>],
    ["Leah Byrne", "Nerve conduction", "requested", <St key="3" k="grey">Requested, 21 Dec</St>],
    ["Rosa Martin", "Blood test", "overdue", <Act key="4" before={<St k="warn">Overdue, 4 days</St>} label="Chase" icon="mail" after={<St k="ok">Chased today</St>} ghost />],
    ["Helen Marsh", "Genetic test", "requested", <St key="5" k="grey">Requested, 14 Dec</St>],
  ];
  return (
    <div className="screen" data-filter="">
      <Bar app="Investigations" meta={DR} />
      <div className="scr-body">
        <Filters label="Show investigations" names={[["all", "All"], ["requested", "Requested"], ["booked", "Booked"], ["resulted", "Resulted"], ["overdue", "Overdue"]]} />
        <table className="tbl"><thead><tr><th scope="col">Patient</th><th scope="col">Test</th><th scope="col">Status</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0]} data-tags={r[2]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[3]}</td></tr>)}</tbody></table>
      </div>
    </div>
  );
}

/* ---------------- dose-change plan ---------------- */
export function DoseScreen() {
  const steps: [string, string, string, Kind, string][] = [["1 to 14 Dec", `${MED_A} 25 mg at night`, "Step 1", "ok", "Finished"], ["15 to 28 Dec", `${MED_A} 25 mg twice a day`, "Step 2", "info", "Now"], ["29 Dec to 11 Jan", `${MED_A} 50 mg twice a day`, "Step 3", "grey", "Next"], ["12 Jan", "Blood test and nurse review", "Check", "warn", "Due"]];
  return (
    <div className="screen">
      <Bar app="Dose-change plan" meta={`Owen Clarke · ${DR}`} />
      <div className="scr-body">
        <ol className="dose-steps">{steps.map(([when, what, n, k, s]) => <li key={n} className={s === "Now" ? "now" : undefined}><span className="ds-n">{n}</span><span><b>{what}</b><small>{when}</small></span><St k={k} icon={s === "Now" ? "history" : undefined}>{s}</St></li>)}</ol>
        <div className="scr-act"><Act label="Share with patient" icon="mobile" after={<St k="ok">In Owen’s portal</St>} /><Act label="Send GP letter" icon="mail" after={<St k="ok">Shared care letter sent</St>} ghost /></div>
        <MadeUp />
      </div>
    </div>
  );
}

/* ---------------- patient and carer portals ---------------- */
export function Portals() {
  return (
    <div className="phones">
      <Phone title="Hello, Daniel" sub={CLINIC}>
        <div className="ph-card"><div className="ph-label">Next appointment</div><b className="ph-appt">Thu 14 Jan, 10:30</b><span className="scr-sub">{NURSE}, epilepsy nurse</span></div>
        <Checklist items={["Complete questionnaire", "Update seizure diary", "Read my care plan"]} done={0} unit="done" />
        <div className="ph-msg"><Icon name="doc" /><span><b>Clinic letter</b><small>Approved by {DR}</small></span></div>
      </Phone>
      <Phone className="ph-2" title="Hello, Priya" sub="Daniel’s partner">
        <p className="ph-status"><Icon name="check" /><span>Daniel agreed to your access on 2 Nov</span></p>
        <div className="ph-msg"><Icon name="clipboard" /><span><b>Daniel’s care plan</b><small>Shared 2 Dec</small></span></div>
        <div className="ph-msg"><Icon name="record" /><span><b>Seizure diary</b><small>You can add entries</small></span></div>
        <Act label="Message the clinic" icon="chat" after={<St k="ok">Message sent</St>} />
        <p className="scr-sub">You cannot see: messages, letters</p>
      </Phone>
    </div>
  );
}

/* ---------------- AI: notes beside a draft letter, with approval ---------------- */
export function AiLetter() {
  return (
    <div className="ai2" data-ai="">
      <div className="screen">
        <Bar app="Consultation notes" meta="16 Dec" />
        <div className="scr-body"><ul className="notes"><li>Daniel Price, follow-up with partner</li><li>One focal seizure since last visit, about 1 min</li><li>Sleeping better. No side effects</li><li>Safety and driving advice discussed</li><li>Continue the plan. Nurse review in January</li></ul></div>
      </div>
      <div className="screen ai-doc">
        <Bar app="NYMO Smart AI" meta="Draft clinic letter" />
        <div className="scr-body">
          <div data-ai-status=""><span data-draft=""><St k="warn" icon="pen">Draft, not sent</St></span><span data-done="" hidden><St k="ok">Approved</St></span></div>
          <div className="letter" data-ai-draft="">
            <p>Dear Dr Patel and Daniel,</p>
            <p>Daniel came to clinic on 16 December with his partner. He has recorded one focal seizure since his last visit, lasting <mark role="button" tabIndex={0} data-edit="around one minute">1 min</mark>.</p>
            <p>He is sleeping better and has no side effects. We discussed safety and driving. We will continue the current plan, with a nurse review in January.</p>
          </div>
          <p className="scr-sub ai-tip">Select the highlighted words to edit them.</p>
          <button type="button" className="mini-btn" data-approve=""><Icon name="check" /><span>Approve letter</span></button>
          <div className="stamp" data-approved="" tabIndex={-1} hidden><Icon name="shield" /><div><b>Approved by {DR}</b><small>Consultant Neurologist · <span data-approved-time="" /></small></div></div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- service reports ---------------- */
export function ReportsScreen() {
  const wait: [string, number][] = [["Urgent", 1], ["New patient", 5], ["Follow-up", 8]];
  return (
    <div className="screen">
      <Bar app="Reports" meta={`${CLINIC} · December`} />
      <div className="scr-body">
        <dl className="stats">{[["Caseload", "412"], ["Reviews overdue", "9"], ["Safety reviews complete", "86%"]].map(([l, v]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
        <div className="ph-label">Average wait, in weeks</div>
        <ul className="hd-bars wide">{wait.map(([l, n]) => <li key={l}><span>{l}</span><i style={{ width: `${(n / 9) * 100}%` }} /><b>{n}</b></li>)}</ul>
        <p className="made-up">Made-up figures.</p>
      </div>
    </div>
  );
}

export const MOCKS: Record<MockName, () => ReactNode> = {
  timeline: () => <Timeline />, diary: DiaryPhone, trend: TrendScreen, caseload: CaseloadScreen, referrals: ReferralsScreen, careplan: CarePlanScreen,
  safety: SafetyScreen, driving: DrivingScreen, medsafety: MedSafetyScreen, headache: HeadacheScreen, parkinsons: ParkinsonsScreen,
  longterm: LongTermScreen, exam: ExamScreen, tests: TestsScreen, dose: DoseScreen, portal: Portals, ai: AiLetter, reports: ReportsScreen,
};
/** Wide or phone-shaped screens sit flat instead of on the angled stage */
export const FLAT = new Set<MockName>(["diary", "portal", "ai"]);
