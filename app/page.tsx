import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import {
  CardLink, CtaBand, Eyebrow, FaqBlock, FeatureCard, IntegrationLogos, Journey, Page, ProductsBlock, SecHead, Stage, TrustStrip, faqSchema, vars,
} from "@/components/core/Sections";
import { AiLetter, DiaryPhone, DoseScreen, MOCKS, Portals, SummaryCard, TestsScreen, Timeline, TrendScreen } from "@/components/site/Mocks";
import { Photo, hasPhoto } from "@/components/site/Photo";
import { AUDIENCES, CONDITIONS, DIARY_TICKS, EPILEPSY_CARE, FAQS, PH, PORTAL_LIST, PRACTICE, SAFETY, SECURITY_LINE, SITE } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({
  path: "/",
  title: "Neurology & Epilepsy Clinic Software UK | NYMO Neurology",
  description: "Software for UK neurologists and epilepsy clinics. Seizure diaries, epilepsy care plans, investigations, prescribing, patient and carer portals, and AI letters.",
});

const d1 = vars({ "--d": 1 });
const Ticks = ({ items }: { items: string[] }) => <ul className="ticks">{items.map((x) => <li key={x}>{x}</li>)}</ul>;
const More = ({ href, children }: { href: string; children: string }) => <A className="link-arrow" href={href}>{children}<Icon name="arrow" /></A>;

