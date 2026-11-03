# Requirements Matrix — Premium Redesign Brief (3 November 2026)

Phase 1 audit of the repository and the preview deployment against the redesign brief ("Contemporary Heritage + Editorial Portfolio"). Inputs read: the redesign brief text, the two mockup boards (design system, navigation concepts, page layouts, site structure, image direction), the original master brief, the logo instruction, and the approved logo file. **No creative-brief PDF was supplied with this request**; if one exists it should be attached, since the matrix below is built from the text brief and mockups only. The preview URL (`warsaw-5ty.pages.dev`) could not be fetched from this environment; the repository at commit `c8b9eea` is the build that was packaged for it.

Status key: **Complete** (meets the brief) · **Incomplete** (exists, needs change) · **Missing** (to build) · **Awaiting client** (cannot be completed without client input)

## Visual direction and tokens

| Requirement | Before this work | Status after redesign |
|---|---|---|
| Contemporary Heritage + Editorial Portfolio direction | "Architectural Folio": white/black with limestone/zinc grounds, Libre Caslon + Archivo | **Complete** — rebuilt on ivory/limestone/olive/charcoal/bronze, Playfair Display + Inter, editorial asymmetric grids |
| Colours Ivory #F5F2EB, Limestone #DCD3C4, Deep olive #343D30, Charcoal #24231F, Muted bronze #9C8060 | different palette | **Complete** — exact values as tokens; darker derivatives added only where AA contrast requires text-size use |
| Playfair Display headings, Inter body, efficient loading with fallbacks | Caslon/Archivo | **Complete** — self-hosted woff2 via `next/font/local`, `display: swap`, Georgia/system-ui fallbacks |
| Large architectural photography, warm backgrounds, thin dividers, whitespace, subtle transitions | partially | **Complete** for structure; **Awaiting client** for photography (see Image handling) |
| No gradient cards, glowing borders, icon grids, pills, repetitive three-card sections | compliant | **Complete** |
| Preserve the approved skyline logo exactly | compliant | **Complete** — unchanged files in `public/brand/`; the mockup's "WARSAW WINDOWS" wordmark is not used |

## Navigation

| Requirement | Before | Status |
|---|---|---|
| Desktop: logo left; Expertise dropdown; Our Approach; For Professionals; Projects (if verified); Contact; restrained "Upload Window Schedule / Request Bid" action | flat five-link nav + "Request a quote" | **Complete** — Expertise menu (three divisions), Our Approach, For Professionals, Contact, action "Upload window schedule"; Projects omitted from navigation (no verified portfolio) |
| Showroom and Resources via navigation or footer | Showroom in footer; no Resources | **Complete** — both in the footer and in the Expertise menu's secondary row |
| Not an oversized header or intrusive sidebar | 112 px header | **Complete** — 84 px, compacts to 64 px on scroll; no sidebar |
| Mobile: compact logo, accessible button, full-height ivory panel, quote action, touch targets, keyboard/SR | compliant except colours | **Complete** |

## Homepage

| Requirement | Before | Status |
|---|---|---|
| 1. Large architectural hero, meaningful headline, original copy, strong photography | diptych of placeholder plates | **Complete** for structure/copy; hero photograph **Awaiting client** (`home-hero.webp`, `home-hero-mobile.webp`); a drawn concept plate stands in and is labelled |
| 2. Two audience pathways (Modern Commercial & European Systems; Historic Preservation & Landmark Replicas) | three-column service index | **Complete** |
| 3. All three divisions exposed within the pathways | yes | **Complete** |
| 4. Editorial brand and craftsmanship introduction | preservation statement | **Complete** — rewritten |
| 5. Real project showcase only with verified photos | none | **Awaiting client** — section omitted; portfolio architecture built and hidden |
| 6. Professional window-schedule and bid CTA | yes | **Complete** |
| 7. Detail photography of materials and craftsmanship | placeholders | **Complete** as labelled concept drawings; photographs **Awaiting client** |
| 8. "New York Showroom Coming Soon — Ridgewood, Queens" | yes | **Complete** |
| 9. Refined final contact section | footer only | **Complete** |

## Internal pages

