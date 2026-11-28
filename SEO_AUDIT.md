# SEO audit

Brief §12. Technical and on-page SEO before and after the 27 November 2026 revision, updated for the manufacturer change of the same date (Oknoplast and Cypress only; see §7). Keyword themes are the brief's **initial themes, not verified keyword research**: no search-volume or ranking data was available.

## 1. What existed (audit of commit 77b6488)

| Area | Before |
|---|---|
| Titles | Every page had a title, but 9 of 15 ran over about 60 characters; the homepage and 404 used the layout default |
| Descriptions | 10 of 15 over 160 characters |
| Canonicals | Present, trailing-slash, but the production **domain fallback was `www.warsawwindows.com`, an unrelated third-party site** |
| Open Graph | Title, description and image present; **og:url missing everywhere**; one shared image |
| Headings | One H1 per page and no skipped levels, but H1s were slogans with no topic words ("Engineered systems for buildings being made.", "Made to the building, not to a catalogue."); footer column titles were H2s on every page |
| Structured data | Organization only, with no phone; `areaServed` differed from the client's list; no Service data; a `knowsAbout` claim about LPC permits |
| Sitemap | 13 URLs including the showroom, resources and four request-a-quote pages |
| Robots | Previews disallow-all (correct); production disallowed /privacy/ and /projects/ while those pages also carried noindex, so crawlers could never read the noindex |
| Links | No broken links, but showroom, resources and upload-workflow links appeared on every page via the header and footer |
| Duplicates | Three near-identical request-a-quote pages (44–56% word overlap) |
| Images | Good: descriptive alt text, width/height set, WebP with srcset, nothing over 300 KB |
| Business info | No phone number anywhere on the site |

## 2. Improvements completed

All verified in the build; the checks marked † are enforced by the automated tests.

- **Central configuration** (`src/lib/seo.tsx`): `pageMetadata()` gives every page a unique title, description, canonical, og:url, Open Graph and Twitter tags from one place. Domain from `NEXT_PUBLIC_SITE_URL`, defaulting to **https://warsawwp.com**. †
- **Titles** 44–69 characters, topic first, brand last ("Historic Window Restoration, NYC | Warsaw Windows & Preservation"). Unique on every page. †
- **Descriptions** 122–156 characters, unique. †
- **H1s carry the topic:**
  - "Architectural windows and historic window preservation."
  - "Oknoplast European windows for commercial and multifamily projects."
  - "Historic wood window replicas for landmark and historic buildings."
  - "Historic wood window restoration."
  - "Windows for architects, developers and builders."
  - "Our approach to architectural windows and historic preservation."
  - "Contact us and request a quote."
- **Homepage H2s** follow the brief's two categories: "Architectural window distribution" and "Historic window preservation". †
- **Footer column titles** are no longer headings, so they don't add to every page's outline.
- **Structured data:**
  - Organization on every page: phone, logo, `contactPoint`, and the client's 11 service areas typed as City, AdministrativeArea and State. No address (the brief says not to display one) and no email (pending). †
  - `Service` on the three service pages, linked to the Organization by `@id`. Modern Windows: "Architectural window distribution", service type "European architectural window supply". †
  - `knowsAbout` on the Organization lists the two divisions' themes: architectural window distribution, Oknoplast windows, European tilt-and-turn windows, modern architectural window systems, commercial and multifamily window projects; historic wood window replicas, mahogany windows, historic window restoration, wood window repairs, architectural preservation.
  - `BreadcrumbList` on inner pages. †
  - Opening hours are not encoded: the brief gives "8 AM–6 PM" without days, and schema.org needs days.
- **Geographic service areas** appear as text on the contact page and in the footer of every page, and in structured data. No duplicate location pages were created.
- **Sitemap** is generated from `src/lib/routes.ts` and lists exactly the nine public pages, with priorities and no fake `lastmod`. †
- **Robots:**
  - Production allows everything and points to the sitemap.
  - Previews disallow everything and carry `noindex`.
  - New: every `*.pages.dev` hostname (previews and the production alias) sends `X-Robots-Tag: noindex`, so only the custom domain can be indexed. †
- **Indexing switch:** `NEXT_PUBLIC_INDEXING=true` is set only on the production environment at launch. A production-configured build was checked: robots allow, `index, follow`, canonicals and sitemap on warsawwp.com. (Since the photography pass of 27 Nov 2026 there are no preview-only notes on any build.)
- **Removed pages:** 301 redirects (`public/_redirects`) send the old showroom, resources, request-a-quote and projects URLs to the closest live page. Nothing links to them. †
- **Duplicate content:** the three quote pages became one contact page with a service selector, and canonicals are absolute.
- **Internal linking:** each service page links to its neighbours and to the inquiry form with the service preselected; For Professionals links to all three service pages. No broken links. †
- **Search Console:** an HTML-tag verification value can be set with `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`; nothing is invented. DNS verification is preferred (see §4).
- **Favicon:** `/favicon.ico` added at the site root, alongside the PNG icons. The design still needs client approval.
- **Performance** (Lighthouse 12, mobile, preview build):
  - Home: 95–98, LCP 2.5–2.9 s, CLS 0 (after moving the consent banner into the initial HTML).
  - Contact and Historic Replicas: 96.
  - Desktop home: 100.
  - Accessibility and best practices: 100 on every page measured.
  - SEO scores 69 on previews only because they are deliberately `noindex`.

## 3. Remaining technical SEO issues

