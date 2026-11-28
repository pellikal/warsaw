# Competitor and Reference Research

> **Manufacturer update, 27 Nov 2026:** Warsaw no longer works with Aurora. Oknoplast (architectural window distribution) and Cypress (historic window preservation) are the only manufacturers. Mentions of Aurora below are kept as the historical record and no longer describe the site; the current state is in `WARSAW_PROGRESS.md` §12.

Stage 1 deliverable, 3 November 2026. Part I is the synthesis; Parts II–III reproduce the full per-site notes (each site under the eight headings the brief requires, with an access log recording exactly which pages were and were not reachable). Nothing was copied from any site; findings are paraphrased.

Method: every URL in the brief was fetched with the session's web tools; where a specific page was refused by the fetch allowlist, accessible subpages of the same site were used and the refusal is recorded. Visual observations for some sites are inferred from markup (theme colours, heading structure, image alt text, platform fingerprints) and are flagged "verify visually" in the notes; the client should expect a visual walkthrough of HM Historical Conservation and Loewen in the Stage 2 review.

## Part I — Synthesis

### 1. The market in one paragraph
No competitor in the New York set combines what Warsaw combines. The restoration firms (HM, Method, Artan, Fifty Three, Talis, Wild Boar) are craft businesses with thin technical resources and little to say to developers. The European-window importers (Ikon, Klearwall, Panoramic, Seemray, LUXE, OpenAWD) talk performance but have little to say about landmarks beyond slogans. The manufacturers (Loewen, Cypress, Oknoplast, Aurora) each publish useful spec material but none addresses masonry openings, pre-war buildings or LPC rules. The combined position — distribution for developers *and* preservation for landmarks, with technical literacy on both sides — is unclaimed.

### 2. What the luxury architectural references do well (and what to take from them)
- **Loewen** is the architect-facing benchmark: architecture-first photography with architect and photographer credits, a spec-first product template (sizing → performance → construction cut-away → hardware → projects → CAD/3D/NFRC/test reports) and a dedicated custom shop. Pattern to adopt: product pages that lead with drawings and data, and credited photography.
- **The Cooper Group (CT)** frames the historic offer as restore / replicate / hybrid and cross-sells restoration from replication pages. Pattern to adopt: the three-way framing on the homepage, which the prototype already does.
- **Historical Windows of New York** trades on longevity as a supplier/installer but has no replication or restoration depth. Lesson: age alone is not a position.
- **J. Gleason** publishes a six-step process for double-hung replicas. Lesson: process content is expected; nobody *shows* it.
- **OpenAWD (Brooklyn)** is the closest structural rival on new windows: programmatic landmark pages, elevation-based front/rear guidance, lead-time tables, two LPC checklist PDFs and role-segmented intake. It is undermined by typos, duplicated sections, stock imagery and a discount pop-up — a useful reminder that execution quality is itself a positioning.