| Page | Requirement | Status |
|---|---|---|
| Modern Windows | Separate Oknoplast and Aurora; commercial vs domestic fit; accurate categories; verified specs; technical document request; commercial bid CTA | **Complete** for structure, fit and manufacturer-published categories; performance specifications **Awaiting client/manufacturer** (none published — no figures are shown) |
| Historic Replicas | Cypress offering; compatibility and profiles; restoration-vs-replica decision matrix; cautious LPC language; consultation CTA | **Complete** (LPC language verified against LPC's own documents in `research-notes/03`) |
| Restoration | Sash repair, Dutchman, epoxy, glazing/restoration glass, process documentation, assessment CTA | **Complete** for text and process; photographic process documentation **Awaiting client** |
| For Professionals | Architects/developers/builders; schedules and resources; stage and timeline; drawing upload prepared for backend | **Complete** — upload form exists and is disabled until the backend is configured |
| Our Approach | Actual process, verified experience, philosophy; no invented bios/awards/testimonials | **Complete** for process/philosophy; company history and credentials **Awaiting client** (nothing invented) |
| Projects | Editorial portfolio architecture; no fabricated projects; hidden until approved | **Complete** — content model and page built; route `noindex`, unlinked, absent from sitemap while empty |
| Showroom | Ridgewood coming soon; no address or date | **Complete** |
| Resources | Organised sections for spec sheets, CAD, performance docs; no fabricated values | **Complete** as structure with explicit "to be supplied" states; documents **Awaiting manufacturer authorisation** |
| Contact / Quote | Complete accessible forms; backend disabled/marked until integrated; integration points prepared | **Complete** — Supabase/Formspree/Turnstile/Resend integration code exists; forms show "not yet connected" until keys are set (brief: do not configure yet) |

## Image handling

| Asset (planned name) | Use | Status |
|---|---|---|
| `home-hero.webp` 16:9 / `home-hero-mobile.webp` 4:5 | homepage hero | **Awaiting client** — slot wired; drawn concept shown until supplied |
| `modern-architecture.webp` | Modern Windows hero | **Awaiting client** |
| `historic-brownstone.webp` | Historic Replicas hero | **Awaiting client** |
| `restoration-detail.webp` | Restoration page (genuine process photo) | **Awaiting client** |
| `window-joinery.webp` | Our Approach detail | **Awaiting client** |
| `professional-drawings.webp` | For Professionals intro | **Awaiting client** |
| `modern-glazing-detail.webp` | authorised manufacturer detail | **Awaiting manufacturer** |
| `project-01.webp` | genuine project only | **Awaiting client** |
| `showroom.webp` | real showroom or labelled concept | **Awaiting client** |
| Generated imagery never presented as real work | — | **Complete** — every stand-in is a line drawing captioned "Concept drawing", never a photograph |
| Optimised sizes, alt text, srcset, lazy loading, contrast | — | **Complete** — `ArchImage` renders `<picture>` with mobile variant, width/height for CLS, lazy except hero |

## Technical constraints

| Requirement | Status |
|---|---|
| Static export, Cloudflare Pages, `npm run build` → `out/` | **Complete** |
| No server-only features | **Complete** (build-time file checks only) |
| No DNS changes; no Supabase/Formspree/Resend configuration | **Complete** — untouched |
| Preserve existing code and functionality | **Complete** — forms, backend, tests retained |
| No unnecessary dependencies or recurring costs | **Complete** — no new runtime dependencies |
| SEO metadata, headings, sitemap, robots, canonicals for preview vs production | **Complete** — `NEXT_PUBLIC_INDEXING=true` is required for indexing; previews emit `noindex` and a disallow-all robots.txt |
| Test at mobile/tablet/laptop/wide; keyboard, focus, contrast, images, CLS, reduced motion | **Complete** — see `QA_REPORT.md` round 3 |

## Awaiting client (consolidated)

1. Photography for the nine planned slots, or authorisation to license stock for the conceptual-atmosphere ones.
2. Any completed, photographable project with client permission (enables the Projects section and homepage showcase).
3. Company history, people and credentials for Our Approach.
4. Manufacturer-authorised specification sheets, CAD details and NFRC performance data for Resources and Modern Windows.
5. Written confirmation of the Oknoplast, Aurora and Cypress relationships (unchanged from `CLIENT_QUESTIONS.md` A.3–A.5).
6. The creative-brief PDF referenced by the redesign brief, if one exists.
