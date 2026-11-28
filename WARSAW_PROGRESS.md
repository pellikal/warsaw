# Warsaw Windows & Preservation — development progress

Stage: **client-requirements revision** (brief of 27 Nov 2026), followed by the **manufacturer update** (Aurora removed, §12), the **photography and client-presentation pass** (§13) and the **drawing-replacement pass** (§14), all the same day, then the client's **generated photographs** (§15, 28 Nov). Work is on `main` (the former local `master`, fast-forwarded to the reviewed `dev/client-revisions` commits). Checkpoint tag `checkpoint-2026-11-27-pre-client-revisions` marks the state before this stage (commit `77b6488`). Nothing has been pushed or deployed.

Working copy: the version delivered on 3 Nov 2026. The live preview (warsaw-5ty.pages.dev) and the GitHub repository could not be opened from the development environment, so **any commits made directly on GitHub after 3 Nov are not included and need merging**.

Key: `[x]` implemented **and** tested · `[~]` implemented; needs manual or live verification · `[ ]` not done · `[!]` blocked (client, credentials or approval)

## 1. Audit and checkpoint
- [x] Checkpoint tag and development branch
- [x] Structure/functionality, SEO, and image/content audits run in parallel → `docs/REPOSITORY_AUDIT.md`
- [x] Findings that changed the plan: false "sent" messages in both old forms; CI could push the database schema to production; production domain fallback pointed at an unrelated third-party site

## 2. Business information (brief §2)
- [x] Centralized in `src/content/site.ts` (`business`): name, phone, hours, email (null), service areas
- [x] Phone 516-661-0183 (tel link) in header (desktop), mobile menu, footer, contact page, form states, structured data
- [x] Hours "8 AM–6 PM" shown as given; no days invented; not in structured data
- [x] No address, no showroom, no email displayed
- [x] The 11 service areas exactly as listed, on the contact page and in structured data. The footer lists them in its Service areas column; the footer description reads "Architectural window distribution and historic window preservation in New York."

## 3. Structure and navigation (brief §4)
- [x] Public pages: Home, Modern Windows, Historic Window Replicas, Historic Window Restoration, For Professionals, Our Approach / About, Contact / Request a Quote, Privacy Policy, Terms of Use (new)
- [x] Showroom, resources library, request-a-quote upload workflows, projects: removed from routing, code parked in `src/future/` (type-checked)
- [x] 301 redirects for every removed URL (`public/_redirects`)
- [x] Header, Expertise menu, mobile menu and footer updated; "Request a quote" CTA; no orphaned links (every internal link on every page tested)

## 4. Content (brief §5–8)
- [x] Home: H1 names both sides; H2 "Architectural window distribution" and "Historic window preservation" with the brief's themes; CTAs preselect the service
- [x] Modern Windows: Oknoplast only (see §12); no specifications, origins, lead times or prices
- [x] Historic Replicas: Cypress per §6 (including mahogany, architect collaboration); hedged LPC section; no self-diagnosis guide
- [x] Restoration: all nine §7 services; "an assessment decides"; no guarantee; no "no permit" claims
- [x] For Professionals: six audiences, seven ways we help, "contact us directly" for drawings and schedules; no uploads
- [x] Our Approach / About: process and philosophy without unconfirmed promises
- [~] Copy approval by the client
- [!] Company history, people, credentials (none supplied; nothing invented)

## 5. Inquiry form (brief §9)
- [x] One reusable form on Contact and For Professionals; required name, email, phone, service; optional company, location, description
- [x] Service preselection from every service CTA (`?service=`)
- [x] Client-side validation, labelled fields, focus management, loading/success/error/not-connected states
- [x] Success shown only on Formspree 2xx + `{ ok: true }`; network failure keeps the entries
- [x] Honeypot (`_gotcha`) and privacy link
- [x] Endpoint from `NEXT_PUBLIC_FORMSPREE_ENDPOINT`; no endpoint invented
- [!] Live delivery test: needs the Formspree account and notification email (client)