### 3. What the NYC restoration competitors do, and the gaps Warsaw can own
- **HM Historical Conservation** (the brief's key visual reference) is the best content model in the set: an editorial cadence of sentence-style headings, an antique-gold accent, an accurate LPC page (permit types, FasTrack, document list, the glazed-area diminution caps), a ten-step wood-restoration sequence and substantive borough pages. Its weaknesses are a small, reused photo set with no process or exterior shots, and an "LPC Approved Contractor" claim that LPC's own rules do not support.
- **Method, Artan, Fifty Three, Wild Boar, Talis** each have one strong device worth noting — Artan's photo-upload instructions and "text me instead", Fifty Three's "how did you hear about us" tracking and maintenance programme, Method's quoted authority in Brownstoner — and share the same gaps: no architect-grade technical resources, templated or thin local pages, and process described rather than documented.
- **Gaps Warsaw can own:** (1) a current, accurate LPC permits explainer (the ranking guides are from 2018–19); (2) a documented, photographed restoration of one sash end to end; (3) CAD/PDF profiles, NFRC data and NYCECC notes for architects; (4) honest qualification — no "LPC approved" badges — as a credibility signal in a market full of them; (5) deep borough pages (five to eight) instead of hundreds of templated town pages.

### 4. Manufacturer partners: what can and cannot be said today
- **Oknoplast USA** sells only through dealers; its public locator does not list Warsaw or any NYC-borough dealer. Product lines: PAVA and PIXEL (uPVC tilt-turn), MIRU EVO (aluminium), COMPACT and HORIZON (patio), Aluview, doors. Published performance figures conflict between pages; factories are stated as Poland and Spain. Useful assets: BIM via BIMobject, ungated PDFs, a project gallery including a Queens residence. **No distributor claim can be published until written authorisation is supplied.**
- **Cypress Windows & Doors** (PA) makes mahogany/Accoya European-style windows including cords-and-weights sash, markets to NYC brownstone/LPC projects directly with its own installation, and publishes no dealer programme. Its site has quality problems (template placeholders, conflicting phones). Cypress is simultaneously a supplier and a potential competitor; the partnership must be described exactly as it is.
- **Aurora Doors & Windows** (Wheeling, IL) is a factory-direct uPVC fabricator on Deceuninck/Gealan profiles with no dealer programme and, by its own FAQ, no out-of-state shipping. Product families: tilt-turn, double-hung, picture, egress, sliding, hopper, bay/bow, custom. Either the arrangement is private, or this is the wrong Aurora.

### 5. Conversion patterns worth adopting (original implementations, not copies)
Role-segmented intake (developer / architect / owner); photo upload with shooting guidance for restoration; borough, scale and timeline fields; "how did you hear" with current options; per-opening schedule builder for professionals (Cypress has one); a maintenance-programme offer after restoration; cross-sell from replicas to restoration and back.

### 6. Findings requiring client verification
See `CLIENT_QUESTIONS.md` sections A and B: domain control; authorised-dealer status with Oknoplast; the nature of the Cypress and Aurora relationships; supply-only vs. install and the professional of record on filings; lead times; which performance figures may be republished with NFRC references; DCWP/EPA RRP credentials; eligibility for the NY Landmarks Conservancy contractor list.

---


## Part II — Existing site and manufacturer partners (full notes)


**Project:** Warsaw Windows & Preservation website redesign (NYC architectural window distributor + historic window restoration)
**Date researched:** 2026-11-03
**Method:** Live page fetches (WebFetch) plus WebSearch to discover subpages. Every page listed below was actually retrieved unless marked **ACCESS FAILED**. Copy is paraphrased; only short phrases are quoted.

---

## Access log (what could and could not be reached)

| URL | Result |
|---|---|
| `https://www.warsawwindows.com/` | **ACCESS FAILED** via WebFetch (session allowlist) and via curl (egress proxy returned 403 on CONNECT). |
| `https://warsawwindows.com/` (apex, no www) | Fetched OK. |
| `http://www.warsawwindows.com/` | Fetched OK; returned the identical page with `<link rel="canonical" href="https://warsawwindows.com">`, so www resolves to the same site as the apex domain. |
| `https://warsawwindows.com/about-us`, `/locations`, `/contact`, `/c/contractors`, `/ai-website`, `/tos`, `/privacy-policy` | Fetched OK. |
| Wayback Machine (`web.archive.org`, `archive.org/wayback/available`) | **ACCESS FAILED** (allowlist). Could not check historical snapshots of the domain. |
| Verisign RDAP (`rdap.verisign.com`) for domain registration dates | **ACCESS FAILED** (allowlist). |
| `https://www.cypresswd.com/` and `/windows`, `/window-types`, `/window-hardware`, `/doors`, `/exterior-doors`, `/interior-doors`, `/fire-doors`, `/craftsmanship`, `/about-us`, `/cypress-contact-us`, `/window-builder`, 2 blog articles | Fetched OK. |
| `https://www.cypresswd.com/cypress-timber-windows`, `/cypress-timber-doors-designs`, `/cypress-online-store` (old URLs still in Google's index) | **ACCESS FAILED** (site returned a client error, most likely 404; these look like retired URLs from a previous site version). |
| `https://oknoplast.us/` plus ~30 subpages (products, dealers, FAQ, brochures, projects, contact, about, architects, llms.txt) | Fetched OK. |
| `https://oknoplast.us/for-pros/architects/`, `/for-pros/architect/`, `/for-pros/general-contractor/` | **ACCESS FAILED** (allowlist). The equivalent `/architects/` page did load and is used below. |
| `https://auroradoorsandwindows.com/` plus `/window/`, `/door/`, `/about-us/`, `/warranty/`, `/faq/`, `/contact-us/`, `/service-areas/`, `/completed-work/`, `/our-certifications/`, `/ai-info/`, `/windows-and-doors-for-contractors/`, tilt-and-turn, double-hung, energy-efficient collection | Fetched OK. |
| Yelp listing for Aurora | **ACCESS FAILED** (robots disallowed). |
| Sandbox DNS | The sandbox cannot resolve any external hostnames directly (all `gethostbyname` calls fail), so no raw HTML/header inspection was possible; platform detection relies on asset paths and meta tags reported by the fetch tool. |

---

## 1. warsawwindows.com — the client's "current" site

### Headline finding: the domain does not currently serve the client's business

**The site at warsawwindows.com is NOT a New York historic-window business.** As of 2026-11-03 it is a programmatic contractor-referral site for **Warsaw, Indiana**. Nothing on any fetched page mentions New York, historic preservation, restoration, landmarks, Oknoplast, Aurora, or Cypress.

Evidence:

- Title tag: "Warsaw Windows | Affordable Windows Installation | Home". Meta description positions "Warsaw Windows" as the installation leader in Warsaw (no state in the meta, but every interior page says "Warsaw, IN").
- Service-area pages are all Indiana towns: Albion, Bremen, Columbia City, Cromwell, Goshen, Kosciusko County, Milford, Nappanee, North Manchester, North Webster, Rochester, Silver Lake, Syracuse, Warsaw, Winona Lake.
- The `/locations` page describes the business as "connecting" homeowners with local contractors, i.e. a lead-referral model, not a window company.
- `/ai-website` is a sales page for an "AI Website" package for contractors, marked "Powered by ProjectQuote" and sending signups to "Project Quote Pro" (terms link to pro.projectquote.com).
- `/tos` and `/privacy-policy` name the operator as **STONECANYON AI, LLC**, "a Delaware Company headquartered in Covington, Kentucky", mailing address 1032 Madison Avenue, Covington, KY 41011, emails info@stonecanyon.ai and consumerprivacy@stonecanyon.ai. The terms describe the service as providing referrals to contractors and service providers.
- Footer: "Copyright © 2026" with no company name. "Trusted partner" logo: ConsumerRating.
- Web search for `site:warsawwindows.com` returns only these Indiana pages (home, about-us, locations, contractors, ai-website, and templated pages like `/warsaw-damaged-window-replacement`, `/warsaw-dormer-window-replacement`, `/warsaw-arched-window-replacement`).
- Searches for "Warsaw Windows & Preservation", "Warsaw Windows" + NYC/Brooklyn/landmark/Oknoplast returned no page for the client's business at all (results were unrelated NYC restoration firms such as Historical Windows of New York, HM Conservation, Right Path Windows & Restoration, and Window Fix).

**Possible explanations (all need client confirmation):**
1. The client's domain lapsed and was picked up by a programmatic-SEO operator (common pattern: "[City] Windows" domains auto-populated with city-service pages).
2. The client never owned warsawwindows.com and the brief's URL is wrong (they may use a different domain, e.g. a .nyc, .co, or hyphenated variant, or a social-only presence).
3. The site is mid-migration.

Could not verify domain history because Wayback and RDAP were blocked in this session; recommend the client (or the project lead) run a WHOIS/RDAP lookup and check archive.org manually.

### Pages / URLs found (all Indiana content)

- `/` (home), `/about-us`, `/contact`, `/locations` ("Service Area & Hours"), `/c/contractors`, `/c/service`, `/c/service-locations`, `/c/blog` (~20 cost-guide posts, e.g. "Cost of ... in Warsaw, IN"), `/c/promotions` ("Windows Installation Black Friday Deals"), `/c/pro`, `/contractor` ("Signup as a Pro"), `/ai-website`, `/privacy-policy`, `/tos`, `/ccpa`, `/do-not-sell`, `/accessibility`, `/copyright`.
- Programmatic service pages: roughly 40 "Installation", 3 "Repair", ~60 "Replacement", 2 "Remodeling", 5 "Service" sub-pages (e.g. `/get-vinyl-window-installation`, `/warsaw-arched-window-replacement`).
- 15 location pages, one per Indiana town.

### Navigation

Service (Installation / Repair / Replacement / Remodeling / Service) · Locations · Contractors · Blog · Promotions · About Us · Contact · Pros (Signup as a Pro, Get an AI Website). Footer: Get a Quote (anchor to form), Privacy, TOS, California Privacy, Do Not Sell, Accessibility, Copyright.

### Copy claims

- No manufacturer relationships, no team names, no years in business, no certifications, no street address, no email.
- Materials mentioned generically: vinyl, wood, aluminum, steel, fiberglass, "insulated windows".
- Contact page includes an off-topic paragraph about installing a computer operating system (a tell-tale sign of auto-generated copy).

### Contact details exactly as published

- Phone: **833-313-0293** (toll-free, appears in header, body, footer).
- Hours (on `/locations`): Monday–Friday 6 AM–11 PM; Saturday–Sunday 8 AM–10 PM.
- Address: none published. Email: none published (legal pages give info@stonecanyon.ai).

### What it says about Oknoplast / Aurora / Cypress

Nothing. None of the three names appear anywhere on the site.

### Platform

No Wix/Squarespace/WordPress markers reported. Asset paths (`/photo/`, `/photo-data/cmpny-logo/`, `/asset/logo.png`) and `/c/` category routes point to a proprietary programmatic-SEO platform run by StoneCanyon AI / ProjectQuote rather than a mainstream CMS.

### Indexed URLs worth preserving

**None of the indexed URLs belong to the client's business**, so there is nothing to preserve via redirects in the usual sense. If the client regains or re-acquires the domain, the indexed Indiana pages should be allowed to 404/410 rather than redirected, since they would otherwise pass irrelevant "Warsaw, IN" relevance signals to the new site.

### Positioning and audience, visual, CTAs, SEO (for completeness)

- Positioning: generic local lead-gen for Indiana homeowners; secondary audience is contractors buying leads/websites.
- CTAs: zip-code quote form, "Get a Free Quote", "Call 833-313-0293", "Signup as a Pro", "Get an AI Website", multi-select "other home projects" upsell form (lawn, roofing, HVAC, etc.).
- SEO signals: title tags follow "[Service] | Warsaw Windows" pattern; interior H1s like "Windows Installation Services for Property Owners"; heavy city-modifier blog titles. Home page has no H1 in the extracted markup.
- Visual: could not render imagery; alt text and structure indicate templated stock layout.

### Implications for the redesign

- Treat this as a **greenfield build** for content, structure and SEO; there is no legacy content, imagery or URL equity to migrate.
- Domain strategy is a day-one blocker: confirm who controls warsawwindows.com and whether the client wants to recover it, buy a different domain, or both.
- The client must supply all facts (address, phone, founding year, team, certifications, manufacturer status) from scratch; nothing can be lifted from the live site.

---

## 2. cypresswd.com — Cypress Windows & Doors (Temple / Reading, PA)

### Positioning and audience

Custom, made-to-order **European-style hardwood windows and doors manufactured in Pennsylvania**. Tagline on the home hero pairs "European Engineering" with "American Craftsmanship". Audience is architects, high-end homeowners and renovation contractors; the site explicitly says exterior doors are suitable for brownstone renovation and "LPC projects", and the contact page says they deliver and install in the **NYC metro area (NYC/NJ/CT)** and ship to all 50 states. No dealer program is published anywhere on the site.

### Navigation structure

Home · Windows (Window Type, Window Hardware, Build Window Schedule) · Doors (Exterior/Passive Doors, Interior Doors, Fire Doors, Door Hardware, Build Door Schedule) · Our Work (`/craftsmanship`) · About Us (with an Articles anchor) · Contact. Footer repeats the same plus Privacy and Terms. Note: the contact page still shows an older menu (Windows Types/Designs, Door Types/Designs, Moralt Exterior Door with FERRO sub-lines, Moralt Interior Door with LAMINESSE sub-lines, Blogs), so the site appears to be mid-restructure.

### Product families

**Windows** (`/window-types`):
- Tilt & Turn: double or triple glazed; MACO Multi-Power hardware; frame depth 3.75"; width 18"–63", height 22"–91"; U-value 0.19–0.25 BTU/(hr·ft²·°F). Alternatives: French tilt-turn window/door.
- Sash window (single-, double-, triple-hung): spring balances or traditional cords and weights "for period work"; frame depth 6.85"; U-value 0.21–0.28; optional sash lift, sash stop, sash horns; SDL or TDL. Listed as single and double glazed only (no triple).
- Casement: outward push-out, friction hinge, MACO Espags MKV multi-point lock; frame depth 4"; width 12"–43"; U-value 0.15–0.21.
- Awning: top-hung, same hardware; height 12"–102"; U-value 0.15–0.21.
- Fixed: jumbo glass over 5 ft on one side; U-value "as low as 0.11".
- Combinations, special shapes (arched, round-top), sash-only replacement within existing frames.

**Doors** (`/exterior-doors`, `/interior-doors`, `/fire-doors`):
- Exterior platform thicknesses: Cypress 57 Standard (2.24", U 0.21, double glazed), 68 Premium (2.68", U 0.16, triple), 78 Ultimate (3", U 0.14, German engineered core), 98 Passive (4", U 0.09, "Certified by PassivHaus Institute").
- Door types: single swing (MACO A-TS auto multipoint; optional Assa Abloy X3 drop seal), double/French, bi-fold (Centor E3; max panel 141" h × 47" w, 250 lb), lift & slide (MACO Move HS; max 110" h × 131" w, 1100 lb), pivot (FritsJurgens M+; 1100 lb), Dutch (MACO C-TS), tilt & turn (MACO Multi-Power), special shapes.
- Interior: Cypress 44/54/58/59 platforms with fire ratings 30/60/120/60 min and acoustic 32–68 dB; folding (Roomflex 40) and pocket sliding (Husky 120 Pro) systems.
- Fire doors: exterior "EI30", interior "up to FD120"; engineered timber core with laminated, finger-jointed stiles and rails; marketed for California wildfire zones.
- Other millwork offered: wood siding, porch ceilings, decking, railings, staircases, flooring, cabinetry, furniture.

### Wood species

Genuine Mahogany is the exterior standard; African Mahogany is offered as a downgrade; **Accoya** as an upgrade (site cites "up to a 50-year above-ground warranty" for Accoya). Multi-species lamination (e.g. White Oak interior face over mahogany exterior) is available. Home page carries an "Accoya approved manufacturer" badge. Blog article argues mahogany over pine on density and moisture stability.

### Glazing

Standard: tempered, Low-E double glazing with warm-edge spacer and argon. Upgrades: triple glazing, soft-coat Low-E, krypton. Divided lites: SDL, TDL, custom lead patterns, or clear IGUs. The window-types page links Cardinal IGU energy-data PDFs (one "Solarban" link is broken and goes to the home page).

### Hardware

MACO (Austria) multi-point locks and tilt-turn gear; Deventer or MACO Adapta weather seals; Centor, FritsJurgens, Assa Abloy, Husky, Roomflex on doors. The `/window-hardware` page shows a UK-style heritage range in A4/316 marine-grade stainless: espagnolette handles (Opera, Regent, Pera, Newton, Curly Tail), casement fasteners and stays (spoon-end, bulb-end, antique), and sliding-sash hardware (claw/Fitch/Brighton fasteners, sash lifts, rings, Weekes stops, ball-bearing pulleys). Finishes include satin/polished stainless, PVD brass, black, antique brass unlacquered, oil-rubbed bronze, etc. Hardware carries a lifetime mechanical guarantee.

### Joinery / construction descriptions

- Each window or door is built as "a single unit within one frame" with no mulled shortcuts.
- Multi-layer engineered timber sections to resist warping; made to order, CNC-processed and hand-finished.
- Craftsmanship page section titles: wood TDL milling, joinery of SDL grilles, sanding, wood lamination, veneer application, CNC milling for door panels. Blog mentions mortise-and-tenon.
- Factory-applied five-coat European paint or stain system, satin or high-gloss, interior/exterior colors may differ.

### Warranty (home page)

Fungal and insect 30 yr; IGU 5 or 10 yr; hardware 10 yr; workmanship 10 yr; paint 12 yr; stain up to 2 yr. (Hardware page separately says lifetime mechanical guarantee on hardware; these two statements do not match.)

### Dealer / distributor program

**None published.** No "dealers", "trade", "partners" or "showroom" page exists. Contact page reads as direct-to-customer with a 5-step process (contact, consultation, design, manufacture, after-sales).

### Architect resources

- Online **Window Schedule Builder** and **Door Schedule Builder**: per-opening configurator (type, size, species, glazing, balance type, finish, SDL/TDL pattern, hardware finish, add-ons) that compiles a schedule, prints it, and submits for quote. Not gated.
- PDFs: 78 Ultimate and 98 Passive door brochures, FERRO FireSafe and FireSound brochures, Cardinal IGU data sheets.
- No CAD/BIM/DWG, no CSI spec sections on the site. ARCAT listing exists (tagged 08 52 00 Wood Windows, 08 14 00 Wood Doors, etc.) but hosts no Cypress files.

### NYC / landmark mentions

- Home: exterior doors "suitable for brownstone renovation and LPC projects"; millwork includes "historical landmark replication".
- Window-types: profiles, sightlines, divided lites, sash horns and hardware can be developed to "respect landmark and period architecture". No claim of LPC approval.
- Our Work case studies: steel double-hung replaced with tilt-and-turn in a **NYC high-rise**; double-hung replaced with casement in North NJ; 1:1 historical replication arched single-hung on a Maryland farm; TDL double-hung on a Bahamas coastal home.
- Contact page: delivery and installation in NYC/NJ/CT.

### Photography style

Could not view images directly. Alt text is mostly generic ("cypress windows", "cypress doors"); file names reference a renovated Essex (UK-sounding) home, a leaded-glass front door, a flush casement bay. Process shots (sanding, CNC, lamination) are implied by section titles. Overall reads as product/detail-led rather than lifestyle. Several alt texts are auto-generated ("A logo for a company called cypress is shown on a white background").

### Visual strengths and weaknesses

- Strengths: clear product taxonomy; spec tables with real U-values and dimensions; schedule builder is a genuinely useful trade tool.
- Weaknesses: **template placeholder text left live** ("10 Street Name, City Name / Country, Zip Code", phone "555-555-5555", email "mymail@mailservice.com" in a header address block); conflicting phone numbers (717-454-3806 vs 717-450-3780 in WhatsApp links); conflicting addresses (website footer: 4700 N 5th St Hwy, Temple, PA 19560; contact page body: facility in Reading, PA; ARCAT: 1501 Frush Valley Rd Bldg 900, Reading, PA 19605); generic testimonials from "MashIt", "FabuFit", "YesSuits" that look like template filler; duplicated descriptions across product tiles (Special Shapes repeats Fixed; Sash-Only repeats Combinations); typos in blog teasers; stale navigation on some pages; warranty figures disagree between pages.

### CTAs and lead-gen

"Request Quote" (header), "Connect Now", "Book Now / Book Your Personalized Design Consultation", "Custom Your Windows Now" (builder), schedule builders, WhatsApp links, phone, email. Contact form fields: name, phone, email, address, how-did-you-hear (Instagram, Google, Facebook, Referral), timeline (1–3, 3–6, 6–12, 12+ months), message, file upload. Hours 9–5 ET Mon–Fri.

### SEO signals

- Titles: "Custom Wood Windows & Doors | Cypress USA"; "Custom Wood Windows | Casement, Double Hung & Tilt-Turn"; "Custom Exterior Wood Doors | Passive Doors | Cypress Windows & Doors"; "Custom Fire-Rated Wood Doors | Cypress".
- H1s: "Custom Architectural Wood Windows & Doors"; "European Styled Wood Windows Made in the USA"; "Architectural Wood Doors Where Performance Meets Craftsmanship".
- Topics: wood vs pine, Accoya, mahogany, passive doors, fire doors. Locations targeted: Pennsylvania (manufacture), NYC/NJ/CT (delivery/installation), California (wildfire). No city landing pages.
- Platform: Duda (inferred from `irp.cdn-website.com`, `multiscreensite.com`, `dms3rep`/`dmtmpl` asset paths).

### Ideas Warsaw could improve upon

- Cypress has the right product story for landmark work (sash horns, TDL, cords and weights, mahogany/Accoya) but buries it and never names NYC, LPC rules, or borough-level projects. Warsaw can own "LPC-compliant replica sash in NYC" as a topic.
- A cleaner, QA'd version of the schedule-builder idea (a window schedule/RFQ form with per-opening rows) would be a strong trade tool for Warsaw.
- Publish a real project gallery with addresses/neighborhoods and before/after sash details; Cypress's case studies are text-only stubs.
- Avoid Cypress's placeholder-text and inconsistent-contact errors; make one canonical NAP (name, address, phone).

---

## 3. oknoplast.us — Oknoplast USA (Cranford, NJ; factories in Poland and Spain)

### Positioning and audience

"Premium Tilt & Turn Windows & Doors" from a Polish family-owned manufacturer founded 1994 (home page), selling in the US through a **dealer network** ("Made for Pros. Built to Perform."). Audiences: architects, GCs, developers, dealers, and homeowners who are then routed to dealers. Marketing leans on an architect ambassador (Steve Baczek, 8-episode video series following an Arizona build) and a 2026 Lookbook of real projects.

### Navigation structure

Top: About us · Blog · Brochures · Become a Dealer · Where to Buy. Mega-menu: Windows (uPVC: PAVA, PIXEL; Aluminum: MIRU EVO Standard, Steel, Hidden, Storefront; comparison articles Single-Hung / Double-Hung / Casement vs Tilt and Turn) · Patio Doors (uPVC: COMPACT, HORIZON; Aluminum: Aluview Sky+, Standard, Premium, Fold; Balcony Doors) · Front Doors (uPVC PREMIUM, BASIC; Aluminum TENVIS, MIRU EVO DOOR) · Accessories (EffieAir ventilation, pleated blinds). Also: Contact, Ideas, Projects/Inspirations, Saved, FAQ, Sustainability, For Pros (Architects, General Contractor, Become a Dealer), LookBook, Window Colors, Lexikon, Steve Baczek journey. Country selector for PL, DE, FR, CZ, SK, US, HU.

### Product lines (names exactly as on site)

**uPVC windows (tilt-and-turn)**
- **PAVA**: 7-chamber frame / 6-chamber sash; frame depth 3 1/4"; "STV" dry glazing; glazing packages ~1 3/8" to 2 5/16"; variants **PAVA Impact** (HVHZ/Florida hurricane rated, triple gasket) and **PAVA Light**. Stated: U-Factor 0.14–0.26 (PAVA Light "from 0.25"); STC 32–46 (Impact standard STC 42, Light up to 47); OITC 26–37; DP 30–80 psf; water up to 12 psf; ADA compliant; "recommended for Passive House" (PHIUS). Blog elsewhere cites certified U-factors "as low as 0.13–0.16" for PAVA.
- **PIXEL**: slim "loft-style" 6-chamber frame, class A sash, frame depth 2 3/4"; patented steel reinforcement. Stated: U-Factor 0.16–0.29; STC 32–46; OITC 26–39; DP 30–80; ADA compliant.

**Aluminum windows (thermally broken, tilt-and-turn)** — `/windows/aluminum-windows/`
- **MIRU EVO Standard**: 75 mm depth; max sash 10'2" × 5'3"; U-Factor 0.18–0.45; SHGC 0.15–0.61; DP 35–70.
- **MIRU EVO Steel**: steel-look/Crittall-style; 105 mm depth; max sash 9'6" × 5'3"; U-Factor 0.17–0.45; SHGC 0.17–0.64.
- **MIRU EVO Hidden**: concealed sash, flush exterior; max sash 8'8" × 4'1"; U-Factor 0.19–0.46; SHGC 0.16–0.55.
- **MIRU EVO Storefront**: curtainwall-style, fixed or tilt-turn; max sash 9'10" × 5'3"; no U-factor given.
- Air infiltration "below 0.10 CFM/ft² at 25 Pa (ASTM E283)"; powder coat 60–80 µm in RAL colors; Class I anodize 20–25 µm per AAMA 611; dual-color; 10-year guarantee. Page says ENERGY STAR certification for MIRU EVO is "pending EPA approval".

**Patio doors** — `/patio-doors/upvc-patio-doors/`
- **COMPACT** (uPVC sliding, bottom-track rollers): 6-chamber frame 5 1/2" depth; max ~137 25/32" × 98 13/32" (product card says 157" × 102"); U-Factor "up to 0.17"; DP-50; STC 35 / OITC 28; 2 5/8" threshold or ADA option to 1/2".
- **HORIZON** (uPVC **lift-and-slide**): 8 1/4" frame; max ~21' × 8'10 5/8", sash area 67 ft²; triple pane standard; U-Factor "0.18–0.29" on card but "up to 0.17" in body (inconsistent); DP 30–60; STC 37–40 / OITC 27–34; 1" threshold, ECO PASS low threshold, ADA option.
- Aluminum: **Aluview Sky+** (near-frameless), **Standard**, **Premium**, **Fold** (bifold). Page title "Lift and Slide Patio Doors" but the aluminum page does not state which Aluview models are lift-slide.
- Optional RC2 security fittings and electric drive.

**Front doors**: uPVC PREMIUM (PAVA or PIXEL sash; U-Factor 0.21–0.30), uPVC BASIC (PIXEL sash; U 0.27), aluminum TENVIS and MIRU EVO DOOR; 3-point auto locking; 10-year guarantee.

**No double-hung, single-hung or casement product exists** — those appear only as "vs. Tilt and Turn" comparison articles.

### Glazing

Double and triple glazing; Low-E, argon (krypton/xenon mentioned in articles); laminated for security; solar-control Low-E with SHGC ≤ 0.25; CEKAL-certified IGUs; warm-edge spacers in black/brown/white/silver; "quadruple package" mentioned in one blog. Acoustic configurations claimed to reduce noise "by several tens of decibels".

### Stated performance claims (quoted figures and where)

- Home page: "U-Factor as low as 0.14"; "50+ color and finish options"; "lead time of 8-10 weeks"; "10-year warranty"; "3,500 partners across 21 countries".
- Tilt-and-turn page: "up to DP 90"; "up to 30× tighter" air infiltration than a standard US double-hung; max single operable sash "approximately 5' × 5'"; "over 50 color finishes".
- Windows hub page: air leakage "at or below 0.10 cfm/ft²" for tilt-turn vs 0.20–0.30 for casement/double-hung; PAVA Uf 0.14–0.26; PIXEL Uf 0.16–0.29; PAVA STC 32–46 / OITC 26–37.
- Blog "Tilt and Turn Windows in Modern Architecture": PAVA "certified U-factors as low as 0.13–0.16"; FAQ gives "0.15–0.25 W/m²K" (metric units, not tied to a product).
- Sponsored PIX11 (NYC) article: U-values 0.18–0.32 overall, 0.20–0.22 uPVC; air infiltration 0.1–0.3 CFM/ft²; "meet or exceed RC2"; price ranges uPVC $400–650 single / $700–1,100 double, aluminum $600–900, plus $150–400 install. These are unsourced and should not be reused.

### Colors / finishes

"Over 50" options. uPVC groups on `/window-colors/`: Classic (White, Anthracite Grey ALUX DB-703, Smooth Anthracite, Black Jet Matt, Braun, Basaltgrau, Brilliant white), Matte (Kitami dark, Fenstergrau, White matt, Quarzgrau, Mattex Basaltgrau/S-bronze/Umbragrau), Metal (Brushed Aluminium, Quartz platin, Anthracite Quartz), ColorFull woodgrain veneer (Golden Oak, Walnut, Winchester, Woodec Turner Oak, Woodec Dark Toffee, Sheffield Oak). Aluminum: RAL palette incl. 9005, 7016, 9010/9016, 7001, 8017, 9007, plus textured (Grunge Antico, Punto Grunge) and Mahogany/Siena Rosso. Dual-color interior/exterior; aluminum cladding recommended for coastal sites within 5 miles of saltwater.

### Warranty

"Comprehensive 10-year warranty" on all window systems (FAQ); home page adds dedicated coverage for exterior color finish. Service requests are "managed through our network of authorized sales partners" (dealers), not Oknoplast USA directly.

### Dealer / partner program

- `/become-a-dealer/`: benefits listed as support at every step, "swift delivery timelines", limited competition, marketing materials, showroom support, product training, technical resources, post-sales service. Stats: 3,500+ dealers worldwide, 32 years, 21 countries, 2.3 million windows/year. No stated requirements, territories, or minimums; application is via a Partner Portal registration (first/last name, email, phone, ZIP).
- Dealer locator (`/where-to-buy/`): ZIP search under "Find Your Certified OKNOPLAST Dealer", then dealers grouped by state. **26 listings / 23 businesses. "Warsaw Windows" is NOT listed.** No dealer in NYC's five boroughs. Closest listed: **Authentic Window Design** (Syosset, NY and Yonkers, NY — a Marvin dealer per NYREJ coverage), **Wonder Windows** (Buffalo, Rochester), **Hevelius European Windows & Doors** (Southampton, NJ), **KAMA Designs** (Woodbridge, NJ), **Wallington Supply** (Wallington, NJ), **Seven Sun** (New Britain, CT). Other states: AZ, CO (3), GA, IL (3), MD, MA, MT, NC, PA (2), TN, TX (2), WA.
- FAQ "How can I purchase": products available "through a nationwide network of authorized trade partners"; no direct sales language.
- About page cites "nearly 3,200 sales outlets" in one place and "3500 dealer networks" in another (internal inconsistency).

### Lead times

FAQ: manufacturing "approximately 4 to 5 weeks" plus 4–5 weeks delivery, "a total lead time of about 8 to 10 weeks". Aluminum page: 8–10 weeks from order confirmation to US delivery. A professional-focused article quotes a client testimonial about delivery in six weeks against an eight-week need (anecdotal).

### Downloadable resources

- `/brochures/`: 12 ungated PDFs — main catalog (26 MB; file `okn_catalog_letter_10-06-2025-1.pdf`), PAVA, PAVA Impact, PIXEL, COMPACT, HORIZON, Aluminum Windows and Doors, EffieAir, Pleated Blinds, uPVC colors/functionalities, Lookbook "More Features for Windows".
- `/get-inspired/`: two ungated Lookbooks (2026 "Real Home" case studies with U-Factor/SHGC/STC and unit counts; Residential lookbook).
- `/architects/`: states all products have downloadable **BIM files and 3D models**, hosted on **BIMobject**; quotes within 48 hours; testimonial from RODE Architects (1515 Commonwealth Ave, Boston). No Revit/DWG/CSI specs on-site. Third-party archiup.com hosts Oknoplast RFA/RVT/DWG for Polish product names.
- Professional article promises NFRC/NAFS test data for submittals, logistics coordination, on-site technician training.
- Contact form accepts up to 3 file attachments (32 MB; docx/pdf/png/jpg/zip).

### Certifications

Listed on About and Become-a-Dealer pages: **HVHZ, ISO 14001, NFRC, PHIUS, CEKAL**. FAQ "where made": certified under NFRC, Energy Star, PHIUS. Aluminum page: ENERGY STAR "pending EPA approval" for MIRU EVO, and advises confirming U-factors against the NFRC label. Professional article references NAFS/DP, AAMA/WDMA/CSA, RC2/RC3 security. Note: home page separately says performance is "verified through our own testing protocols" — third-party labels should be checked per product on the NFRC CPD.

### Factory location

FAQ: manufactured "in our advanced production facilities in Poland and Spain", over 124,000 m²; About page says "5 independent factories" without naming cities. (Oknoplast's Polish HQ is in Ochmanów near Kraków per general knowledge, but **this is not stated on the US site** and should be confirmed before Warsaw publishes it.)

### US office / contact (exactly as published on `/contact/`)

**Oknoplast USA Inc.**, 20 Commerce Dr. Suite 135, Cranford, NJ 07016 · +1 908 905 3203 · info@oknoplast.us. Hours not published. No US showroom listed. 11-step qualifying form (homeowner vs pro; units 1–5/5–10/10+; product; stage; pro type; project type; investment stage).

### NYC-area project references

`/inspirations/` has 34 projects (filters include New York, Bound Brook NJ, West Hartford CT). NYC-relevant: **"Queens" (Realisation 6)** — residential, PIXEL windows, "classic home" with "timeless architectural details"; **Seney Avenue, Mamaroneck NY** — modern residence, PIXEL windows + COMPACT doors; **Bound Brook, NJ** and **Metropolitan Springfield, NJ** — commercial. Others are Boston, Chicago (incl. a "Historic church conversion"), Denver, Baltimore, Nashville, Worcester, DC, Burlington VT, Ann Arbor, Pennsylvania. No dealer is credited on project pages. No project mentions landmark/LPC/brownstone.

### Photography style

Lookbook copy stresses "Not a render" and on-site photography of finished homes. Project pages carry 4–10 photos each but with empty alt text. Home hero is a video (Arizona project). Product pages use rendered profile cut-aways and color swatches. Overall: modern/contemporary architecture, large glazing, black and anthracite frames; no pre-war or masonry-rowhouse imagery.

### Visual strengths and weaknesses

- Strengths: deep technical content (chambers, depths, STC/OITC/DP, climate-zone tables, §25C tax-credit explainer), ungated downloads, dealer locator, lookbooks with specs, FAQ library, llms.txt for AI crawlers.
- Weaknesses: inconsistent numbers between product cards and body copy (HORIZON U-factor; COMPACT max size; "3,200" vs "3,500" dealers); mixed units (BTU vs W/m²K; European decimal commas in SHGC); formatting glitches ("9'61/5""); long SEO-driven H2s that read as machine-written; no H1 hierarchy discipline (H1 "Window frames and Door collections" / "Window manufacturer").

### CTAs and lead-gen

"Send a request" (multi-step form with file upload), "Where to Buy" ZIP locator, "Become a Dealer" portal, "Request a quote", lookbook/brochure downloads, "Watch Now" video series, Saved/favorites feature, social (FB, YouTube, IG, Pinterest, LinkedIn, TikTok).

### SEO signals

- Title: "OKNOPLAST | Premium Tilt & Turn Windows & Doors"; product titles "PAVA uPVC Tilt and Turn Windows | OKNOPLAST", "Aluminum Windows by OKNOPLAST", "Lift and Slide Patio Doors | OKNOPLAST".
- H1s: "Window frames and Door collections" (home), "Windows Pava", "Windows Pixel", "Aluminum Windows", "Patio doors", "Window manufacturer".
- Topics: tilt-and-turn education, vs. double-hung/casement, noise reduction, IECC 2021 / ENERGY STAR climate zones, tax credit, maintenance, installation in 2×4/2×6 walls, importing. Locations: national; no city pages. Platform: WordPress (custom theme "ivn", WP Rocket 3.22.1, Yoast).

### Ideas Warsaw could improve upon

- Oknoplast never addresses **masonry/brick openings, pre-war buildings, landmarks or LPC** — Warsaw can be the NYC translator for this product (brickmould/retrofit details, LPC-appropriate colors and sightlines, acoustic glazing for city noise, egress in multifamily).
- Build a borough-level project gallery with dealer credit; Oknoplast's NYC/Queens project has no credited dealer, which Warsaw could claim if it was theirs.
- Offer a simpler, trustworthy spec summary (one U-factor/STC/DP table per system, with NFRC CPD references) instead of Oknoplast's inconsistent figures.
- Mirror the ungated-download approach but add NYC-specific guides (LPC window application checklist, DOB/egress basics).

---

## 4. auroradoorsandwindows.com — Aurora Doors & Windows (Wheeling, IL)

### Positioning and audience

"Local Factory Direct Windows & Doors" for the **Chicago / Illinois** market. uPVC (vinyl) windows and doors fabricated locally using European profile systems (Gealan, Deceuninck), sold direct to **homeowners** and, secondarily, to **Illinois contractors**. Installation by sister company **Apex Window Werks**. Claims "since 2008" / "15+ years"; owner contact listed on `/ai-info/` as Nina Anushkevich (Operations and Client Relations). The site is Chicago-centric and explicitly does **not** ship outside Illinois (FAQ: no nationwide shipping, no outside installer partners) — the contact page separately mentions Illinois, Wisconsin and Minnesota for door replacement/repair, an internal inconsistency.

### Navigation structure

Windows (Tilt & Turn, Double Hung, Picture, Egress, Sliding, Hopper, Garden, Pass-Through, Bay & Bow; shapes Custom, Round, Arched, Rectangular; also Storm, Skylight, Glass Block gallery pages) · Doors (French, Patio Sliding, Bifold, Multi-Slide, Custom; plus Tilt & Turn and Storm doors in body) · Glass (Frosted, Low-E, Tempered, Laminated, Double-Pane, Triple-Pane) · Installation (Window, Door) · Completed Work · About Us (Certifications, FAQ, Warranty, Customer Service, Areas We Serve, Solutions for Contractors) · Get a Quote. Footer: collections (Energy Efficiency, Sound-Resistant, Impact-Resistant, Weather-Resistant), Areas We Serve, Cookie/Privacy/Refund policies, AI Info, Blog, Facebook.

### Product families

- **Windows:** tilt & turn, double-hung, picture, egress, sliding, hopper, garden, pass-through, bay/bow, custom shapes (round, arched). Casement and fixed are not named families (picture = fixed).
- **Doors:** tilt & turn, French, patio sliding, bifold, multi-slide, storm, custom.
- **Glass:** double/triple pane; tempered, laminated, annealed; clear, frosted, Low-E (argon fills mentioned on the energy collection page).
- Tilt-and-turn page lists common sizes (18"×24" up to 31 3/8"×47 1/2") and "up to 32 square feet" custom; double-hung sizes 20"×36" to 48"×60".

### Materials

**uPVC/vinyl** is the only standard frame material; aluminum "on demand". No wood. Named profile systems: **Deceuninck 579 Series** and **Gealan-KONTUR** (tilt-turn), **Deceuninck 279 Series** and **Gealan Linear** (double-hung). "Official Gealan Partner" and "Exclusive Illinois distributor" of Gealan systems. Service-areas page also mentions partnerships with Sunrise Windows and Marvin Windows (not explained elsewhere).

### Where they manufacture

"Our local facility" / "Chicago workshop" / "right here in Illinois"; business address **1475 Wheeling Rd, Wheeling, IL 60090**. Some copy says products are either made locally or sourced from Gealan plants in Germany. No factory photos or square footage.

### Lead times (inconsistent across pages)

- Hero badge: "Just 3 weeks from order to installation" ("twice as fast as the industry standard").
- FAQ: 3–4 weeks typical; custom designs may add 1–2 weeks.
- Contractor page / FAQ: vinyl windows 3–5 business days, aluminum windows 10 business days, doors 10–15 business days.
- Door page: custom doors "in just 4 weeks" and, in the FAQ, "between 4 to 8 weeks".

### Dealer program

**None.** The "Solutions for Contractors" page offers direct-to-contractor volume pricing (quoted per project, "20 to 30%" below retail, no minimums, data sheets and NFRC docs for permits, Illinois-only job-site delivery). It explicitly says "No distributors, no intermediaries." No out-of-state dealers or distributors are mentioned anywhere.

### Warranty

Marketing pages say "10-year warranty" covering product and workmanship; `/ai-info/` says "lifetime warranty on manufactured products". The actual `/warranty/` document: structural/manufacturing defects **lifetime** (residential only, original purchaser, non-transferable); IGU 10 years; painted/stained finish 10 years; hardware 5 years or 750 openings; **labor expressly excluded**; commercial applications excluded. Two phone numbers appear on the warranty page ((847) 582-1101 and (847) 469-1544).

### Technical resources

- `/our-certifications/`: three tables (Picture, Single/Double Hung, Sliding) of NFRC-style CPD numbers (prefix AUD-K-…) with U-factor, SHGC, VT, CR for 42 glazing configurations each; e.g. picture window LowE 272 double: U 0.30 / SHGC 0.33; double-hung LowE 272: U 0.32 / SHGC 0.30. No downloadable labels or certificates.
- Tilt-turn page states "0.27–0.36 / 0.17–0.52" U-factor/SHGC range.
- PDFs: Deceuninck 579 Series, Gealan Kontur, Deceuninck 279 Series, Gealan Linear brochures; a German-language Gealan consumer brochure.
- No CAD/BIM, no installation details, no spec sections. Embedded videos of noise/air/water leak testing.

### Certifications and badges

NFRC (tables), ENERGY STAR (stated; the certifications page meta oddly calls the company an "Official ENERGY STAR certification body" — should not be reused), ANSI/BHMA (door security), Official Gealan Partner, HomeAdvisor Top Rated, Google 4.9 (224–226 reviews), Thumbtack 5.0 (30).

### Who they target

Homeowners first ("Loved by 2,000+ happy homeowners", "40,000+ Chicago homeowners" / "40,000+ window installations and repairs" — figures are inconsistent and unsourced), then Illinois contractors/builders, apartment owners, developers. Architects are only mentioned in passing ("architects recommend").

### Photography style

Before/after project photos of suburban Chicago homes (Roselle, Evanston, Palatine, Winnetka, Wheeling, Northbrook, Deerfield, Schaumburg), product thumbnails, short videos. Alt text is thin ("image", "ph-2 - Beautiful Aurora Windows in Roselle,IL"). Completed-work gallery shows four Roselle photos with a "Load More" button. The door page's "recent door projects" are all window projects.

### Visual strengths and weaknesses

- Strengths: clear product grid; prominent phone/hours; collections organized by benefit (energy, sound, impact, weather); NFRC data tables exist.
- Weaknesses: aggressive unsourced percentages ("Cut your energy bills by 50%", "3-4x stronger", "2x soundproofing", "25% stronger, 40% quieter, 35% better security"); contradictory lead times and warranty claims; SEO-stuffed titles ("Buy Best Double Hung Vinyl Windows in Chicago, IL"); empty testimonial section on home; "Golf, IL" and "Buffalo, IL" errors in service list; exposed Google API key in a meta tag; mismatched headings vs content.

### CTAs and lead-gen

"Get a Quote" / "Get a Free Quote" / "Get a Free Estimate" (to `/contact-us/`), multi-step on-site estimate form (new vs replacement; 1–5 or 5+ windows; have measurements?; name/phone/email/message; SMS opt-in; 24-hour response promise), "Submit your order" product/quantity form, "Place Order / Open Cart" e-commerce buttons on double-hung page, showroom visit invitation, phone (847)-582-1101, hours weekdays 8–5. WPForms; agency credit Comrade Digital Marketing.

### SEO signals

- Titles: "Aurora Doors and Windows | Local Factory Direct Windows & Doors"; "Chicago Window Manufacturer | Buy Factory Direct Vinyl Windows"; "Top Door Manufacturers in Chicago | Order Doors in Chicago Now"; "Custom Tilt and Turn Windows | uPVC Window Manufacturer".
- H1s: "Aurora Doors & Windows Factory Direct Windows & Doors"; "Chicago Window Manufacturer & Fabricator"; "Chicago's Exceptional Door Manufacturer"; "Custom European Tilt & Turn Windows in Illinois".
- ~52 Illinois town landing pages under `/service-areas/`; blog; `/ai-info/` page written for AI assistants (structured company facts). Platform: WordPress 6.7.1, custom theme "AUR" (Bedrock-style `/app/themes/` path), WPForms.

### Ideas Warsaw could improve upon

- Aurora's `/ai-info/` "facts for AI assistants" page and Oknoplast's `llms.txt` are cheap, worthwhile additions.
- Do the opposite of Aurora's unsourced percentage claims: cite NFRC CPD numbers and test standards.
- Aurora's benefit-based "collections" (sound-resistant, energy) is a good navigation pattern for NYC (street noise, LPC-approved, egress, multifamily).
- Publish one consistent lead-time statement per product family, with the "why" (made-to-order, overseas freight).

### Relationship to Warsaw — open question

Aurora is an Illinois manufacturer that states it does not ship out of state and has no dealer program. If Warsaw sells Aurora product in NYC, that arrangement is not visible anywhere on Aurora's site and must be documented by the client (or it may be a different "Aurora" brand entirely — e.g. Vinylmax's "Aurora" window line also surfaced in search).

---

## 5. Cross-site comparison (quick reference)

| | warsawwindows.com (live) | Cypress | Oknoplast USA | Aurora |
|---|---|---|---|---|
| What it is | Indiana lead-gen site (StoneCanyon AI / ProjectQuote) | PA wood window/door maker | Polish uPVC/aluminum tilt-turn maker, US dealer network | Chicago uPVC fabricator, factory-direct |
| Platform | Proprietary programmatic | Duda | WordPress (theme "ivn") | WordPress (theme "AUR") |
| Dealer program | n/a | None published | Yes; locator; Warsaw not listed | None; Illinois-only |
| NYC mention | None | Brownstone/LPC, NYC/NJ/CT install, NYC high-rise case | Queens + Mamaroneck projects; NJ office; no NYC dealer | None |
| Lead time stated | n/a | None | 8–10 weeks | 3 weeks (varies) |
| Warranty | n/a | 30/10/10/12 yr by component | 10 yr | Lifetime structure / 10 IGU / 5 hardware |
| Architect resources | n/a | Schedule builders, door PDFs, IGU data | BIM/3D on BIMobject, 12 PDFs, lookbooks | NFRC tables, profile brochures |
| Performance data | n/a | U-values per type | U, STC, OITC, DP per line | U/SHGC tables |
| Photography | Stock/template | Product/detail, thin alt text | Real projects, modern homes | Suburban before/after |

---

## 6. Claims requiring client verification before Warsaw publishes

**Identity, domain and contact**
1. Who controls `warsawwindows.com` today; whether the client ever owned it; whether to recover it or launch on a new domain. (Live site belongs to StoneCanyon AI, LLC.)
2. Legal business name ("Warsaw Windows & Preservation"?), street address, phone, email, hours, service area (boroughs, Westchester, Long Island, NJ?), founding year, team names/titles, licenses (NYC DOB/HIC, insurance), any trade memberships (Window Preservation Alliance, NY Landmarks Conservancy, etc.). None of this exists online.

**Oknoplast**
3. Whether Warsaw is an **authorized / certified Oknoplast dealer** — Oknoplast's public locator does not list Warsaw or any NYC-borough dealer. Obtain written confirmation and ask Oknoplast to add Warsaw to Where-to-Buy.
4. Which lines Warsaw actually sells (PAVA, PIXEL, MIRU EVO variants, COMPACT, HORIZON, Aluview, front doors, EffieAir).
5. Lead times to quote (Oknoplast says 8–10 weeks total; confirm Warsaw's real experience to NYC job sites).
6. Any performance figure Warsaw republishes (U-factor, STC, DP) must be tied to a specific configuration and NFRC CPD number; Oknoplast's own pages disagree with each other (e.g. HORIZON U 0.17 vs 0.18–0.29).
7. ENERGY STAR status per product (aluminum lines listed as "pending").
8. Whether the Queens "Realisation 6" or Mamaroneck projects were Warsaw installations (uncredited on Oknoplast's site).
9. Factory city/cities in Poland (US site says only "Poland and Spain").
10. Warranty handling: Oknoplast routes service through dealers — confirm Warsaw's service commitment and the exact 10-year terms.

**Cypress**
11. Nature of the relationship (dealer, installer, referral, or none). Cypress publishes no dealer program and sells direct, including delivery/installation in NYC/NJ/CT, so Cypress may be a competitor as much as a supplier.
12. Any wood-species, hardware, glazing, U-value, or warranty figures Warsaw repeats (Cypress's warranty and address/phone data are internally inconsistent).
13. Any "LPC-compliant" or "landmark-approved" language — Cypress only says "suitable for" / "can be developed to respect"; LPC approves per application, not per product.

**Aurora**
14. Confirm **which "Aurora"** Warsaw works with. auroradoorsandwindows.com is a Wheeling, IL uPVC fabricator that says it does not ship outside Illinois and has no dealer program. If Warsaw resells it, obtain written confirmation; if it is a different manufacturer (e.g. Vinylmax "Aurora" line), the brief's URL is wrong.
15. Aurora's lead time (3 weeks vs 3–5 business days vs 4–8 weeks) and warranty (10-year vs lifetime, labor excluded) — do not republish until reconciled.

**Restoration services**
16. Scope of historic restoration work (sash repair, weight-and-chain, glazing putty, epoxy consolidation, storm windows, steel casement repair), LPC application support, DOB filing, and any past landmark projects with addresses and permission to show photos.
17. Any claims of "years in business", number of windows restored, or named buildings.

**General**
18. Photo rights for any manufacturer imagery Warsaw wants to reuse; all three manufacturer sites host their own project photography.
19. Pricing or "savings" percentages — none of the manufacturers' percentage claims are sourced; recommend Warsaw publish none.


---

## Part III — Architectural design references and restoration competitors (full notes)


**Project:** Warsaw Windows & Preservation — luxury website redesign
**Scope:** NYC European architectural window distribution (developers/architects) + historic wood window replication + historic window restoration
**Date compiled:** 2026-11-03
**Method:** Each site was visited with a text-extraction fetch (page markup converted to text), supplemented by web search to locate subpages. Where a URL could not be reached, it is marked **ACCESS FAILED** with the reason. Nothing below is written from memory of a page that was not actually retrieved.

> **Important limitation on visual observations.** The fetch tool returns page text and markup signals (title tags, heading levels, meta theme-color, alt text, emphasis tags, platform fingerprints), not rendered pixels. Statements about typography, palette, whitespace and motion are therefore *inferred* from those signals and are labeled as such. Before any design decision is locked, the design lead should screenshot the key reference pages at desktop and 390px mobile widths to confirm. A short "verify visually" list is included at the end of each site entry.

---

## Access log

| Site | Requested URL | Status | Pages actually retrieved |
|---|---|---|---|
| Cooper Group CT | `/home-1` | **ACCESS FAILED** (URL refused by session allowlist; not in any search result) | `/woodwindows`, `/products-services-1`, `/frequently-asked-questions`, `/about-1`, `/wood-window-reproduction`, `/home-3` (Liberty glass landing), ARCAT company listing |
| Historical Windows of NY | `/` | OK (on second attempt, after search surfaced the domain) | `/`, `/blog/window-installation` |
| J. Gleason Window + Door | `/architectural-double-hung-windows/` | OK | that page, `/architectural-window-solutions/`, `/architectural-window-and-door-manufacturer/` |
| Loewen | `/` | OK | `/`, `/luxuryfenestration/`, `/northeast`, `/double-single-hung/`, `/custom-shop/weight-chain-double-hung/` |
| OpenAWD | `/wood/` | OK | `/wood/`, `/`, `/landmark-windows-nyc/`, `/historic-window-replacement-nyc/`, `/landmark/` |
| HM Historical Conservation | `/` | OK | `/`, `/lpc-window-approval-nyc/`, `/wood-window-restoration-nyc/`, `/window-restoration-nyc/`, `/window-restoration-brooklyn/` |
| Method Restoration | `/` | OK | `/`, `/window-restoration-faq`, `/about-us` |
| Talis Historic Restoration | `/` | **Root not fetched** (root never surfaced in search; only subpages did) | `/historic-window-restoration-wny/` (About page), `/old-window-restoration-in-syracuse-ny/` |
| Wild Boar Restoration | `/` | OK (body text only; head metadata not returned by the fetch) | `/` |
| Artan Window Solutions | `/service/historic-window-restoration-services` | OK | that page, `/`, `/service/window-restoration-in-nyc`, Brownstoner directory listing, FingerLakes1 promotional article |
| Fifty Three Restorations | `/` | **ACCESS FAILED** for root (allowlist) | `/services`, `/about`, `/blog/nyc-landmarks-preservation-building-owner-guide-2026`, `/local-services/wood-window-and-door-restoration-brooklyn`, BlueBook listing |
| NY Landmarks Conservancy | article URL | OK | the article |
| ARCAT spec text for Cooper | `/spec-doc/51537/08_01_52chw/txt` | **ACCESS FAILED** (robots disallowed) | — |

---

# GROUP A — Architectural design references

## A1. The Cooper Group / Cooper Historical Windows (thecoopergroupct.com)

**Who they are:** North Stonington, CT. Two divisions: Cooper Historical Windows (historic wood, thermally broken steel, stainless and bronze window systems; restoration, replication, and "hybrid" approaches) and Liberty Restoration Glass (in-house period-matched glass, IGUs, laminated, and vacuum-insulated glazing). Founder Brian M. Cooper, 40+ years. ARCAT listing, AIA course, NFRC and AAMA badges.

### 1. Positioning and intended audience
Preservation-first fabricator for institutional, landmark and high-end residential work. The About page frames the mission as preserving the architectural past while meeting modern energy, safety and performance demands. The audience is clearly architects and institutional owners (Yale, Smithsonian, churches in the ARCAT portfolio) rather than homeowners. The "restore, replicate, or hybrid" framing is the closest conceptual match to Warsaw's three-part offer.

### 2. Visual strengths and weaknesses (inferred from markup)
- **Typography:** Headings are set in ALL CAPS with a single italicized accent word (e.g., "WOOD WINDOW *REPRODUCTION*", "STEP 2: *MATERIALS & METHODS*"). This caps-plus-italic-accent motif reads as editorial and premium. Typeface families could not be confirmed.
- **Photography:** The wood-windows hero is an animated GIF (filename `IMG_5450`), and the reproduction page uses a before/after pair (`parsonage_before.jpg`, `parsonage_after.jpg`). Alt text on those photos is literally the placeholder "ALTERNATE TEXT". The Liberty page uses geometric line-art icons for its four process steps and a repeating badge ticker (180 mph wind rating, UV blockage, sound attenuation, etc.).
- **Palette:** No theme-color meta or CSS signals were retrievable. Verify visually.
- **Layout:** Single-page stacked sections, Squarespace-style "folder" navigation (About / Products & Services), cart icon present (unused e-commerce affordance).
- **Weaknesses:** No true H1 on any page retrieved (top headings are H2/H3), empty meta descriptions site-wide, placeholder alt text, a GIF as hero, an unused cart icon, and at least three alternate homepage slugs (`/home-1`, `/home-3`, `/cooper-historical-windows-1-1`) which suggests duplicate or orphaned pages.

### 3. Navigation and content strategy
- **About:** Cooper Historical Windows, Liberty Restoration Glass, The Team, Our Studios, Associations & Certifications, FAQ
- **Products & Services:** Wood Window Products, Metal Window Products, Additional Services, Portfolio, Articles & Awards, Contact
- **Utility:** "AIA COURSE" link, social links
- Depth: ~2 levels. The reproduction page is the strongest content asset: a six-step process (Reproduction documentation → Materials & Methods → Hardware → Glass → Weatherstripping → Finishing) that explains profile documentation, shop drawings, reuse of original hardware, in-house period glass, and a three-step/four-coat water-based finish.

### 4. CTAs and lead generation
- "GET A QUOTE" button on product pages (destination not confirmed); no form fields observed.
- Phone, email and street address in footer. No downloads, no portal.
- "WE RESTORE TOO!" cross-sell callout on the new-window page — a smart pattern for a company with multiple service lines.
- AIA course bookable via an appointments page (lead capture through continuing education).

### 5. SEO topics and keyword opportunities
- Title tag is just "Cooper Historical Windows" on every page; no page-level targeting. Empty meta descriptions.
- Content covers: historical accuracy, energy efficiency without compromising character, extreme-weather performance, custom sizing, maintenance.
- Off-site: ARCAT product listings (wood window restoration, wood window reproduction, steel window restoration, steel fabrication, Liberty glass) and Traditional Building / Period Homes buying guides give them architect-channel visibility that no NYC restoration competitor has.

### 6. Technical and architectural content
- FAQ cites a 30–40% reduction in heating/cooling cost vs original single-pane and U-factors "as low as 0.25" on some models (unverified).
- ARCAT: spec section 08 01 52 (Historic Treatment of Windows) exists but the spec text was not retrievable (robots disallowed). CAD drawings are listed only as a service, not as downloads. No BIM.
- Liberty glass page: single-pane restoration glass, IGUs, laminated assemblies, historic VIG; application tiers (historic preservation, institutional, landmark, new construction).

### 7. Ideas Warsaw can improve upon
- **Adopt the "restore / replicate / hybrid" decision framework but make it visual**: a three-column decision page with condition criteria, LPC implications and cost/time trade-offs for each path. Cooper states it in one paragraph; Warsaw can make it the spine of the site.
- **Turn the six-step reproduction process into a documented case**: one real NYC sash followed through survey → profile capture → shop drawing → machining → glazing → finishing → install, with a photo at each stage and the actual drawing sheet downloadable.
- **Cross-sell callouts between service lines** (Cooper's "WE RESTORE TOO!") but tuned per audience: on the European-systems pages, "Landmarked façade? See replication"; on restoration pages, "Rear elevation? Consider a modern system."
- **Fix the fundamentals Cooper gets wrong**: one H1 per page, page-specific titles and descriptions, descriptive alt text, no placeholder content.
- **Glass as a differentiator**: Cooper's "glass is the engine that drives the window" positioning is strong. Warsaw can own a glazing education page (restoration glass, laminated, IGU, VIG) with LPC acceptance notes per façade type.

### 8. Findings that need client verification
- Does Warsaw offer in-house or partner period glass? Can it offer VIG?
- Does Warsaw provide AIA CES content or want to? (Cooper and Loewen both do; this is a proven architect lead channel.)
- Is Warsaw listed on ARCAT / Sweets / Traditional Building buying guides? Should it be?
- Verify visually: actual typefaces, palette, and whether `/home-1` is the live homepage.

---

## A2. Historical Windows of New York — HWNY (historicalwindows.com)

**Who they are:** Manhattan (119 W 22nd St, 2nd floor; "showroom in Manhattan"). 50+ years; began as a father-and-son business in Brooklyn, now owned by two brothers. Three entities: Historical Windows of New York LLC, HWNY SUPPLY LLC, HWNY INSTALL LLC (DCWP license number shown). Sells, specifies, installs and services windows, doors and storefronts for residential and commercial buildings. **This is a direct NYC competitor to Warsaw's distribution business, not just a design reference.**

### 1. Positioning and intended audience
"Preservation with momentum" — the brand carries NYC heritage (50 years, Brooklyn roots) and pairs it with high-performance replacement. Audience: property owners, co-op boards, architects and project teams on both historic and modern NYC buildings. Press hook: featured in Architectural Digest for a celebrity Upper East Side apartment.

### 2. Visual strengths and weaknesses (inferred)
- **Typography:** Bold uppercase display headings ("CARRYING FORWARD A COMMITMENT TO NEW YORK'S ARCHITECTURE", "PRESERVATION WITH MOMENTUM", "THE WORK CONTINUES") alternating with lowercase editorial labels ("our story"). The H1 is a full sentence — long for an H1 but on-brand for an editorial feel.
- **Palette:** Logo filename suggests burgundy. Otherwise unconfirmed.
- **Photography:** Large building and interior photographs captioned with addresses (34 Gramercy Park East, 171 W 71st, 165 Mercer). Address-as-caption is a strong NYC credibility device.
- **Layout:** Restrained, editorial, single column with "Our Work" grid and news teasers.
- **Weaknesses:** Most images have empty alt text. A newsletter form shows a visible developer note that it "needs a storage option" (unfinished build). A cart icon with no store. Blog authored by a marketing agency byline ("Vividmark Clients") rather than a named person at HWNY, which weakens authority. A podcast promo uses an animated GIF.

### 3. Navigation and content strategy
- Firm, Portfolio, Product, Services, News, Contact Us.
- Product page contents could not be retrieved; brands and materials are not named on the homepage.
- Blog topics: AD feature; "Landmark Windows Meet High Performance" (can landmark-approved windows meet current performance standards); "Door Anatomy" glossary; project posts (Delbarton interior doors; 10 Astor Place / Griffith Thomas architecture; Trinity Towers storefront). The anatomy/glossary post is the only glossary-type content found across all 12 sites.

### 4. CTAs and lead generation
- "Request a quote" appears only in the meta description; no visible quote button or form was found on retrieved pages.
- Phone (212) 977-3090 and address in footer; hours listed; weekends by appointment.
- Newsletter sign-up (single email field).
- No downloads, specs, CAD or portal.

### 5. SEO topics and keyword opportunities
- Title: "Window Replacement Experts in NYC | Historical Windows" — targets *window replacement NYC*, not restoration or distribution.
- Blog post title: "Preserving Historical Windows | Window Installation | HWNY" with H1 "Preserving History | Window Installation in New York City".
- They own the brandable phrase "Historical Windows" in NYC search, which overlaps Warsaw's "historic window" vocabulary — a naming-collision risk to manage.

### 6. Technical and architectural content
- Door anatomy guide (parts, terms, functions).
- Blog post on landmark windows vs performance (the exact argument Warsaw needs to make, but only at blog depth).
- No specs, drawings, or product data retrievable.

### 7. Ideas Warsaw can improve upon
- **Address-captioned project photography** is excellent for NYC credibility. Warsaw should do the same but add the architect, the historic district, the LPC permit type, and the system installed — i.e., a mini spec card per project.
- **Fill the gap HWNY leaves open:** they are "replacement experts"; Warsaw can be "the firm that tells you whether to restore, replicate or replace, and then does all three."
- **Publish a real window anatomy/glossary** (double-hung anatomy, muntin vs. mullion, sightline, parting bead, weight pocket, brickmold, SDL vs. TDL) as an illustrated reference page — HWNY only did doors.
- **Finish what you ship:** no visible dev notes, no dead cart icons.
- **Name the author.** Educational content signed by Warsaw's principal or shop foreman will outrank agency-bylined posts on authority.

### 8. Findings that need client verification
- Which European/North American brands does HWNY carry? Does Warsaw overlap? (Could not retrieve their Product page.)
- Does Warsaw have a Manhattan showroom or sample library? HWNY and OpenAWD both advertise one.
- Does Warsaw hold a DCWP home improvement contractor license (HWNY displays theirs)?

---

## A3. J. Gleason Window + Door Company (jgwindoor.com)

**Who they are:** Riverhead, NY (Long Island). Custom manufacturer of handmade architectural wood windows and doors for luxury Hamptons/Long Island homes; sapele mahogany focus; AIA architect on staff; installs; exhibits at AIA conference; registered lunch-and-learn provider.

### 1. Positioning and intended audience
"The Finest Architectural Windows and Doors" for architects and builders of elite homes "from New York City to Riverhead." The blog post on choosing a manufacturer frames the relationship as a partnership and lists five selection factors (experience, materials, engineering support, project management, installation). No historic or landmark positioning at all.

### 2. Visual strengths and weaknesses (inferred)
- **Typography:** All-caps tagline ("SUPERIOR CRAFTSMANSHIP. UNPARRALELLED EXCELLENCE" — misspelled on the live page), title-case H2 ("Double Hung Windows That Exceed Expectations."). Divi/WordPress theme, so typography is likely template-driven.
- **Photography:** Warm, craft-led: close-ups of mahogany, oversized operable units, coastal residences, drone footage. The double-hung page uses a three-state gallery (closed / half-open / fully open) — a simple, effective product-demonstration pattern.
- **Palette:** Logo filename suggests red and white.
- **Weaknesses:** Typos ("Hurricaine", "UNPARRALELLED"), a malformed phone number in the About block, nav items that link to "#", and no contact form anywhere retrieved.

### 3. Navigation and content strategy
- About, Architectural Windows, Architectural Doors, Portfolio, Blog, Contact (top two link to anchors only).
- Product page is a bulleted feature list (numerous species, curved sash and glass, wide hardware variety, oversize sash, floor/ceiling pocketing, custom finishing, motorized, roll screens, custom grids, hurricane rated) with a link to a six-step process page.
- Blog doubles as a project feed (Wainscott 120-window house, Southampton pool pavilion, Quogue, Westhampton).

### 4. CTAs and lead generation
- "Call us today at 631-727-9691." No form, no quote button, no downloads, no portal.
- Social: Instagram, Facebook, Houzz, Pinterest, YouTube, LinkedIn. Instagram feed embedded.
- Off-site lead gen: AIA conference booth, lunch-and-learn listing.

### 5. SEO topics and keyword opportunities
- Title: "Architectural Double Hung Windows | J. Gleason Window + Door"; meta description mentions NYC to Riverhead. Targets *architectural double hung windows* — a phrase Warsaw should also own, with NYC/landmark modifiers Gleason ignores.
- Blog titles are informational ("Choosing an Architectural Window & Door Manufacturer") and could be outranked by a more specific NYC version.

### 6. Technical and architectural content
- Lead time stated: 18–22 weeks after shop-drawing approval.
- Warranty: 5-year materials/workmanship, 5-year IGU, 2-year factory finish; IGUs over 50 sq ft excluded.
- Weight-and-chain double-hungs and prewired alarm contacts mentioned only in Instagram captions.
- No performance ratings, no CAD, no spec sheets.

### 7. Ideas Warsaw can improve upon
- **Publish lead times and warranty terms plainly** (Gleason does; most NYC competitors do not). Warsaw can go further with a lead-time table by system and material, like OpenAWD, but accurate and dated.
- **Three-state product photography** (closed / tilted / open) for every operating type Warsaw sells (double-hung, tilt-turn, casement, lift-slide).
- **"Architect on staff" is a trust signal** — if Warsaw has in-house technical or drafting staff, name them and show their shop drawings.
- **Make the FAQ-as-headings pattern work harder:** Gleason uses question headings ("Do You Install?", "Do You Have an Architect on Staff?") which map well to search intent; Warsaw should do this with LPC and NYC-specific questions.

### 8. Findings that need client verification
- Warsaw's actual lead times per product line and whether they vary by European supplier.
- Warranty terms Warsaw can pass through from each manufacturer.
- Whether Warsaw installs, coordinates installation, or supplies only.

---

## A4. Loewen Windows (loewen.com)

**Who they are:** Steinbach, Manitoba. Premium architectural wood window and door manufacturer selling through dealers across North America. Certifications: NFRC, LEED, AIA CES, WDMA, Fenestration Canada. **This is the benchmark for how a luxury fenestration brand speaks to architects.**

### 1. Positioning and intended audience
H1: "Architectural wood windows and doors by Loewen." Three value pillars: Handcrafted / Authentic / Enduring. The audience is explicitly the luxury architectural market: architects first, then builders, then homeowners. Hero carries architect and photographer credit (Olson Kundig / Aaron Leitz). Case studies credit the architect on every project.

### 2. Visual strengths and weaknesses (inferred)
- **Typography:** Minimal, restrained; theme-color meta is black. Headings are short declaratives ("Watch the video.", "Traditional design, modern refinements.").
- **Photography:** Full-bleed architectural photography where the building, not the product, is the subject; product is revealed in detail crops (white oak curtain wall, 2¼" door edge, black-on-black frames). This "architecture first, product second" hierarchy is the single most important visual lesson in the set.
- **Layout:** Hero → search bar with suggested questions → three value cards → "For Professionals" → case-study grid → Instagram → certifications → location. Product pages follow a consistent spec-first template.
- **Motion:** Carousel arrows on value cards; video referenced on the weight-and-chain page (no video element returned in the fetch).
- **Weaknesses:** Nearly all images have empty alt text. Regional pages (e.g., `/northeast`) are generic copies with no local dealers, projects or climate guidance. The homepage has no "Architects" nav item; professional content is a homepage section plus an external technical site.

### 3. Navigation and content strategy
- Windows (Awning/Casement, Picture/Direct Set, Double/Single Hung, Hardware) · Doors (Swinging, Sliding, BiFold, LiftSlide, MultiSlide, Hardware) · Custom Shop (Pivot, PassThrough Awnings, Tilt-Turn, Dutch Doors, **Weight & Chain Double Hung**) · Curtain Wall / Cyprium (bronze) / StormForce · Product Features (Wood Species, Aluminum Cladding, Colors & Finishes, Glazing, Custom Capabilities, Performance & Warranty) · Media Galleries (Project, Social, Video, Virtual Showroom, Case Studies) · Resources (Technical Resources site, Find a Dealer) · Company. Top bar: DealerNet portal.
- Product page anatomy (Double/Single Hung): Features & Benefits → Specification Highlight (sizing min/max, performance grade PG55, U-values 0.31 dual / 0.22 triple, Wind Zone 4 and HVHZ) → Fundamentals (numbered construction diagram: coped stile-and-rail, flush lock rail, concealed balances, minimal fasteners, jamb jacks) → Hardware finishes (nine) → Projects → Related Documents → Technical Resources.
- Weight & Chain Double Hung page: frames to 66" × 90" (larger on request), non-clad only, bronze/brass/stainless chains, discreet weight-chamber drainage, hidden weight-pocket access.

### 4. CTAs and lead generation
- Dealer Locator and DealerNet dominate; no direct quote form. "Technical Resources Website" and "Standard Size Search" buttons. Suggested search prompts ("Where are the PDF brochures?", "How do I find my local dealer?", "Where's the technical information?") pre-empt the three most common professional intents.
- Phone 1.800.563.9367.
- Downloads via product pages: Product Guide PDF (dated May 2026), features guides, finishes guide, CAD drawings and 3D models (on technical site), NFRC ratings, air/water/structural test reports, installation and maintenance docs.

### 5. SEO topics and keyword opportunities
- Title "Home - Loewen Windows" is weak for a brand of this size; product pages are the SEO workhorses.
- Loewen does not target NYC, landmark, LPC or historic-district terms anywhere retrieved. The `/northeast` page is empty of local content. **Warsaw can own "architectural wood windows NYC" + landmark modifiers without competing head-on with the manufacturer.**

### 6. Technical and architectural content
- The most complete in the set: configurator, CAD/3D, test reports, NFRC, performance grades, warranty page, wood species page, glazing page, AIA CES. All of it lives on a separate technical subdomain.

### 7. Ideas Warsaw can improve upon
- **Spec-first product page template**: adopt Loewen's order (intent → sizing/performance → construction diagram → hardware → projects → documents) for every system Warsaw distributes, and add the two things Loewen lacks: an **LPC acceptability note** (front / visible secondary / non-visible façade) and **NYC energy-code note** (NYCECC U-factor and SHGC thresholds) per product.
- **Numbered "Fundamentals" cutaway diagram** for a historic double-hung replica: show weight pocket, pulley, parting bead, meeting rail, glazing rebate, sill horn.
- **Suggested-question search bar** on the architect hub: "Where are the DWG profiles?", "What does LPC accept on a primary façade?", "What's the lead time on tilt-turn?"
- **Credit the architect and photographer on every project** — this is how a distributor earns architect referrals.
- **Do what Loewen's regional pages don't:** make Warsaw's borough and district pages genuinely local (see HM below).
- Keep technical resources on the main domain (or at least cross-linked and indexed) rather than siloed on a subdomain.

### 8. Findings that need client verification
- Which European manufacturers Warsaw represents and whether each supplies CAD/BIM, test reports and NFRC or EN-equivalent data Warsaw is licensed to republish.
- Whether Warsaw can offer a weight-and-chain or simulated weight-and-chain double-hung from any supplier, since that is the LPC-preferred primary-façade product.
- Whether Warsaw's suppliers have US performance grades (PG/DP) and NFRC labels or only European (Uw, EN 12207/12208) data; this determines how the spec pages must be written.

---

## A5. Open Architectural Windows & Doors — OpenAWD (openawd.com/wood/)

**Who they are:** Brooklyn (557 Rogers Ave; showroom described as Red Hook), since 2008. Custom and semi-custom windows and doors in wood, clad wood, exterior steel, bronze, aluminum, "Landmark" line, interior steel. FSC member. Positions as "One Supplier, Every Opening in Your Project." **Closest structural analog to Warsaw's distribution + landmark business, and therefore the most important NYC competitor on the new-window side.**

### 1. Positioning and intended audience
Architects, developers, designers and owners; residential and commercial; heavy NYC landmark emphasis. Offers 3D visualization, a personal manager, product and glass/hardware samples, and a partner loyalty program. Pitch: slim profiles, lightweight constructions, "all possible materials."

### 2. Visual strengths and weaknesses (inferred)
- **Typography:** Mixed case; hero H2 "High-quality, custom-made windows & doors, designed and produced to meet your needs"; H1 on the wood page "Wood Windows & Doors". Many headings contain spelling errors ("devided lites", "Standart handles", "Meranty", "Eucaliptus", "High Qualiti Windows").
- **Photography / imagery:** Wood-texture hero background, species swatches, illustrated product-type icons (Swing, Sliding, Folding, Pivot, Double Hung, Fixed, Tilt-n-Turn), project photos of a marble NYC kitchen with black-framed doors, Worcester Art Museum entrance. A landmark article is illustrated with a 13th-century Venetian palazzo — off-market imagery that undercuts NYC credibility.
- **Palette:** Warm neutral wood tones with black frames, from project alt text. Unconfirmed otherwise.
- **Layout:** Long landing pages with repeated "One Supplier" blocks, repeated CTAs, pop-up discount modal.
- **Weaknesses:** Duplicated sections, placeholder text ("tst", "tst2") in footer, `og:locale` set to Ukrainian (`uk_UA`), empty meta description on the wood page, a handle-catalog link that points to the homepage, inconsistent guidance between sections, and a "10% off your first project" pop-up that is tonally wrong for a luxury architectural audience.

### 3. Navigation and content strategy
- Materials nav (Wood, Cladded Wood, Exterior Steel, Bronze, Aluminum, Landmark, Interior Steel) + Projects, News, About, Systems, Advantages, Partners, Testimonials, Downloads, Contact.
- Programmatic NYC landing pages: Landmark Windows NYC, Historic Window Replacement NYC, Custom Steel Windows NYC, Aluminum-Clad Wood Windows NYC, Interior Steel Doors NYC, LPC Window Approval NYC, Historic Storefront Windows NYC.
- Wood page: seven species with one-paragraph descriptions; TDL/SDL; custom brickmolds; standard vs. premium handles.
- Landmark Windows NYC page is the strongest content: what LPC evaluates (material, profile depth, sightline width, muntin style, glass type), systems by material, window types by elevation (front: double-hung, single-hung, simulated double-hung, specialty; rear: casement, fixed/oversized, sliding, mixed), five-step process, FAQ.
- Historic Window Replacement NYC page: standard-vs-historic comparison table (3–4" vs. 1–2" sightlines, SDL vs. TDL, LPC compatibility), building-type guidance (brownstone, pre-war apartment, townhouse, carriage house), lead times by material, NYCECC/ASHRAE 90.1 note, landmark alternative compliance.

### 4. CTAs and lead generation
- "GET A FREE CONSULTATION" (repeated), "Claim the offer", "Call Now", "Get a free quote now", "Schedule a Showroom Visit", "Request a Free Consultation."
- Form: role selector (Architect / Developer / Designer / Owner), "what you're planning to replace," optional message; promise of reply within 24 hours / one business day.
- Downloads: Residential LPC submission checklist (PDF), Commercial LPC submission checklist (PDF). These two PDFs are the only architect-grade downloadables found on any NYC competitor.
- Partner program: loyalty, personal manager, samples, catalogs.

### 5. SEO topics and keyword opportunities
- Title pattern "<Topic> - Open Architectural Windows and Doors Brooklyn - OpenAWD."
- Targets: landmark windows NYC, historic window replacement NYC, LPC window approval NYC, custom steel windows NYC, aluminum-clad wood windows NYC, historic storefront windows NYC, interior steel doors NYC.
- Gaps Warsaw can exploit: no district-level pages, no architect-specific resource hub, no spec/CAD, no glossary, and credibility leaks (typos, locale error, Venice imagery).

### 6. Technical and architectural content
- LPC timelines claimed: 2–6 weeks staff-level, 6–12+ weeks full commission; staff-level "about two weeks" on another page (inconsistent).
- Sightline figures: ~1¼–2" wood, ~1" or less steel.
- Fabrication lead times: 6–10 wk aluminum, 8–14 wk wood/clad, 12–20 wk steel/bronze; shop drawings 2–4 wk.
- Material acceptance tiers: wood and steel commonly accepted; clad wood conditional; aluminum typically limited to non-visible elevations; triple glazing harder to approve.
- Energy code: NYCECC / ASHRAE 90.1 U-factor and SHGC, thermally broken frames, landmark alternative compliance path.
- All figures are unsourced and should be checked against LPC's own guidance before Warsaw repeats any of them.

### 7. Ideas Warsaw can improve upon
- **Build the same content map, but correctly and credibly**: Warsaw should produce LPC-process, front-vs-rear elevation, material-acceptance and lead-time content with citations to LPC's Permit Guidebook and Window Fact Sheet, consistent numbers, and a visible "last reviewed" date.
- **Elevation-based product selector**: a simple interactive — pick building type → pick façade (primary / visible secondary / non-visible) → see which Warsaw systems are typically acceptable and which documents LPC will want. OpenAWD describes this in prose; Warsaw can make it a tool.
- **Role-segmented intake done tastefully**: keep the architect/developer/owner selector, drop the discount pop-up, and route each role to a different follow-up (architects get drawings and samples; developers get lead-time and budgeting; owners get the restore-vs-replace assessment).
- **Replace stock-illustration product icons with Warsaw's own section drawings** of each operating type.
- **Downloads library** that goes beyond two checklists: sample LPC submission set, profile comparison sheet, glazing diminution worksheet, specification text, DWG/PDF profiles per system.
- **Showroom as content**: OpenAWD's "see the profiles before you decide" is the right instinct; Warsaw can show its sample wall online (sightline comparison photo of a 4" vinyl vs. 1¾" wood vs. 1" steel profile side by side).

### 8. Findings that need client verification
- Which European systems Warsaw carries vs. OpenAWD (OpenAWD does not name manufacturers; some client logos may be unconfirmed).
- Whether Warsaw has or wants a showroom / sample library and 3D visualization service.
- Whether Warsaw assists with LPC filings directly or only supplies shop drawings to the architect of record.
- Warsaw's real lead times by system; do not copy OpenAWD's.

---

# GROUP B — Historic restoration competitors in/near NYC

## B1. HM Historical Conservation (hmconservationny.com) — PRIMARY VISUAL REFERENCE

**Who they are:** Founder Henrique Lima, "master craftsman"; workshop in Newark, NJ; serves all five boroughs plus nearby NJ; "17+ years." Services: stained and leaded glass, historic wood and metal (steel/bronze casement) window restoration and replacement, dalle de verre, EPA lead-safe abatement, full LPC process management. New-window installs: Marvin historic line, Norwood historical double-hung, Caoba mahogany custom. Named projects: The Dorilton (70+ windows), a Brooklyn Heights brownstone (curved glass), The Adler, a Carroll Gardens PMW (Feb 2026, valid to 2030).

### 1. Positioning and intended audience
Conservation studio voice. Headline: "Preserving the Soul of *Brownstone* & Landmark Architecture." Speaks directly to co-op/condo boards, property managers and architects (testimonials are from a board member, a building, and an architecture firm) as well as owners. Claims "LPC Approved Contractor" in the title tag (see verification note — LPC does not approve contractors).

### 2. Visual approach — detailed description (inferred from markup; verify visually)

**Palette.** The only hard signal is the `theme-color` meta `#c4a45e`, a muted antique gold. Everything else about the palette points the same way: the hero's ambient animation is labeled "light through old glass," the eyebrow and tag vocabulary is "reverence," "soul," "centuries," and the image set is leaded glass, cathedral glass, painted glass and dark workshop interiors. Expect a dark, warm ground (charcoal or deep umber) with the gold as the single accent for eyebrows, rules, stat numerals and the arrow on CTAs, and off-white body text. Treat as hypothesis until screenshotted.

**Typography.** The H1 isolates one word in italics (*Brownstone*) inside an otherwise roman headline — the same editorial italic-accent device Cooper uses, which in a serif face reads as a conservation-journal or auction-catalogue register. Section structure uses an **eyebrow label → H2 sentence** pattern throughout ("Our Story" → "A workshop built on reverence for old glass."; "What We Restore" → "Specialized restoration for windows history can't replace."). H2s are full sentences ending in periods, which is a deliberate long-form, editorial choice rather than a marketing-headline choice. Subpages keep the same pattern with a kicker above the H1 ("Wood Sash & Frame" → "Historic Wood Window Restoration in NYC"). Body copy uses British spellings (colour, storeys, aluminium, draughty), which adds a slightly old-world texture whether intended or not. Typeface families could not be read from the fetch.

**Imagery.** Workshop and macro-detail photography, not building exteriors: artisans restoring a leaded panel in the Newark workshop; releaded cathedral glass; an arched wood sash in a landmark building; detail of period painted glass; a restored brownstone sash. Alt text is descriptive and consistent, which suggests the images were curated with intent. The weakness is quantity: roughly seven unique photographs are reused across more than a dozen placements (the arched-sash image appears as both a service card and the Palladian portfolio tile; the leaded-panel workshop image serves both the story block and the lead-abatement card). No before/after pairs, no video, no process sequence photos despite a ten-step process in the copy.

**Layout rhythm.** The homepage is a single long scroll with a strict cadence:
1. Nav (anchor links: What We Restore · New Windows · Our Work · Process · Service Area · Free Assessment)
2. Hero with eyebrow (brand partners), italic-accent H1, two buttons (primary "Request a Free Assessment →", secondary "View Our Work"), ambient animation with a "Pause Scroll" control
3. Stats bar (17+ Years / 100+ Clients / 80+ Heritage Sites / 36K+ NYC Landmarks)
4. Story block with founder and workshop image, plus credential tags (LPC Approved, EPA Lead-Safe, etc.)
5. Four service cards
6. Three brand cards for new windows
7. Six numbered LPC steps
8. Seven hover-reveal portfolio tiles with "Type · Borough" captions
9. Four numbered client-process steps
10. Three testimonials
11. Five borough cards with neighborhood lists
12. Ten-item FAQ
13. Contact form + details
14. Footer with four link columns

The rhythm alternates text-heavy blocks with card grids of 3, 4, 5, 6 and 7, so the eye never gets two grids in a row. Numbered steps appear twice (6-step LPC, 4-step process), which is slightly redundant but reinforces "we manage the process."

**Motion.** Ambient hero animation with a pause control (accessibility-minded), hover-reveal on portfolio tiles. Nothing else detected.

**Tone.** Authoritative, candid, slightly combative toward shortcuts ("outfits that cut cords and fix sashes shut"), willing to say what it will not claim (declines to quote an energy-saving percentage). Reads like a practitioner, not a marketer.

**Net assessment as a reference.** The *content architecture* and *voice* are the best in the NYC set and worth emulating. The *visual execution* is thinner than the copy: too few photos, no process imagery, no exterior/streetscape photography, and a stat ("36K+ NYC Landmarks") that is a civic number dressed as a company metric. Warsaw can take the editorial register and the eyebrow/H2 cadence and out-photograph it.

### 3. Navigation and content strategy
- Homepage anchors + a real page hierarchy: Window Restoration NYC (hub) → Wood Window Restoration NYC, Stained & Leaded Glass NYC, LPC Window Approval NYC → five borough pages (Brooklyn confirmed substantive at ~1,000 words with named districts and designation dates, style-by-style window characteristics, and a dated permit example).
- Each service page ends with "Questions we get asked on this work" (FAQ) and "Keep reading" (three internal links). Consistent, crawlable, and good for topical authority.

### 4. CTAs and lead generation
- Single primary CTA everywhere: "Request a Free Assessment →" (anchors to the homepage form).
- Form fields: First, Last, Phone, Email (required); Project Address; Borough (5 options); Service Type (6); Project Scale (single window → full building); Timeline (incl. "Just planning"); How did you hear; Project description; consent line "No cost, no obligation." Confirmation names "Aria, project intake specialist."
- Phone (929) 725-2452 appears in meta, contact and footer but **not** in the header — a miss for mobile callers.
- No downloads, no portal, no newsletter.

### 5. SEO topics and keyword opportunities
- Title: "Brownstone & Landmark Window Restoration NYC | LPC Approved Contractor | HM Historical Conservation." Subpage titles follow "<Service> NYC | <modifier> | HM Historical Conservation."
- Targets: brownstone window restoration, landmark window restoration NYC, LPC window approval NYC, wood window restoration NYC, stained glass restoration NYC, window restoration <borough>.
- Meta keywords list Marvin, Norwood, Caoba and neighborhoods (Park Slope, Harlem).
- What they do **not** target: replication/reproduction, European systems, developers, architects' resources, steel-window replacement, storefronts, co-op master plans.

### 6. Technical and architectural content
- **LPC page** (the best competitor explanation found): when approval is needed (incl. non-visible façades for replacement; in-kind glass/hardware and same-color repaint exempt); permit types PMW, CNE, FasTrack, XCNE, COFA with review level and timing (≈10 business days staff; ≈5 for XCNE; weeks-to-months for COFA); ~95% approved at staff level; Portico portal; LPC's five attributes (material, operation, configuration, details, finish) and what must match by façade class; glazing diminution caps (6% wood, 10% metal); small-building definition (≤6 storeys and <40 ft frontage); required document list (photos incl. historic/streetscape, plans, elevations, through-wall sections, large-scale details, fully dimensioned components incl. depth in opening, finish specs, conditions assessment for special windows, diminution calc, DOB drawings if applicable); "missing dimensions are the most common cause of delay"; PMW valid for years; phased master-plan option.
- **Wood page:** why old-growth wood outlasts replacement; weight-and-chain mechanism explained; failure points (bottom rails, stiles, sills/horns, putty, cut cords, seized pulleys, paint build-up, racked frames, parting beads/blind stops); ten-step restoration sequence (survey/tag → lead-safe removal → paint removal → epoxy consolidation → Dutchman → re-wedge/re-glue → reglaze with period glass → mechanism rebuild → integral weatherstripping → reinstall/repaint/document for LPC sign-off); EPA Lead-Safe; energy: air leakage is the main loss, interior storms as alternative, no percentage claimed.
- No drawings, specs, CAD, glossary or downloads.

### 7. Ideas Warsaw can improve upon
- **Keep the editorial cadence (eyebrow → sentence H2 → body → FAQ → keep reading) but photograph every step.** HM writes a ten-step process and shows none of it; Warsaw should shoot all ten on one real sash and publish as a scroll-driven sequence.
- **Put the phone in the header** on mobile and desktop.
- **Permit-type table with a "which one applies to me" selector** (building type, façade, scope) — HM has the table; Warsaw can make it interactive and cite the LPC Permit Guidebook with a reviewed-on date.
- **Document checklist as a downloadable, annotated sample submission** (what a good through-wall section and dimensioned component drawing look like). HM lists the documents; nobody shows them.
- **Honest stats only:** years, projects, windows restored, permits filed, districts worked in. Avoid civic totals dressed as company metrics.
- **Add the exterior story:** HM is all workshop and glass; Warsaw should pair interior craft shots with streetscape before/after and façade context.
- **Co-op/condo board track:** HM gestures at boards via testimonials; Warsaw can build a dedicated "For Boards & Managers" page covering phased master plans, unit-owner alteration agreements, and occupied-building logistics.
- **Replace brand-card dependence with a materials-and-systems matrix**: HM leans on Marvin/Norwood/Caoba names; Warsaw's European systems plus in-house replication is a stronger, more differentiated story if explained clearly.

### 8. Findings that need client verification
- "LPC Approved Contractor" is HM's claim; LPC approves *applications*, not contractors. Warsaw should not mirror this phrasing without checking with counsel/LPC. (Recommend "experienced with LPC filings" or citing NY Landmarks Conservancy's qualified-contractor list if Warsaw is on it.)
- HM's figures (95% staff-level, 6%/10% diminution, 10-day review, small-building thresholds) should be verified against the current LPC Permit Guidebook and Window Fact Sheet before Warsaw cites similar numbers.
- Whether "Aria" is a staff member or an AI intake agent; if Warsaw uses automated intake, disclose it.
- Verify visually: palette, typefaces, hero animation behavior and mobile layout.

---

## B2. Method Restoration (methodrestoration.com)

**Who they are:** Brooklyn, family-owned, wood-only window restoration (brownstones and historic homes); Brooklyn, Manhattan and Tri-State; principal referenced in a Brownstoner sponsored article as Peter Madias. Squarespace site.

### 1. Positioning and intended audience
"Brooklyn Wood Window Restoration Specialists." Deliberately narrow: wood only, restore-don't-replace. Audience is brownstone owners in a named set of Brooklyn neighborhoods. Tagline "Skilled. Local. Long-lasting."

### 2. Visual strengths and weaknesses (inferred)
- **Typography:** Two H1s on the homepage ("Wood Window Restoration" and "Restore Your Original Wood Windows"), sentence-case H2s, bold labels above sections.
- **Photography:** A gallery of ~12 project photos with camera-roll filenames (`IMG_0596.JPG`, `_K1_1188.jpg`) and empty alt text; Instagram feed with neighborhood hashtags.
- **Layout:** Single column, stacked sections, repeated centered buttons, "Back to Top" link, Squarespace default structure.
- **Weaknesses:** Typo in a CTA ("Get a free assesment"), a "Call Us" label with no phone number, no credentials or years, no process, no named team.

### 3. Navigation and content strategy
Home, About Us, FAQs, Contact. Homepage sections: hero → intro + gallery → wood-only specialization → six services (restoration, sash repair/rebalancing, brownstone, rot repair/consolidation, reglazing, draft reduction) → 14 neighborhoods → Restore vs. Replace → one testimonial → Instagram → closing CTA. A 20-question FAQ page is the main content asset.

### 4. CTAs and lead generation
"Request A Wood Window Assessment" (×2), "Contact us", "Get a free assesment", "See what our clients are saying" (Google reviews). No form fields observed on retrieved pages; no phone number displayed; no downloads.

### 5. SEO topics and keyword opportunities
- Title "Method Restoration - Original Window Restoration"; meta targets Brooklyn wood window restoration, brownstones.
- FAQ covers: what restoration is, restore vs. replace, energy efficiency, drafts, comfort, brownstone windows, landmark replacement restrictions (LPC never named), sash windows, cost (no figures), timelines, lifespan, maintenance.
- Gap: no LPC content, no borough/district pages beyond a neighborhood list, no technical depth.

### 6. Technical and architectural content
Minimal: weather-stripping (modern or traditional), sash rebalancing, consolidation, reglazing. The FAQ states restoration typically needs no LPC approval while replacement may — a simplification that conflicts with HM's and LPC's position that full sash restoration on a designated building is not minor maintenance. Nothing else.

### 7. Ideas Warsaw can improve upon
- **Neighborhood specificity is good; make it substantive.** Method lists 14 Brooklyn neighborhoods; Warsaw should write real district pages (designation year, dominant styles, typical sash configuration, permit nuances) rather than a list.
- **A 20-question FAQ is a strong SEO asset**; Warsaw should write one per service line (restoration, replication, European systems) with structured-data markup.
- **Always show the phone number** and never ship a CTA with a typo.
- **The "restore, don't replace" argument is persuasive but one-sided.** Warsaw's advantage is credibility from being able to do both and say honestly when each applies.

### 8. Findings that need client verification
- Warsaw's position on when restoration requires an LPC permit (align with the LPC Permit Guidebook, not with competitor simplifications).
- Which Brooklyn/Manhattan neighborhoods Warsaw has actually worked in (for honest local pages).

---

## B3. Talis Historic Restoration (talishistoricrestorations.com)

**Who they are:** Medina, NY (Western New York, near Buffalo/Rochester; 324 Catherine St). Founded to restore 300+ windows at "Mustang City," the former Medina high school. Windows, doors, millwork, storm windows, banisters, railings, benches. Acquired Northwood Historic Restoration. Serves a very wide list of Northeastern and Mid-Atlantic states. WordPress (Superb Themes) with WP Rocket. **Note:** this is an upstate firm, not an NYC-metro competitor; it is useful as a cautionary example of templated local SEO, not as a market rival.

### 1. Positioning and intended audience
Regional restoration contractor for historic homes and commercial buildings; residential and commercial; period-authentic replication offered. Audience: upstate NY / WNY property owners and anyone reached by location pages.

### 2. Visual strengths and weaknesses (inferred)
- **Typography / layout:** Single-column theme-default layout; H1 "About Us" with no subheadings; image-led hero with caption; a map image; stacked form.
- **Photography:** Hero of the Mustang City building; gallery images on location pages with "Medina-NY" filenames and little or no captions; footer image "Restored Window By Talis Restorations."
- **Weaknesses:** Theme credit and share-plugin credit in footer, a form label typo ("State of Tell"), no testimonials, no credentials, no process, no years stated.

### 3. Navigation and content strategy
About Us, Windows, Doors, Contact Us, Join Our Team, Blog. Location pages (e.g., Syracuse, Buffalo) and "near me" pages are templated: ~600–700 words with the city name swapped into title/H1/intro/CTA, a table of contents, a one-paragraph "process," a one-paragraph "benefits," open comments, and no local proof.

### 4. CTAs and lead generation
Bold inline phone "Give us a call at 585-318-4787"; "Contact us today" for a free consultation; form: Name, email, phone, city/state of property, service checkboxes (Windows, Doors, Millwork, Storm Windows), property type radio (Residential/Commercial), message. No downloads.

### 5. SEO topics and keyword opportunities
Title pattern "<Keyword> in <City> NY - Talis Historic Restoration." Targets old window restoration / refurbishment / near me by city. Heavy keyword repetition and grammar issues. Easily outranked by substantive local content.

### 6. Technical and architectural content
Essentially none; storm windows offered as a service checkbox but not explained.

### 7. Ideas Warsaw can improve upon
- **Do not template location pages.** Every geographic page Warsaw publishes should contain something only a local practitioner would know.
- **Service checkboxes on the form are useful** (Windows / Doors / Millwork / Storm Windows); Warsaw's version should add Replication and European Systems and a property-type field that includes Co-op/Condo, Multifamily, Institutional and Commercial.
- **Origin story with a flagship project** (Talis's 300-window school) is a good narrative device if Warsaw has an equivalent anchor project.

### 8. Findings that need client verification
- Whether Warsaw wants any upstate or regional reach (Hudson Valley, Westchester, CT, NJ) that would make a limited set of *substantive* regional pages worthwhile.

---

## B4. Wild Boar Restoration (wildboarrestoration.com)

**Who they are:** Brookhaven, NY (Long Island; 191 Old Stump Rd). Proprietor Jeremiah G. McGiff, 33 years, trained carpenter, apprenticed in antique restoration under George A. Schulte. Antique furniture restoration and conservation plus historic building work: window restoration (casements, frames, moldings, reproduction of missing windows), mahogany shutters, fences, furniture. Current project: the Gerard-Homan House. Single-page site; head metadata was not returned by the fetch, so title/meta/platform are unknown.

### 1. Positioning and intended audience
Artisan-craftsman voice modeled on colonial-era builders who did both field carpentry and shop joinery. Audience: owners of 18th/19th-century houses, historical societies, antique collectors. Not a volume contractor and not NYC-focused.

### 2. Visual strengths and weaknesses
Cannot assess typography or palette from the fetch. Structure is a one-page scroll: Welcome → About → Experienced Artisans → Respect for the Craft → Antique Restoration → Current Project (three headings about the Gerard-Homan House) → Contact. The "current project" narrative ("A derelict house, now an historic jewel"; "200 years old, now restored for the next 200") is the kind of storytelling most competitors lack.

### 3. Navigation and content strategy
No multi-page navigation detected. One long page with narrative sections.

### 4. CTAs and lead generation
"Send Message" form button (fields not returned); "To get a free quote, please contact us"; two phone numbers; hours. No downloads.

### 5. SEO topics and keyword opportunities
Not targetable from what was retrieved; no title/meta visible. Not a search competitor for NYC terms.

### 6. Technical and architectural content
Prose on joinery, wood-species knowledge, finishing, carving, veneering, inlay and marquetry as foundations of restoration craft; no window-specific technical detail.

### 7. Ideas Warsaw can improve upon
- **A "current project" running narrative** (one flagship restoration followed over months, with dated updates) is a compelling pattern Warsaw can adopt on its journal/news page.
- **The craft-lineage credential** (trained under a named master) is persuasive; if Warsaw's principals or shop staff have lineage, training or European joinery backgrounds, say so by name.

### 8. Findings that need client verification
- Names, training and years of Warsaw's shop craftspeople and whether they can be profiled.

---

## B5. Artan Window Solutions (artanwindowworks.com)

**Who they are:** Oceanside, NY (Nassau County; 3199 Lawson Blvd). Window and door repair and restoration plus commercial glass/storefront and window film; "12+ years" on the homepage, "over 8 years" on the historic page. 4.9★ / 100+ Google reviews; six HomeAdvisor badges; warranty on work. Repairs 27 named manufacturer brands (Andersen, Pella, Marvin, Kolbe, JELD-WEN, Loewen, etc.). Built by an agency ("MaslaDigital"). Brownstoner listing claims pre-approved vendor status with NYC SCA and DDC (not on the site itself).

### 1. Positioning and intended audience
Volume service company: "WINDOW RESTORATION & REPAIR IN NYC & LONG ISLAND." Audience is homeowners with any window problem (foggy IGUs, broken balances, rot) across Long Island, NYC and NJ; historic restoration is one of 24 service pages. The historic page argues restoration over replacement and cites Dutchman repairs, epoxy consolidation, linseed putty and wavy glass.

### 2. Visual strengths and weaknesses (inferred)
- **Typography:** All-caps H1, long question-style H2s. Theme color white.
- **Photography:** Service tiles, technician images, brand-logo grid, portfolio cards; a Princeton University diamond-pattern window project with "Before" photos only (dated October 2026) and no "after."
- **Layout:** Long single-column service page: signs → services → any-age → types → process (4 steps) → cost factors → expert insight → project → FAQ → other locations → estimate → reviews → why us → works → brands → contact. Repeated CTAs between every block.
- **Weaknesses:** Conflicting timelines (1–3 weeks vs. a few days), duplicated FAQ entries, an alt text on a door tile that says "window," inconsistent years-in-business, HomeAdvisor badges and brand-repair logos that signal mass-market rather than luxury.

### 3. Navigation and content strategy
Home · Services (24 pages in 5 groups: Restoration & Wood Repair; Repair/Glass/Adjustment; Door Repair; Commercial Glass & Storefront; Window Film & Energy) · About · Works · Issues (13 pages by window type: double-hung, hopper, transom, casement, lift-and-slide, etc.) · Service Areas (6 groups; ~188 individual town pages) · Blog · Contacts. This is an SEO-factory architecture: enormous breadth, shallow depth, programmatic location pages.

### 4. CTAs and lead generation
- Phone 516-261-6316 in header, hero, every estimate block, contact, footer — the most repeated element on the page.
- "Get a FREE quote" (header button + repeated); "send message."
- Form: Name, Phone (with SMS consent language), Email, Service dropdown (8 options incl. "Full window replacement"), How did you hear (incl. two local magazines), Best way to reach you (time windows / "Text me instead"), **photo upload with shooting instructions**, project details. Secondary pop-up form: name + phone.
- Cost anchors: door restoration "from $400"; restored windows last "10–20 years or more."

### 5. SEO topics and keyword opportunities
- Title: "Historic & Wood Window Restoration in NYC & LI | Artan." H3s for "Historical Window Restoration Services in Brooklyn / Manhattan."
- Targets everything: window repair <town>, window restoration NYC, foggy glass, sash repair, reglazing, historic window restoration NYC & LI, plus 13 window-type "issues" pages.
- LPC is never named; "local guidelines" only.
- Warsaw should not compete on breadth; it should win on depth and authority for the landmark/architect cluster, which Artan cannot credibly claim.

### 6. Technical and architectural content
Four-step process (inspection → repair plan → work on-site or in workshop → performance testing); cost-driver list; techniques (Dutchman, epoxy, linseed putty, period glass, bronze chains per the FingerLakes1 piece). No drawings, no LPC, no specs.

### 7. Ideas Warsaw can improve upon
- **Photo upload with instructions** in the intake form is the single best conversion idea in the set (it lets the firm triage before a site visit). Warsaw should adopt it for restoration/replication intake and add "upload drawings/spec" for architects.
- **"Best way to reach you" and "text me instead"** are low-friction options worth copying.
- **Issue-based pages by window type** are a strong search pattern; Warsaw's version should be *historic* window types (2-over-2 double-hung, 6-over-6, cottage, Queen Anne, steel casement, Palladian, oriel, bay) rather than generic product types.
- **Cost-driver transparency** without race-to-the-bottom pricing: explain what moves cost, give ranges only with client approval.
- **Finish what you start:** never publish a "Before" case study without an "After."

### 8. Findings that need client verification
- Whether Warsaw wants to show any pricing or cost ranges.
- Whether Warsaw is or could be a pre-qualified vendor with SCA, DDC, NYCHA, Parks or other agencies (Artan claims SCA/DDC on Brownstoner only).
- Whether Warsaw accepts SMS; if so, the form needs compliant consent language.

---

## B6. Fifty Three Restorations (fiftythreerestorations.com)

**Who they are:** Long Island City (3816 Skillman Ave #B). Principal Vince Lepre: contractor, carpenter, architectural conservator; BA American History (Drew), apprenticed at the National Trust workshop (1979–80), MS Historic Preservation (Columbia); led installation of the Frank Lloyd Wright Room at the Met. Established 1984 per BlueBook, "since 1990" per About, 40+ years in preservation, 1,100+ projects, team of 11 named. Three Lucy G. Moses Preservation Awards. Projects: Frick Collection windows/doors, Dakota, Apthorp ironwork, Belvedere Castle, Gracie Mansion, Woolworth Chapel at Woodlawn, Weeksville, De Vinne Press, several private clubs. Guided by the Secretary of the Interior's Standards. Site built by an agency (Freeplay Studios), likely Webflow.

### 1. Positioning and intended audience
Architectural woodworking and historic preservation contractor; windows and doors are one of seven service lines (with cornices, staircases, period reconstructions, finishes, general contracting and a Preservation and Maintenance Service program). Audience: institutions, museums, churches, landmark co-ops, preservation architects. **Strongest credentials in the NYC set; weakest web execution relative to those credentials.**

### 2. Visual strengths and weaknesses (inferred)
- **Typography:** Eyebrow labels ("Restoration", "Heritage") over lowercase H1s ("full range of architectural woodworking services") — a modern-agency aesthetic that is at odds with the institutional gravitas of the client list.
- **Photography:** AVIF images with empty alt text; local-service pages contain ~18 identical placeholder SVGs in the gallery; team page uses placeholder profile icons beside real headshots.
- **Layout:** Service-card grid, "Why Choose" bullets, closing CTA block, multi-column footer. Blog articles are long-form with Google Maps embed and driving directions.
- **Weaknesses:** Duplicate nav items ("Contact Us" and "Contact"), a service card linked to the wrong URL, local pages with ~180 words and placeholder imagery, address formatted two different ways, and the single biggest miss: the Frick, the Dakota and the Met are mentioned on the About page but not turned into case studies.

### 3. Navigation and content strategy
Home, About, Services, Projects, Contact Us. Services: Interior & Exterior Architectural Woodwork; Wood Windows, Doors and Millwork; Wood Staircase Restoration; Building Cornices; Period Reconstructions; Architectural Woodwork Finishes; Historic Building Preservation and Maintenance (PAMS). Local-services pages (e.g., Brooklyn) are thin templates. Blog includes a 2,000–2,400-word 2026 LPC guide for building owners (headings include "5 Common Mistakes," "5 Practical Tips," FAQ, a customer success story about c.1790 double-hung windows and a Dutch door).

### 4. CTAs and lead generation
"Get a Proposal," "project assessment," "Start a Project," "Inquire," "Call us" (212) 566-1053. Form: Name, Phone, Email, Address (optional), Message, "How did you hear from us" (Google, **ChatGPT**, Social Media, Houzz, Referral, Other) — notable that they are already tracking AI-assistant referrals. No downloads, no portal; PAMS maintenance program is a retention/recurring-revenue mechanism no one else has.

### 5. SEO topics and keyword opportunities
- Services page title: "Professional Building Restoration Services in New York"; local page title is just the brand name (missed).
- Blog targets "NYC landmarks preservation building owner guide 2026."
- Gap: with these credentials they should own "Secretary of the Interior Standards contractor NYC," "Frick / Dakota window restoration," "Lucy G. Moses award," "period room reconstruction" — none of which are built out.

### 6. Technical and architectural content
- LPC article: LPC founded 1965; 37,000+ landmarks and 150+ districts; Certificate of Appropriateness vs. Certificate/Permit of No Effect; CoA 4–12 weeks; CNE days-to-weeks; staff vs. full-commission review; written scopes, existing-conditions documentation, material/species/profile/finish specs; pre-application staff meeting; NPS Preservation Briefs. Portico not mentioned. Window-specific: vinyl-for-wood is an alteration requiring a CoA; restoring original wood reduces approval burden; fiberglass-clad wood matching profile sometimes approved; all-aluminum and all-vinyl generally not.
- Secretary of the Interior's Standards linked.
- No drawings, specs, glossary.

### 7. Ideas Warsaw can improve upon
- **Credentials deserve case studies.** Warsaw should never mention a flagship project without a dedicated page: building, district, architect, scope, permit type, systems, photos, drawings.
- **Adopt a maintenance program** (annual inspection, putty/paint/weatherstrip service for restored and new windows); it is a retention model and a differentiator for boards.
- **Track AI referrals** in the intake form ("How did you hear about us: ChatGPT / Claude / Perplexity") — low cost, high insight.
- **Name the team with real headshots and roles**; Fifty Three does this but with placeholders mixed in — Warsaw can do it cleanly.
- **Standards alignment:** state adherence to the Secretary of the Interior's Standards and NPS Preservation Brief 9 on every restoration page.
- **Don't let thin local pages dilute a strong brand** — publish fewer, better geographic pages.

### 8. Findings that need client verification
- Warsaw's notable projects and whether clients/architects will permit naming and photography.
- Any awards, memberships (NY Landmarks Conservancy, APT, Historic Districts Council, AIA affiliate), or published standards Warsaw follows.
- Whether a maintenance program is operationally feasible for Warsaw.

---

## B7. New York Landmarks Conservancy — "Technical Tips: Preserve Your Historic Windows and Doors" (nylandmarks.org)

**What it is:** A short editorial piece (published April 28, 2025) from the Conservancy's News section, with four bolded sub-sections. Page layout: standard nonprofit template (header nav Who We Are / What We Do / Events / Explore NY / News, breadcrumb, article body with one photo of 258 Hancock Street, sidebar of recent news and categories, share links, footer with Donate / Join / mailing list). CTAs: Preservation hotline (212-995-5260 ext. 305), email contact, LPC Windows Fact Sheet download, DOB "do I need a permit" link, request the Conservancy's list of qualified professionals.

### Technical guidance, paraphrased (for Warsaw's educational restoration page)

**Why windows and doors matter.** On a typical NYC row house, windows and doors account for roughly 40% of the façade, so their proportions, materials and detailing largely define how the building reads. Getting them right is one of the Conservancy's main technical efforts.

**Repair before replacement.**
- Storm windows or protective glazing, mounted inside or outside, are presented as a sustainable alternative to replacing historic sash: they add insulation and improve energy performance, comfort, acoustic control and in some cases security while leaving the original window intact.
- Adding or renewing weatherstripping at windows and doors is cheap, easy, and directly reduces air leakage — the Conservancy treats this as a first-line measure.

**When replacement is appropriate.**
- Replacement is justified when repair is not feasible, when existing windows are already inappropriate, or when doors are missing. In those cases the design and material of the replacement must be driven by the age, material and location of both the existing and the original openings.
- Glass choice matters as much as frame design: historic sash proportions were often central to the building's style, and swapping single-pane for insulated glass units tends to thicken frames and muntins, which can look wrong on a historic façade. (This is the central argument for simulated or true-divided-lite replication with carefully specified glazing.)

**Permitting.**
- LPC approval is required for all exterior window and door modifications on individual landmarks and in historic districts; LPC publishes a Window Fact Sheet for guidance.
- A DOB permit may also be needed depending on scope: changing how doors/windows operate, structural work (lintel replacement, changing opening size), work on windows in a lot-line wall, or changes to fire rating. Where a DOB permit applies, a licensed architect or engineer must be the professional of record.

**Qualified professionals.**
- A preservation architect or similar design professional helps with appropriate design, permits and project management even when no DOB permit is required.
- A qualified contractor can tell quickly whether a proposed approach is historically sensitive and likely to be approved, or will waste time and money. The Conservancy maintains an updated list of qualified window/door contractors, manufacturers and installers.

**What the article does not cover** (and therefore what Warsaw's page can add): condition assessment methodology, routine maintenance schedules, specific repair techniques (epoxy consolidation, Dutchman, reglazing, sash-cord/chain replacement), lead-safe practice, hardware, quantified energy data, and criteria for deciding when a sash is beyond repair.

### How Warsaw should use it
- Cite and link the Conservancy piece and the LPC Window Fact Sheet from Warsaw's "Restore, Replicate or Replace" guide.
- Ask to be included on the Conservancy's qualified-contractor list (client verification needed) and, if listed, state it.
- Structure Warsaw's educational page as: assess → maintain → repair → upgrade (storms/weatherstripping) → replicate (when justified) → permit (LPC and DOB) → who to hire.

---

# SYNTHESIS

## (a) Patterns across the luxury architectural references (Cooper, HWNY, Gleason, Loewen, OpenAWD)

1. **Architecture before product.** Loewen's hero credits the architect and photographer; HWNY captions photos with street addresses; Gleason shows whole Hamptons houses. The product is revealed in detail crops, not catalog shots. The luxury register is "we are part of serious buildings," not "look at our window."
2. **Restrained typographic systems with one editorial flourish.** All-caps display headings with a single italic accent word (Cooper), uppercase sentence-H1s (HWNY), or short declarative sentence-headings with periods (Loewen, HM). Nobody in the premium tier uses exclamation marks, badges or discount language — except OpenAWD's pop-up, which is exactly why OpenAWD reads a tier below.
3. **Process as numbered steps is universal** (Cooper 6, Gleason 6, OpenAWD 5, Loewen's numbered "Fundamentals" cutaway, HM 6+4+10). The differentiator is *evidence*: Loewen pairs steps with a construction diagram; nobody pairs them with real photographs of a real job.
4. **Technical depth is where the premium tier separates.** Only Loewen offers CAD/3D/NFRC/test reports/configurator/product guide; Cooper has an AIA course and ARCAT spec listing; everyone else offers nothing an architect can put in a drawing set. OpenAWD's two LPC checklists are the only architect-grade downloads from a NYC firm.
5. **Credential badges are table stakes**: NFRC, AAMA, WDMA, LEED, AIA CES, FSC, Passive House. Warsaw's European systems may carry EN/CE and Passive House Institute data instead of NFRC — this needs a translation layer for US architects.
6. **Quote-request flows are surprisingly weak at the top of the market.** Loewen routes to dealers; Cooper has an unlinked "GET A QUOTE"; Gleason is phone-only; HWNY's quote CTA exists only in a meta tag. OpenAWD and HM are the only ones with real structured forms (role / borough / scale / timeline). A well-designed, role-segmented, document-upload intake is an open lane.
7. **Regional/local pages are an afterthought** for manufacturers (Loewen "Northeast" has no Northeast content). The NYC distributor layer (HWNY, OpenAWD, Warsaw) is where local authority can live.
8. **Even premium sites have hygiene failures**: empty meta descriptions and missing H1s (Cooper), empty alt text (Loewen, HWNY, Fifty Three), typos (Gleason, OpenAWD), unfinished components (HWNY's form note, OpenAWD's "tst" footer). Warsaw can gain measurable search and trust advantage simply by shipping clean.
9. **No one tells the three-part story.** Cooper is closest (restore / replicate / hybrid) but is in Connecticut with no NYC/LPC content; OpenAWD is in Brooklyn with landmark content but no restoration and shaky credibility; HWNY is a NYC supplier/installer without replication or restoration depth. The "European systems + faithful replication + conservation-grade restoration, all under one NYC roof, with LPC fluency" position is unclaimed.

## (b) Gaps in the NYC restoration competitor set that Warsaw could own

| Gap | Who comes closest | What Warsaw should build |
|---|---|---|
| **LPC process explained accurately and completely** | HM (permit-type table, five attributes, diminution caps, document list, Portico); OpenAWD (elevation logic, but inconsistent); Fifty Three (long blog, no Portico); Method and Artan never name LPC | A definitive LPC window guide with a permit-type selector, annotated sample submission set, glazing-diminution worksheet, master-plan option for boards, citations to the LPC Permit Guidebook and Window Fact Sheet, and a visible "reviewed on" date |
| **Craft process shown, not described** | HM writes a 10-step sequence with ~7 reused photos; Artan has "Before" only; Method has a camera roll | One real sash documented at every step (survey, profile capture, shop drawing, stripping, consolidation, Dutchman, joinery, glazing, finishing, rebalancing, install), as a scroll sequence and a short film; same for a replication unit from profile tracing to CNC/hand finishing |
| **Technical resources for architects** | None in NYC; Loewen (out of market) is the model; OpenAWD has two checklists | An Architect Resources hub: DWG/PDF profiles per system and per historic replica type, CSI 08 01 52 / 08 52 00 spec text, sightline comparison sheet, NYCECC compliance notes, LPC front/rear acceptability matrix, sample LPC drawing templates, lead-time table |
| **Glossary and anatomy** | HWNY (doors only) | Illustrated window anatomy and NYC historic window-type glossary (2/2, 6/6, cottage, Queen Anne, steel casement, Palladian, oriel) with district-era mapping |
| **Substantive district pages** | HM Brooklyn page (designation dates, styles, permit example); Artan (188 thin pages), Talis (templated), Fifty Three (~180 words) | Fewer, deeper pages for the districts Warsaw actually works in: Brooklyn Heights, Park Slope, Fort Greene/Clinton Hill, Greenwich Village, UWS/CPW, Harlem, Jackson Heights, etc., each with designation history, typical sash, permit nuances, and a real project |
| **Credible, honest credibility signals** | Fifty Three (Columbia, National Trust, Moses awards, Secretary's Standards); HM claims "LPC Approved Contractor" (LPC does not certify contractors); Artan uses HomeAdvisor badges | DCWP license, EPA RRP certification, insurance, NY Landmarks Conservancy qualified-contractor listing (if obtained), Secretary's Standards and Preservation Brief 9 alignment, named team with training, architect testimonials, named projects with permission |
| **Case studies with architect credit and spec detail** | OpenAWD has project pages; HM names the Dorilton; Fifty Three names the Frick but has no case page | Loewen-style case studies: building, district, architect of record, permit type and date, scope, systems/profiles, glazing, photos before/during/after, downloadable drawing excerpt |
| **Before/after and sightline comparison imagery** | None has a slider; Cooper has one before/after pair with placeholder alt text | Before/after sliders on every restoration case; a physical sample-wall photo comparing 4" vinyl vs. 1¾" wood vs. 1" steel profiles |
| **Energy/performance honesty** | HM declines to quote a %, Cooper quotes 30–40% and U 0.25 | An evidence page: what weatherstripping, interior storms, restoration glass, IGU, laminated and VIG each do; where NYCECC applies and where landmark alternative compliance applies; cite data sources |
| **Audience-specific tracks** | HM's form has borough/scale/timeline; OpenAWD's has role | Four tracks: Architects (drawings, samples, lunch-and-learn), Developers/GCs (lead times, budgeting, phasing, submittals), Boards & Managers (master plans, occupied-building logistics, maintenance program), Owners (assessment, restore-vs-replace) |
| **Intake that triages** | Artan's photo upload with instructions; Fifty Three tracks AI referrals | Role-aware form with photo/drawing upload, façade and district fields, timeline, "text me instead," AI-referral tracking, no discount pop-ups |
| **Maintenance / retention** | Fifty Three's PAMS program | A named annual maintenance program for restored and new windows |
| **Mobile and accessibility** | Not verifiable by text fetch; likely weak on Talis (theme default), Wild Boar (single page), Method (Squarespace default); HM has a pause control on its animation | Verify competitors on device; Warsaw should commit to header phone on mobile, reduced-motion support, descriptive alt text, and form usability on 390px |
| **Replication as a named service** | Cooper (CT) only; no NYC restoration competitor offers in-house replication; OpenAWD sells "simulated hung" European-engineered units | Own "historic wood window replication NYC" and "LPC-compliant replica double-hung" with a profile-matching methodology page |

## Priority recommendations for the Warsaw redesign

1. Adopt the **editorial register** (eyebrow → sentence-H2 → long-form → FAQ → keep-reading) from HM, the **architecture-first photography and spec-first product template** from Loewen, and the **caps-plus-italic-accent** headline motif from Cooper/HM — then out-execute all of them on image quality and hygiene.
2. Make the **Restore / Replicate / Replace decision framework** the site's spine; every service page, case study and intake path should hang off it.
3. Build the **LPC Window Guide + Architect Resources hub** first; it is the asset no competitor has done correctly and it serves all three audiences.
4. Photograph **one restoration and one replication job end-to-end** before launch; this is the content most competitors cannot produce.
5. Publish **five to eight substantive district pages**, not 188 thin ones.
6. Ship with **clean fundamentals** (one H1, unique titles/descriptions, descriptive alt text, no placeholders, phone in header, accessible motion).

## Consolidated client-verification list

- Warsaw's exact service scope: supply only vs. supply + install; who is architect/professional of record on LPC and DOB filings; whether Warsaw files through Portico on clients' behalf.
- European manufacturers represented; rights to republish their CAD/BIM, test data (EN vs. NFRC/PG) and warranties; whether any supplier offers a weight-and-chain or simulated weight-and-chain double-hung acceptable on primary façades.
- Real lead times per system and for in-house replication; shop-drawing turnaround.
- Credentials to display: DCWP license, EPA RRP, insurance/bonding, FSC chain of custody, memberships (NY Landmarks Conservancy qualified list, APT, HDC, AIA affiliate), awards.
- Named projects, districts and architects Warsaw may publish, with photo rights.
- Team members, training and craft lineage to profile.
- Showroom / sample library availability; 3D visualization; AIA CES or lunch-and-learn willingness.
- Pricing policy: whether to show cost drivers only or ranges.
- Whether SMS contact is acceptable (requires consent language).
- Appetite for a maintenance program and for a co-op/condo board track.
- Visual verification of HM, Loewen, Cooper and OpenAWD at desktop and mobile widths before design direction is finalized (typefaces, palette, motion, form behavior).
