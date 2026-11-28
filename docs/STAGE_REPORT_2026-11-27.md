# Development report — client-requirements stage (27 November 2026)

> **Manufacturer update, 27 Nov 2026:** Warsaw no longer works with Aurora. Oknoplast (architectural window distribution) and Cypress (historic window preservation) are the only manufacturers. Mentions of Aurora below are kept as the historical record and no longer describe the site; the current state is in `WARSAW_PROGRESS.md` §12.

For Buildhaven Studio. Brief: "Warsaw Windows & Preservation — Website Development and Finalization". Branch `dev/client-revisions`, 12 commits on top of `77b6488` (checkpoint tag `checkpoint-2026-11-27-pre-client-revisions`). **Nothing has been pushed or deployed.**

Caveat: the live preview (warsaw-5ty.pages.dev) and the GitHub repository could not be opened from the development environment. This work starts from the 3 Nov delivery; anything committed on GitHub since then needs merging.

## 1. Existing functionality discovered

Full audit: `docs/REPOSITORY_AUDIT.md`.

| Area | Found |
|---|---|
| Routes | 8 public pages, plus Showroom, Resources, Request-a-Quote (index and 3 upload workflows) and a hidden Projects page; no Terms of Use |
| Forms | A Formspree contact form (name, email, message) and a Supabase upload workflow with Turnstile. **Both could show "sent" without sending** if submitted within 3–4 s of page load. |
| Admin / Supabase | **No admin, login, auth code or CMS tables.** An unapplied inquiry schema and four Edge Functions. A GitHub workflow that would push them to production on any push to `main` touching `supabase/`. |
| Analytics | None |
| Business info | No phone, hours or email; service areas differed from the client's list |
| Domain | Fallback was `www.warsawwindows.com`, an unrelated third-party site |
| Content risks | A self-diagnosis "restoration or replica" table; "no permit needed" statements; unverified manufacturer specifications, origins, price comparisons and lead-time promises; AI images placed so they read as Warsaw staff or Oknoplast products |
| Themes | One theme only (no theme switching existed to preserve) |

## 2. Changes completed (by commit)

1. **Audit and CI safety:** audit documents; the Supabase deploy, backup and integration workflows are now manual-only.
2. **Restructure:**
   - business information centralized (`src/content/site.ts`);
   - removed pages parked in `src/future/`, with 301 redirects;
   - navigation and footer rebuilt;
   - one Formspree inquiry form;
   - Privacy Policy rewritten and Terms of Use added;
   - GA4 consent scaffolding;
   - production domain default set to `warsawwp.com`.
3. **Content:** homepage two-sided structure; manufacturers per §6; restoration per §7; For Professionals per §8; About; per-page SEO.
4. **Inquiry form tests:** zod kept off non-form pages; 28 unit tests; the inquiry e2e suite; the smoke suite rewritten.
5. **Analytics and headers:** CSP for consented GA4; `noindex` on every `*.pages.dev`; consent tests.
6. **Performance:** the consent banner paints with the page (home mobile LCP 3.3 s → 2.5–2.9 s).
7. **Compliance-review fixes:** Aurora parity, service-area wording, analytics opt-out behaviour, removal of promises the client never made, a permanent image note in the footer.
8. **Images:** slot register, four misleading images retired, `IMAGE_REQUIREMENTS.md`.
9. **Dependencies:** Next.js 15.5.29 and a PostCSS override; 0 production vulnerabilities.
10. **QA-review fixes:** no-JS form fallback, mobile menu and banner layering, focus trap, form accessibility, the remaining minor items, regression tests.
11. **Documentation:** this report, `WARSAW_PROGRESS.md`, `SEO_AUDIT.md`, `docs/SUPABASE_ADMIN_REVIEW.md`, the deployment guide and client questions.
12. **Screenshots:** the repository's curated set replaced with the current public pages.

## 3. Pages