## 6. SEO (brief §12) → `SEO_AUDIT.md`
- [x] Unique titles (44–69 characters) and descriptions (122–158 characters); canonicals; og:url; topic-bearing H1s; clean H2/H3 outline
- [x] Sitemap generated from the public route list; robots preview/production switch; `X-Robots-Tag: noindex` on `*.pages.dev`
- [x] Organization (phone, 11 service areas, no address), Service and BreadcrumbList JSON-LD
- [x] Production-configured build verified (index, follow; canonicals and sitemap on warsawwp.com)
- [~] Production domain warsawwp.com: confirm (`docs/CLIENT_QUESTIONS.md` A.1)
- [!] Search Console verification and sitemap submission: needs Google account access

## 7. Analytics, consent and legal (brief §13–14)
- [x] GA4 loads only after "Accept analytics"; ad storage denied; Google signals and ad personalisation off; declining after accepting switches GA off immediately
- [x] Events: `phone_click`, `email_click`, `quote_cta_click`, `generate_lead` (once, only after confirmed submission)
- [x] Cookie preferences link in the footer; banner paints with the page (no LCP penalty)
- [x] Search Console HTML-tag verification via env var (DNS verification preferred)
- [x] Privacy Policy rewritten for the actual behaviour; Terms of Use created; review items shown on previews only
- [!] GA4 property and measurement id: client/Google account
- [!] Legal review of Privacy Policy and Terms: client and counsel

## 8. Supabase and administration (brief §10) → `docs/SUPABASE_ADMIN_REVIEW.md`
- [x] Reviewed: no admin, auth or CMS existed; the inquiry schema and functions are dormant and unapplied
- [x] Deploy/backup/integration workflows made manual-only
- [x] Proposed admin-content migration in `supabase/proposed/` (not applied), with RLS validated in an in-memory Postgres
- [x] Env vars, auth and RLS requirements documented; the public site has no Supabase dependency
- [!] Supabase project, admin decision, and real-project testing: after client review

## 9. Images (brief §11) → `IMAGE_REQUIREMENTS.md`
- [x] Every slot listed with issue, replacement, size, source and suggested alt text
- [x] Unique slot names; slot register gives real photographs their alt text (the build fails without it)
- [x] Misleading, inaccurate or low-resolution images retired (5 in all); no photograph repeated across pages; representative imagery covered by the footer disclosure (§13)
- [x] Architectural drawings retired from the public site; every image position is a photograph slot, and sections without their photograph are laid out without it (§14)
- [x] Every public slot has a photograph: the client's seven generated images fill the positions the drawings left (§15)
- [!] Real photography and manufacturer permissions: client

## 10. Performance and security (brief §15)
- [x] Lighthouse mobile: home 95–98 (LCP 2.5–2.9 s), contact 96, modern windows 96, historic replicas 96–98; desktop 100; accessibility and best practices 100 (preview builds score SEO 69 only because they are noindex)
- [x] zod kept off non-form pages; CSP without `eval` violations; Supabase/Turnstile removed from the CSP
- [x] No secrets in the repository or bundle (scanned)
- [x] Next.js 15.5.29 and a PostCSS override: `npm audit` reports 0 production vulnerabilities (was 1 moderate, 1 high)
- [~] Live check of headers on Cloudflare (preview deploy)

## 11. Testing (brief §16) → `docs/QA_REPORT.md` rounds 5–8
- [x] Type-check, lint, 56 unit tests, Edge Function type-check, static build, production-configured build, e2e desktop + mobile: 145 passed, 13 viewport-specific skips, 0 failed (after the generated photographs, §15)
- [x] Independent QA review (6 major, 14 minor findings) and brief-compliance review (12 findings) by separate agents; all fixed except one accepted minor item, with a regression test for each fix
- [~] Manual: real devices (iPhone Safari, Android Chrome), live Formspree delivery, live GA4 Realtime, headers and redirects on a Cloudflare preview deploy
- Known minor (accepted): on phones the homepage photos appear above the headline but follow it in the page code, so keyboard order differs from visual order there

