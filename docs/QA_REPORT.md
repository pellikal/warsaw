# QA Report

> **Manufacturer update, 27 Nov 2026:** Warsaw no longer works with Aurora. Round 6 tests its removal; round 7 is the photography and client-presentation pass; round 8 the drawing-replacement pass; round 9 the generated photographs. Mentions of Aurora in rounds 1–5 are kept as the historical record and no longer describe the site.

Nine rounds: the Stage 4 prototype (3 Nov 2026, morning), the Supabase/Cloudflare implementation (afternoon), the premium redesign (evening), the photography pass (late evening), the client-requirements revision (27 Nov 2026), the manufacturer update (27 Nov 2026, Aurora removed), the photography and client-presentation pass (27 Nov 2026), the drawing-replacement pass (27 Nov 2026), and the client's generated photographs (28 Nov 2026). Everything listed as "ran" was executed in this environment; the integration suite is written and wired into GitHub Actions but **has not run here** because this sandbox has no Docker daemon. Nothing is reported as passed that was not executed.

## Round 9 — generated photographs (28 Nov 2026)

Run on `main` after adding the seven images from `warsaw-photo-assets/` with `scripts/add-slot-photo.py --grade`, before committing.

### 1. Static checks and builds
- `tsc --noEmit`, `next lint`: clean.
- Unit tests: **56 passed**. New: a filled slot must have alt text, a provenance and no outstanding `subject`. The documentation check still covers any future outstanding slot.
- **Production build** (`NEXT_PUBLIC_SITE_URL=https://warsawwp.com`, `NEXT_PUBLIC_INDEXING=true`): robots `Allow: /`, sitemap of 9 URLs, canonicals and `index, follow` unchanged; `*.pages.dev` noindex header unchanged.
- **Images:** 42 `<img>` tags, including the 7 slot photographs. All have alt text, and every `src`/`srcset` URL resolves. No drawing labels, development wording or "aurora".

### 2. End-to-end (Playwright, desktop 1440 + mobile 390) — 145 passed, 13 skipped by design, 0 failed
The photograph test now covers slot photographs too: they load, have `srcset` and `sizes`, alt text over 20 characters, no overlay text, and no claims for representative imagery. It also runs on Our Approach (two new tests). The no-drawing, no-empty-frame test passes on all nine pages.

### 3. Visual review
All nine pages captured at 390, 768, 1024, 1440 and 1920 px: no horizontal overflow, no broken image. Checked:
- the three hero pairs;
- the landmarks and restoration-or-replication photo columns;
- the home "Our approach" column and the three-photo details row.

Every supplied image matches its slot's ratio, so desktop crops are minimal.

### 4. Loading
The second hero photograph of each pair now requests `fetchpriority="low"`. Before that change, Historic Replicas and Restoration scored 94 and 93: the largest paint there is the intro text, and the second photo (70–95 KB) competed with the fonts on a throttled phone connection. Lighthouse 12.8.2, mobile, production build, after the change:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | Weight |
|---|---|---|---|---|---|---|---|
| Home | 97 | 100 | 100 | 100 | 2.4 s | 0 | 402 KiB |
| Historic Replicas | 96 | 100 | 100 | 100 | 2.8 s | 0 | 342 KiB |
| Window Restoration | 93 | 100 | 100 | 100 | 3.1 s | 0 | 388 KiB |
| Our Approach | 94 | 100 | 100 | 100 | 2.9 s | 0 | 364 KiB |
| Modern Windows | 97 | 100 | 100 | 100 | 2.7 s | 0 | 295 KiB |
| For Professionals | 94 | 100 | 100 | 100 | 2.9 s | 0 | 344 KiB |

### 5. Open
- The meeting-rail cutaway needs a window specialist's check (client README; `CLIENT_QUESTIONS` A.9).
- Five images are below their slots' minimum widths.

## Round 8 — drawing replacement (27 Nov 2026)

Run on `main` after the changes, before committing. The architectural drawings were removed from every public page. Two were replaced with new crops of the client's boards; the other seven positions are registered slots that are laid out without a photograph until one is supplied (`IMAGE_REQUIREMENTS.md`).

### 1. Static checks and builds
- `tsc --noEmit`, `next lint`: clean.
- Unit tests: **55 passed**. New:
  - every outstanding slot's file name appears in `IMAGE_REQUIREMENTS.md`;
  - the WebP size reader reads every manifest file, plus lossless and extended headers;
  - responsive slot copies (`<slot>-<width>.webp`) are not reported as orphans.
