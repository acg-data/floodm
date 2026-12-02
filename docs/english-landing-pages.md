# English landing pages

Updated December 2, 2026. There are 27 English service LPs (12 original + 15 expanded services), plus 35 English location LPs.

Three additional short-URL English ad variants are documented in [three-service-campaigns.md](three-service-campaigns.md). They reuse existing service families, bringing the focused English URL total to 65 without changing the 250-URL organic sitemap.

After bilingual generation, `scripts/prepare-landing-pages.mjs` applies the advertising layout to these 62 English pages. It updates visible call numbers, telephone links, body contact attributes, and structured data to the owner-supplied tracking number **(346) 522-4469**. The central business number remains unchanged on other pages and Spanish versions.

The focused layout retains the logo, a prominent call button, inline lead form, booking dialog, mobile contact bar, privacy links, and same-page language selection. It removes site menus, the linked logo, broad footer navigation, and cross-page/external browsing links. Buttons formerly linking elsewhere open the existing request dialog. Page content and incoming crawlable links from the service/location hubs remain available.

Both preview and production builds apply this transformation automatically. Preview remains noindex. Production was published using Wrangler versions, preserving existing domain routing.

Validation: bilingual SEO audits pass with 250 canonical content URLs; all 62 English LPs pass static phone/navigation checks; all 27 English service forms pass isolated browser submission tests; mobile and desktop overflow checks pass. Homepage and Spanish phone/navigation controls remain unchanged. Live verification passed on all 62 production landing pages. QA submissions were mocked and did not send team notifications or advertising conversions.

Run `node scripts/qa-focused-landing.mjs` after a build for the focused-layout and isolated form checks. The browser test uses installed Chromium, falling back to installed Chrome.