## 12. Manufacturer update: Aurora removed (27 Nov 2026)
Warsaw no longer works with Aurora. Two divisions remain: **Architectural Window Distribution** (Oknoplast) and **Historic Window Preservation** (Cypress, restoration).
- [x] Every reference reviewed in context (no global replace): 22 lines in source, parked code, Supabase and tests; 65 lines across 15 documentation files
- [x] Homepage: hero standfirst, distribution paragraph, list and manufacturer notes now Oknoplast only; preservation list matches the client's division list; both divisions keep equal weight
- [x] Modern Windows rebuilt around Oknoplast: Oknoplast section, six project types (commercial, multifamily, high-rise, condominium, hospitality, who we work with), coordination steps with the commercial-quote CTA, energy section kept; comparison and second-manufacturer section removed; no specifications invented
- [x] Aurora's former offerings (domestic, double-hung and casement modern windows, smaller-contractor positioning) were **not** moved to Oknoplast; historic double-hung and casement content for Cypress and restoration is untouched
- [x] For Professionals, Our Approach, Terms, footer and manufacturer list (`partners`), project type (`projects.ts`)
- [x] SEO: Modern Windows title, description, H1, Service JSON-LD; homepage description; Organization `knowsAbout`; sitemap, canonicals and indexing unchanged → `SEO_AUDIT.md` §7
- [x] Parked code and backend: manufacturer options in `src/future/lib/inquiry.ts` and `supabase/functions/_shared/schemas.ts`; parked quote and resources page copy. The applied-nowhere migration and the proposed admin migration never named Aurora. No database touched.
- [x] Images: none came from Aurora; nothing removed; replacement requests now Oknoplast and Cypress only; unverifiable origin of the mockup images flagged → `IMAGE_REQUIREMENTS.md`
- [x] Docs: current docs updated; historical docs marked as superseded at the top (content kept as the record)
- [x] Tests: markup of every page free of "aurora", footer and Our Approach list exactly the two manufacturers, Modern Windows Oknoplast-focused with no domestic/double-hung/casement modern offer, manufacturer options in both schemas. Unit 51 passed; e2e 139 passed, 13 skipped, 0 failed; both builds grep-clean; Lighthouse Modern Windows mobile 98, desktop 100 → `docs/QA_REPORT.md` round 6
- [!] Client to confirm the Oknoplast and Cypress wording (A.6) and the origin of the mockup images (A.7)

## 13. Photography and client presentation (27 Nov 2026) → `IMAGE_REQUIREMENTS.md`
No image-generation tool was available, so no images were generated. The pass used the client's existing boards only.
- [x] Photography audit of every image: realism, resolution, accuracy to the service, duplication, cropping, design fit, hardware and construction details
- [x] Retired `tilt-turn-open` (sash leaning sideways in the wall plane: unrealistic configuration)
- [x] Added three crops: `sash-lock-fitting` and `mortise-tenon-joint` from "The Historic Replica Specification" board (supplied 3 Nov, never used before), and `tilt-turn-handle` (reinstated under the new disclosure)
- [x] Removed both duplicates: Historic Replicas no longer reuses the homepage brownstone; the homepage no longer reuses the restoration joinery photo. Eleven photographs, eleven placements
- [x] `specification-samples`: illegible pseudo-text softened; `multipoint-hardware`: inaccurate "concealed" caption corrected
- [x] One restrained grade for the set (slightly lower saturation; small warm shift on the cool modern images); WebP 480/800/native; `srcset`/`sizes`; lazy below the fold; no layout shift
- [x] "Illustrative image" overlays and "(illustrative image)" alt suffixes removed; footer disclosure on every page: "Architectural imagery is representative and may not depict completed Warsaw projects or specific manufacturer products." Terms §3 matches
- [x] Development notes removed from every build: "Awaiting client material" notices (6 pages), "(draft)" dates on Privacy and Terms, "Concept drawing" labels (drawings now carry plain captions), the "not connected on this preview" form panel. Internal notes stay in code comments and `docs/`
- [x] Inquiry form without a Formspree endpoint: the form is shown and validates; a valid submission is not sent and asks the visitor to call, keeping their entries (verified on an unconfigured build: no request leaves the page)
- [x] Content review of all nine pages: repetition removed (Modern Windows H2, energy paragraph, multifamily cell, home craft captions, footer service-area sentence), clearer restoration and replica wording, no new claims
- [x] Layout review at 390, 768, 1024, 1440 and 1920 px: home pathways no longer squeeze at 1024 px (buttons wrapped); For Professionals and Our Approach grids no longer leave a single orphan card; Historic Replicas "Restoration or replication?" gains an "An assessment looks at" list instead of an empty half
- [x] Tests: no overlay text on any photograph, no photograph repeated across pages, disclosure on every page, alt text never claims a project or product, development wording absent, every manifest photo has its files and no retired file remains
- [x] Lighthouse mobile: Home 95, Modern Windows 95, Historic Replicas 97, Restoration 96; accessibility and best practices 100; CLS 0
- [!] Real or newly generated photography: client (shot list in `IMAGE_REQUIREMENTS.md`); Modern Windows hero images first
- [!] Client to confirm launching with representative imagery under the footer disclosure (`docs/CLIENT_QUESTIONS.md` A.8) and the mockup images' origin (A.7)