| Page | Status |
|---|---|
| Home `/` | Modified: H1 names both sides; H2 "Architectural window distribution" and "Historic window preservation"; service CTAs |
| Modern Windows `/modern-windows/` | Modified: Oknoplast and Aurora per §6, equal weight |
| Historic Window Replicas `/historic-replicas/` | Modified: Cypress per §6; self-diagnosis table removed; hedged LPC section |
| Historic Window Restoration `/window-restoration/` | Modified: nine services; "an assessment decides" |
| For Professionals `/for-professionals/` | Modified: audiences, how we help, inquiry form (professional preselected) |
| Our Approach / About `/our-approach/` | Modified |
| Contact / Request a Quote `/contact/` | Modified: the general inquiry form, phone, hours, service areas |
| Privacy Policy `/privacy/` | Rewritten (draft for legal review) |
| Terms of Use `/terms/` | **Added** (draft for legal review) |
| Showroom, Resources, Request-a-Quote ×4, Projects | **Removed from the public site**; code parked in `src/future/`; 301 redirects |

## 4. Files

102 files changed across the stage (+3,623 / −1,349). Main areas:
- **Business information, navigation and manufacturers:** `src/content/site.ts`, plus the new `image-slots.ts`.
- **Shared code** in `src/lib/`:
  - new: `config.ts`, `seo.tsx`, `routes.ts`, `analytics.ts`, `general-inquiry.ts`, `inquiry-services.ts`;
  - `inquiry.ts` and `inquiry-client.ts` were parked in `src/future/`.
- **Components:**
  - new: `GeneralInquiryForm.tsx`, `ConsentManager.tsx`;
  - updated: Header, MobileNav, ExpertiseMenu, Footer, Hero, HomeSections, ArchImage.
- **Pages:** every page under `src/app/`; Terms of Use is new.
- **Site configuration:** `public/_headers` and `public/_redirects` (new).
- **Supabase:** `supabase/proposed/` (new, not applied).
- **Tests:**
  - new suites: `tests/e2e/inquiry`, `analytics`, `regressions` and `fixtures`;
  - rewritten: `smoke`;
  - unit tests: `general-inquiry`, `config`, `analytics`, `image-slots`, `routes`;
  - the upload workflow's tests are parked in `tests/future/`.

See `git log 77b6488..dev/client-revisions --stat` for the full list.

## 5. Features simplified

- Three upload workflows (Supabase Storage, Turnstile, email outbox) became **one Formspree form**.
- The resources library, showroom and projects pages were taken off the public site.
- The CSP was cut down to the site itself, Formspree and Google Analytics.
- Inquiry-related Supabase CI no longer runs automatically.

## 6. SEO

Done; details in `SEO_AUDIT.md`:
- unique titles and descriptions, canonicals and og:url, topic-bearing headings;
- Organization (phone, 11 service areas, no address), Service and Breadcrumb structured data;
- a sitemap generated from the route list, and a preview/production robots switch;
- `noindex` on every pages.dev hostname, and 301s for removed URLs.

A production-configured build was verified. **Needs:** Google account access for Search Console, and confirmation of the domain.

## 7. Analytics

Implemented and tested against mocks:
- GA4 loads only after the visitor accepts analytics;
- ad storage denied, Google signals off;
- declining switches GA off immediately;
- events: `phone_click`, `email_click`, `quote_cta_click`, and `generate_lead` (once, only after Formspree confirms a submission);
- a footer "Cookie preferences" link reopens the banner;
- Search Console HTML-tag verification is available through an environment variable.

**Needs:** a GA4 property and measurement ID (none invented). An advertising provider can import `generate_lead` later.

## 8. Formspree readiness

Ready apart from credentials:
- the endpoint comes from `NEXT_PUBLIC_FORMSPREE_ENDPOINT`;
- success is shown only on 2xx with `{ ok: true }`;
- error, timeout, honeypot and no-JavaScript fallback are all in place;
- the "not connected" state shows the phone number.

