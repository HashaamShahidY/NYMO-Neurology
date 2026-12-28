import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import { FaqBlock, Page, crumbSchema, faqSchema } from "@/components/core/Sections";
import { FAQS, SITE, type Faq } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({
  path: "/book-a-demo/",
  title: "Book a Demo | NYMO Neurology",
  description: "Book a demo of NYMO Neurology, clinical software for UK neurology and epilepsy services. Call 0330 088 7169 or send your details and we will call you.",
});

const ITEMS: Faq[] = [["What will you show me?", "A referral, a seizure diary, a care plan and a clinic letter in NYMO, using made-up patients. Tell us if there is something else you want to see."], FAQS[8], FAQS[9]];
const WAYS = [["sms", "mobile", "Text message"], ["whatsapp", "chat", "WhatsApp"], ["call", "phone", "Phone call"]] as const;

type FieldProps = { id: string; label: string; type: string; ac: string; ph: string; inputMode?: "tel" };
function Field({ id, label, type, ac, ph, inputMode }: FieldProps) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} type={type} autoComplete={ac} required aria-describedby={`${id}-err`} placeholder={ph} inputMode={inputMode} />
      <p className="err" id={`${id}-err`}><Icon name="alert" className="inl" /><span></span></p>
    </div>
  );
}

export default function BookDemo() {
  return (
    <Page path="/book-a-demo/" demoPage schema={[crumbSchema("/book-a-demo/", "Book a demo"), faqSchema(ITEMS)]}>
      <section className="phero demo on-dark" aria-labelledby="h1"><div className="wrap">
        <div className="phero-copy">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><A href="/">Home</A></li><li aria-current="page">Book a demo</li></ol></nav>
          <h1 id="h1" className="rise">See NYMO Neurology <em>with your own service in mind</em></h1>
          <p className="lead rise r2">Tell us about your service. We will show you a referral, a seizure diary, a care plan and a clinic letter in NYMO.</p>
          <ul className="tick-chips rise r3">{["Shaped around your service", "Solo, clinic or larger group", "Made-up patient data only"].map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
          <ol className="next-steps rise r3">
            <li><span><b>Send your details</b>Four fields. We may send a code to check your phone and email.</span></li>
            <li><span><b>We call you</b>A member of our team calls to find a time that suits you.</span></li>
            <li><span><b>Your demo</b>We follow one person with epilepsy through NYMO, from referral to review.</span></li>
          </ol>
          <div className="call-box rise r4"><span className="ic"><Icon name="phone" /></span><div><small>Prefer to talk now?</small><a href={`tel:${SITE.tel}`} data-loc="demo-page">{SITE.phone}</a></div></div>
        </div>
        <div className="form-card rise r2">
          <h2 data-intent-text='{"demo":"Book a demo","quote":"Request a quote","speak":"Speak to our team"}'>Book a demo</h2>
          {/* Brief: some enquiries will come from people with epilepsy and their families */}
          <p className="form-warn" role="note"><Icon name="alert" />For neurology and epilepsy services only. If you are a patient, please contact your clinic or GP.</p>
          {/* data-endpoint receives the form; data-verify checks the phone and email first. Next API routes here, PHP in the WordPress theme */}
          {/* The button is off until lib/core/behaviour.js is ready, so nobody can press it early and think they were heard */}
          <noscript><p className="form-warn">This form needs JavaScript, which is off in your browser. Please call us on {SITE.phone}.</p></noscript>
          {/* method="post": if the script never loads, details must not end up in the page address */}
          <form data-demo-form="" noValidate data-endpoint={process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "/api/enquiry/"} data-verify={process.env.NEXT_PUBLIC_VERIFY_BASE ?? "/api/verify/"} method="post">
            <div className="err-summary" tabIndex={-1} role="alert"><b>There is a problem</b><ul></ul></div>
            <Field id="name" label="Full name" type="text" ac="name" ph="Dr Alex Morgan" />
            <Field id="business" label="Business name" type="text" ac="organization" ph="Larkfield Neurology" />
            <Field id="phone" label="Telephone number" type="tel" ac="tel" ph="07700 900123" inputMode="tel" />
            <Field id="email" label="Email address" type="email" ac="email" ph="alex@yourclinic.co.uk" />
            <p className="field-hint" data-email-hint="" role="status" hidden>Did you mean <button type="button"></button>?</p>
            {["website", "source_page", "source_button", "intent", "campaign", "package"].map((n) => <input key={n} type="hidden" name={n} />)}
            <div className="form-foot"><button type="submit" className="btn btn-primary" disabled><span>Send my details</span><Icon name="arrow" /></button>
              <p className="privacy-note"><Icon name="lock" /><span>We only use your details to contact you about NYMO. See our <A href="/privacy-policy/">privacy policy</A> and <A href="/terms/">website terms</A>.</span></p></div>
          </form>
          {/* Second step, shown by lib/core/verify.js when code verification is switched on */}
          <form className="verify" data-verify-panel="" noValidate hidden method="post">
            <p className="verify-step" data-v="step"></p>
            <h3 tabIndex={-1} data-v="title"></h3>
            <p data-v="text"></p>
            <div className="verify-ways" role="group" aria-label="How to send the code" data-v="ways">
              {WAYS.map(([id, icon, label]) => <button key={id} type="button" className="btn btn-outline" data-way={id}><Icon name={icon} />{label}</button>)}
            </div>
            <div data-v="entry">
              <div className="field">
                <label htmlFor="code">Enter the code</label>
                <input id="code" name="code" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={12} aria-describedby="code-err" />
              </div>
              <button type="submit" className="btn btn-primary"><span>Confirm</span><Icon name="arrow" /></button>
              <div className="verify-more"><button type="button" data-v="again"></button><button type="button" data-v="other">Send it another way</button></div>
            </div>
            <p className="verify-msg" id="code-err" role="status" data-v="msg"></p>
            <p className="verify-help"><button type="button" data-v="back">Change my details</button><span>No code? Call <a href={`tel:${SITE.tel}`} data-loc="demo-verify">{SITE.phone}</a></span></p>
          </form>
        </div>
      </div></section>
      <FaqBlock items={ITEMS} h2="Before you book" />
    </Page>
  );
}
