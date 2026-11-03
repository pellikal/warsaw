# Client Questions and Unverified Claims

Compiled 3 November 2026 at the end of Stage 1. Items are grouped by urgency. "Blocks" means the build cannot responsibly proceed on that topic until answered.

## A. Blocking — needed before Stage 5 copy is written

1. **Domain control.** `warsawwindows.com` currently serves a programmatic contractor-referral site for Warsaw, *Indiana* ("Powered by ProjectQuote", operated by StoneCanyon AI, LLC). Does Warsaw Windows & Preservation own this domain? If so, who controls DNS and the current hosting? If not, which domain will the new site live on? (Blocks launch planning, canonical URLs and the sitemap.)
2. **Legal business details.** Registered business name, address for correspondence, phone, email, hours, and any DCWP home-improvement contractor licence number or EPA RRP certification. (Blocks the footer, contact page, structured data and the privacy notice.)
3. **Oknoplast authorisation.** Oknoplast USA's public dealer locator does not list Warsaw, and no NYC-borough dealer appears. Please supply the dealer agreement or written confirmation of status, the exact product lines Warsaw may sell (PAVA, PIXEL, MIRU EVO, COMPACT, HORIZON, Aluview, doors), and whether the word "authorized" may be used. Also confirm wording for country of manufacture (Oknoplast's site says Poland *and Spain*). (Blocks the Oknoplast section.)
4. **Aurora relationship.** Aurora Doors & Windows (Wheeling, IL) states it sells factory-direct in Illinois, has no dealer programme and does not ship out of state. Is this the right Aurora? What is the arrangement? (Blocks the Aurora section; alternatively confirm a different domestic partner.)
5. **Cypress relationship.** Cypress publishes no dealer programme and markets directly to NYC brownstone/LPC projects with its own installation. What is the partnership (reseller, specifier, installation partner)? May Warsaw use Cypress photography and brochures? (Blocks the Historic Replicas section and imagery.)
6. **Supply only, or supply and install?** For each service: does Warsaw install, subcontract installation, or supply only? Who is the professional of record on LPC and DOB filings? (Blocks how services are described and the LPC explainer.)
7. **Restoration capability.** Is restoration performed by Warsaw's own staff, a named partner, or subcontractors? Workshop location? (Blocks the Window Restoration page's description of "our" work.)
8. **Photography.** Which licensed or owned photographs exist (projects, workshop, restoration before/after, showroom site)? Every image position in the prototype is a marked placeholder until assets arrive.

## B. Important — needed before launch