- **Production build** (`NEXT_PUBLIC_SITE_URL=https://warsawwp.com`, `NEXT_PUBLIC_INDEXING=true`):
  - robots `Allow: /` with the sitemap (9 URLs);
  - canonical and `index, follow` on every page;
  - every JSON-LD block parses, with the same blocks per page as before the pass;
  - `_headers` still sends `X-Robots-Tag: noindex` on `*.pages.dev`.
- **Image URLs:** all 34 `<img>` tags in the build have alt text, and every `src`/`srcset` URL resolves to a file in `out/`. Each page holds one SVG (the Expertise menu chevron).
- **Text checks:** no drawing labels ("Drawing:"), no development wording, no "aurora".
- **With-photo layouts:** a scratch copy had stand-in files written into all seven outstanding slots by `scripts/add-slot-photo.py`, then was built and captured at 1440 and 390 px. Every section switched back to its planned layout: Historic Replicas and Restoration hero pairs, the landmarks and restoration-or-replication photo columns, the Our Approach pair, the home "Our approach" column and the three-photo details row. The generated `srcset` listed 480/800/1200/1600/2400 px with the real intrinsic size. The script rejects unknown slot names.

### 2. End-to-end (Playwright, desktop 1440 + mobile 390) — 143 passed, 13 skipped by design, 0 failed
- Replaced "drawings stay labelled as drawings" with: **no page shows an architectural drawing, a large SVG illustration (over 48 px) or an empty image frame**. Every `figure` in the page content must be a photograph with its `<img>`. This runs on all nine pages.
- "No photograph is repeated across pages" now expects at least 12 unique photographs.
- Unchanged and passing: photographs load with `srcset`/`sizes` and honest alt text, no overlay text, footer disclosure, development wording, Oknoplast-only checks, the inquiry form, analytics and consent, navigation, redirects, SEO and structured data, mobile menu.

### 3. Visual review
All nine pages captured at 390, 768, 1024, 1440 and 1920 px (45 screenshots): no horizontal overflow and no broken image. Reviewed the changed sections at each width:
- the single 21:9 hero bands on Historic Replicas and Restoration;
- the unequal For Professionals pair, with the frame sample stretching to the left photo's height on desktop;
- the text-first Our Approach opening;
- the two-column landmarks and restoration-or-replication sections;
- the home "Our approach" text across ten columns;
- the two equal home detail photographs.

Before-and-after comparisons are in the delivery (not committed). The twelve committed screenshots were recaptured.

### 4. Lighthouse 12.8.2, mobile (production build)
| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | Weight |
|---|---|---|---|---|---|---|---|
| Home | 95 | 100 | 100 | 100 | 2.9 s | 0 | 401 KiB |
| Historic Replicas | 97 | 100 | 100 | 100 | 2.6 s | 0 | 271 KiB |
| Window Restoration | 96 | 100 | 100 | 100 | 2.7 s | 0 | 292 KiB |
| For Professionals | 94 | 100 | 100 | 100 | 2.9 s | 0 | 344 KiB |
| Our Approach | 94 | 100 | 100 | 100 | 2.5 s | 0 | 269 KiB |

### 5. Not tested here
- The live preview (warsaw-5ty.pages.dev) could not be opened from this environment, so only local builds were tested.
- Licensed photo libraries could not be reached.
- No image generation was available.

## Round 7 — photography and client presentation (27 Nov 2026)

Run on `main` after the changes, before committing.

### 1. Static checks and builds
- `tsc --noEmit`, `next lint`: clean. Edge Function check: all four functions pass.
- Unit tests: **52 passed** (one new: every manifest photograph has all its WebP files, alt text and native width, and `public/images/` holds no orphaned or retired file).
- Test build and production-configured build succeed with the same nine routes. Production build: robots `Allow: /` with the sitemap (9 URLs), canonical and `index, follow` on warsawwp.com, 16 JSON-LD blocks parse, every `<img>` has alt text, footer disclosure present. `grep` of `out/` for "aurora" and for development wording ("Illustrative image", "Awaiting client", "Concept drawing", "(draft)", "not connected on this preview", "coming soon"): 0 matches.
- Unconfigured build (no Formspree endpoint, no GA id): the contact form renders with the service preselected from the URL; an empty submit shows the field errors; a valid submit shows "We can’t accept online inquiries at the moment, so this inquiry has not been sent. Your details are still in the form. You can also call 516-661-0183.", keeps the entries, never shows success, and no request leaves the page. No cookie banner without a GA id.

