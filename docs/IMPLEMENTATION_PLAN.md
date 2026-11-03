# Implementation Plan

## 1. Where we are

| Stage | Status | Output |
|---|---|---|
| 1 Discovery | Done | `CLIENT_REQUIREMENTS.md`, `COMPETITOR_RESEARCH.md`, `research-notes/*`, `CLIENT_QUESTIONS.md` |
| 2 Creative strategy | Done, awaiting approval | `DESIGN_SYSTEM.md` — three directions, A recommended |
| 3 Sitemap & wireframes | Preliminary, awaiting approval | `SITEMAP_AND_FLOWS.md` |
| 4 Homepage prototype | Built in Direction A, tested | `src/` — homepage plus page shells and a working developer inquiry form; screenshots in `screenshots/` |
| 5 Full website | Not started — needs answers to `CLIENT_QUESTIONS.md` A.1–A.8 | |
| 6 Testing & refinement | Smoke tests in place (`tests/e2e`); full suite in Stage 6 | `QA_REPORT.md` |
| 7 Launch preparation | Not started | |

The prototype went one step past the brief's "do not generate the entire website" in one respect: page shells and the developer form exist so that navigation, the inquiry flow and the mobile experience could be tested as a real user would. Every shell carries a visible stage note and no unverified product data.

## 2. Technical approach

- **Stack:** Next.js 15 (App Router) + TypeScript, React 19, Tailwind CSS 3.4, zod. No UI kit, no animation library, no analytics or fonts loaded from third parties. The dependency list is deliberately short (4 runtime packages).
- **Why not a CMS yet.** The site has ~10 pages whose copy changes rarely and whose claims need review before publication. Typed content files (`src/content/*.ts`) give Warsaw a single place to edit partners, territories, showroom status and navigation, with type-checking as a safety net, and they become the schema if a headless CMS is adopted later. Recommended trigger for a CMS: when a non-developer needs to publish guides or project case studies more than once a month. At that point: Sanity or Keystatic (git-based) with the same types.
- **Hosting:** Vercel or any Node host; the build is static except the server action. Environment variables are listed in `.env.example`.
- **Forms:** server actions with zod; honeypot + minimum-time anti-spam; file restrictions. Delivery is stubbed (logged) because no provider or credentials exist. Stage 5 recommendation: a transactional email service (e.g., Resend or Postmark, both of which support attachments or links) with a thin adapter so a CRM (HubSpot, Pipedrive, or whatever Warsaw uses) can be added without touching the forms. No integration is implemented or implied until the client chooses one.
- **Accessibility:** skip link, focus-visible outlines, labelled fields with described-by errors, `aria-current` navigation, reduced-motion support, AA contrast (verified by computation; see `DESIGN_SYSTEM.md`).

## 3. Stage 5 scope (after approvals)

1. Oknoplast and Aurora sub-pages with authorised product data, finishes, glazing, downloads, and the fit/timing/configuration/procurement comparison.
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
npm run typecheck && npm run lint
npm run build && npm run start
npm run test:e2e       # uses the installed Chrome (channel "chrome"); set PW_CHANNEL=chromium after `npx playwright install chromium`
BASE_URL=http://localhost:3000 npm run screenshots
```
