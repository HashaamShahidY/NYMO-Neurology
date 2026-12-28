// Shared page sections: section heads, cards, trust strip, still 3D stage, patient journey, FAQ,
// call to action, page heroes and JSON-LD. Nothing in here moves by itself (see DESIGN-SYSTEM.md).
import type { CSSProperties, ReactNode } from "react";
import { A } from "./A";
import { Icon } from "./Icon";
import { Footer, Header } from "./Chrome";
import { HeroPhoto, Photo, hasPhoto, type PhotoRef } from "@/components/site/Photo";
import { INTEGRATIONS, JOURNEY, NAV, PRODUCTS, SECURITY, SITE, TRUST, type Card, type Faq, type Feature } from "@/lib/site/content";

/** Inline CSS custom properties, e.g. vars({ "--d": 2 }) */
export const vars = (o: Record<string, string | number>, extra: CSSProperties = {}) => ({ ...o, ...extra }) as CSSProperties;
const pad = (n: number) => String(n).padStart(2, "0");

/* ---------------- page shell ---------------- */
type Schema = Record<string, unknown>;
export function JsonLd({ schema = [] }: { schema?: Schema[] }) {
  const org = { "@type": "Organization", "@id": SITE.origin + "/#org", name: SITE.company, brand: SITE.name, url: SITE.origin, telephone: "+44 330 088 7169", logo: SITE.origin + "/logo.svg" };
  const ld = { "@context": "https://schema.org", "@graph": [org, ...schema] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />;
}

export function Page({ path, demoPage = false, schema, children }: { path: string; demoPage?: boolean; schema?: Schema[]; children: ReactNode }) {
  return (
    <>
      <JsonLd schema={schema} />
      <Header path={path} demoPage={demoPage} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  );
}

/* ---------------- small parts ---------------- */
export const Eyebrow = ({ children }: { children: ReactNode }) => <p className="eyebrow">{children}</p>;

export function SecHead({ eb, h2, id, lead, center = false }: { eb?: string; h2: ReactNode; id?: string; lead?: ReactNode; center?: boolean }) {
  const title = <h2>{id ? <span id={id}>{h2}</span> : h2}</h2>;
  if (center) return <div className="sec-head center reveal">{eb ? <Eyebrow>{eb}</Eyebrow> : null}{title}{lead ? <p className="lead">{lead}</p> : null}</div>;
  return <div className="sec-head reveal"><div>{eb ? <Eyebrow>{eb}</Eyebrow> : null}{title}</div>{lead ? <p className="lead">{lead}</p> : null}</div>;
}

export function CardLink({ c, i }: { c: Card; i: number }) {
  const img = c.img && hasPhoto(c.img) ? c.img : null;
  return (
    <article className={`card card-link reveal${img ? " has-photo" : ""}`} style={vars({ "--d": i })}>
      {img ? <Photo src={img} className="card-photo" sizes="(max-width: 560px) 92vw, (max-width: 1180px) 46vw, 290px" /> : null}
      {c.icon ? <span className="ic"><Icon name={c.icon} /></span> : null}
      <h3><A href={c.l[1]}>{c.t}</A></h3><p>{c.p}</p>
      <span className="link-arrow" aria-hidden="true">{c.l[0]}<Icon name="arrow" /></span>
    </article>
  );
}

/** Feature card: the only place icons are used (brief) */
export const FeatureCard = ({ f: [icon, t, p], i }: { f: Feature; i: number }) => (
  <article className="card feat reveal" style={vars({ "--d": i })}><span className="ic"><Icon name={icon} /></span><h3>{t}</h3><p>{p}</p></article>
);

// Brief: the marks alone (no icons), each linking to the Security page
export const TrustGrid = () => (
  <div className="trust marks">
    {TRUST.map((t, i) => <A key={t} className="reveal" style={vars({ "--d": i })} href="/security-compliance-integrations/"><span>{t}</span></A>)}
  </div>
);
export const TrustStrip = () => <section className="sec-tight" aria-label="Assurance"><div className="wrap"><TrustGrid /></div></section>;

/** Still 3D: the screen sits at a gentle angle with a soft floor shadow. It does not move. */
export function Stage({ children, flip = false }: { children: ReactNode; flip?: boolean }) {
  return <div className={`stage3d${flip ? " flip" : ""}`}><div className="tilt">{children}</div><div className="stage-floor" aria-hidden="true"></div></div>;
}

/* ---------------- patient journey: six steps on a line (vertical on phones) ---------------- */
export const Journey = () => (
  <section className="sec" aria-labelledby="wf-h"><div className="wrap">
    <div className="panel on-dark reveal">
      <Eyebrow>Patient journey</Eyebrow><h2 id="wf-h">From referral to review, <em>in one connected record</em></h2>
      <ol className="journey">{JOURNEY.map(([t, p], i) => <li key={t}><span className="dot" aria-hidden="true">{i + 1}</span><b>{t}</b><p>{p}</p></li>)}</ol>
      <div className="btn-row"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a></div>
    </div>
  </div></section>
);

/* ---------------- FAQ ---------------- */
export function FaqBlock({ items, h2, before }: { items: Faq[]; h2: string; before?: ReactNode }) {
  return (
    <section className="sec" aria-labelledby="faq-h"><div className="wrap">
      {before}
      <SecHead eb="FAQs" h2={h2} id="faq-h" center />
      <div className="faq reveal">
        {items.map(([q, a], i) => (
          <div key={q} className={`faq-item${i ? "" : " open"}`}>
            <h3><button type="button" aria-expanded={!i} aria-controls={`faq-${i}`} id={`faq-b-${i}`}>{q}<span className="pm" aria-hidden="true"><Icon name="plus" /></span></button></h3>
            <div className="ans" id={`faq-${i}`} role="region" aria-labelledby={`faq-b-${i}`} aria-hidden={i > 0}><div><p>{a}</p></div></div>
          </div>
        ))}
      </div>
    </div></section>
  );
}
export const faqSchema = (items: Faq[]) => ({ "@type": "FAQPage", mainEntity: items.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) });
export const crumbSchema = (path: string, name: string) => ({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE.origin + "/" }, { "@type": "ListItem", position: 2, name, item: SITE.origin + path }] });