**Needs:** a Formspree account, the confirmed notification email, and a live delivery test (`docs/DEPLOYMENT.md` §3).

## 9. Supabase readiness

The public site has no Supabase dependency. A proposed admin-content migration (site settings, page content, approved media, SEO entries, admin membership; RLS throughout) is in `supabase/proposed/`. It was validated in an in-memory Postgres and is **not applied**. Auth, RLS and environment variables are documented in `docs/SUPABASE_ADMIN_REVIEW.md`.

**Needs:** the client's decision on the admin scope, then a non-production Supabase project.

## 10. Images

`IMAGE_REQUIREMENTS.md` covers every slot: issue, replacement subject, size, source and alt text.
- All current photos are illustrative (AI) crops, tagged as such.
- Four misleading or low-resolution images were retired.
- Dropping a real photo into a slot replaces the illustrative one; the build refuses a real photo without alt text.

**Needs:** Warsaw's own project photography, and written permission for any manufacturer photography.

## 11. Build and test results

All run in the development environment on 27 Nov 2026 (`docs/QA_REPORT.md`, round 5):
- **Type-check and lint:** pass.
- **Unit tests:** 50 passed.
- **Edge Function type-check:** pass.
- **Static build:** pass.
- **Production-configured build:** pass.
- **End-to-end** (desktop + mobile): 135 passed, 13 skipped by design (desktop-only or mobile-only tests), 0 failed.
- **Lighthouse mobile:**
  - home 95–98, other pages 96–98;
  - desktop 100;
  - accessibility and best practices 100.
  - Preview builds score SEO 69 only because they are `noindex`.
- **`npm audit` (production dependencies):** 0.
- **Content Security Policy:** no violations on any page with the real headers applied.
- **Independent reviews** by separate agents: brief compliance and hands-on QA. All findings fixed except one accepted minor item.

**Needs manual verification:**
- real iPhone and Android devices;
- live Formspree delivery;
- live GA4 Realtime;
- headers and redirects on an actual Cloudflare preview deploy.

## 12. Remaining bugs and known issues

- **Accepted (minor):** on phones the homepage photos appear above the headline but follow it in the page code, so keyboard order differs from visual order there.
- **Content limits rather than bugs:** illustrative-only photography; one shared social-sharing image.

## 13. Information needed from the client

From `docs/CLIENT_QUESTIONS.md`:
- confirmation that warsawwp.com is the production domain, and the timing for replacing the coming-soon page;
- the business email (if one is to be shown) and the Formspree notification inbox;
- approval of the copy and the manufacturer wording, and written confirmation from each manufacturer;
- which Aurora;
- the legal review items in the Privacy Policy and Terms;
- opening days for the hours;
- company background;
- the favicon choice (A or B);
- supply-only or supply-and-install;
- the admin scope;
- photography.

## 14. Credentials and external accounts needed

| Account | For | Environment variable |
|---|---|---|
| Formspree | Inquiry delivery | `NEXT_PUBLIC_FORMSPREE_ENDPOINT` |
| Google Analytics 4 | Analytics and conversions | `NEXT_PUBLIC_GA_MEASUREMENT_ID` |
| Google Search Console | Verification, sitemap | DNS TXT record, or `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` |
| Cloudflare Pages | Hosting; production variables; custom domain | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_INDEXING` |
| Supabase (later) | Admin content | see `docs/SUPABASE_ADMIN_REVIEW.md` |

## 15. Remaining launch requirements

1. Merge any GitHub commits made since 3 Nov, then push `dev/client-revisions` and review it on a Cloudflare preview deploy.
2. Client approval of the copy; legal approval of the Privacy Policy and Terms.
3. Formspree set up, with a live test submission received.
4. GA4, if wanted at launch.
5. Production environment variables, then attach `warsawwp.com` (this replaces the coming-soon site).
6. The post-launch checks in `docs/DEPLOYMENT.md` §6.