9. Lead times per manufacturer, confirmed in writing, with the date confirmed (Oknoplast's site says 8–10 weeks; Aurora's pages contradict each other).
10. Performance figures Warsaw may publish, each with an NFRC CPD number or manufacturer datasheet reference (Oknoplast's published U-factors conflict between pages: e.g., PAVA 0.14–0.26 vs "as low as 0.13–0.16").
11. Warranty terms per manufacturer and any Warsaw workmanship warranty.
12. Showroom: the Ridgewood address (publish now or at opening?), and whether to collect "notify me" interest before opening.
13. Territory list: confirm the ten areas in `src/content/site.ts` and whether The Bronx and Westchester/Hudson Valley are in scope (the brief listed Manhattan, Brooklyn, Queens, Staten Island, Long Island, NJ, CT, PA).
14. Any completed projects Warsaw can name and photograph, with client permission. Oknoplast's project gallery includes a Queens residence (PIXEL) and Mamaroneck, NY — were either of these Warsaw's?
15. Preservation-architect relationships: any firms Warsaw may name as collaborators?
16. Certifications, memberships, badges: nothing is shown until authorised (no LPC seal, no Landmarks Conservancy badge). Is Warsaw on, or applying to, the NY Landmarks Conservancy's contractor list?
17. Email destination for inquiries, and preferred notification workflow (email now; CRM later — which CRM, if any, is in use?).
18. Analytics: Google Analytics 4 / Search Console property ownership; whether a cookie banner is wanted.

## B2. Platform items (added 3 Nov 2026, afternoon)

- **Staff notification address(es)** for inquiry emails, and the reply-to inbox customers should see. Nothing is set until confirmed.
- **Domain for email**: `warsawwindows.com` DNS records for Resend (DKIM/SPF/Return-Path) — the client has DNS access; production email stays off until verified.
- **Supabase plan** before real submissions: Pro ($25/month, no pausing, daily backups) or written acceptance of the free tier's ~7-day idle pause and 1 GB storage ceiling.
- **Drawing retention**: 365 days after an inquiry is closed is implemented and configurable; please confirm.
- **Upload safety**: no malware scanning on any free tier; confirm the pilot mitigations are acceptable and whether a scanning step is wanted before launch.
- **Formspree** notification addresses (up to two on the free plan).

## C. Brand and design approvals

19. **Favicon.** Two candidates derived from the approved logo are in `public/brand/`: A — the Royal Castle clock tower from the skyline (recommended; distinctive at 32 px and above); B — the "W" letterform (most legible at 16 px). Please choose or request another element. Candidate A is the working default.
20. **Compact logo for small screens.** The full lockup renders legibly at 176 px wide on phones (header 92 px tall). If a shorter header is preferred, a client-approved compact variant (e.g., skyline + WARSAW only) would be needed; none has been created, per the "locked asset" instruction.
21. **The name.** Is the skyline Warsaw's Old Town (Royal Castle clock tower, St John's)? Would the client like the site to tell the story behind the name? No origin story is published until supplied.
22. Headline: "Preserving architectural heritage. Advancing modern performance." is used as the working hero headline per the brief's starting point. Approve or revise.
23. Typography (Libre Caslon Display/Text + Archivo) and palette (paper/ink/limestone/zinc/bronze) — see `DESIGN_SYSTEM.md` directions A–C and the recommendation.

## D. Claims currently on the prototype that stay qualified or unverified

| Claim or wording | Where | Status |
|---|---|---|
| "Manufactured in Poland" (Oknoplast) | site.ts, Modern Windows | Brief says Poland; manufacturer site says Poland and Spain — confirm |
| "Fabricated in Illinois" (Aurora) | site.ts, Modern Windows | From Aurora's site; relationship unconfirmed |
| "Made to order in the United States" (Cypress) | site.ts | Cypress is in Temple/Reading, PA — partnership wording unconfirmed |
| Oknoplast product description (uPVC + aluminium, tilt-turn, lift-slide, 50+ colours) | Modern Windows | From oknoplast.us; which lines Warsaw sells is unconfirmed |
| "return a quotation with manufacturer lead times" | Homepage, For Professionals | Process description; actual lead times not published |
| "one point of contact across all of them" | Homepage | Service promise — confirm Warsaw will staff it |
| LL97 description | Modern Windows | Verified against nyc.gov (see research-notes/03) |
| LPC repair vs. replacement line | Window Restoration | Verified against LPC Windows Fact Sheet (11/2024) and Permit Guidebook |
| "vinyl or uPVC frames are not permitted" on visible landmark façades | Modern Windows | Verified in LPC rule summaries (§2-14); pending 2026 amendments keep the vinyl exclusion |
| "We are developing relationships with preservation architects" | Historic Replicas | From the brief; no firms named |
| Restoration techniques are "our" work | Window Restoration | Depends on answer to A.7 |
| Showroom contents and private appointments | Homepage, Showroom | Intent stated by the brief; no date, no address |
| Privacy notice | /privacy | Draft for counsel; `noindex` until approved |

## E. Research items the client should know about

- **LPC rule changes are pending.** The Commission's "Miscellaneous Amendments 2026" (comment deadline 17 Nov 2026, not yet adopted) would widen permitted window materials on some buildings (never vinyl) and allow hinged "passive-house style" lower sash where done building-wide or under a master plan. The LPC explainer should be written to survive this change and updated when adopted.
- **NYCECC 2025** is enforced for filings on or after 30 March 2026; replacement fenestration must meet Climate Zone 4A values, shown as NFRC ratings, not European EN values.
- **Competitive gap.** No NYC competitor combines modern distribution, replicas and restoration; none publishes architect-grade technical resources (CAD/PDF profiles, NFRC data, LPC acceptability guidance). The B2B "window distributor for architects/developers" search space is weak and winnable.
