# Flood Mitigators — floodmitigators.com

Website for **Flood Mitigators**, the family-owned Houston flood assessment and drainage company started by owner **Manny** after Hurricane Harvey.

The look follows the original Flood Mitigators brand — Plus Jakarta Sans and the navy/blue/sky/ice palette — across a full [Astro](https://astro.build) site. The home page focuses on onsite Houston drainage assessments, installation, credentials and Google reviews. Facts, calculators and detailed resources have their own pages. It builds to plain static files.

## November 2026 release

The current release builds **250 indexable English/Spanish URLs**, with **27 service landing pages** and working inline lead forms. See [the launch record](docs/launch-2026-11-27.md) for the added services, locations, request handling, advertising events, validation and remaining domain-access requirement. The page inventory lives in `seo/page-plan.csv` and `seo/page-plan.json`.

## Original site sections

English pages have matching Spanish pages at `/es/`, with a language switch that keeps the current page. The build also generates English/Spanish canonical and language-alternate metadata and a combined sitemap. Each language has its own 404 page.

| Section | Pages |
| --- | --- |
| Home | `/` — compact onsite-service overview with the interactive house, seven installation cards, four cleaning links, soil care, Google reviews, process, four FAQs and an estimate form |
| Reports | Existing `/reports/` and product URLs remain available; the remote-report funnel is removed from the home page and main navigation |
| Services | `/services/` and 12 service pages, including Root Re-Router alongside drainage installation, cleaning and maintenance. Pages that already exist on floodmitigators.com keep their URLs. |
| Service areas | `/service-areas/` and 17 neighborhood pages (Memorial, Energy Corridor, Meyerland, Kingwood, Katy, Sugar Land…) |
| Resources | `/resources/`, 5 guides, the hurricane-season checklist, `/runoff-calculator/`, `/drainage-checkup/`, `/faq/` (60+ questions) |
| Company | `/about/` (Manny), `/contact/`, `/emergency/` (24/7), `/privacy/`, `/thank-you/`, 404 |
| Work & care | `/our-work/` with 16 project photographs, and `/warranty-and-care/` with testing, warranty and maintenance information |

Every page has its own title, description, share image and structured data (business, services, FAQs, breadcrumbs, articles) for Google.

## Where things live

- `src/data/` — the content: `site.ts` (phone, email, hours, owner), `services.ts`, `areas.ts`, `reports.ts`, `resources.ts`, `symptoms.ts` (drainage checkup)
- `src/pages/resources/*.md` — the guides, in Markdown
- `src/styles/fm.css` — the original design’s CSS; `pages.css` — styles for the added page types, built from the same tokens
- `src/components/` — sections lifted from the original page (hero, trust strip, report ladder, service cards, steps, FAQ, Manny, crew, runoff calculator, booking dialog…)
- `public/` — images, fonts, icons, `_redirects`, `_headers`, `robots.txt`

## Common edits

- **Phone, email, hours, warranty wording:** `src/data/site.ts`.
- **Top contact strip:** the former marketing/emergency text was removed. It shows the phone and language switch. Set `site.license` only when the owner provides the actual license label/type and number; no license number is currently recorded or displayed.
- **Form submissions:** `src/data/site.ts` defaults to the deployed `/api/leads` endpoint on the preview Worker. Requests are saved before confirmation; production-origin leads notify the existing team inboxes. Preview submissions are stored as tests. An override must return `{ok:true, accepted:true, leadId, testMode}`. See the launch record and `worker.forms.mjs`.
- **Google Business location and reviews:** `src/data/google-business.ts` stores the verified listing and official Google Maps embed. The card includes Google's business pin and rating/review entry point. `src/data/reviews.ts` holds the dated rating/count and selected original review excerpts; these static excerpts are not an automatically refreshed review feed.
- **Moving review cards:** `src/components/Reviews.astro` displays three centered cards on desktop and a swipeable row on phones. It loops while visible, pauses for hover/focus and stops after manual navigation until Play is selected. Reduced-motion and no-JavaScript visitors get a static scroller. `npm run qa:reviews` checks the loop, controls, source records and bilingual accessibility.
- **Manny’s photo:** the About section currently uses an actual project photograph. When an approved portrait is available, update `src/components/Manny.astro` with its path, dimensions and accurate alt text.
- **Project photographs and credentials:** `public/assets/source/` contains optimized copies of the current business site’s photographs, original logo and credential artwork. `src/data/media.ts` records source URLs and captions. The gallery describes visible work without inventing project locations or outcomes.
- **Interactive house:** `src/components/InteractiveHome.astro`, `src/data/home-drainage-spots.ts` and `src/styles/interactive-home.css`. The supplied house reference was edited with the built-in image tool; provenance is in `docs/interactive-home-refresh.md`. The two views include a basement cutaway, eleven problem spots, seven system components, zoom controls and a no-JavaScript fallback. Phone overviews use smaller responsive images while zoom retains the full image.
- **Image delivery:** after changing the logo, a service-card or project photograph, a credential or a house image, run `npm run images:optimize` and commit both `src/data/image-variants.json` and the generated files in `public/assets/optimized/`. Templates read the smaller files through `src/lib/media.ts` (`logoImage`, `photoImage`, `responsiveImage`); the full-size originals are only fetched for a house close-up or when a gallery photo is opened. Content-hashed filenames allow long caching without stale replacements. Original source files stay intact. The culvert installation image comes from the business's existing culvert page; its provenance is recorded with the other photographs.
- **A service, area or guide:** edit its entry in `src/data/` or its `.md` file; pages, menus, footer, sitemap and structured data update automatically.
- **Share image:** after changing the logo, hero photo or phone number, run `npm run build && npm run og`.

## Run it

Needs Node.js 22.12+.

```sh
npm ci
npm run dev
```

`npm run dev` prints a Network address you can open on a phone on the same Wi-Fi. To preview the production build: `npm run build && npm start`.

## Copy quality (the anti-slop check)

Every build ends with `scripts/slop-check.mjs`, which reads the built pages and fails on copy that is generic, hedged, unbacked or broken by a template, and on known Spanish mistranslations. The reasoning, the house voice with before/after examples from this site, and the Spanish glossary are in `.claude/skills/anti-slop/`. Claude Code picks that skill up automatically when it writes or reviews copy here; it is also the document to hand a human writer.

```sh
npm run slop                 # the check alone, after a build
npm run slop -- --verbose    # every finding, thin page and repeated paragraph
npm run test:slop            # the rule patterns against known good and bad sentences
```

Two kinds of finding:

- **Errors** must be zero: marketing filler, claims with no source on record ("top-rated", "licensed"), headings that imply a record of local customers, copy about the page itself, defensive hedges, machine-sounding sentence shapes, template seams such as a lower-cased "french drains", Spanish glossary mistakes and translated place names.
- **Debt** is counted against the ceilings in `scripts/slop-baseline.json` and may shrink but not grow: specification language, em dashes, Spanish strings still in "usted", and content pages with fewer than 150 words that appear on no other page. After paying some down, run `npm run slop -- --update-baseline` and commit the file. Raising a ceiling is the owner's call.

The thin-page list matters most. When the check was introduced, 43 of the 111 service, area, guide and report pages had fewer than 150 unique words. They are listed in the baseline, and a new thin page fails the build. The skill explains what to do instead of padding one.

## Spanish content

Spanish pages are generated from the same built HTML, so page structure, assets and controls stay in sync. Translations are saved in `src/i18n/es.json`; the site and normal builds do not call a translation service. Strings a person wrote or checked are also kept in `es-overrides.json`. Concise Spanish search descriptions are in `es-meta-descriptions.json`.

The first draft was machine-translated and published unreviewed, with results such as "yardas" for yards and "madera de enredo" for Tanglewood. The glossary and the informal "tú" register in `.claude/skills/anti-slop/references/spanish.md` are now the standard, and the slop check enforces the glossary. A few hundred body paragraphs are still in "usted"; a read-through by a native speaker is still recommended.

Normal builds fail on missing translations rather than silently showing English on a Spanish page. To add Spanish for new English copy, write it by hand:

```sh
npm run build                                # stops and records what is missing
npm run translations:missing > new-es.json   # {"English": ""} for each string
# fill in the Spanish, following the glossary
npm run translations:add -- new-es.json
npm run build
```

`npm run translations:sync` still exists. It sends missing strings to a translation service, so treat what it writes as a draft to review line by line, not as copy. Form validation, confirmations, menu labels, quiz recommendations, calculator output and checklist progress are localized in the client code as well.

## Deploy

The mobile preview is hosted on Cloudflare Workers at https://floodmitigators-preview.justin-b75.workers.dev. Update it with:

```sh
npm run build:preview
npx wrangler deploy --config wrangler.preview.jsonc
```

The preview build adds `noindex` to every page while retaining the approved floodmitigators.com canonicals. The preview config enables the nearest language-specific `404.html` for missing routes. Use the normal `npm run build` for production. Publishing the preview is currently manual; pushing this branch does not deploy it automatically.

Both builds run the SEO contract automatically. `npm run seo:production` or `npm run seo:staging` rechecks the matching existing build. The audit covers metadata, canonicals, language alternatives, sitemap entries, links, image files and legacy redirects; it treats error and utility pages according to their intentional indexing policy. See [the mobile/SEO audit](docs/seo-mobile-audit.md) for results and limits.

The [Houston expansion plan](docs/houston-250-page-plan.md) inventories **125 English page families and 125 Spanish counterparts**. The [sortable CSV](seo/page-plan.csv) contains 54 existing pairs and 71 proposed pairs. Proposed pages require editorial and local evidence review before publication; production builds reject an unapproved new route.

**Cloudflare Pages:** Workers & Pages → Create → Pages → Connect to Git → `acg-data/floodm`. Framework preset Astro (build command `npm run build`, output directory `dist`). `_redirects` and `_headers` are picked up automatically, and every branch gets its own preview link.

## Check before you ship

The home page uses the supplied Neal Roofing screenshot as a layout reference, with Flood Mitigators branding, a residential photo hero, an estimate form, drainage benefits and sourced Google review excerpts. See `docs/home-refresh-brief.md` for the adaptation and verification contract. Stock home photography is illustrative; its license and creator records are in `public/assets/photos/provenance.json`. Review rating/count are a dated snapshot in `src/data/reviews.ts`, checked directly on Google on October 29, 2026. Original review excerpts and author names stay in English on the Spanish page.

The Houston facts section adds IAH rainfall normals, a monthly chart with an accessible data table, Harvey rainfall and damage context, and the published cost warning for an inch of floodwater indoors. Sources, station/period definitions and photo licenses are documented in `docs/houston-facts-sources.md`. The Houston Heights residence and Buffalo Bayou photos illustrate the local setting.

The latest brand-board pass restores the original navy/blue/sky/ice/white palette and alligator-and-water logo. Compact credentials sit immediately below the light hero, with the Houston home next. Facts, rainfall data, the calculator and drainage checkup share the light treatment. See `docs/light-palette-refresh.md` for scope and validation.

The following content pass removes the home report ladder, Snapshot signup and neighborhood grid, moves locations into a dropdown, removes link underlines, and makes the core booking/process/FAQ copy onsite-first. The official Google Business card appears on home and contact pages. See `docs/onsite-houston-refresh.md` for the source and validation record.

The approved shorter home page replaces the old house band with the interactive reference house and moves detailed facts, calculator, company, full credentials, aftercare and guide content to deeper pages. Google reviews remain; the location map expands on request. Rainfall facts now live at `/resources/houston-rainfall-flood-facts/` in both languages. At 390px, the English page measured 8,828px tall versus 24,921px before this pass, about 65% less scrolling. See `docs/interactive-home-refresh.md` and the home surface brief for scope and validation.

```sh
npm test
```

Type-checks and builds both languages (including the SEO contract and the anti-slop check), runs the rule tests, then loads every page in Chromium to check links, files, console errors, titles, structured data, sideways scrolling from 320px phones to 1440px desktops, and accessibility (axe). It also drives the English and Spanish menus, Snapshot, booking, contact, calculator, quiz and checklist flows. `npm run qa:home` checks bilingual estimate validation, all service choices, consent, email-app fallback, server failure/retry and successful confirmation using a mocked endpoint, plus review attribution, house controls and responsive screenshots. Needs Playwright with Chromium on the machine.
