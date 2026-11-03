# SEO and Content Strategy

Based on the search-landscape research in `research-notes/03-lpc-ll97-seo.md` (one web search per target term; results sampled, not full SERP features) and the competitor audit in `research-notes/02`. Dated 3 November 2026.

## 1. Situation

- There is **no existing search equity to preserve**: `warsawwindows.com` currently serves an unrelated Warsaw, Indiana referral site. Until domain control is confirmed, the strategy assumes a clean start. If the client does own the domain, its current indexed pages (Indiana contractor pages) should be allowed to drop out, not redirected.
- Two clusters, two different competitive pictures:
  - **Historic/restoration** searches are owned by publishers (Brownstoner's 2018 guide and directory, amNY, Habitat, Cooperator) and nyc.gov PDFs, with a handful of local firms (Right Path, Artan, Method, WindowFix, Historical Windows of NY). Most of the authoritative content is 7–8 years old.
  - **Modern/European distribution** searches are weak and directory-heavy; nobody ranks for "window distributor for architects/developers NYC" with LL97/NYCECC-literate content. Several European importers (Ikon, Klearwall, Panoramic, Seemray, LUXE) have an NYC presence but thin pages.

## 2. Positioning for search

Warsaw's defensible subject is the one no competitor covers: **a New York window specialist that speaks both languages — NFRC data and schedule-based quoting for developers, and LPC rules and craft for historic buildings.** Content should make that connection explicit (e.g., what a landmark review expects of a replacement window *and* what the energy code expects of it).

## 3. Keyword targets (validated)

| Theme (brief) | Finding | Target as |
|---|---|---|
| Historic window restoration NYC | Medium; directories + PDFs, no dominant service page | Service page `/window-restoration` + Brooklyn/Manhattan area pages |
| Landmark window restoration | Medium-low with NYC modifiers (results are national/UK) | Guide: "Landmark windows: restore or replace?" |
| Brownstone window restoration Brooklyn | Medium; Brownstoner owns it | `/areas/brooklyn` with photographs and sash-type guidance; pursue a Brownstoner services listing |
| Historic wood sash repair | Low; thin results | Technique guide `/window-restoration/techniques` |
| Historic window replacement NYC | High (gov, Habitat, Conservancy) | Long-tail: master plans, board process, "how long does LPC approval take" |
| LPC window replacement | Medium; gov PDFs then weak | **Priority article** `/guides/lpc-window-permits` |
| Custom historic wood windows | High nationally, medium with NYC/LPC | `/historic-replicas` + "mahogany replica sash NYC" |
| Dutchman window repair | Low | Technique guide section with photographs |
| Historic window replication Manhattan | Medium; case studies/manufacturers | `/historic-replicas` + Manhattan area page |
| European tilt and turn windows NYC | Low-medium; very winnable | `/modern-windows` + Oknoplast page + showroom page |
| Oknoplast window distributor New York | Low; brand site has no dealer list | Oknoplast page, *only once authorised status is confirmed* |
| Triple pane windows for multifamily buildings | High generic (national labs); medium-low with NYC/LL97 | Guide: "Triple glazing and LL97: what windows can and cannot do" |
| Commercial window supplier NYC | Medium; directories | `/for-professionals` ("window supplier for new construction NYC") |
| European windows for developers | Ambiguous (software results) — **reframe** | "European windows for NYC multifamily developers" |
| High performance architectural windows | High nationally | Guide: "NFRC vs European U-values" |
| Window schedule pricing | Ambiguous (cleaning, CAD) — **reframe** | "Pricing from your window schedule" on `/for-professionals` |
| Architectural window distribution New York | Low-medium; no dominant page | `/for-professionals` and `/our-approach` |

Question-style long tails surfaced in results, to answer in guides: "Do I need an LPC permit to restore my windows?", "window restoration vs replacement brownstone", "LPC drawings for window replacement", "are tilt and turn windows allowed in NYC landmark buildings", "triple glazing payback multifamily NYC", "how to price windows from architectural drawings".

## 4. Editorial content plan (first two quarters)

1. **Do I need an LPC permit for my windows?** — repair vs. replace line (verified), PMW/CNE/CofA and timelines, master plans, what the proposed 2026 amendments would change. Update when adopted.
2. **Restoration or replacement for a historic building** — decision framework, performance of restored windows, interior storms, when a replica is right.
3. **What a replacement window must do on a landmark façade** — §2-14 criteria in plain language: configuration, operation, material, finish, glazed-area loss limits, SDL, vinyl exclusion.
4. **Local Law 97 and windows** — building-wide compliance, Article 321 prescriptive path, what performance data to give an energy consultant.
5. **Reading window performance data** — NFRC U-factor/SHGC/VT/AL vs EN Uw/Ug; why the 0.176 factor is not enough; NYCECC 2025 Climate Zone 4A thresholds.
6. **From window schedule to quotation** — what a complete schedule contains, how openings are grouped, how lead times are set.
7. **Tilt-and-turn in New York apartments** — egress, cleaning, acoustic glazing, child safety, co-op board questions.
8. **Dutchman repairs, epoxy and putty: a sash restored** — a documented, photographed job (needs a real project).

Each guide links to the relevant service page and CTA; service pages link back to two or three guides. No local page is published without borough-specific content (district names, typical sash types, local examples with permission).

## 5. Technical implementation (status)

| Requirement | Status |
|---|---|
| Semantic HTML, one h1 per page, logical headings | ● built, tested |
| Unique titles and descriptions per page | ● `metadata` in each route |
| Canonical URLs | ● `alternates.canonical` + `metadataBase` |
| XML sitemap, robots.txt | ● `src/app/sitemap.ts`, `robots.ts` |
| Open Graph / Twitter card | ● site-wide defaults with the logo card; per-page images in Stage 5 |
| Structured data | ● Organization JSON-LD (conservative); BreadcrumbList helper ready; LocalBusiness and Service schema in Stage 5/7 once address and services are confirmed; **no** AggregateRating |
| Image alt text | ● placeholders carry descriptive labels; real images get captions and alt in Stage 5 |
| Internal linking | ● service index, bands and footer; guides in Stage 5 |
| Responsive images | ● `next/image` for the logo; AVIF/WebP enabled; photography in Stage 5 |
| Clean URLs | ● kebab-case routes |
| Search Console readiness | ○ verify ownership at launch; submit sitemap; set preferred domain |
| Core Web Vitals | ● static pages, self-hosted fonts with `font-display: swap`, no third-party scripts; measure with Lighthouse in Stage 6 |

## 6. Off-site

List the business on the directories that actually rank for these terms: Houzz, Brownstoner services directory, The Blue Book, ARCAT (once a spec sheet exists), Google Business Profile (at showroom opening, or now with a service-area profile). Seek inclusion on the NY Landmarks Conservancy contractor list if eligible. Ask Oknoplast to list Warsaw in its dealer locator once authorised.

## 7. Measurement

GA4 + Search Console; events for form submissions (by form), file uploads, outbound manufacturer clicks, showroom interest; a quarterly review of ranking for the 17 target terms above.
