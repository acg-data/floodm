# Mobile and SEO audit — October 29, 2026

Scope: the Astro replacement site on the Cloudflare Workers test address, in English and Spanish. The current WordPress site at floodmitigators.com was not changed.

## Results

| Check | Result |
| --- | --- |
| Astro type/content diagnostics | 98 files; zero errors, warnings or hints |
| Full browser crawl | 108 content pages at 320, 375, 414, 768, 1024, 1081, 1280 and 1440px; passed |
| Accessibility | axe checks across both languages at phone and desktop widths; passed |
| Additional phone checks | 42 page visits across three touch-enabled phone profiles; menus, culvert selection/photo, 200% root text and short landscape navigation passed |
| Homepage regression checks | Estimate validation and delivery states, complete service choices, review controls, house views/hotspots/zoom, image loading/retry and no-JavaScript fallback passed |
| Spanish interaction checks | Navigation, forms, calculator, quiz and checklist passed |
| Production SEO contract | 110 HTML files, 104 sitemap URLs, 14 legacy URLs; zero errors/warnings |
| Proposed expansion | 125 English/Spanish pairs inventoried; 54 existing pairs and 71 proposed pairs |

The 110 built HTML files comprise 108 normal pages and two error documents. Four utility URLs (privacy and thank-you in both languages) intentionally stay out of the 104-URL content sitemap and remain noindex. Error documents are also noindex, with no canonical or language-alternate claims.

## Changes made

- Shortened 42 Spanish search descriptions and kept social descriptions consistent with them. The audit's title/description length ranges are editorial checks, not Google's ranking thresholds.
- Removed misleading canonical and language-alternate metadata from both 404 documents. Their language links return to the appropriate home pages.
- Configured the Cloudflare test deployment to serve the nearest English or Spanish error document with HTTP 404 for unknown URLs, replacing its previous blank 404 response. [Cloudflare static-site routing](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/).
- Checked the existing WordPress sitemap's fourteen page URLs against retained URLs or direct redirects. Added the missing legacy flood-guide redirect and compatibility redirects for the old sitemap paths.
- Added `scripts/seo-audit.mjs` to both build modes. It checks metadata uniqueness, H1s, document language, responsive viewport, canonicals, reciprocal English/Spanish alternatives, sitemap membership, internal links/fragments, reachability, JSON-LD syntax, image dimensions/files and indexing rules.
- Added an editorial inventory gate: production builds reject new routes that are absent from the plan or are still proposed. Existing pages remain available; proposed expansion pages are not published.
- Added responsive WebP variants for service cards, credential artwork and house overviews. Content-hashed delivery assets receive one year of immutable caching; source photographs remain intact. The full house images remain available for zoom.
- Used the culvert installation photograph already published on the [business's culvert installation page](https://floodmitigators.com/culvert-installation-houston/). The image appears in the homepage service grid and on its service page; provenance is recorded in `public/assets/photos/provenance.json`. No customer location or project outcome was invented.
- Expanded the estimate form to every service, including culvert installation. The existing consent and email-app delivery behavior remain explicit.

## Performance measurements

Lighthouse 13.6.0, Chromium headless, mobile emulation:

| Run | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Prior deployed test site | 99 | 100 | 100 | 69 | 1.5s | 90ms | 0 |
| Updated production build, localhost | 98 | 100 | 100 | 100 | 1.9s | 0ms | 0 |
| Final deployed test site | 100 | 100 | 100 | 69 | 1.3s | 0ms | 0 |

These are individual laboratory runs, not a controlled speed comparison or field Core Web Vitals. Runtime, origin and network variation affect scores. Both public SEO scores reflect intentional noindex protection; the final public run's only failed SEO item is the indexing block. Production metadata was tested using the production build; the public test deployment must retain noindex. [Lighthouse documentation](https://developer.chrome.com/docs/lighthouse/overview/).

The smallest generated variants total about 219 KB versus 2.30 MB for their corresponding master files. This measures those image variants only; it is not a claim that total page transfer or load time fell by 90%.

## Indexing and launch limits

The Workers test address remains noindex through page metadata and a host-specific response header. Main-domain canonicals identify floodmitigators.com as the intended production address. Generic production scanners may flag the two error pages and four utility pages for their deliberate indexing policy; the project contract checks these exceptions explicitly. Do not remove noindex on the test site to increase a score.

The audit parses structured data and checks internal consistency; it does not certify Google rich-result eligibility or guarantee rankings. Current live review excerpts are attributed, dated snapshots rather than an automatically refreshed Google feed. No self-serving review rating schema was added.

When the main domain is switched to this site, use the normal production build, verify host routing/redirects, run the production contract again and submit the sitemap in the verified Search Console property. Existing forms use the visitor's email app unless `PUBLIC_LEAD_ENDPOINT` is configured. A fluent Spanish editorial review and verified local project evidence belong in the publication process.

## Expansion inventory

See [the Houston 250-page proposal](houston-250-page-plan.md), [CSV inventory](../seo/page-plan.csv) and [JSON inventory](../seo/page-plan.json). The target is **250 total content URLs: 125 English and 125 Spanish**. New local pages need distinct useful information and verified evidence; proposed case studies are placeholders in the plan, never fabricated completed jobs.

Detailed generated test reports and browser screenshots are under the ignored `qa-bilingual/seo-mobile/` folder. Reproduce the build checks with `npm run build` or `npm run build:preview`; use `npm run qa:home`, `npm run qa:spanish` and `node scripts/qa.mjs` for browser checks.

## Deployment verification

The update is deployed at [the Workers test site](https://floodmitigators-preview.justin-b75.workers.dev), version `58d5dbe9-b956-4866-9b0a-069163147e86`. Live checks confirmed matching built HTML in both languages, the culvert image and form option, phone navigation, all house view/basement/next/reset/selection controls, direct legacy redirects, language-specific HTTP 404 responses and the one-year cache header for hashed delivery images.

GitHub rejected the push with HTTP 403 and “Your account is suspended.” Changes are committed locally; the Cloudflare deployment succeeded independently. Repository synchronization remains unresolved until GitHub access is restored.