## 14. Drawing replacement (27 Nov 2026) → `IMAGE_REQUIREMENTS.md`
Brief: replace the architectural line drawings, concept drawings, technical diagrams and window elevations with photorealistic imagery of the same subjects. **No image-generation tool was available, and every licensed-photo source tried was refused by the environment's network allowlist.** These were Wikimedia Commons, Unsplash, Pexels, Openverse, the Library of Congress and the NPS. Nothing was generated or downloaded.
- [x] Inventory of every public image: 8 drawings on 5 pages, plus the Aurora-era "conventional American double-hung" drawing that is gone from `main` but still on the live preview. No empty frames, no repeats, no unrealistic photos; resolution noted → `IMAGE_REQUIREMENTS.md` "Drawing-replacement audit"
- [x] All drawings removed, with `src/components/art/drawings.tsx` and the `ConceptPlate` fallback. Terms §3 no longer mentions drawings
- [x] Two replacements cut from boards that had been held back, cropped clear of what ruled them out:
  - `frame-section-sample`: the frame corner sample from the brand-book flat lay, cropped above the invented brochures, with its pseudo-text softened. It is on the For Professionals hero, right ("modern window technical sections").
  - `modern-window-wall`: from the "Historic / Modern split" board, cropped to the window wall without the coastal setting. It is the Our Approach pair's modern half.
- [x] Seven outstanding photographs registered as slots with file name, size, aspect, placement, alt text and a generation prompt each (`IMAGE_REQUIREMENTS.md` "Outstanding photographs"):
  - `home-approach`
  - `home-craft-dutchman`
  - `historic-replicas-hero-2`
  - `historic-replicas-lpc`
  - `restoration-hero-2`
  - `restoration-choice`
  - `our-approach-hero-historic`
- [x] Layouts adjust while a slot is empty, with no empty frames and no placeholders:
  - single 21:9 hero band (Historic Replicas, Restoration);
  - heading-left, text-right sections (landmarks, restoration or replication);
  - wider text (home "Our approach");
  - two equal detail photos (home);
  - text-first opening (Our Approach, until both halves of the pair exist).

  Saving a photograph restores the planned layout with no code change. This was verified with stand-in files in every slot.
- [x] `scripts/add-slot-photo.py`: writes `<slot>.webp` (at most 2400 px) and 480/800/1200/1600 px copies; `ArchImage` builds `srcset` from them and reads the real size from the WebP header. Optional `--grade` matches the representative set
- [x] Local captions where a representative photograph could be taken for a manufacturer's product (brief §6):
  - Modern Windows hero, under the Oknoplast heading;
  - For Professionals frame sample.

  Each goes automatically once photographs are saved in those slots.
