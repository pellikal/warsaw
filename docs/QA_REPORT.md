# QA Report

Four rounds: the Stage 4 prototype (3 Nov 2026, morning), the Supabase/Cloudflare implementation (afternoon), the premium redesign (evening) and the photography pass (late evening). Everything listed as "ran" was executed in this environment; the integration suite is written and wired into GitHub Actions but **has not run here** because this sandbox has no Docker daemon. Nothing is reported as passed that was not executed.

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