### 2. End-to-end (Playwright, desktop 1440 + mobile 390) — 143 passed, 13 skipped by design, 0 failed
New or changed (each on desktop and mobile):
- photographs on the five photo pages load, have `srcset` and `sizes`, alt text over 20 characters, **no overlay text**, and representative photographs' alt text never names Warsaw, a project, Oknoplast, Cypress or "illustrative";
- drawings are labelled "Drawing: …" for assistive technology;
- the footer of every page carries the exact photography disclosure;
- no photograph appears on more than one page (11 photographs, 11 placements);
- no page contains development wording ("illustrative image", "awaiting client", "concept drawing", "draft", "preview", "placeholder", "coming soon", "pending", "not connected", "client material") or a guarantee of approval.
Unchanged and passing: inquiry form (validation, preselection, Formspree payload, success only on confirmed delivery, error states), analytics and consent, navigation and every internal link, redirects, SEO and structured data, Oknoplast-only manufacturer checks, mobile menu.

### 3. Visual review
Every public page captured at 390, 768, 1024, 1440 and 1920 px: no horizontal overflow, no broken image. Fixed from the review: homepage pathways squeezed at 1024 px (buttons wrapping onto two lines); single orphan cards in the For Professionals and Our Approach grids; an empty half-width beside "Restoration or replication?" on Historic Replicas; pathway images now centred against their text. The twelve committed screenshots were recaptured.

### 4. Lighthouse 12.8.2, mobile (test build; SEO 69 = deliberate noindex)
| Page | Performance | Accessibility | Best practices | LCP | CLS | Weight |
|---|---|---|---|---|---|---|
| Home | 95 | 100 | 100 | 2.9 s | 0 | 411 KiB |
| Modern Windows | 95 | 100 | 100 | 2.7 s | 0 | 302 KiB |
| Historic Replicas | 97 | 100 | 100 | 2.7 s | 0 | 282 KiB |
| Window Restoration | 96 | 100 | 100 | 2.8 s | 0 | 302 KiB |

### 5. Not run / manual
- Real devices (iPhone Safari, Android Chrome), live Formspree delivery and GA4 Realtime remain manual.
- The live preview (warsaw-5ty.pages.dev) could not be opened from the development environment, so this round tested the local builds only.

## Round 6 — manufacturer update: Aurora removed (27 Nov 2026)

Oknoplast and Cypress are now the only manufacturers. Run on `main` after the changes, before committing.

### 1. Static checks and build
- `tsc --noEmit`, `next lint`: clean. Edge Function check (`npm run check:functions`): all functions pass.
- Unit tests: **51 passed** (50 before, plus one: both manufacturer lists are exactly "No preference yet", Oknoplast, Cypress, "Undecided between options", and the server schema rejects "Aurora").
- Test build (`build:test`) and production-configured build (`NEXT_PUBLIC_INDEXING=true`, `NEXT_PUBLIC_SITE_URL=https://warsawwp.com`): both succeed with the same nine routes.
- `grep -ri aurora out/` on both builds, text and binary files: **0 matches**. Active source (`src/`, `supabase/`, `scripts/`, `public/`): 0 matches. The only remaining code mentions are deliberate test guards in `tests/`.
- Production build: robots `Allow: /` with the sitemap; the sitemap lists the same nine URLs; canonical, `index, follow` and Open Graph on warsawwp.com; every JSON-LD block parses (Organization on all pages, Service on the three service pages, BreadcrumbList on inner pages).

### 2. End-to-end (Playwright, desktop 1440 + mobile 390) — 139 passed, 13 skipped by design, 0 failed
New tests (each on desktop and mobile):
- every public page's full markup (text, alt text, meta tags, JSON-LD, link targets) contains no "aurora"; the footer manufacturer list on every page links to exactly Oknoplast and Cypress; Our Approach lists exactly those two;
- Modern Windows: H1 and title name Oknoplast, the `#oknoplast` section exists, the main content has no "domestic", "double-hung", "casement", "American style(s)", "both manufacturers" or "smaller contractors", and "Request a commercial quote" still preselects the modern-windows service; the homepage distribution division names Oknoplast and none of the removed offerings.