- [x] Tests: no drawing, large SVG or empty frame on any page; ≥ 12 unique photographs; outstanding slots documented; WebP reader. Unit 55, e2e 143 passed, 13 skipped, 0 failed. Production build: robots, sitemap (9), canonicals, JSON-LD, `*.pages.dev` noindex unchanged; every image URL resolves; no "aurora". Lighthouse mobile 94–97, accessibility, best practices and SEO 100, CLS 0 → `docs/QA_REPORT.md` round 8
- [x] ~~The seven outstanding photographs~~: supplied by the client on 27–28 Nov (§15)

## 15. Generated photographs added (28 Nov 2026) → `IMAGE_REQUIREMENTS.md`
The client supplied the seven outstanding photographs as generated images in `warsaw-photo-assets/`, with a `README.txt` (commands, alt text, notes).
- [x] `warsaw-photo-assets/` added to the repository at the root, as in the client's copy (originals and README)
- [x] All seven added with `scripts/add-slot-photo.py <slot> warsaw-photo-assets/<slot>.webp --grade`:
  - `home-approach`
  - `home-craft-dutchman`
  - `historic-replicas-hero-2`
  - `historic-replicas-lpc`
  - `restoration-hero-2`
  - `restoration-choice`
  - `our-approach-hero-historic`

  Each became `<slot>.webp` plus 480/800/1200 px copies below its native width, with no upscaling.
- [x] Slot register: the README's alt text, `provenance: "representative"`, `subject` removed; the "full width until…" and "once both photos exist" notes removed
- [x] Every planned layout is back, with no code change to the pages:
  - hero pairs on Historic Replicas, Restoration and Our Approach;
  - photo columns in the landmarks and restoration-or-replication sections and in home "Our approach";
  - three photographs in the home window-details row.

  No drawing, large SVG or empty frame on any page (tested).
- [x] Each image reviewed for accuracy, artefacts, text, logos and faces, and for cropping at 390/768/1024/1440/1920 px. Every image matches its slot's ratio, so desktop crops are minimal. Findings per image are in `IMAGE_REQUIREMENTS.md`
- [x] Loading: the second, eager hero photograph of a pair now requests `fetchpriority="low"`, so the fonts and the first photograph come first on phones (where the second sits below the fold). Lighthouse mobile:
  - Home 97, Historic Replicas 96, Modern Windows 97;
  - Restoration 93, Our Approach 94, For Professionals 94;
  - accessibility, best practices and SEO 100 and CLS 0 on all.
- [x] Tests: slot photographs are now covered by the photograph test (load, `srcset`, `sizes`, alt text, no overlay, no claims), which also runs on Our Approach; a filled slot must have alt text and a provenance and no `subject`. Unit 56; e2e 145 passed, 13 skipped, 0 failed; production build checks unchanged (robots, sitemap of 9, canonicals, JSON-LD, `*.pages.dev` noindex); all 42 image tags resolve with alt text → `docs/QA_REPORT.md` round 9
- [!] **Meeting-rail cutaway (`restoration-choice`) is conceptual**: per the client's README it must be checked by a window specialist before public use (`docs/CLIENT_QUESTIONS.md` A.9)
- [~] Five of the seven are below their slots' minimum widths (1086–1536 px against 1200–1600 px): sharp on normal screens, soft on large high-density ones

## Launch blockers
1. Formspree account + confirmed notification email (A.2–A.3)
2. Client approval of the copy and the Oknoplast and Cypress wording (A.6)
3. Legal review of Privacy Policy and Terms (A.5)
4. Confirmation of warsawwp.com as the production domain, and timing to replace the coming-soon page (A.1)
5. If analytics is wanted at launch: GA4 property and measurement id (A.4)
6. Confirmation that the representative imagery may be used at launch, and where the mockup images came from (A.7–A.8); a window specialist's check of the meeting-rail cutaway on Window Restoration (A.9)
7. Merge any GitHub commits made since 3 Nov (see top)

Not blockers (can follow launch): real project and manufacturer photography to replace the representative set, company background, favicon choice, Supabase admin.
