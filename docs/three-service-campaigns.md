# Three English service campaigns

Published December 2, 2026:

- https://floodmitigators.com/yard-drainage/
- https://floodmitigators.com/excavation/
- https://floodmitigators.com/retaining-walls/

These combine the owner-supplied service-preview concepts with the focused advertising layout. Content is saved in `src/data/campaigns.ts`, rendered by `CampaignLanding.astro` and three explicit Astro routes. Builds require no remote preview source. The remote preview API and lead backend were left untouched.

The tracking number is **(346) 522-4469** (`tel:+13465224469`). Header, page calls, mobile bar, footer, contact attributes, and business schema use it. The shared lead form now reads the configured number for failure messages rather than hardcoding the main business number.

The new pages are English-only and have no language switches or hreflang pointing to unrelated services. They retain self-canonicals and business/service JSON-LD. As dedicated ad variants of existing organic services, they use `noindex, follow` and are excluded from the organic sitemap; the existing 250 indexable URLs and all legacy service URLs remain intact. This policy is recorded in `seo/ad-landing-pages.json` and checked by the build audit.

Each page has one estimate form. Service cards select the matching form choice, preserving the service family in the saved lead. Other actions call the tracking number or return to the form; privacy opens separately. There are no site menus, linked logos, social exits, maps, or unrelated footer links. Site-visit fees and scope are clarified without promising a free onsite assessment. Retaining-wall content uses a labeled concept diagram rather than presenting an unrelated landscape photograph as wall work. Yard drainage and excavation use the existing project photo library. Foundation excavation and land clearing were not added as unconfirmed capabilities.

Validation:

- Astro check: zero errors, warnings and hints.
- Staging and production SEO audits: 259 HTML files; 250 indexable sitemap URLs; zero errors or warnings.
- The generic skill auditor also ran in production mode. Its findings are limited to the intentional 404, privacy, thank-you and dedicated-ad exclusions (noindex, absent 404 canonical, and unlinked utility/ad URLs); the project audit checks these explicit policies separately.
- Fifteen backend/routing tests passed.
- New-page browser checks cover 320, 390, 768 and 1440px widths, service-card selection, failure/retry state, submission-ID reuse, correct phone on error, and zero accessibility violations in the configured WCAG A/AA checks.
- Isolated production-host tracking checks on all three pages exclude page views and failed requests from lead conversions, emit one Google and one Meta conversion for an accepted receipt, and exclude contact fields from event payloads. All providers were intercepted; no advertising events were actually sent.
- Existing 27 English service forms passed regression tests. Homepage and Spanish controls remain unchanged.
- All three published URLs return HTTP 200, retain one form and the correct phone, and publish two valid JSON-LD blocks. Requests without the trailing slash preserve query parameters when redirected to the slash URL.
- Live endpoint CORS permits the production domain. A preview-origin test request returned an accepted receipt with `testMode: true`; it does not notify the team or create an ad conversion.

Production Worker version: `344f5128-bcbb-4e76-aa1d-517d30231222`. Wrangler version deployment preserved existing domain routing.

Run `node scripts/qa-service-campaigns.mjs` after a build for the campaign browser and tracking checks. Local QA evidence and screenshots are under ignored `launch/service-campaigns/` and `launch/service-review/`.
