# Review widget and public copy cleanup

October 29, 2026: the user asked to remove AI/preview wording and replace the oversized review excerpts with a proper widget.

The homepage now uses a compact, responsive carousel with a Google source/rating summary, three previously verified review excerpts, reviewer names and initials, individual five-star labels, a link to the Google Business Profile, a write-review link for the verified Place ID, and previous/next controls. Two reviews fit beside the rating summary on desktop; one appears at a time on phones. Swipe, horizontal keyboard navigation, disabled ends, reduced motion and a readable no-JavaScript scroller are supported.

This is an owned frontend component using the saved, manually verified records in src/data/reviews.ts. It does not claim to be a live Google feed, an official Google widget or to refresh automatically. Rating/count retain their checked date. No quotes, ratings, identities or review dates were invented. The full Google Business Profile remains available in the location disclosure and contact page. No rating schema was added.

The interactive house retains both full cutaways, all 18 selections, the basement close-up and whole-home reset. Its public AI caption was removed and the image-error link and view control use plain wording. The temporary owner portrait/caption on About was replaced by an existing Flood Mitigators lawn-restoration project photo, labeled with a work-focused message. Manny's actual biography and contact actions remain.

Developer source records, image provenance and staging crawl controls remain in their technical locations. These are not public interface labels.

## Validation

- Astro check: zero errors, warnings or hints.
- Bilingual build: 55 English and 55 Spanish HTML files.
- New carousel checks: twelve widths (320–1789px), both languages, source/write links, unchanged original excerpts/authors, arrows, disabled states, Home/End keys, swipe position, 44px controls and no-JavaScript scrolling.
- Six full axe scans cover English/Spanish desktop/phone home pages and both About phone pages; zero violations.
- All 110 built HTML files were scanned for visible development labels; none remain.
- The existing home suite passes all 18 house selections at ten widths, actual picture switching, basement close-up, reset, phone explanation visibility, image error/retry, no-JavaScript explanations, Google location, navigation, form flows and the dedicated facts/calculator.
- The Spanish language/booking/contact/calculator/quiz/checklist suite passes.
- Static SEO audit: 110 files, zero errors/warnings. Scoped design detector: no findings.
- Desktop and phone screenshots in both languages reviewed together. The home remains eight sections, with 8,312px English and 8,856px Spanish phone height at 390px.
