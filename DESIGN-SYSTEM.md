# NYMO specialist sites: shared design system

Crawled from https://www.nymoneuro.co.uk on 18 Dec 2026 (WordPress + Elementor, custom theme
`nymo-neuro-child`, styles in `nymo-site.css`, `nymo-synapse.css`, scripts in `nymo-synapse.js`).
Every NYMO specialist site (Neuro, Medical Cannabis, Psychiatry and the next ones) reuses the components
below. Only the theme tokens, menus, copy and screens change per site.

## How it is organised in this repo

Every NYMO site is a Next.js app (App Router, TypeScript), statically generated and deployed
from GitHub to Vercel.

```
styles/core/nymo-core.css     component library (reads tokens only, never hard-coded brand colours)
styles/core/nymo-premium.css  premium layer on top of core: dark glass header, ink surfaces with glow
                              pools / grid / grain, gradient headline words (<em>), glass cards on dark,
                              still 3D stages
lib/core/behaviour.js         shared behaviour: header, mega menu, mobile drawer, fades, accordions,
                              cookie consent, tracking, form validation. The canvas globe, network, tilt,
                              ticker and parallax used on other NYMO sites are removed here on purpose
components/core/              shared React components: Chrome (header, drawer, footer, cookie banner),
                              Sections (section heads, cards, Stage, Journey, FAQ, CTA band,
                              page heroes, JSON-LD), Icon, A (link), UtilityPage, NymoBehaviour
styles/site/theme.css         token values for that site
lib/site/content.ts           that site's menus, copy and page data (typed)
lib/site/behaviour.js         that site's interactive product screens
components/site/Mocks.tsx     markup for those screens
app/                          routes: home, [slug] (product pages), pricing, book-a-demo, legal pages,
                              not-found, sitemap.ts, robots.ts
```

Behaviour stays framework-free: `<NymoBehaviour/>` (in the root layout) calls `initCore(signal)` and
`initSite(signal)` on every page view, and aborts the previous run on a route change, so listeners,
observers and animation loops never pile up. Components only render markup with the `data-*` hooks
below. Links to `/book-a-demo/` stay plain `<a>` (the attribution script adds `?intent&from&btn` on
click); other internal links use `next/link` through `<A>`.

To start a new NYMO site: copy this repo, change `styles/site/theme.css`, the menu and page data in
`lib/site/content.ts`, the screens in `components/site/Mocks.tsx` + `lib/site/behaviour.js`, and the
page copy in `app/`.

Premium / 3D building blocks used here (all still):

| Hook | What it does |
| --- | --- |
| `.hero-photo` | real photo filling the right of the homepage hero, graded navy and purple, fading into ink |
| `.stage3d > .tilt` (`.flip`) | a screen at a fixed 5 degree angle with a soft floor shadow |
| `.ph-frame` | framed photo at a fixed 7 degree angle in inner page heroes |
| `.sec-dark.on-dark` | dark section with still glow pools |
| `<em>` inside dark H1/H2 | gradient words in the site's on-dark tints |

## What NYMO Neuro does (the patterns to keep)

