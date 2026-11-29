---
name: anti-slop
description: Keeps floodmitigators.com copy free of AI slop in English and Spanish, covering generic marketing filler, machine-sounding sentence shapes, hedged specification language, claims nobody can back up, template seams, thin look-alike pages and machine-translation mistakes. Use this skill whenever you write, edit, translate or review any text a visitor will read on this site (page copy, headings, service, area or guide data in src/data, Markdown guides, FAQs, search titles and descriptions, form labels, image descriptions, Spanish strings in src/i18n) and whenever you add or generate pages, even if the request only says "add a page", "tweak the wording", "translate this" or "make it sound better". Also use it when asked to audit, de-slop or quality-check the site, and whenever `npm run slop` or the slop step of the build fails.
---

# Anti-slop for floodmitigators.com

The reader is a Houston homeowner with water where it shouldn't be. They are often on a phone, sometimes while it is raining, and they are deciding whether to call. Slop is any text that spends their attention without telling them something about their yard: filler that could describe any contractor, hedges written for a lawyer, sentences shaped like a language model wrote them, and pages that exist to fill a URL. It costs calls, and at scale it puts the site's search rankings at risk.

This skill has two parts. The guidance below is for judgment while writing. `npm run slop` is a checker that enforces the parts a script can measure. Passing the checker is the floor. Copy can pass every rule and still be bad.

## The loop

1. **Before writing, read the house voice.** Open `src/data/services.ts` and read the first two services. That is the standard. `references/voice.md` has paired examples of the same idea written badly and well, taken from this site.
2. **Write or edit** in the source: `src/data/*.ts`, the templates in `src/pages/` and `src/components/`, or the Markdown guides in `src/pages/resources/`.
3. **Build and check.**
   ```bash
   npx astro build && npm run slop
   ```
   The full `npm run build` runs the same check after the Spanish and SEO steps, and fails on it.
4. **Fix every error at its source.** Reword first. See "When the checker is wrong" before reaching for an exception.
5. **Translate by hand.** Every changed English string needs a Spanish one. `references/spanish.md` has the glossary, the register and the three commands that add strings. Then run `npm run build`.
6. **Read the result on the page**, not in the data file. Templates join strings, and the join is where sentences break.

## What good copy does here

**It says what happens to the water.** Name the thing and the motion: the downspout, the slab, the clay, the curb outlet, where water collects and where it leaves. "A French drain gives that water a path" is the voice. "A comprehensive drainage solution tailored to your property" could be about any company in any trade. If a sentence would still be true on a roofer's website, it has not said anything yet.

**It talks to the homeowner about their yard.** Not about the page, the website, how the content was reviewed, or what the business is careful not to claim. A line like "this page does not represent an office in Tanglewood" is addressed to an auditor. The homeowner's version is "We serve Tanglewood from our Houston location."

**It states a limit once, plainly, where it matters.** Homeowners need to know that yard drainage does not stop bayou flooding, and the site says so: "It won’t hold back a bayou, creek or street that’s overtopped." That is useful. "We do not promise that every wall is a permit-free landscape feature" denies something nobody asked. If you find yourself writing "does not imply", "is not a substitute for" or "cannot assume", find the one fact the reader needs and say that instead.

**It uses the plain noun.** The November 2026 expansion pages drifted into specification language: "collection route", "receiving infrastructure", "viable outlet", "the actual scope", "appropriately qualified professionals". A homeowner has a wet side yard and a street the water could drain to. Write "where the water can go", "the pipe", "the street", "the city". If a term of the trade is needed (catch basin, swale, check valve), use it and say what it does the first time.

**It makes no claim the owner cannot point to.** Do not invent prices, timelines, job counts, years in business, rankings, guarantees, licensing, local job history or customer conversations. "Services Bellaire homeowners ask us about" claims a record of Bellaire customers. Unless that record has been supplied, describe the service. The claims on record, and where each is recorded:

| Claim | Where it is recorded |
| --- | --- |
| 4.8 stars, 56 Google reviews, checked October 29, 2026 | `src/data/reviews.ts` |
| 3-year parts and labor limited warranty; two maintenance visits a year; 24/7 emergency response; hours | `src/data/site.ts` |
| Free estimates, onsite assessments across Greater Houston from one Houston address | `src/data/site.ts`, home page form |
| Family-owned, started by Manny after Hurricane Harvey in 2017 | `src/pages/about-us.astro` |
| Certifications and memberships | the list in `src/components/Credentials.astro`; each badge's source in `src/data/media.ts` |
| Rainfall and storm figures | `docs/houston-facts-sources.md` |

There is no license number on record (`site.license` is `null`), so never describe the company as licensed, bonded or insured. If a task needs a claim that is not in this table, ask the owner for the source and record it before publishing.

**It leaves customer words alone.** Review excerpts are verbatim, attributed and stay in English on Spanish pages. Do not tidy, extend or translate them. The checker skips anything inside `<blockquote>`.

**It does not sound generated.** The shapes to avoid are in "Rules" below. The quickest test is to read the sentence out loud as if to a neighbor over the fence. If you would not say it, rewrite it.

## Every page has to earn its URL

A page built from a template with a name swapped in is slop even when each sentence is fine. Search engines treat many near-identical pages as scaled low-value content, and the cost lands on the whole site, including the pages that bring in leads.

The checker measures this. For each service, area, guide and report page it counts the words that appear on no other page, after masking the page's own name (so "Do you serve Katy?" and "Do you serve Bellaire?" count as the same sentence). A page under 150 unique words is thin.