**Check that the tests can fail:** the two new tests were run against a build of the previous commit (`0f4c978`): both failed, as they should.

Unchanged and passing: inquiry form (validation, service preselection, Formspree payload, success only on confirmed delivery, error and not-connected states), analytics (nothing before consent; `generate_lead`, `phone_click`, `quote_cta_click`), cookie consent, navigation and every internal link, redirects, SEO meta and structured data, image loading and illustrative tags, mobile menu.

### 3. Visual check
Full-page screenshots of every public page at 390, 768, 1024, 1440 and 1920 px: no horizontal overflow, no broken images. Modern Windows reviewed at 1440 and 390 for balance (Oknoplast section with its six-item list; six-cell project grid; three coordination steps with the CTA; energy section). The homepage keeps two equal divisions, each with six themes and two notes. The twelve committed screenshots in `screenshots/` were replaced, since the footer on every page changed.

### 4. Lighthouse 12.8.2, Modern Windows (test build; SEO 69 = deliberate noindex)
- Mobile: performance 98, accessibility 100, best practices 100; LCP 2.2 s, CLS 0 (round 5: 96).
- Desktop: performance 100, accessibility 100, best practices 100; LCP 0.6 s, CLS 0.

### 5. Not run / manual
- The integration suite (parked upload workflows) still needs Docker and is not run here; its manufacturer option list was updated with the schema.

## Round 5 — client-requirements revision (27 Nov 2026)

Brief of 27 Nov 2026: one Formspree inquiry form, central business information, showroom/resources/uploads off the public site, consented GA4, Privacy and Terms, SEO, Supabase admin review. Checks below were executed in this environment unless marked "not run".

### 1. Static checks and build

| Check | Result |
|---|---|
| `tsc --noEmit` | Pass |
| `next lint` | Pass, no warnings |
| `npm run test:unit` | 50 passed (28 new for the inquiry form, config and analytics; image slots; routes) |
| `npm run build:test` | Pass: 9 public routes + sitemap + robots + 404 |
| Production-configured build (`NEXT_PUBLIC_INDEXING=true`, default domain) | Pass: robots `Allow: /` + sitemap on warsawwp.com; `index, follow`; canonical and og:url on warsawwp.com; preview-only notes hidden; form "not connected"; no banner and no Google requests without a GA id |
| `npm audit --omit=dev` | 0 vulnerabilities after Next 15.5.29 and a PostCSS override (was 1 moderate, 1 high) |
| Secret scan | No keys or tokens in the repository or bundle |

### 2. End-to-end (Playwright, desktop 1440 + mobile 390) — 135 passed, 13 skipped by design (desktop-only or mobile-only tests), 0 failed

Suites: smoke (pages, metadata, sitemap, redirects, structured data, forbidden-claims scan, links, navigation), inquiry (preselection, validation, confirmed-success only, error paths, double-submit, keyboard), analytics (consent before load, decline, accept, opt-out flag, GA config, click and lead events once), regressions (one test per QA finding below). Formspree and Google are mocked; nothing leaves the machine.

### 3. Security headers in a browser

