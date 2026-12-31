# NYMO Neurology website

Marketing site for `neurology.nymoclinic.co.uk`, built in **Next.js** (App Router, TypeScript)
on the shared NYMO design system (see [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)).

```
app/              routes: home, product pages ([slug]), pricing, book-a-demo, legal, 404, sitemap, robots
components/core/  shared NYMO components (header, footer, sections, icons, behaviour runner)
components/site/  this site's interactive product screens
lib/core/         shared behaviour (plain JS, re-initialised on each page view)
lib/site/         content and page data, site-specific behaviour, metadata helper
styles/           theme tokens, core library, premium layer, site styles
public/           logo, photos (credits in public/images/CREDITS.md), partner logos
```

## Develop

Node 20.9 or newer.

```
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (every page is prerendered as static HTML)
npm run start      # serve the production build
```

## Checks on the demo form

Nobody enters a code. The form checks these while people type, and the server checks them again:

- **Phone:** real UK numbers only. Premium, 084/087/070, example and made-up numbers are refused.
- **Email:** format, a domain that receives email, no throwaway inboxes or example addresses, and
  "Did you mean gmail.com?". Rules: `lib/core/contact.ts` and `lib/server/contact.ts`.
- **"I am not a robot":** a captcha that runs on this site (`lib/core/captcha.js`,
  `lib/server/captcha.ts`): no outside account, keys, cookies or tracking. The browser solves a small
  signed puzzle, and each answer works once, for 15 minutes. There is also a hidden trap field, a limit
  on requests from one address, and web links are refused in the name fields.

These checks cannot prove that a number or mailbox belongs to the person: only a code could.

On Vercel, set `NYMO_ENQUIRY_URL` (the Make webhook that fills the Nymo Sales Database sheet) in
Settings > Environment Variables, then redeploy. It is a secret: see below.

**Sales sheet.** Each finished enquiry is a form-encoded POST with `name`, `email`, `phone`,
`businessName`, `notes` and `leadSource` (always `Nymo Neurology`), the names NYMO's other sites use.
Anyone with the webhook address can write to the sheet and this repository is public, so never
commit it: set it in Vercel, and in `.env.webhook.local` (`NYMO_ENQUIRY_URL=...`, ignored by git) for
the WordPress build. In WordPress it can be changed in Settings > General.

The WordPress theme has the same checks in `wordpress/theme/form-checks.php`. `npm run build:wp`
overwrites `.next`: run `npm run build` again before `npm run start`.

## WordPress theme

The same site can be installed on a WordPress site as a theme (an exact copy; page text is
changed here, not in WordPress):

```
npm run build:wp -- --origin=https://neurology.nymoclinic.co.uk
```

This writes `dist/nymo-neurology-theme.zip`. In wp-admin: Appearance > Themes > Add New Theme > Upload
Theme, then Activate; Settings > Permalinks: Post name. Book a Demo enquiries are emailed
(Settings > General sets the address) and kept under Enquiries. The theme's PHP is in
`wordpress/theme/`; see its `readme.txt`. WordPress must sit at the root of the domain, and the
theme folder must stay named `nymo-neurology`.

## Deploying on Vercel

Import the repository in Vercel: it detects Next.js, so keep the default settings. Every push
to `main` deploys.

Copies served on `*.vercel.app` send `X-Robots-Tag: noindex` (set in `next.config.ts`) so the
staging site is not indexed; the real domain is unaffected. `/thank-you/` is always noindex and is
left out of the sitemap.

## Still to confirm with NYMO (from the brief)

- Accessibility: the dated compliance statement for `/accessibility/` (not mentioned on the page until supplied).
- Product team: confirm every feature described on the site exists. Clinical lead: check the wording against
  NICE NG217, current MHRA valproate guidance and DVLA rules.
- The assurance list, domain, pricing, logo, contact email, login URL and real product screenshots.
- The security page and the privacy policy, terms and cookie policy, which NYMO (and its legal adviser)
  must approve. Add an email address (`SITE.email`), which then appears in the policies and footer.
- A photosensitive-epilepsy (flash) test of the finished site.
- `NYMO_ENQUIRY_URL` in Vercel: until it is set there, the form on the Vercel site says the details were not
  sent and asks the visitor to call, so nobody is thanked for an enquiry that went nowhere.

## Search settings (WordPress)

The WordPress pages are ready-made HTML, so `wordpress/theme/seo.php` writes Yoast SEO's settings into
them. Titles and descriptions start from `pageMeta()` in the pages and `lib/site/content.ts`;
keyphrases are in `wordpress/keyphrases.json`. After uploading a theme with new wording, press
"Update the search wording" in wp-admin. Anything changed in Yoast by hand is kept.
