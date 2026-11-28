# Repository audit — 27 November 2026

> **Manufacturer update, 27 Nov 2026:** Warsaw no longer works with Aurora. Oknoplast (architectural window distribution) and Cypress (historic window preservation) are the only manufacturers. Mentions of Aurora below are kept as the historical record and no longer describe the site; the current state is in `WARSAW_PROGRESS.md` §12.

Three read-only audits of commit `77b6488` (the 3 Nov delivery) against the client brief of 27 Nov 2026, run in parallel before any change: structure/functionality, SEO, and images/content claims. This file keeps the findings that drove this stage; SEO detail is in `SEO_AUDIT.md`, images in `IMAGE_REQUIREMENTS.md`.

The live preview (warsaw-5ty.pages.dev) and the GitHub repository could not be reached from the development environment; anything committed on GitHub after 3 Nov is not covered.

## What existed

| Area | Found |
|---|---|
| Public routes | Home, Modern Windows, Historic Replicas, Window Restoration, For Professionals, Our Approach, Contact, Privacy; plus Showroom, Resources, Request-a-Quote (index + 3 upload workflows) and a hidden Projects page reachable by URL. No Terms page. |
| Forms | `ContactForm` (Formspree: name, email, message, consent) on /contact/; `InquiryForm` (Supabase Edge Functions + private Storage uploads + Turnstile) on the three quote pages and embedded on /for-professionals/. No phone or service field; no service preselection. |
| Form defect | Both forms could show a **success message without sending**: ContactForm if submitted within 3 s of page load; the Supabase function returned a fake `WW-ACCEPTED` 200 within 4 s. Breaks brief §9. |
| Supabase | One migration (contacts, inquiries, attachments, email outbox, rate limits, staff users; RLS everywhere, anon revoked; private `inquiry-files` bucket; pg_cron maintenance), four Edge Functions (inquiry-create, inquiry-finalize, inquiry-maintenance, health). **No admin UI, login page, auth code or content tables.** Never applied to a project (Supabase was not to be configured). |
| CI risk | `deploy-supabase.yml` ran `db push` + function deploy against production on any push to main touching `supabase/**`; `backup-export.yml` ran weekly. Both needed approval under brief §10. |
| Analytics | None: no GA4, GTM, Search Console tag, consent banner or event tracking. CSP had no Google domains. |
| Business info | No phone, hours or email anywhere. Service areas differed from the brief (had Long Island, Westchester/Hudson Valley; lacked New York City, Nassau, Suffolk). |
| Domain | Fallback `https://www.warsawwindows.com` — an unrelated third-party site (see `CLIENT_QUESTIONS.md`). Would have put every canonical and the sitemap on the wrong domain if the env var was missed. |
| Showroom | "Ridgewood, Queens showroom coming soon" on every page (footer), a homepage section, nav links, /showroom/, mentions on /contact/ and /for-professionals/. |
| Privacy | Described uploads, Supabase storage, Resend, Turnstile and an unconfirmed 365-day retention period. |

## Content claims needing removal or rewording (brief §6–7)

- **Self-diagnosis:** a six-row "Restoration or replica?" decision guide on /historic-replicas/ (linked from the menu and restoration page). Client does not want visitors judging condition themselves.
- **Permits:** "In-kind repair … generally need no permit", "can generally proceed without a Landmarks permit", "vinyl or uPVC frames are not permitted there".
- **Unverified manufacturer detail:** Oknoplast product-line names and "Manufactured in Poland"; Aurora "German-engineered", "NFRC-rated", "fabricated in Illinois", "one supplier relationship"; Cypress "made to order in the United States"; "We fabricate … with Cypress".
- **Pricing / lead time:** Oknoplast "attractive value against domestic premium brands"; replica vs restoration cost-per-opening comparison; repeated lead-time promises; "one visit to install".
- **Aurora presented as secondary:** "where a shorter supply chain … matters", conditional framing, drawing vs photo.
- **Certification implication:** "lead-safe methods".
- **Homepage:** no "Architectural Window Distribution" / "Historic Window Preservation" headings; builders, contractors, designers and architect collaboration missing; CTAs pointed at the upload workflow.

## Images presented in a way that could mislead

- AI-generated craftsman (face visible) beside "We repair and rehabilitate…" (restoration hero).
- Crop from the client's "Oknoplast Specification" mockup placed inside the Oknoplast section.
- Historic Replicas hero at 21:9 shows a man in a work apron beside "We fabricate … with Cypress".
- Workshop photo under "These are the places we look first" (homepage).
- 514 px and 440 px crops of a modern hinged sample captioned as "the record a replica is built from" (Historic Replicas, Our Approach).
- Page-level image disclaimers were preview-only; in production only the per-image tag remained.

## Tests and tooling affected by the removals

E2E tests for the showroom, resources, request-a-quote routes, the three upload workflows, the quote chooser and the sitemap's old entries; `tests/e2e/mocks.ts` Supabase/Turnstile mocks; `scripts/screenshots.mjs` route list; the integration suite (drives /request-a-quote/modern-windows/). Unit tests target `supabase/functions/_shared` and still pass while that code is kept.