When adding a page:

- Start from what only this page can say: a real job, a photo, a local rule with its source, a decision the reader faces that no other page answers.
- If you cannot reach 150 unique words without padding, the page should not exist yet. Add the material to its parent page instead. The plan in `docs/houston-250-page-plan.md` says the same: "reaching the number is not a ranking strategy."
- Do not pad to pass the count. Padding shows up as `scope-speak` and boilerplate, and it reads worse than a short page.
- Shared sections are fine when they do a job (the three process steps, the form). Shared paragraphs of advice are not. Check `npm run slop -- --verbose` for the boilerplate list before adding another one.

The site launched with thin pages already live. They are recorded in `scripts/slop-baseline.json`. That list may shrink. A new thin page, or an existing one losing content, fails the build.

## Rules the checker enforces

`scripts/slop-rules.mjs` holds the exact patterns. Errors must be zero. Debt is counted against a saved ceiling.

| Rule | Level | What it catches | The fix |
| --- | --- | --- | --- |
| `filler` | error | seamless, state-of-the-art, peace of mind, "when it comes to", "transform your yard" | Say the concrete thing, or cut the sentence |
| `unbacked-claim` | error | top-rated, #1, "Houston’s best", guarantees, "licensed and insured", "500+ homes" | Remove it, or get the source from the owner and record it |
| `implied-experience` | error | "homeowners ask us", "we often recommend", "we’ve installed" | Describe the service or the yard |
| `meta-commentary` | error | "this page", "this guide covers", "coverage confirmed by", "the preview website", TODO | Address the reader about their property |
| `defensive-negation` | error | "we do not promise", "does not imply", "is not a substitute for", "cannot assume" | State the one real limit plainly |
| `ai-syntax` | error | "not just X but Y", "X — not Y", "no A, no B — just C", "whether you’re", "Moreover," | A plain statement of what happens |
| `template-seam` | error | "french drains", "root Re-Router", "assessment estimate", doubled words, " ." | Fix the template so every page it builds reads right |
| Spanish glossary | error | bayou → pantano, crew → tripulación, grading → clasificación | See `references/spanish.md` |
| Spanish place names | error | Tanglewood → "madera de enredo", Rice Village → "Pueblo de arroz" | A place name is saved as itself |
| `scope-speak` | debt | "viable outlet", "receiving infrastructure", "restoration limits" | The plain noun |
| `em-dash` | debt | Text blocks containing an em dash | A period or a comma |
| `es-register` | debt | Spanish strings in "usted" on a site written in "tú" | Rewrite in "tú" |
| thin pages | debt | Content pages under 150 unique words | Add what only that page can say, or merge it |

Useful runs:

```bash
npm run slop -- --verbose          # every debt finding, thin page and boilerplate paragraph
npm run slop -- --rule=scope-speak # one rule in full
npm run test:slop                  # the rule patterns against known good and bad examples
```

### The baseline is a ratchet

`scripts/slop-baseline.json` stores today's debt counts and the list of thin pages. The check fails if any count rises or a new page is thin.

- After paying debt down, lower the ceilings: `npm run slop -- --update-baseline`. Commit the file with the copy change.
- Never run `--update-baseline` to make a failure go away. If a count rose, the new text added debt. Rewrite it.
- Raising a ceiling is the owner's decision. Ask, and say what was added and why it could not be written plainly.

### When the checker is wrong

A pattern will sometimes flag a legitimate sentence. In order:

1. **Reword.** Most flagged sentences read better after the rewrite, even when the flag was technically a false positive.
2. **If the wording must stay** (a quoted source, a legal name, a retained search title), add an entry to `allow` in `scripts/slop-rules.mjs` with a reason someone else can verify. The one existing entry covers the seven "Top-Rated … Services in Houston, TX" search titles kept from the old site.
3. **If the pattern itself is too broad**, narrow it and add both the good and bad sentence to `scripts/slop-rules.test.mjs` so it stays fixed.

Do not wrap text in `<blockquote>` or add `data-verbatim` to get past a rule. Those mark words that are not ours.

## Spanish

The Spanish pages are built from the English HTML by swapping each text string for its saved translation in `src/i18n/es.json`. The first draft of those strings was machine-translated and published as it came: yards became "yardas" (the unit of length), the crew became "la tripulación" (a ship's crew), Tanglewood became "madera de enredo", and the text switched between "tú" and "usted" inside one page. Those are fixed. Several hundred body paragraphs are still in "usted".

Before writing or reviewing any Spanish, read `references/spanish.md`. It has the glossary, the register rule and the mechanics of adding strings. The short version: write to the reader as "tú", use the glossary term every time, leave place names alone, and write each translation yourself with `npm run translations:missing` and `npm run translations:add`. `npm run translations:sync` calls a translation service and produces a draft, not copy. Anything it writes needs a line-by-line pass against the glossary before it is committed.

## Auditing the site

When asked to audit or de-slop rather than write:

1. Run `npm run build` (or `npx astro build && npm run slop -- --verbose` if the build fails early) and read the whole report.
2. Read pages, not just findings. Sample at least one page from each template: home, an original service page, a November service page, an original area page, a November area page, a long guide, a short guide. Compare them with `references/voice.md`.
3. Fix errors at the source. Fix a template before the data it renders, because one template line reaches dozens of pages.
4. Report in this order: what was wrong with the most pages, what you changed, what remains as debt with the counts from the checker, and what needs an owner decision (new claims, merging or removing pages, raising a ceiling).
