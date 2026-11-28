# Implementation Plan

> **Superseded for the 27 Nov 2026 stage** by `WARSAW_PROGRESS.md` (checklist) and `docs/REPOSITORY_AUDIT.md`. Kept as the record of the earlier stage.

> **Manufacturer update, 27 Nov 2026:** Warsaw no longer works with Aurora. Oknoplast (architectural window distribution) and Cypress (historic window preservation) are the only manufacturers. Mentions of Aurora below are kept as the historical record and no longer describe the site; the current state is in `WARSAW_PROGRESS.md` §12.

## 1. Where we are

| Stage | Status | Output |
|---|---|---|
| 1 Discovery | Done | `CLIENT_REQUIREMENTS.md`, `COMPETITOR_RESEARCH.md`, `research-notes/*`, `CLIENT_QUESTIONS.md` |
| 2 Creative strategy | Done, awaiting approval | `DESIGN_SYSTEM.md` — three directions, A recommended |
| 3 Sitemap & wireframes | Preliminary, awaiting approval | `SITEMAP_AND_FLOWS.md` |
| 4 Homepage prototype | Built in Direction A, tested | `src/` — homepage plus page shells and a working developer inquiry form; screenshots in `screenshots/` |
| 4b Platform (approved 3 Nov) | Built and tested where possible | Static export for Cloudflare Pages; Supabase schema, RLS, bucket and 4 Edge Functions; three quote workflows + Formspree contact; CI workflows; `DEPLOYMENT.md` |
| 4c Premium redesign (brief of 3 Nov, evening) | Built and tested | Contemporary Heritage + Editorial Portfolio: tokens, Playfair + Inter, slim nav with Expertise menu, all pages restructured, Resources and hidden Projects; `REDESIGN_REPORT.md` |
| 5 Full website | Content stage — needs answers to `CLIENT_QUESTIONS.md` A.1–A.8 and the photography in `public/images/README.md` | |
| 6 Testing & refinement | Smoke tests in place (`tests/e2e`); full suite in Stage 6 | `QA_REPORT.md` |
| 7 Launch preparation | Not started | |

The prototype went one step past the brief's "do not generate the entire website" in one respect: page shells and the developer form exist so that navigation, the inquiry flow and the mobile experience could be tested as a real user would. Every shell carries a visible stage note and no unverified product data.

## 2. Technical approach

- **Stack:** Next.js 15 (App Router, static export) + TypeScript, React 19, Tailwind CSS 3.4, zod, @supabase/supabase-js (loaded on demand for uploads). Hosting on Cloudflare Pages; data, files and functions on Supabase; email via Resend; contact form via Formspree; bot protection via Turnstile. No UI kit, no animation library, no analytics or fonts loaded from third parties.
- **Why not a CMS yet.** The site has ~10 pages whose copy changes rarely and whose claims need review before publication. Typed content files (`src/content/*.ts`) give Warsaw a single place to edit partners, territories, showroom status and navigation, with type-checking as a safety net, and they become the schema if a headless CMS is adopted later. Recommended trigger for a CMS: when a non-developer needs to publish guides or project case studies more than once a month. At that point: Sanity or Keystatic (git-based) with the same types.
- **Hosting:** Cloudflare Pages serving `out/`; no server. Public variables in `.env.example`; secrets only in Supabase function secrets (`supabase/functions/.env.example`).
- **Forms:** the three quote workflows call Supabase Edge Functions (`inquiry-create` → signed uploads → `inquiry-finalize`), validated with the shared zod schemas, protected by Turnstile, honeypot, timing, rate limits and idempotency keys; emails are queued in `email_outbox` and sent by `inquiry-maintenance` with retries. Delivery is disabled until the sending domain is verified. The contact form posts to Formspree. A CRM can be attached later by reading `inquiries`/`contacts` or by an adapter in the maintenance function; none is implemented or implied.
- **Accessibility:** skip link, focus-visible outlines, labelled fields with described-by errors, `aria-current` navigation, reduced-motion support, AA contrast (verified by computation; see `DESIGN_SYSTEM.md`).

## 3. Stage 5 scope (after approvals)

1. Oknoplast sub-page with authorised product data, finishes, glazing and downloads. (The Aurora sub-page and the two-manufacturer comparison were withdrawn on 27 Nov 2026.)
2. Historic replicas: Cypress capabilities, species/glazing/hardware, process page, LPC explainer, historic inquiry form.
3. Window restoration: technique guide with photographs, assessment form with photo upload and shooting guidance.
4. For professionals: technical documents library, request-a-document flow, procurement relationship page.
5. Our approach: client-supplied history, people and credentials.
6. Showroom: address, interest list, appointment request.
7. Guides hub and the first four articles (`SEO_STRATEGY.md` §4).
8. Area pages for Brooklyn, Manhattan, Queens only.
9. Email delivery for forms; confirmation emails; GA4 events.
10. Real photography replaces every `PlaceholderImage`; captions and alt text written per image.

## 4. Stage 6 and 7

Stage 6: full Playwright suite across all forms and the six viewport widths; Lighthouse (performance, accessibility, best practices, SEO) on every route; manual keyboard and screen-reader pass; content audit against `CLIENT_QUESTIONS.md` section D; fix and rerun. Stage 7: deployment runbook, DNS and domain decision (see A.1), redirects (none expected), Search Console and GA4 verification, privacy notice sign-off, launch checklist. No deployment to the live domain without written authorisation.

## 5. How to run the prototype

```
npm install
npm run dev            # http://localhost:3000
npm run typecheck && npm run lint && npm run check:functions
npm run test:unit
npm run build:test && npm run test:e2e      # static export + mocked Playwright suite
BASE_URL=http://localhost:4173 npm run screenshots
```
