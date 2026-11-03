# QA Report — Stage 4 prototype

Date: 3 November 2026. Environment: Linux, Node 22.23, Next.js 15.5.28, Google Chrome (system install) driven by Playwright 1.64 and Lighthouse 12. Everything below was actually executed; nothing is reported as passed that was not run. Items not run are listed in §6.

## 1. Build, types, lint

| Check | Command | Result |
|---|---|---|
| Production build | `next build` | Pass — 14 routes prerendered as static; no warnings after fix in §4.1 |
| Type check | `tsc --noEmit` | Pass |
| Lint | `next lint` (core-web-vitals + typescript) | Pass — no warnings or errors |

## 2. Functional tests (Playwright, `tests/e2e/smoke.spec.ts`)

Run twice (desktop 1440×900 project and mobile 390×844 project): **37 passed, 3 skipped by design** (desktop-only or mobile-only cases), 0 failed. Last run 43.5 s.

| Area | What was verified |
|---|---|
| Pages | All 9 routes return 200, have exactly one `h1`, render the logo, and have no horizontal overflow |
| 404 | Unknown route returns 404 with the custom page |
| SEO files | `/sitemap.xml` lists routes; `/robots.txt` references the sitemap |
| Internal links | Every internal link on the homepage resolves with 200 |
| External links | Every manufacturer link uses `target="_blank"` and `rel="noopener noreferrer"` |
| Mobile menu | Opens from the button, dialog is labelled, focus moves to the first link, Escape closes it and focus returns to the button |
| Desktop nav | `aria-current="page"` set on the current section |
| Keyboard | First Tab reaches the skip link; Enter jumps to `#main` |
| Form — validation | Empty submit returns a server-side error summary (`role="alert"`), per-field messages, and `aria-invalid` on fields |
| Form — upload rules | `.exe` rejected with a clear message; PDF accepted |
| Form — success | Complete submission returns a reference number in a `role="status"` region |
| Form — anti-spam | Honeypot submissions are swallowed with a success response and no record |

Not covered yet (Stage 5/6): historic and restoration forms (not built), email delivery (no provider), download links (no documents yet), contact interactions (no phone/email supplied).

## 3. Responsive screenshots

`scripts/screenshots.mjs` captured all 8 routes at 375, 390, 768, 1024, 1440 and 1920 px (48 full-page screenshots) plus the open mobile menu; the script measures `scrollWidth − clientWidth` on every page: **0 px overflow everywhere**. A curated set is in `screenshots/`; all 48 were inspected as contact sheets. Findings:

- 375/390: header 92 px with the logo at 176 px wide; the second line of the wordmark remains readable. Hero sentences stack, plates stack, CTA full-width. No clipping.
- 768: two-column plates (4:5) under a single-column headline — adjusted during QA (plates were stacking and over-tall).
- 1024–1440: diptych as designed; the hero headline initially wrapped unevenly (3 lines vs 2) because of a `max-width` in `ch`; removed.
- 1920: content held at 1440 px with symmetric margins; nothing stretches.
- Form page: labels that wrap to two lines leave adjacent inputs slightly misaligned at 1024 px; cosmetic, left as is.

## 4. Accessibility and performance (Lighthouse 12)

Desktop preset and mobile (simulated slow 4G, 4× CPU) on `/`, `/for-professionals`, `/window-restoration`.

| Route | Desktop P / A / BP / SEO | Mobile P / A / BP / SEO | Mobile LCP / CLS / TBT |
|---|---|---|---|
| `/` | 100 / 100 / 100 / 100 | 96 / 100 / 100 / 100 | 2.6 s / 0 / 90 ms |
| `/for-professionals` | 100 / 100 / 100 / 100 | 96 / 100 / 100 / 100 | 2.5 s / 0 / 150 ms |
| `/window-restoration` | 100 / 100 / 100 / 100 | 95 / 100 / 100 / 100 | 2.5 s / 0 / 160 ms |

### 4.1 Defects found and fixed during QA
1. **ESLint warning** in `MobileNav` (ref read in effect cleanup) — captured the ref to a local variable. Fixed.
2. **`aria-allowed-role`**: `role="img"` on a `<figure>` is not permitted — placeholder plate changed to a `<div role="img">` with the caption hidden from AT (the label already describes it). Fixed; accessibility score 99 → 100.
3. **`label-content-name-mismatch`**: partner links had an `aria-label` that did not contain the visible text — replaced with visible text plus a visually hidden suffix. Fixed.
4. **Contrast**: computed WCAG ratios showed `mute` grey (#6B6B6B) at 4.3:1 on limestone, below AA — darkened to #616161 (5.0:1 on limestone, 5.1:1 on zinc, 6.2:1 on paper). Footer secondary text raised from 45–50 % to 60 % white on black (≥ 5.3:1). Fixed.
5. **Mobile LCP 3.3 s**: the header logo is the LCP element; six font files were preloaded ahead of it and the image went through the optimizer. Served a pre-rendered 480 px WebP directly, stopped preloading the Caslon Text family, and dropped the unused Archivo italic. LCP 3.3 s → 2.6 s; mobile performance 91 → 96. The remaining time is simulated network latency; a vector (SVG) logo from the client's original artwork would reduce it further.
6. **Hero headline wrap** and **tablet plate layout** — see §3.

### 4.2 Reduced motion
`prefers-reduced-motion: reduce` disables the hero entrance and all transitions (verified by inspecting the compiled CSS media rule; no automated test yet).

## 5. Content verification

Every public claim on the prototype was checked against the research notes; results are tabulated in `CLIENT_QUESTIONS.md` §D. Verified against primary sources: the LL97 description, the LPC repair-vs-replace line, the vinyl exclusion on visible landmark façades, the NYCECC/NFRC statement. Unverified and therefore written in qualified language or held back: dealer/partner status for all three manufacturers, countries of manufacture, lead times, every performance figure, team and history, showroom address and date.

## 6. Not run in this stage
- Lighthouse on the remaining six routes (same templates; run in Stage 6).
- Screen-reader walkthrough (NVDA/VoiceOver) — manual, Stage 6.
- Email/CRM delivery — no provider configured, so not tested and not claimed.
- Cross-browser (Safari, Firefox) — Chrome only in this environment.
- Load/security testing of the upload path beyond type, size and count limits.