| Issue | Impact | Action |
|---|---|---|
| All photographs are illustrative (AI) and 1,086–1,275 px wide | Weak image-search value; soft on large screens | Replace per `IMAGE_REQUIREMENTS.md` |
| One shared social-sharing image | Generic link previews | Per-page images once real photography exists |
| No company history, people or projects | Thin "About" signals (E-E-A-T) | Client to supply verifiable history, credentials and approved projects |
| No business email | Fewer contact signals | Add to `business.email` once confirmed; it flows into the pages and structured data |
| Opening hours lack days | Hours can't go in structured data | Client to confirm days |
| No address | Not eligible for LocalBusiness rich results or a Google Business Profile map pin | A business decision; a Business Profile can be a service-area business without a public address |
| Favicon pending approval | Cosmetic | Client to choose A or B |
| `/404/` also exists as a page (Next.js export artifact) | Negligible: it is `noindex` | None required |

## 4. Items requiring Google account access

1. **Google Search Console:** verify `warsawwp.com` as a Domain property (DNS TXT record, preferred) or with the HTML tag (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`). Then submit `https://warsawwp.com/sitemap.xml` after launch, inspect the homepage URL, and watch the coverage report.
2. **Google Analytics 4:** create the property and web stream for `warsawwp.com`; put the `G-…` measurement id in `NEXT_PUBLIC_GA_MEASUREMENT_ID` (production only). In GA4, mark `generate_lead` as a key event; optionally also `phone_click`. Keep "Enhanced measurement → page changes based on browser history events" on, so moving between pages without a full reload is counted.
3. **Google Business Profile** (optional): a service-area business listing with the phone number and the 11 service areas. Needs an owner's Google account and verification.
4. **Google Ads** (out of scope, brief §13): conversion tracking can import the GA4 `generate_lead` key event; an advertising provider would also need consent mode changes if ad cookies are wanted.

## 5. Keyword themes by page (initial, unverified)

| Theme (brief §12) | Primary page | Where it appears |
|---|---|---|
| Oknoplast windows / Oknoplast European windows NYC | /modern-windows/ | Title "Oknoplast European Windows, NYC"; H1; H2 "About Oknoplast"; description; home description |
| European tilt-and-turn windows | /modern-windows/, / | Description, standfirst, "Suited to" list; home description and distribution list |
| Architectural window distribution / commercial window suppliers in New York | /, /modern-windows/ | Home H2 "Architectural window distribution"; Modern Windows eyebrow and Service name |
| Commercial, multifamily and high-rise window projects; condominiums; hospitality | /modern-windows/ | H2 "Windows for commercial and multifamily developments"; one H3 per project type; description |
| Architectural windows | /, /modern-windows/ | Home H1; Modern Windows H2 "Architectural requirements and project coordination" |
| Windows for builders and developers | /for-professionals/ | Title, H1 |
| Historic window restoration NYC / historic wood window restoration | /window-restoration/ | Title, H1, description |
| Historic window replicas / mahogany windows | /historic-replicas/ | Title, H1; Cypress section ("including mahogany wood windows"); home preservation list |
| Architectural window preservation / landmark window restoration | /, /historic-replicas/ | Home H2 "Historic window preservation"; H2 "Landmark windows and the Landmarks Preservation Commission" |

## 6. Future optional SEO growth

- Project case studies once photography and permissions exist (the `/projects/` page is parked in `src/future/`).
- A few genuinely distinct articles, for example: restoring vs replacing historic windows in NYC (without self-diagnosis checklists), what LPC window applications involve (accurate and hedged), and tilt-and-turn windows in multifamily buildings.
- Borough or county pages **only** if there is genuinely local content (projects, local regulations). No templated location pages.
- Keyword research with real data (Search Console queries after launch, or a paid tool) to replace the initial themes above.
- Reviews on a Google Business Profile, if the client wants one. Never add reviews or testimonials to the site without real, attributable sources.

## 7. Manufacturer update (27 November 2026)

Warsaw no longer works with Aurora. SEO changes made for it, all verified in the build output:

- **Removed everywhere:** the name in titles, descriptions, Open Graph and Twitter tags, JSON-LD, headings, body text, alt text and links. A grep of the production-configured `out/` for "aurora" returns nothing, and an automated test checks the full markup of every page. †
- **Modern Windows re-focused on Oknoplast:** title "Commercial & European Windows, NYC" → "Oknoplast European Windows, NYC"; description now names Oknoplast, tilt-and-turn and architectural systems, and commercial, multifamily, high-rise and hospitality projects; H1 "Modern and European windows for commercial and residential projects." → "Oknoplast European windows for commercial and multifamily projects." The two-manufacturer comparison and the second manufacturer's section are gone. †
- **Homepage description** now names Oknoplast; the H1 and the two division H2s are unchanged. †
- **Historic SEO unchanged:** Historic Replicas, Restoration and the preservation themes keep their titles, H1s, descriptions and structured data.
- **Sitemap, canonicals, robots and indexing unchanged:** the same nine URLs. The second manufacturer never had its own URL (only an in-page `#aurora` anchor, now gone), so no redirect is needed.
- **Not added:** no Oknoplast product-line names, specifications or performance figures, and no Oknoplast logo, until Oknoplast confirms them.

## 8. Photography and presentation pass (27 November 2026)

- **Image SEO:** every photograph keeps descriptive alt text, now without the "(illustrative image)" suffix; no alt text names a manufacturer, a project or Warsaw's own work. Each photograph appears on one page only, so image search sees no duplicates across the site.
- **Headings:** Modern Windows' H2 "Oknoplast European windows" became "About Oknoplast" so it does not repeat the H1; the H1, title and description are unchanged. All other titles, descriptions, H1s, canonicals, structured data and the sitemap are unchanged.
- **Preview protection unchanged:** `noindex` and disallow-all robots on previews, `X-Robots-Tag: noindex` on `*.pages.dev`. Removing the development notes does not affect indexing, which is still switched only by `NEXT_PUBLIC_INDEXING`.
