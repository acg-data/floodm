# Houston site plan: approximately 250 pages

**Historical planning document.** The November 27 release implements 250 indexable content URLs plus utility/error pages, using fifteen additional services, eighteen additional local areas and thirty-nine practical guides. The current inventory is `seo/page-plan.csv`; see [the actual launch record](launch-2026-11-27.md). Proposed case-study slots below were not published as invented projects.

The agreed target is **125 English page families plus 125 Spanish counterparts**. The inventory contains 54 existing English URLs and 71 proposed additions. The two technical 404 files sit outside that content-page count.

The complete, sortable inventory is [page-plan.csv](../seo/page-plan.csv); [page-plan.json](../seo/page-plan.json) is the machine-readable version. Every row includes both language URLs, search intent, parent page, priority, release phase, evidence required and publication status.

| Page family | Existing English URLs | Proposed English URLs | Total bilingual URLs |
| --- | ---: | ---: | ---: |
| Existing company, service, area, resource, report and utility pages | 54 | 0 | 108 |
| Additional local area pages | 0 | 18 | 36 |
| Selected service + area pages | 0 | 18 | 36 |
| Practical drainage guides | 0 | 20 | 40 |
| Documented project case studies | 0 | 12 | 24 |
| Useful homeowner tools | 0 | 3 | 6 |
| Total | 54 | 71 | 250 |

This is an editorial capacity plan. Proposed pages are not published, included in the sitemap or presented as completed jobs. A page without enough distinct value should be merged into its parent; reaching the number is not a ranking strategy. Google identifies doorway pages and scaled low-value content as spam risks. [Google Search spam policies](https://developers.google.com/search/docs/essentials/spam-policies).

## Local priorities

The eighteen proposed areas already appear in the business's additional coverage list. Coverage must be confirmed before publishing individual pages:

- West Houston and the Memorial villages: Hunters Creek Village, Bunker Hill Village, Spring Valley Village, Tanglewood, Briargrove and Westchase.
- Inner Houston: Montrose, Upper Kirby, Southampton, Southside Place and Braeswood Place.
- Northwest and near northwest: Jersey Village, Timbergrove, Lazybrook, Oak Forest and Garden Oaks.
- Katy neighborhoods: Cinco Ranch and Nottingham Country.

Each area page needs an actual homeowner task, distinct local constraints and at least two strong local evidence items. Evidence can include an original job/photo, current jurisdiction guidance, a verified access/outlet constraint or a properly sourced local condition. Existing area pages should receive the same editorial review before the main-domain launch. Use district and city sources rather than assigning a flood-risk label to every home in a neighborhood. [HCFCD mapping tools](https://www.hcfcd.org/Resources/Interactive-Mapping-Tools), [Houston 311](https://311.houstontx.gov/).

Keep one real Google Business Profile and the verified business address. These pages describe service coverage; they do not imply eighteen new offices.

## Service + area pages

Only eighteen specific combinations are proposed, rather than every service multiplied by every community. Examples include French drains in Memorial, downspout drainage in the Heights, culvert installation in Cypress and yard sump pumps in the Energy Corridor.

A proposed URL looks like /service-areas/memorial/french-drains/, with /es/service-areas/memorial/french-drains/ as its Spanish counterpart. It links to the parent community and the primary Houston service page.

Publish only when there is a real local service example, original photos/results, site/outlet context and locally useful questions. If the page repeats the area hub or service page, expand the parent instead.

## Guides, projects and tools

The twenty guides answer separate decisions: French drain vs catch basin, gravity vs pumping, channel vs French drains, reading proposals, preparing for onsite assessment, maintenance, blocked drains, culvert replacement and outlet planning. The inventory states the specific intent of each, so existing flood-zone, clay-soil and general yard-flooding guides keep their own purpose.

The twelve case-study entries are **proposed slots**, not claims that these projects happened. Fill each with verified job details, original before/after photographs, location granularity approved for publication, the actual scope and a test/result record. A road or trench image alone does not establish a Houston customer project.

The three proposed tools are a drainage maintenance planner, onsite assessment preparation checklist and yard water observation log. They must work on a phone and produce useful saved/printable output before publication.

## Release order

1. Finish the existing 54 page families: production metadata, redirects, phone usability, clear service requests, original photos and verified facts.
2. Build local proof and the strongest additional area hubs; release real case studies and useful guides as evidence becomes available.
3. Release only the service + area combinations that meet the stronger local-proof gate.
4. Add the three tools when they solve a real homeowner task; adjust the inventory if better opportunities emerge.

Publish in small, reviewable groups with working reciprocal English/Spanish links, a unique search intent, self-canonical URLs, internal links, one H1, clear contact actions and current sitemap entries. Keep new slugs and established legacy service URLs stable.

## Build safeguards

Both build modes now run scripts/seo-audit.mjs. It checks the built pages, metadata, canonicals, reciprocal language alternatives, sitemap membership, internal links/fragments, JSON-LD syntax, image variants, crawl reachability and the fourteen legacy URLs.

Production builds reject a newly built route that is missing from the inventory or is still marked proposed. Existing records retain status existing; future additions move to approved only after editorial/evidence review. Staging builds keep all pages noindex. The public test address must not become indexable merely to raise an audit score.
