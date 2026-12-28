import { notFound } from "next/navigation";
import {
  CtaBand, Eyebrow, FaqBlock, FeatureCard, IntegrationLogos, Journey, Page, PageHero, ProductsBlock, Related, SecHead, SecurityBlocks,
  Stage, TrustGrid, crumbSchema, faqSchema, vars,
} from "@/components/core/Sections";
import { FLAT, MOCKS } from "@/components/site/Mocks";
import { INNER, PAGE_PHOTOS, SITE } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

// The 12 product pages share one template (brief: short hero, problem, workflow with screens, feature
// cards, related pages, FAQs, final call to action). Data: lib/site/content.ts.
const bySlug = (slug: string) => INNER.find((p) => p.slug === `/${slug}/`);

export const dynamicParams = false;
export function generateStaticParams() {
  return INNER.map((p) => ({ slug: p.slug.replace(/\//g, "") }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const p = bySlug((await params).slug);
  return p ? pageMeta({ path: p.slug, title: p.title, description: p.meta }) : {};
}

export default async function InnerPage({ params }: Props) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const security = !p.rows.length;

  return (
    <Page path={p.slug} schema={[
      crumbSchema(p.slug, p.h1),
      { "@type": "SoftwareApplication", name: SITE.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: p.meta, publisher: { "@id": SITE.origin + "/#org" }, areaServed: "GB" },
      faqSchema(p.faqs),
    ]}>
      <PageHero h1={p.h1} group={p.group} lead={p.lead} photo={PAGE_PHOTOS[p.slug]} />

      <section className={`sec${security ? "" : " sec-problem"}`} aria-labelledby="s-h"><div className="wrap">
        <div className="problem reveal"><h2 id="s-h">{p.problem.h2}</h2><div className="prose">{p.problem.p.map((x) => <p key={x} className="lead">{x}</p>)}</div></div>
        {security ? <><SecurityBlocks /><h3 className="sub-h">Our assurance</h3><TrustGrid /></> : null}
      </div></section>

      {p.rows.map((r, i) => {
        const Mock = MOCKS[r.mock], flat = FLAT.has(r.mock);
        // First row dark, then pale and white in turn, always ending pale before the white features
        const tone = i === 0 ? "sec-dark on-dark" : (p.rows.length - i) % 2 ? "sec-pale" : "";
        return (
          <section key={r.h2} className={`sec ${tone}`} aria-labelledby={`r-${i}`}>
            <div className={`wrap split${i % 2 ? " rev" : ""}${r.mock === "ai" ? " ai-split" : ""}`}>
              <div className="prose reveal"><h2 id={`r-${i}`}>{r.h2}</h2>{r.p.map((x) => <p key={x} className="lead">{x}</p>)}
                {r.ticks ? <ul className="ticks">{r.ticks.map((x) => <li key={x}>{x}</li>)}</ul> : null}
                {r.callout ? <p className="callout">{r.callout}</p> : null}</div>
              <div className="reveal" style={vars({ "--d": 1 })}>{flat ? <Mock /> : <Stage flip={i % 2 === 1}><Mock /></Stage>}</div>
            </div>
          </section>
        );
      })}

      {p.features.length ? (
        <section className="sec" aria-labelledby="f-h"><div className="wrap">
          <SecHead eb="Features" h2={p.featuresH2} id="f-h" center />
          <div className="g3">{p.features.map((f, i) => <FeatureCard key={f[1]} f={f} i={i} />)}</div>
        </div></section>
      ) : (
        <>
          <section className="sec sec-pale" aria-labelledby="int-h"><div className="wrap">
            <SecHead eb="Integrations" h2="Works with the systems your service already uses" id="int-h" center />
            <IntegrationLogos />
          </div></section>
          <section className="sec" aria-labelledby="prod-h"><div className="wrap">
            <Eyebrow>Connected NYMO products</Eyebrow><h2 id="prod-h" className="sub-h">Products that work with NYMO Neurology</h2>
            <ProductsBlock />
          </div></section>
        </>
      )}
      {p.journey ? <Journey /> : null}
      <Related slugs={p.related} />
      <FaqBlock items={p.faqs} h2="Common questions" />
      <CtaBand />
    </Page>
  );
}