| Pattern | On NYMO Neuro | Reused as |
|---|---|---|
| Header | Transparent over a dark hero, logo mark + "NYMO" bold + product name light, dropdowns, "Log in" text link, white pill "Book a demo →" | `.hdr`, `.logo` |
| Mega menu | White card, 22px radius, big soft shadow, columns of items: 34px icon tile + bold name + one-line description; a dark promo tile on the right | `.mega`, `.mi` |
| Hero | Near-black ink background, interactive node network (no on-screen hint text), eyebrow pill, huge headline with a gradient span, solid + ghost buttons, a stat | `.hero`, `[data-network]` |
| Eyebrow | 13px, 700, uppercase, +0.08em tracking, coloured dot before it | `.eyebrow` |
| Trust grid | Small white cards: line icon + standard name + one-line descriptor | `.trust` |
| Product tour | Tabs (01 GP referral, 02 Intake ...) over a dark rounded panel with HTML-built screens using fictional patients; "Live demo – click anything to try it" pill | `.panel-dark`, `.screen`, `.live-pill` |
| Workflow stepper | Dark rounded panel, numbered nodes on a line, active node highlighted, detail card underneath with a status tag ("Automated") | `.stepper` |
| Feature cards | Icon tile, H3, short text, small tag chips | `.card`, `.chip` |
| Solution cards | Four across, whole card is a link, "Explore … →" | `.card-link` |
| Branded websites | Browser-frame mockups of fictional clinic brands | `.browser` |
| Stats band | Huge number with gradient, cards on dark | not used (no claims) |
| Pricing builder | Step 1 service type, step 2 team size, step 3 add-ons, live summary card on dark | `/pricing/` quote builder |
| FAQ | Rows with hairline dividers, + / × toggle, first open | `.faq` |
| Demo form | White card, 4 fields (name, business, phone, email) and the "I am not a robot" box, no codes and no highlighted note (NYMO, 31 December 2026), full-width button, privacy line with lock | `.form-card` |
| Final CTA | Dark band, H2 left, buttons right | `.cta-band` |
| Footer | Dark, logo + strapline, link columns, NYMO family chips, assurance chips, legal links | `.ftr` |
| Motion | Scroll reveal (fade + 24px rise), staggered children, hero rise-in, everything visible after 3.5s if JS fails | `.reveal` |
| Focus | 3px outline, 2px offset | `:focus-visible` |

## Neuro tokens (as crawled) and the Neurology equivalents

| Role | Neuro | Neurology (from brief) |
|---|---|---|
| Ink / dark surfaces | `#060A1A`, `#0A1030` | Navy `#17324D`, deep `#0E2236` |
| Primary (buttons, links) | Blue `#3D5AFE` | Purple `#4B2382` (solid Book a Demo everywhere) |
| Spark / highlight | Orange `#FF7A45` | Amber `#F2B84B` (due dates and small highlights) |
| On-dark accent | Cyan `#4FD1FF` | Lavender `#CDB9F5` |
| Alternate background | `#F5F7FC` | Lavender `#F4F1FA` |
| Body text | `#525C7A` | Slate `#4B5B6B`, muted `#667384` |
| Headings | `#0A1024` | Navy `#17324D` |
| Fonts | Sora (headings) + Inter (body) | Atkinson Hyperlegible Next (all) |
| Container | 1280px | 1200px, 12 columns |
| Button radius | 12px (white on dark, ink on light) | 8px per the brief (`--radius`), min 44px high; Neuro colours and arrow kept |

Note: the brief says the font is "shared across the NYMO specialist sites", but NYMO Neuro
currently uses Sora + Inter. The font is one token (`--font`), so whichever is agreed can be set
in one place for every site.

## Rules carried into every site

- WCAG 2.2 AA: keyboard-operable menus (open on click, Enter/Space, Esc closes), visible focus,
  labels on every field, 44px targets.
- 3D stays subtle: still angles of 2 to 7 degrees, light and shadow.
- Screens are HTML, not images, with fictional data, so the text is readable by search and AI crawlers.
- Analytics load only after cookie consent.

## Neurology rules (from the brief)

**Motion is a safety matter here.** Many visitors have photosensitive epilepsy (WCAG 2.3.1). Never add
flashing or blinking, autoplaying video, carousels, scrolling logos, animated backgrounds, spinners,
stripes, zigzags or high-contrast patterns. Only opacity fades are allowed, and
`prefers-reduced-motion` removes those too. Test for flashing before launch.

- Never say or show NYMO predicting, detecting or preventing seizures, or reducing deaths in epilepsy.
  Charts show what people recorded. The AI drafts; the clinician approves.
- NYMO records driving advice. It never decides who may drive.
- Medicines in screens are made up ("Examplor", "Samplene"). Valproate is named only on
  `/epilepsy-care-plans-safety-reviews/`.
- "Person with epilepsy", "seizure", "carer". Never "sufferer", "victim" or "epileptic" as a noun.
- No ADHD or autism search terms: that is NYMO Neuro.
- Photos: real people in calm care settings. No glowing brains, lightning, seizures or emergency scenes.
  Each photo is used on this NYMO site only (`public/images/CREDITS.md`).
- Status is always words plus an icon, never colour alone. Icons only on feature cards and in screens.
- "Works with" shows each company's own logo; NHS services stay as text, because the NHS logo needs permission.
