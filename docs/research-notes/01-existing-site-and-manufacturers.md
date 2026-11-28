# Research Notes 01: Existing Site and Manufacturer Partners

> **Manufacturer update, 27 Nov 2026:** Warsaw no longer works with Aurora. Oknoplast (architectural window distribution) and Cypress (historic window preservation) are the only manufacturers. Mentions of Aurora below are kept as the historical record and no longer describe the site; the current state is in `WARSAW_PROGRESS.md` §12.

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
