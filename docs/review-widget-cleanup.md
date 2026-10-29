# Review widget and public copy cleanup

## Footer removal and visible location

The latest user request removes the rating/count proof, warranty proof, checked date, read-all link and write-review link beneath the moving cards. The free-estimate button, carousel controls and individual review source links remain. “Find us in Houston” is now a normal heading with the business information and map displayed directly, with no disclosure or dropdown, in both languages. The verified source data and hero proof are unchanged.

## Latest update: continuous review cards

The user's later screenshot replaces the compact summary/sidebar layout described below. The current widget uses three centered cards on desktop, two on tablets and a swipeable row on phones: original Google mark, warm gold stars, reviewer name, the unchanged verified excerpt and its Google source link. A centered free-estimate button and the existing rating/warranty proof sit beneath the row. The Google mark was retrieved unchanged from https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png on October 29, 2026 and is stored at `public/assets/icons/google-g.png` (96 × 96).

The row moves continuously at 24 CSS pixels per second, wrapping through identical visual buffers. Buffer copies are hidden from the accessibility tree and keyboard order; the three source reviews remain server-rendered. Manual arrow/keyboard navigation wraps in both directions. Hovering or focusing the cards holds movement; a swipe or manual navigation pauses it until Play is selected. Motion stops offscreen, when the tab is hidden and when reduced motion is requested. No JavaScript leaves the original reviews readable and horizontally scrollable, with no inert controls displayed.

The source records, checked rating/date, write-review link, collapsed business map and main-domain crawl controls are retained. This remains an owned component with selected saved reviews, not a live Google feed. No third-party service or animation library was introduced.

Validation: Astro diagnostics and the bilingual staging SEO contract pass. The dedicated review suite covers twelve widths from 320 to 1789px in both languages, desktop/phone axe scans, repeated loop-boundary crossings, pause/play, focus/hover/offscreen holds, runtime reduced-motion changes, native phone touch scrolling, the estimate link, no-JavaScript scrolling and review controls at 200% text. Run `npm run qa:reviews -- --screenshots` for the optional desktop/phone screenshot batch saved in `qa-bilingual/review-widget/`. Earlier validation below records the previous version, not additional checks of this update.

## Earlier compact widget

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