/* ---------------- final call to action ---------------- */
export function CtaBand() {
  return (
    <section className="cta-band on-dark" aria-labelledby="cta-h">
      <div className="wrap"><div className="reveal"><h2 id="cta-h">See how NYMO supports one person with epilepsy, <em>from referral to review</em></h2><p className="lead">Tell us about your service. We will show you a referral, a seizure diary, a care plan and a clinic letter in NYMO.</p></div>
        <div className="btn-row reveal" style={vars({ "--d": 1 })}>
          <a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a>
          <a className="btn btn-ghost" href="/book-a-demo/" data-intent="quote">Request a Quote</a>
          <p className="call"><a href={`tel:${SITE.tel}`} data-loc="cta">Call {SITE.phone}</a></p>
        </div></div>
    </section>
  );
}

export const SecurityBlocks = () => (
  <div className="g4">
    {SECURITY.map((s, i) => <article key={s.t} className="card sec-block reveal" style={vars({ "--d": i })}><h3>{s.t}</h3><p>{s.p}</p></article>)}
  </div>
);

export const ProductsBlock = () => (
  <div className="prod-grid">
    {PRODUCTS.map((p, i) => <div key={p[0]} className={`tile reveal${p[3] ? " main" : ""}`} style={vars({ "--d": i })}><span className="badge" aria-hidden="true">{p[2]}</span><b>{p[0]}</b><p>{p[1]}</p></div>)}
  </div>
);

export const IntegrationLogos = () => (
  <div className="logos reveal">
    <span id="works-with">Works with</span>
    <ul aria-labelledby="works-with">
      {INTEGRATIONS.map(([name, logo]) => (
        // The name is written beside the logo, so the image itself needs no description
        <li key={name}>{logo ? <img src={`${process.env.NEXT_PUBLIC_ASSET_BASE ?? ""}/integrations/${logo}.svg`} alt="" width={30} height={30} loading="lazy" decoding="async" /> : null}{name}</li>
      ))}
    </ul>
  </div>
);

/* ---------------- inner-page hero + related ---------------- */
/** photo: framed real-life photo beside the heading. Without one, the text takes the full width. */
export function PageHero({ h1, group, lead, photo, children }: { h1: string; group?: string | null; lead: string; photo?: PhotoRef; children?: ReactNode }) {
  const img = photo && hasPhoto(photo) ? photo : null;
  return (
    <section className={`phero on-dark${img ? "" : " solo"}`} aria-labelledby="h1">
      <div className="wrap">
        <div className="phero-copy">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><A href="/">Home</A></li>{group ? <li>{group}</li> : null}<li aria-current="page">{h1}</li></ol></nav>
          <h1 id="h1" className="rise">{h1}</h1><p className="lead rise r2">{lead}</p>
          {children ?? (
            <div className="btn-row rise r3"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a><a className="btn btn-ghost" href="/book-a-demo/" data-intent="speak">Speak to Our Team</a></div>
          )}
        </div>
        {img ? <div className="phero-photo"><HeroPhoto src={img} /></div> : null}
      </div>
    </section>
  );
}

const NAV_DESC: Record<string, [string, string, string]> = Object.fromEntries(NAV.flatMap((g) => g.items.map((i) => [i[1], i])));
NAV_DESC["/security-compliance-integrations/"] = ["Security", "/security-compliance-integrations/", "Assurance, data protection, access by role and connected systems"];
NAV_DESC["/pricing/"] = ["Pricing", "/pricing/", "Plans for solo neurologists, clinics and larger groups"];

export function Related({ slugs }: { slugs: string[] }) {
  return (
    <section className="sec sec-pale" aria-labelledby="rel-h"><div className="wrap">
      <SecHead eb="Related" h2="Explore more of the platform" id="rel-h" />
      <div className="g3">
        {slugs.map((s, i) => {
          const n = NAV_DESC[s];
          return <article key={s} className="card card-link reveal" style={vars({ "--d": i })}><h3><A href={n[1]}>{n[0]}</A></h3><p>{n[2]}.</p><span className="link-arrow" aria-hidden="true">Read more<Icon name="arrow" /></span></article>;
        })}
      </div>
    </div></section>
  );
}

/** Short dark hero for legal, utility and 404 pages */
export function CompactHero({ h1, lead, crumbs = true, children }: { h1: string; lead: string; crumbs?: boolean; children?: ReactNode }) {
  return (
    <section className="phero compact on-dark">
      <div className="wrap">
        {crumbs ? <nav aria-label="Breadcrumb"><ol className="crumbs"><li><A href="/">Home</A></li><li aria-current="page">{h1}</li></ol></nav> : null}
        <h1 id="h1">{h1}</h1><p className="lead">{lead}</p>{children}
      </div>
    </section>
  );
}
