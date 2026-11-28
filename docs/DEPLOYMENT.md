# Deployment guide and launch checklist

For the site as revised on 27 November 2026: a static Next.js export on **Cloudflare Pages**, deployed from **GitHub**, with the inquiry form on **Formspree** and optional **Google Analytics 4** behind consent. No server, no database at runtime. The parked Supabase upload workflow has its own archived guide (`docs/archive/`).

## 1. Cloudflare Pages project (Git integration)

| Setting | Value |
|---|---|
| Framework preset | Next.js (Static HTML Export) or None |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node version | 22 (pinned by `.node-version`; or set `NODE_VERSION=22`) |
| Production branch | `main` |

`public/_headers` (security headers, CSP, caching, `noindex` for `*.pages.dev`) and `public/_redirects` (301s for removed pages) are copied into `out/` and applied by Cloudflare automatically.

## 2. Environment variables

Set these in Cloudflare Pages → Settings → Environment variables, **separately for Production and Preview**. All are public build-time values; none is a secret. Leaving one empty switches that feature off; no value is ever invented.

| Variable | Production | Preview | Effect when empty |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://warsawwp.com` | leave empty | Defaults to `https://warsawwp.com` for canonicals, the sitemap and structured data |
| `NEXT_PUBLIC_INDEXING` | `true` **at launch only** | leave empty | Site is `noindex` with a disallow-all robots.txt |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | `https://formspree.io/f/<form id>` | same, or a separate test form | Form is shown and validates, but a valid submission is not sent: visitors are asked to call instead |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | `G-XXXXXXXXXX` | leave empty (keeps test traffic out of reports) | No analytics, no cookie banner |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | the `content` value from Search Console, if using HTML-tag verification | leave empty | No verification tag (DNS verification is preferred) |

Changing a variable needs a redeploy: Deployments → … → Retry deployment.

## 3. Formspree (inquiry form)

1. Create a Formspree account (owned by the client or Buildhaven) and a form called "Website inquiries".
2. Set the notification email to the confirmed business inbox. **The email is pending confirmation (brief §2), so do not guess it.**
3. Form settings:
   - Keep spam filtering on.
   - Add `warsawwp.com` (and the `pages.dev` preview hostname for testing) to allowed domains, if the plan offers it.
   - **Turn reCAPTCHA off**: it does not work with this JSON (AJAX) submission. Spam is handled by the `_gotcha` honeypot the form sends, plus Formspree's own filtering.
4. Copy the endpoint (`https://formspree.io/f/xxxxxxxx`) into `NEXT_PUBLIC_FORMSPREE_ENDPOINT` and redeploy.
   If a visitor submits before the page's scripts have loaded (slow connection, scripts blocked), the form still posts directly to Formspree, which shows its own confirmation page. Nothing is lost or put in the URL.
5. **Verify delivery:**
   - Submit a test inquiry on the preview and confirm it arrives with every field: name, email, phone, service, company, project location, project description, submitted from.
   - Confirm the site shows success only after Formspree accepts. (Automated tests cover this against a mock; it must also be checked live.)
   - Check the free-plan monthly submission limit and upgrade if needed.

## 4. Google Analytics 4 and Search Console (needs Google account access)

1. **GA4:**
   - Create a property and a web data stream for `https://warsawwp.com` and copy the measurement ID into `NEXT_PUBLIC_GA_MEASUREMENT_ID` (Production only).
   - Keep "Enhanced measurement → Page changes based on browser history events" on, so moving between pages without a full reload is counted.
   - Under Admin → Events, mark **`generate_lead`** as a key event. Optionally mark `phone_click` too.
2. **What is tracked, only after the visitor clicks "Accept analytics":**
   - page views;
   - `phone_click` (any `tel:` link);
   - `email_click` (any `mailto:` link, once an email is published);
   - `quote_cta_click` ("Request a quote" style buttons, with their placement);
   - `generate_lead` (only after Formspree confirms a submission, once per submission).
   - Advertising storage is always denied, and form contents are never sent.
3. **Search Console:** add a Domain property for `warsawwp.com` (DNS TXT record via Cloudflare DNS). After launch, submit `https://warsawwp.com/sitemap.xml`.
4. **Advertising provider (later):** they can import `generate_lead` from GA4. Enabling ad cookies would need consent-mode and privacy-policy changes first.

## 5. Preview checklist (before showing the client)

- [ ] Preview deploy succeeds from the branch; `/`, `/contact/` and `/privacy/` load on the `*.pages.dev` URL.
- [ ] Response headers on the preview include `X-Robots-Tag: noindex` and the CSP (browser dev tools → Network → document).
- [ ] `/showroom/`, `/resources/` and `/request-a-quote/` redirect (301).
- [ ] Inquiry form: without an endpoint, a valid submission shows "We can’t accept online inquiries at the moment…" and is not sent; with a test endpoint, a real test submission arrives.
- [ ] If a GA id is set on the preview: the banner appears, Decline sends nothing, Accept shows hits in GA4 → Realtime.

## 6. Launch checklist (production, custom domain)

Content and client approvals:
- [ ] Client has reviewed the preview copy, especially the manufacturer descriptions and the restoration page.
- [ ] Privacy Policy and Terms of Use reviewed by the client and counsel. The pages no longer show "draft" labels or review notes on any build, so **the legal text must be approved before launch**; the open points are in `docs/CLIENT_QUESTIONS.md` A.5.
- [ ] Business email confirmed (optional for launch; set `business.email` in `src/content/site.ts` to show it).
- [ ] Favicon choice confirmed (A or B).
- [ ] Manufacturer relationships confirmed in writing for the wording used (Oknoplast and Cypress, the only two manufacturers since the update of 27 Nov 2026).
- [ ] Image plan accepted: representative images may stay, under the footer disclosure, until real photographs arrive; the two Modern Windows hero images should be replaced with authorised Oknoplast photography first (`IMAGE_REQUIREMENTS.md`).

Configuration:
- [ ] Formspree endpoint set on Production, and a live test submission received.
- [ ] GA4 id set on Production (if analytics wanted); `generate_lead` marked as a key event.
- [ ] `NEXT_PUBLIC_SITE_URL=https://warsawwp.com` and `NEXT_PUBLIC_INDEXING=true` set on **Production only**.
- [ ] Custom domain `warsawwp.com` (and `www`, redirecting to the apex or the other way round, whichever is chosen) attached in Cloudflare Pages. **This replaces the coming-soon site on that domain; agree the timing with the client.**

After launch:
- [ ] `https://warsawwp.com/robots.txt` shows `Allow: /` and the sitemap line; the homepage HTML has `index, follow` and canonical `https://warsawwp.com/`.
- [ ] Search Console: sitemap submitted, homepage inspected.
- [ ] One more live form submission and one GA4 Realtime check from a phone.

## 7. Day-two operations

- **Business details** (phone, hours, service areas, email): edit `src/content/site.ts`, then push. Everything else updates from it.
- **Images:** follow `IMAGE_REQUIREMENTS.md` (drop the file into `public/images/<slot>.webp`, set its alt text in `src/content/image-slots.ts`, push).
- **New page:** add it under `src/app/`, use `pageMetadata()` from `src/lib/seo.tsx`, add it to `src/lib/routes.ts` (sitemap) and to the navigation in `src/content/site.ts`.
- **Checks before pushing:** `npm run typecheck && npm run lint && npm run test:unit && npm run build:test && npm run test:e2e`. CI runs the same on every pull request.
