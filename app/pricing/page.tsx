import { Icon } from "@/components/core/Icon";
import { CtaBand, FaqBlock, Page, PageHero, SecHead, crumbSchema, faqSchema, vars } from "@/components/core/Sections";
import { FAQS, type Faq } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({
  path: "/pricing/",
  title: "Neurology Software Pricing | NYMO Neurology",
  description: "Neurology software pricing for solo neurologists, epilepsy clinics and larger groups. The price depends on your team size and features. Request a quote.",
});

// Brief: pricing is still to be agreed, so no figures are shown anywhere. Every plan is "by quote".
const PLANS: [name: string, text: string, list: string[]][] = [
  ["Solo neurologist", "For independent neurologists in private practice.", ["Referrals, appointments and records", "Examination templates and test tracking", "Dose-change plans and shared care letters", "Patient portal and invoices"]],
  ["Clinic", "For epilepsy, headache and neurology clinics.", ["Everything in Solo neurologist", "Seizure, headache and symptom diaries", "Specialist nurse caseloads", "Care plans, safety reviews and carer access"]],
  ["Larger group", "For services with several teams or sites.", ["Everything in Clinic", "Several clinic sites", "Team meetings, outcomes and actions", "Service reports across the group"]],
];
const SERVICES: [string, string][] = [["Solo neurologist", "One consultant"], ["Clinic", "Consultants, nurses and admin"], ["Larger group", "Several teams or sites"]];
const NEEDS: [string, string][] = [["Epilepsy care", "Seizure diaries, care plans, safety reviews and nurse caseloads"], ["Other conditions", "Headache, movement disorders and long-term monitoring"], ["Smart AI letters", "Letters and summaries drafted for your approval"], ["Payments and insurers", "Self-pay, insurer billing and pre-authorisations"]];
const ITEMS: Faq[] = [FAQS[9], ["Can we start small and add more later?", "Yes. Tell us what you need now and what you may need later, and we will include both in your quote."], FAQS[8], FAQS[0]];

export default function Pricing() {
  return (
    <Page path="/pricing/" schema={[crumbSchema("/pricing/", "Pricing"), faqSchema(ITEMS)]}>
      <PageHero h1="Pricing for neurologists, clinics and larger groups" lead="The price depends on your team size and the features you need. Build your setup below and we will send a quote.">
        <div className="btn-row rise r3"><a className="btn btn-primary" href="/book-a-demo/" data-intent="quote">Request a Quote<Icon name="arrow" /></a><a className="btn btn-ghost" href="/book-a-demo/">Book a Demo</a></div>
      </PageHero>

      <section className="sec" aria-labelledby="plans-h"><div className="wrap">
        <SecHead eb="Plans" h2="Three ways to start" id="plans-h" lead="Every plan keeps patient data in the UK, with access by role and a full audit trail." />
        <div className="g3 plan-cards">
          {PLANS.map((x, i) => (
            <article key={x[0]} className="card reveal" style={vars({ "--d": i })}>
              <h3>{x[0]}</h3><p className="plan-price">Priced by quote</p><p>{x[1]}</p>
              <ul>{x[2].map((l) => <li key={l}><Icon name="check" />{l}</li>)}</ul>
              <a className="btn btn-outline" style={{ marginTop: "auto" }} href={`/book-a-demo/?package=${encodeURIComponent(x[0])}`} data-intent="quote">Request a quote<span className="sr"> for {x[0]}</span></a>
            </article>
          ))}
        </div>
      </div></section>

      <section className="sec sec-pale" aria-labelledby="qb-h"><div className="wrap">
        <SecHead eb="Quote builder" h2="Build your setup" id="qb-h" lead="Choose what you need. We will use it to prepare your quote." />
        <form className="qb" data-quote="">
          <div className="qb-card">
            <fieldset><legend className="qb-step"><i>1</i>What kind of service are you?</legend>
              <div className="svc-grid">
                {SERVICES.map((s, i) => (
                  <label key={s[0]} className="svc" data-svc-card=""><input type="radio" name="svc" value={s[0]} defaultChecked={i === 0} /><b>{s[0]}</b><small>{s[1]}</small></label>
                ))}
              </div></fieldset>
            <fieldset><legend className="qb-step"><i>2</i>How many clinicians will use NYMO?</legend>
              <div className="range"><label className="sr" htmlFor="qsize">Number of clinicians</label><input id="qsize" type="range" min={1} max={40} defaultValue={1} data-q-size="" /><output htmlFor="qsize" data-q-size-out="">1 clinician</output></div></fieldset>
            <fieldset style={{ marginBottom: 0 }}><legend className="qb-step"><i>3</i>What matters most to you?</legend>
              <div className="mods">
                {NEEDS.map((m) => <label key={m[0]} className="mod"><input type="checkbox" name="mod" value={m[0]} /><span><b>{m[0]}</b><small>{m[1]}</small></span></label>)}
              </div></fieldset>
          </div>
          <aside className="qb-sum on-dark" aria-labelledby="sum-h"><p className="eyebrow">Your setup</p><h2 id="sum-h">Quote summary</h2><div data-q-summary="" aria-live="polite"></div>
            <a className="btn btn-primary" href="/book-a-demo/" data-intent="quote" data-q-link="">Request this quote<Icon name="arrow" /></a>
            <p className="fine">Your price is confirmed in your quote.</p></aside>
        </form>
      </div></section>

      <FaqBlock items={ITEMS} h2="Pricing questions" />
      <CtaBand />
    </Page>
  );
}