The build was served with `public/_headers` applied (a local server that reproduces Cloudflare's `/*` rules). Every page, before and after consent, and a full form submission produced **no CSP violations**, both JSON-LD blocks parsed, and GA4 loaded only after consent. An `eval` violation from zod's capability probe was found and removed (zod runs jitless).

### 4. Lighthouse 12 (preview build; SEO 69 = deliberate noindex)

| Page | Performance | Accessibility | Best practices | LCP |
|---|---|---|---|---|
| / mobile | 95, 96, 98 (three runs) | 100 | 100 | 2.9, 2.7, 2.5 s |
| / desktop | 100 | 100 | 100 | 0.7 s |
| /contact/ mobile | 96 | 100 | 100 | 2.7 s |
| /historic-replicas/ mobile | 96 | 100 | 100 | 2.8 s |

Defect found and fixed: the consent banner rendered after hydration and became a late LCP element (home mobile 92, 3.3 s). It is now in the static HTML and hidden pre-paint for returning visitors.

### 5. Independent reviews (separate agents, not shown the implementation notes)

- **Brief compliance:** no hard violations; 12 smaller findings, all fixed (Aurora parity, "Long Island", Privacy/analytics consistency, unconfirmed promises, preview-only image notes, internal files published, double robots tag on 404, stale progress file).
- **QA (hands-on, Playwright at 320/390/768/1024/1440):** no critical defects. Six major and fourteen minor findings, all fixed except one minor (below), each covered by `tests/e2e/regressions.spec.ts`:
  - **Major (all fixed):**
    - a submission before scripts loaded did a GET with personal data in the URL; it now POSTs to Formspree;
    - the cookie banner covered the open mobile menu;
    - the success text read "inquiry inquiry";
    - focus escaped the mobile menu;
    - widening the window with the menu open left the page scroll-locked;
    - field borders were 1.6:1 with no focus outline.
  - **Minor (fixed):**
    - the bronze focus ring was 2.5:1 on limestone;
    - an anchor landed under the sticky header;
    - the banner covered the footer;
    - the Expertise menu closed on hover-then-click;
    - tapping the current page left the menu open;
    - banner focus fell to the page body after a choice;
    - accept, decline, accept left analytics off;
    - there was no way to send a second inquiry;
    - a hung request had no timeout;
    - each field error was announced separately;
    - pages downloaded other pages' hero photos;
    - footer links were small tap targets;
    - copy was ambiguous in one place, with mixed UK/US spelling;
    - the logo was clipped, drawing captions were crossed by lines, and the Expertise panel overlapped the logo at 1024.
  - **Accepted:** on phones the homepage photos appear above the headline but follow it in the page code, so keyboard order differs from visual order there. Changing it would push the photos below the fold on phones or reorder the desktop layout.

### 6. Supabase proposed migration

Applied to an in-memory Postgres (PGlite 0.2.17) with stand-ins for Supabase's `auth` and `storage` schemas. Applies cleanly. RLS checks:
- anon reads published only, and its write is denied;
- a non-admin update changes zero rows;
- an admin reads drafts and writes, with `updated_by` recorded;
- self-promotion to admin is denied;
- publishing an unapproved photo is rejected.

Not run against a real Supabase project (none exists, by instruction).

### 7. Not run / needs manual verification

- Real devices: iPhone Safari, Android Chrome (Chromium emulation only here).
- Live Formspree delivery (no account/endpoint yet), live GA4 Realtime (no property yet).
- Headers and redirects on Cloudflare itself (a local reproduction was used).
- The Docker-based integration suite for the parked upload workflow (now manual-only; it targets parked pages).

## Round 4 — photography (3 Nov 2026, late evening)

Thirteen client-supplied photographs placed across six pages (`PHOTO_PLAN.md`). Forms, Supabase configuration, DNS, analytics and business logic untouched.

### 1. Build, types, lint, unit

| Check | Result |
|---|---|
| `npm run build:test` | Pass — 18 routes |
| `tsc --noEmit` | Pass |
| `next lint` | Pass, no warnings |
| `npm run test:unit` | 18 passed |

### 2. Mocked end-to-end (desktop 1440 + mobile 390) — 93 passed, 5 skipped by design, 0 failed

New: on `/`, `/modern-windows/`, `/historic-replicas/`, `/window-restoration/`, `/for-professionals/` and `/our-approach/` every photograph loads (`naturalWidth > 0`), has `srcset` and `sizes`, and has alt text of more than 20 characters; every illustrative photograph shows the visible "Illustrative image" tag, says "(illustrative image)" in its alt text, and its alt text never names Warsaw, Oknoplast, Cypress, Aurora, "our" or "project". The hero photograph loads eagerly with `fetchpriority="high"`; all others lazy-load. Concept drawings remain labelled as drawings. (Replaces the Round 3 test that asserted no photographs were referenced.)

### 3. Screenshots

84 full-page captures (14 routes × 375/390/768/1024/1440/1920) plus the open mobile menu at three widths: **0 px horizontal overflow, no failed images**. The curated 15 are in `screenshots/`, saved as WebP (quality 82) to keep the repository small; the script itself writes PNG. Inspected: homepage at 1440 and 390, Our Approach at 1440, Historic Replicas at 1024, and the homepage hero at 1024/1440/1920 in nine repeated captures.

### 4. Lighthouse 12, mobile unless stated (preview build; SEO 69 is `is-crawlable` only, by design)

| Route | P / A / BP | LCP | CLS | TBT |
|---|---|---|---|---|
| `/` desktop | 100 / 100 / 100 | 0.7 s | 0 | 0 ms |
| `/` | 94–97 / 100 / 100 (six runs) | 2.4–2.9 s | 0 | 70 ms |
| `/modern-windows/` | 98 / 100 / 100 | 2.3 s | 0 | 70 ms |
| `/historic-replicas/` | 95–98 / 100 / 100 | 2.4–2.7 s | 0 | 130 ms |

Before the fixes in §5 the same pages measured 92–95 with mobile LCP 2.9–3.3 s.

### 5. Defects found and fixed in this round

1. Hero links had an `aria-label` that didn't match their visible text (`label-content-name-mismatch`, accessibility 96). Rebuilt as stretched links whose visible label is the accessible name; accessibility 100.
2. On phones the hero photos sat below roughly 770 px of text. They now come first below 1024 px.
3. At 1024 px the hero's primary button wrapped onto two lines. Widened the text column at that breakpoint and set the buttons not to wrap.
4. Mobile LCP 3.3 s: the hero photo started downloading late. It is now preloaded with its `srcset`; the footer's white logo no longer preloads (it had been set to eager for an earlier screenshot problem that the scrolling capture script now handles); the unused Playfair italic and 500 font files were removed (two font files instead of four).
5. The homepage hero's left photo was intermittently missing from full-page captures at 1440 px (1 of 3 plain captures, and 3 of 3 when every image was force-decoded first). Cause: `decoding="async"` on the above-the-fold image. Priority images now use the default decoding; 9 of 9 repeat captures painted correctly. A/B on mobile LCP: median 2.75 s (async) vs 2.80 s (default), within run-to-run noise.
6. The full-page capture script hung when the site's smooth scrolling kept the page from reaching the bottom. It now scrolls instantly in steps and waits at most 5 s for images.

### 6. Not run this round

Deno check of the Edge Functions and the production-flagged build (neither affected by this change; both passed in Round 3); the Docker integration suite; screen-reader, Safari and Firefox passes.

## Round 3 — premium redesign (3 Nov 2026, evening)

Environment as Round 2. The redesign changed the design system, navigation, homepage and every page template while keeping the forms, backend and static-export setup.

### 1. Build, types, lint

| Check | Result |
|---|---|
| `npm run build:test` (static export, placeholder public config) | Pass — 18 routes exported incl. `/resources/` and the hidden `/projects/` |
| `npx next build` with `NEXT_PUBLIC_INDEXING=true` | Pass — robots allow + sitemap, `<meta name="robots" content="index, follow">` |
| `tsc --noEmit` | Pass |
| `next lint` | Pass, no warnings |
| `npm run check:functions` (Deno) | Pass (functions unchanged) |

### 2. Unit tests — 18 passed (unchanged suite; the forms' shared schema is untouched)

### 3. Mocked end-to-end (desktop 1440 + mobile 390) — 79 passed, 5 skipped by design, 0 failed

New in this round: 14 routes render with one `h1`, the logo and no overflow (adds `/resources/`); preview builds carry `noindex` and a disallow-all robots.txt; `/projects/` exists, is `noindex` and is not linked from the header; concept plates are exposed as "Concept drawing …" and no `/images/` photograph is referenced; the Expertise menu opens from the keyboard, lists the three divisions, Tab moves into it, Escape closes it and returns focus, hover opens it and its links navigate; the header compacts after scrolling; the mobile panel shows the primary action; the homepage link check now covers 13+ internal links.

### 4. Screenshots

84 full-page captures (14 routes × 375/390/768/1024/1440/1920) plus the open mobile menu: **0 px horizontal overflow everywhere**. Inspected at full size: homepage (all sections, desktop and 390), mobile menu, Historic Replicas (hero and decision matrix), Modern Windows at 768. Curated set in `screenshots/`.

### 5. Lighthouse 12 (static export served with gzip)

Preview build (noindex by design, so SEO reports 69 for `is-crawlable`):

| Route | Desktop P/A/BP | Mobile P/A/BP | Mobile LCP / CLS / TBT |
|---|---|---|---|
| `/` | 100 / 99→100 / 100 | 97 / 99→100 / 100 | 2.5 s / 0 / 90 ms |
| `/historic-replicas/` | 100 / 99→100 / 100 | 94 / 99→100 / 100 | 3.0 s / 0 / 80 ms |
| `/request-a-quote/modern-windows/` | 100 / 100 / 96 | 94 / 100 / 96 | 3.1 s / 0 / 80 ms |

Production-flagged build of `/` (mobile): accessibility 100, SEO 100, no failing audits. The 99→100 accessibility step is the fix in §6.1. Best-practices 96 on the quote page is the Turnstile script blocked by this sandbox's network (`ERR_TUNNEL_CONNECTION_FAILED`), not a site defect.

### 6. Defects found and fixed in this round

1. `role="img"` on `<figure>` (the new concept plates) failed `aria-allowed-role` — changed to a `div` with an accessible name; accessibility 99 → 100.
2. The mobile navigation panel rendered beneath the hero: `backdrop-filter` on the sticky header made it the containing block for the `position: fixed` panel. Removed the blur; the header is solid ivory. Verified by screenshot.
3. The mobile panel started 8 px above the bottom of the 72 px mobile bar (it used the desktop compact height). Header height is now one CSS variable that compacts on desktop only; the panel reads the same variable.
4. On phones the landscape hero drawing floated in a 4:5 plate; the drawing now gets a 4:3 plate while a supplied photograph keeps the 4:5 crop (`conceptClassName`).
5. The footer's white mark was lazy-loaded and missing from full-page captures — set to eager (no preload).
6. Two-column introduction prose lost the paragraph gap at the column break — fixed.
7. The Aurora plate used the tilt-and-turn drawing under a double-hung caption — swapped to the sash elevation.

### 7. Checks that remain manual or external

Keyboard walkthrough of the Expertise menu and mobile panel is automated; a screen-reader pass (VoiceOver/NVDA), Safari/Firefox rendering, and Lighthouse on the Cloudflare preview with the real Turnstile script are still to be done on the deployment. Reduced motion is honoured by the global media query (verified by reading the compiled CSS, not by an automated test).

## Round 2 — static export, forms, Supabase backend (3 Nov 2026)

Environment: Linux, Node 22.23, Next.js 15.5.28, Deno 2.9.6 (npm package), Google Chrome via Playwright 1.64, Vitest 5.1.

### 1. Build, types, lint

| Check | Command | Result |
|---|---|---|
| Static export | `npm run build:test` (`output: "export"`, placeholder public config) | Pass — 16 routes exported to `out/` with `404.html`, `_headers`, `sitemap.xml`, `robots.txt` |
| Frontend types (incl. shared schema modules) | `tsc --noEmit` | Pass |
| Edge Function types | `deno check` on all four functions (`npm run check:functions`) | Pass |
| Lint | `next lint` | Pass, no warnings |

### 2. Unit tests (Vitest) — 18 passed

`tests/unit/`: schemas for all three workflows (friendly messages for untouched fields, company required only for modern windows, honeypot rejection, >5 files), file rules (extension→MIME map, bucket allow-list in the migration kept in sync with `files.ts`, size/count limits, filename sanitising, magic bytes), finalize-token sign/verify/expiry/tamper, hashed rate-limit keys (never contain the IP; rotate daily), reference format, email templates (reference, logo, HTML escaping, missing-file wording, download links, caution note).

### 3. Mocked end-to-end (Playwright, desktop 1440 + mobile 390) — 71 passed, 3 skipped by design, 0 failed

Supabase, Turnstile and Formspree are intercepted at the network layer; the site under test is the real static export served the way Cloudflare Pages serves it.

| Area | Verified |
|---|---|
| Pages | 13 routes return 200 with one `h1`, the logo and no horizontal overflow; `/route` → 308 → `/route/`; custom 404; sitemap URLs all end in `/`; `_headers` carries the CSP |
| Navigation | homepage internal links resolve; manufacturer links `target=_blank rel=noopener`; mobile menu focus/Escape; `aria-current`; skip link; quote chooser routes to each workflow |
| Modern windows form | empty submit → field errors, no network call; `.exe` rejected; mislabelled PDF rejected by header; happy path uploads two files to the server-chosen signed paths with `application/pdf` and `image/vnd.dwg` part types and finalizes with the token; **partial failure**: one upload fails 3× → success screen lists it "Not received", retry re-issues grants and completes; **retry** on 503 reuses the same idempotency key; 429 shows the rate-limit message and keeps typed values; server field errors map back to inputs; form also embedded on For Professionals |
| Historic replica form | no-file submission completes in one step (no finalize call); payload carries `landmarkDesignation` |
| Restoration form | photo upload with `image/png`; attachment kind `photo`; empty required selects reported |
| Contact form (Formspree) | validation before send; JSON submission with empty `_gotcha`; Formspree 422 errors surfaced |

### 4. Screenshots

72 full-page captures (12 routes × 375/390/768/1024/1440/1920) plus the open mobile menu, with the overflow check: **0 px horizontal overflow on every page**. A curated set is in `screenshots/`. Inspected: quote chooser (1440), modern-windows form (390), contact (1440) — layout and type match the Stage 4 design; the three quote pages share the "before you send" aside + bordered form composition used for the prototype form.

### 5. Defects found and fixed in this round

1. `robots.ts`/`sitemap.ts` failed the static export (`force-static` required) — fixed.
2. Untouched form fields produced zod type messages ("expected string, received undefined") instead of the friendly ones; role "" was an invalid enum — fixed in the shared schema (preprocess) and the form (all string fields default to ""), with a regression unit test.
3. `uploadToSignedUrl` sends a multipart part whose Content-Type is the browser's `File.type`, which is empty for DWG/DXF — the bucket allow-list would have rejected drawings. Fixed by re-wrapping each file with the extension's expected MIME type before upload; verified by parsing the multipart body in the mock.
4. Navigation current-page matching broke with trailing-slash URLs — made slash-insensitive.
5. The Supabase client (~70 kB) was loaded on every quote page — now imported on demand at upload time.

### 6. Not run here (requires Docker or live credentials)

- **Integration suite** (`tests/integration/inquiry.spec.ts`, workflow `integration.yml`): real local Supabase — RLS denial with the anon key, rogue upload refused, full workflow rows (`inquiries`, `contacts`, `inquiry_attachments` uploaded, `email_outbox` pending with the "delivery disabled" reason), rate limit (4th submission/email/day → 429), idempotent replay (one row), forged finalize token → 403. **Status: written, not executed.** It runs on the first pull request to `main` in GitHub Actions.
- **Email delivery**: `EMAIL_DELIVERY_ENABLED=false` by condition; the delivery test runs only when `RESEND_API_KEY` is supplied to the integration workflow and sends to Resend's `delivered@resend.dev`; otherwise it is reported as skipped. **Not tested; not claimed.**
- **Turnstile** against Cloudflare: mocked here; the integration workflow uses Cloudflare's always-pass test keys; a real-key check is part of Gate B in `DEPLOYMENT.md`.
- **pg_cron / pg_net / Vault** wiring: SQL written in the migration; verified only by reading, not by execution.
- **Cloudflare Pages `_headers`** (CSP) behaviour: the file is exported and its content asserted; enforcement is checked on the preview deployment (Gate B).
- Lighthouse 12 on the static export (served with gzip, as Cloudflare Pages does): `/` desktop 100/100/100/100, mobile 99/100/100/100 (LCP 2.0 s, CLS 0); `/request-a-quote/modern-windows/` desktop 100/100/96/100, mobile 95/100/96/100 (LCP 2.7 s, CLS 0, TBT 130 ms). The best-practices 96 is a console error from the Turnstile script, which this sandbox's network blocks (`ERR_TUNNEL_CONNECTION_FAILED`); it will not occur on a deployment. Re-measure on the preview deployment.
- Cross-browser (Safari, Firefox): Chrome only in this environment.

## Round 1 — Stage 4 prototype (3 Nov 2026)

Retained for the record; superseded where Round 2 changed behaviour (server action removed, URLs now trailing-slash).

- Build/types/lint: pass. Playwright 37 passed / 3 skipped. 48 screenshots, 0 px overflow.
- Lighthouse 12: desktop 100/100/100/100 on `/`, `/for-professionals`, `/window-restoration`; mobile 96/100/100/100, 96/100/100/100, 95/100/100/100 (LCP 2.5–2.6 s, CLS 0).
- Fixed during Round 1: ESLint ref warning; `role="img"` on `<figure>`; partner-link accessible-name mismatch; `mute` grey below AA on limestone (→ #616161); footer text contrast; header-logo LCP (pre-sized WebP, fewer font preloads); hero wrap and tablet plate layout.
- Content verification: claims tabulated in `CLIENT_QUESTIONS.md` §D.
