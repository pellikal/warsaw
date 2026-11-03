# QA Report

Two rounds: the Stage 4 prototype (3 Nov 2026, morning) and the Supabase/Cloudflare implementation (3 Nov 2026, afternoon). Everything listed as "ran" was executed in this environment; the integration suite is written and wired into GitHub Actions but **has not run here** because this sandbox has no Docker daemon. Nothing is reported as passed that was not executed.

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