// The 15 sections, their order and their wording are the brief's.
export default function Home() {
  return (
    <Page path="/" schema={[
      { "@type": "WebSite", "@id": SITE.origin + "/#site", url: SITE.origin, name: SITE.name, publisher: { "@id": SITE.origin + "/#org" }, inLanguage: "en-GB" },
      { "@type": "SoftwareApplication", name: SITE.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: SITE.strap, publisher: { "@id": SITE.origin + "/#org" }, areaServed: "GB" },
      faqSchema(FAQS),
    ]}>
      {/* 1. Hero: real photo behind, with still dark shading. No animation (brief) */}
      <section className="hero on-dark" aria-labelledby="h1">
        {hasPhoto(PH.hero) ? <div className="hero-photo"><Photo src={PH.hero} priority wide sizes="(max-width: 1180px) 100vw, 80vw" /></div> : null}
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="h1">Specialist software for <em>neurology and epilepsy services</em></h1>
            <p className="lead">Manage referrals, seizure diaries, epilepsy care plans, investigations, prescribing and long-term reviews in one secure platform, built around how neurologists and epilepsy nurses work.</p>
            <div className="btn-row"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a><A className="btn btn-ghost" href="/epilepsy-clinic-software/">Explore Epilepsy Software</A></div>
            <p className="small">For independent neurologists, epilepsy clinics and specialist neurological services.</p>
          </div>
          <div className="hero-visual"><Timeline compact /><SummaryCard /></div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <TrustStrip />

      {/* 3. Who we support */}
      <section className="sec sec-first" aria-labelledby="who-h"><div className="wrap">
        <SecHead eb="Who we support" h2="For every kind of specialist neurological service" id="who-h" />
        <div className="g4">{AUDIENCES.map((c, i) => <CardLink key={c.t} c={c} i={i} />)}</div>
      </div></section>

      {/* 4. Epilepsy care */}
      <section className="sec sec-pale" aria-labelledby="epi-h"><div className="wrap epi">
        <div className="prose reveal"><Eyebrow>Epilepsy care</Eyebrow><h2 id="epi-h">Built for epilepsy care</h2>
          <p className="lead">Epilepsy care happens mostly between appointments. NYMO gives your team a clear picture of what is happening for each person, and a record of every important conversation.</p>
          <div className="btn-row"><A className="btn btn-primary" href="/epilepsy-clinic-software/">Explore Epilepsy Software<Icon name="arrow" /></A></div></div>
        <div className="g3">{EPILEPSY_CARE.map((f, i) => <FeatureCard key={f[1]} f={f} i={i} />)}</div>
      </div></section>

      {/* 5. Seizure diaries and trends */}
      <section className="sec sec-dark on-dark" aria-labelledby="dia-h"><div className="wrap">
        <div className="diary-row"><div className="reveal"><DiaryPhone /></div><div className="reveal" style={d1}><Stage flip><TrendScreen /></Stage></div></div>
        <div className="diary-copy">
          <div className="reveal"><Eyebrow>Seizure diaries and trends</Eyebrow><h2 id="dia-h">See seizure patterns clearly, <em>before the appointment</em></h2></div>
          <div className="reveal" style={d1}><p className="lead">Patients and carers record seizures as they happen. Your team sees frequency over time next to each medicine change, so the review starts with the facts, not with trying to remember.</p>
            <Ticks items={DIARY_TICKS} /><More href="/seizure-diaries/">Explore seizure monitoring and diaries</More></div>
        </div>
      </div></section>

      {/* 6. Epilepsy safety reviews */}
      <section className="sec" aria-labelledby="safe-h"><div className="wrap">
        <SecHead eb="Epilepsy safety reviews" h2="Record the conversations that keep people safe" id="safe-h" center />
        {SAFETY.map((s, i) => {
          const Mock = MOCKS[s.mock];
          return (
            <div key={s.h3} className={`split${i % 2 ? " rev" : ""}`}><div className="prose reveal"><h3>{s.h3}</h3><p className="lead">{s.p}</p>
              {i === SAFETY.length - 1 ? <More href="/epilepsy-care-plans-safety-reviews/">Explore care plans and safety reviews</More> : null}</div>
              <div className="reveal" style={d1}><Stage flip={i % 2 === 1}><Mock /></Stage></div></div>
          );
        })}
      </div></section>

      {/* 7. Other neurological conditions */}
      <section className="sec sec-pale" aria-labelledby="con-h"><div className="wrap">
        <SecHead eb="Other neurological conditions" h2="Beyond epilepsy: support for the conditions you treat every day" id="con-h" />
        <div className="g3">{CONDITIONS.map((c, i) => <CardLink key={c.t} c={c} i={i} />)}</div>
      </div></section>

      {/* 8. Patient journey */}
      <Journey />

      {/* 9. Assessments and investigations */}
      <section className="sec sec-pale" aria-labelledby="test-h"><div className="wrap split">
        <div className="prose reveal"><Eyebrow>Assessments and investigations</Eyebrow><h2 id="test-h">Never lose track of a test result</h2>
          <p className="lead">Request EEGs, MRI and CT scans, nerve conduction studies, blood tests and genetic tests from the patient record. Results come back to the right clinician, and anything overdue is flagged.</p>
          <p className="lead">Structured examination templates and scored questionnaires keep assessments consistent across your team.</p>
          <More href="/neurological-assessments-investigations/">Explore assessments and investigations</More></div>
        <div className="reveal" style={d1}><Stage><TestsScreen /></Stage></div>
      </div></section>

      {/* 10. Medication and prescribing */}
      <section className="sec" aria-labelledby="med-h"><div className="wrap split rev">
        <div className="prose reveal"><Eyebrow>Medication and prescribing</Eyebrow><h2 id="med-h">Safer prescribing for complex medicines</h2>
          <p className="lead">Prescribe within NYMO, set out dose changes step by step, and remind your team about blood tests and reviews linked to each medicine. Send shared care letters to the GP in a few clicks.</p>
          <More href="/medication-management-prescribing/">Explore medication and prescribing</More></div>
        <div className="reveal" style={d1}><Stage flip><DoseScreen /></Stage></div>
      </div></section>

      {/* 11. Patient and carer portals */}
      <section className="sec sec-pale" aria-labelledby="port-h"><div className="wrap split rev">
        <div className="prose reveal"><Eyebrow>Patient and carer portals</Eyebrow><h2 id="port-h">Bring patients and carers into their care</h2>
          <Ticks items={PORTAL_LIST} /><More href="/patient-carer-portals/">Explore patient and carer portals</More></div>
        <div className="reveal" style={d1}><Portals /></div>
      </div></section>

      {/* 12. AI documentation */}
      <section className="sec" aria-labelledby="ai-h"><div className="wrap split ai-split">
        <div className="prose reveal"><Eyebrow>AI documentation</Eyebrow><h2 id="ai-h">Clear clinic letters, written sooner</h2>
          <p className="lead">NYMO Smart AI helps turn the consultation into a draft letter for the GP and patient, and summarises diaries and history before the next review. The clinician checks, edits and approves everything.</p>
          <p className="callout">The AI does not diagnose or choose treatment. Clinical decisions stay with your clinicians.</p>
          <More href="/ai-documentation-reporting/">Explore AI documentation and reporting</More></div>
        <div className="reveal" style={d1}><AiLetter /></div>
      </div></section>

      {/* 13. Running the practice and connected products */}
      <section className="sec sec-pale" aria-labelledby="run-h"><div className="wrap">
        <SecHead eb="Running the practice" h2="Everything else your practice needs" id="run-h" />
        <div className="g4">{PRACTICE.map(([t, p], i) => <article key={t} className="card sec-block reveal" style={vars({ "--d": i })}><h3>{t}</h3><p>{p}</p></article>)}</div>
        <h3 className="sub-h reveal">Connected NYMO products</h3>
        <ProductsBlock />
        <IntegrationLogos />
        <p className="reveal center-link"><More href="/neurology-practice-management-software/">See practice management</More></p>
      </div></section>

      {/* 14. Security and FAQs */}
      <FaqBlock items={FAQS} h2="Questions neurology teams ask us" before={
        <div className="sec-line reveal"><p>{SECURITY_LINE}</p><More href="/security-compliance-integrations/">Read about security and compliance</More></div>
      } />
      {/* 15. Final call to action */}
      <CtaBand />
    </Page>
  );
}
