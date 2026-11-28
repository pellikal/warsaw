# Image requirements

Brief §11. Every image on the public site: where it comes from, where it appears, what is wrong with it, and what should replace it. Updated 27 November 2026 after the photography and presentation pass. **Oknoplast and Cypress are the only manufacturers**, and only their imagery is requested.

## Where things stand

- **No image generation was available** in the development environment, so no new photographs were generated and none is claimed to have been. Every photograph on the site is a crop from the mockup boards the client supplied (3 Nov 2026), processed by `scripts/process-client-photos.py`. The boards appear to be AI-generated (garbled caption text, an invented Oknoplast brochure), so the photographs are **representative imagery**, not records.
- **Disclosure:** the per-image "Illustrative image" tags are gone. Every page's footer carries: *"Architectural imagery is representative and may not depict completed Warsaw projects or specific manufacturer products."* Terms of Use section 3 says the same.
- **No claims:** no photograph is captioned, described or alt-texted as a Warsaw project, a Warsaw workshop or employee, or an Oknoplast or Cypress product. An automated test checks the alt text of every representative photograph.
- **No duplicates:** each photograph appears on one page only (tested).
- **Drawings** (architectural line drawings with a short caption) fill the other positions. They are design elements and may stay after launch.
- **No manufacturer logos or certification badges** are used anywhere, and no image comes from Aurora or its website.
- **Resolution:** the crops are 1,086–1,275 px wide. That is sharp at normal desktop sizes, but soft on large high-density screens. Nothing was upscaled. Real photography at the minimum widths below should replace them before or soon after launch.

## Photography audit (27 November 2026)

Each image was reviewed for realism, resolution, accuracy to the service described, duplication, cropping, fit with the design, and window hardware and construction details.

| Image | Verdict | Findings | Displayed on |
|---|---|---|---|
| `brownstone-facade` | **Kept** | Convincing NYC brick rowhouse with a wood double-hung window; a man in an apron stands at the left of the original, so the crop always keeps him out of frame. Was duplicated. | Home hero, left (historic) |
| `highrise-interior` | **Kept** | Realistic high-rise living room with large window walls; premium and on-message. | Home hero, right (modern) |
| `loft-windows` | **Kept** | Realistic black-framed windows in a brick loft; reads as a large commercial or multifamily interior. | Home, "Architectural window distribution" |
| `wood-sash-detail` | **Kept** | Stained wood sash with bronze sash lifts on the bottom rails; plausible construction. Shallow focus, slightly soft. | Home, "Historic window preservation" |
| `mortise-tenon-joint` | **Added** | Pegged mortise-and-tenon joint in a molded rail: realistic and accurate joinery. From the "Historic Replica Specification" board, which had never been placed on the site. | Home, "Window details" (large) |
| `multipoint-hardware` | **Kept, recaptioned** | Handle and locking hardware on a dark sash edge. The old caption called the hardware "concealed" while the photo shows it exposed; the caption and alt text now describe what is visible. | Home, "Window details" (small) |
| `corner-glazing-terrace` | **Kept, regraded** | Realistic corner glazing and terrace doors in a high-rise apartment (luxury multifamily). It was the coolest image in the set; a small warm white-balance shift brings it into the warm-neutral range. | Modern Windows hero, left |
| `tilt-turn-handle` | **Added (reinstated)** | A hand on the handle of a tilt-and-turn sash opened inward, with the locking hardware along the edge: a realistic operating detail, replacing the unrealistic `tilt-turn-open`. It was retired on 27 Nov because, under the Oknoplast heading, it could read as an Oknoplast product. It returns under the footer disclosure with alt text that names no manufacturer, but that concern applies to both Modern Windows hero images: authorised Oknoplast photography should replace them first. | Modern Windows hero, right |
| `tilt-turn-open` | **Retired** | The sash leans sideways in the plane of the wall instead of tilting inward from the bottom: an unrealistic window configuration. | — |
| `sash-lock-fitting` | **Added** | Hands fitting a brass sash lock to the meeting rail of a wood window with arched glazing bars; realistic craftsmanship detail (hands only, no face). | Historic Replicas hero |
| `joinery-clamp` | **Kept** | Hands squaring a wood sash frame with clamps and chisels on the bench: traditional tools and repair craftsmanship. Was duplicated on the homepage; now on one page. | Window Restoration hero |
| `specification-samples` | **Kept, retouched** | Hands with a window corner sample, finish swatches, hardware and drawings. The specification sheet's illegible pseudo-text was softened, as if out of focus, so it no longer reads as garbled lettering; the crop keeps the partial face out of frame. | For Professionals hero |

Grade for the whole set (`scripts/process-client-photos.py`): saturation reduced slightly (0.88–0.93), a small warm shift on the four cool modern images, no other retouching except the softening noted above. WebP at 480 px, 800 px and native width; `srcset` and `sizes` on every image; the hero image loads with high priority and everything below the fold lazy-loads; width and height are set so nothing shifts. Lighthouse mobile after the pass: Home 95, Modern Windows 95, Historic Replicas 97, Restoration 96, CLS 0 on all.

### Considered and not used

| Source | Why not |
|---|---|
| "The Craftsman Workshop", left (craftsman at the bench) | Identifiable face; a no-face crop is only about 720 px wide and still reads as a Warsaw workshop and employee |
| "Design & Consultative Services", left (three people meeting) | Faces, posed as a client meeting; would read as Warsaw staff |
| "The Showroom", both photographs | Text printed across the middle; the showroom is not to be announced |
| "Historic / Modern split", right (coastal modern house) | Not a New York building |
| Brand-book flat lay | Invented Oknoplast brochure and "partnered with" wording; the small wood and profile samples are 440–514 px wide |

## How to replace an image

1. Save the photograph as `public/images/<slot>.webp` at or above the minimum width, in roughly the slot's aspect ratio. Optionally add `<slot>-mobile.webp` (portrait, about 1200 px wide) for phones.
2. In `src/content/image-slots.ts`, write that slot's `alt` text to describe the actual photograph, and set `provenance` to `project`, `manufacturer` or `licensed`.
3. Rebuild. The slot uses the file automatically. The build stops with a message if a real file has no alt text.

Keep a written record of who granted permission for every project and manufacturer photograph (owner, manufacturer contact, date). Do not download images from manufacturer websites without written permission. If replacement images are generated with an AI tool, keep them representative (no fake branding, no invented projects) and the footer disclosure in place.

## Slot by slot

"Source" is where the replacement should come from: **client** (Warsaw's own project or staff photography, with the owner's or person's consent), **manufacturer** (supplied or authorised in writing), or **licensed** (paid stock or commissioned work, clearly not presented as a Warsaw project).

| Page / section | Slot | Current image | Recommended replacement | Size / aspect | Source | Suggested alt text (edit to match the photo) |
|---|---|---|---|---|---|---|
| Home / hero, left | `home-hero-historic` | `brownstone-facade` (1275 px) | NYC brownstone or rowhouse façade with original or restored wood windows; ideally a Warsaw job | ≥ 2000 px, 3:2; phone crop 3:4 | Client, or licensed | "Brownstone façade in [neighborhood] with restored wood double-hung windows" |
| Home / hero, right | `home-hero-modern` | `highrise-interior` (1086 px) | Modern NYC building with large European tilt-and-turn windows, exterior or interior | ≥ 2000 px, 3:2; phone crop 3:4 | Manufacturer (Oknoplast, authorised) or client project | "Tilt-and-turn windows on a new multifamily building in [location]" |
| Home / Architectural window distribution | `home-distribution` | `loft-windows` (1086 px) | Commercial or multifamily interior with modern window systems | ≥ 1600 px, 4:3 | Manufacturer or client | "Floor-to-ceiling window system in a [building type] in [location]" |
| Home / Historic window preservation | `home-preservation` | `wood-sash-detail` (1274 px) | Close view of a restored or replica wood sash on a historic building | ≥ 1600 px, 4:3 | Client project or Cypress (authorised) | "Restored wood sash with divided lights on a [year/period] building" |
| Home / Window details, large | `home-craft-joinery` | `mortise-tenon-joint` (1182 px) | Joinery on a sash or frame, close up | ≥ 1600 px, 4:3 | Client or Cypress (authorised) | "Pegged mortise-and-tenon joint in a wood sash" |
| Home / Window details, small | `home-craft-hardware` | `multipoint-hardware` (1113 px) | Close-up of tilt-and-turn hardware on an actual product | ≥ 1200 px, 4:3 | Manufacturer (Oknoplast, authorised) | "Multipoint locking hardware on a tilt-and-turn window" |
| Home / Window details, small 2 | — (drawing) | Dutchman repair drawing | Optional: photograph of an actual Dutchman repair | ≥ 1200 px, 4:3 | Client | "Dutchman repair let into a sash rail" |
| Home / Our approach | — (drawing) | Six-over-six sash drawing | Fine to keep | — | — | — |
| Modern Windows / hero, left | `modern-windows-hero-1` | `corner-glazing-terrace` (1275 px) | Completed commercial or multifamily project with Oknoplast windows | ≥ 1600 px, 3:2 | Manufacturer (Oknoplast, authorised) or client project | "Oknoplast tilt-and-turn windows on [project], [location]" |
| Modern Windows / hero, right | `modern-windows-hero-2` | `tilt-turn-handle` (1112 px) | Oknoplast tilt-and-turn window shown open or in operation | ≥ 1600 px, 3:2 | Manufacturer (Oknoplast, authorised) or client project | "Oknoplast tilt-and-turn window opened inward in a [building type]" |
| Historic Replicas / hero, left | `historic-replicas-hero` | `sash-lock-fitting` (1180 px) | Installed Cypress replica windows on a historic façade, or a mahogany replica sash detail | ≥ 1600 px, 3:2 | Manufacturer (Cypress, authorised) or client project | "Mahogany replica windows on a landmarked rowhouse in [location]" |
| Historic Replicas / hero, right; Landmarks section | — (drawings) | Sash elevation; meeting-rail section | Fine to keep | — | — | — |
| Restoration / hero, left | `restoration-hero` | `joinery-clamp` (1139 px) | A restoration in progress (sash on the bench, frame repair on site) | ≥ 1600 px, 4:3 | Client, with owner consent | "Original sash being restored in Warsaw's workshop" (only if true) |
| Restoration / hero, right; Restoration or replication | — (drawings) | Dutchman detail; meeting-rail section | Optional before/after pair from a real job, never fabricated | — | Client | — |
| For Professionals / hero, left | `professionals-hero` | `specification-samples` (1116 px) | Window schedule or elevations on a table, or Warsaw meeting a design team (with consent) | ≥ 1600 px, 4:3 | Client, or licensed | "Window schedule and elevation drawings for a [project type]" |
| For Professionals / hero, right | — (drawing) | Tilt-and-turn elevation | Fine to keep | — | — | — |
| Our Approach / hero | `our-approach-hero` | Drawing (historic and modern window on one sheet) | Optional: photograph pairing a historic and a modern window | ≥ 2400 px, 21:9 (16:9 phones) | Client or licensed | "A restored historic window and a modern tilt-and-turn window" |
| All pages / header and footer logo | — | `/brand/warsaw-logo-black-*.{png,webp}`, `warsaw-logo-white-*.webp` | Approved logo, keep | — | — | Alt: "Warsaw Windows & Preservation" (already set) |
| All pages / favicon | — | `/favicon.ico`, `/brand/favicon-A-*.png` (clock tower from the logo) | **Needs client approval** (candidate A of two) | 512 px square source | Client approval | — |
| All pages / share image | — | `/brand/og-default.png` (1200×630, logo on ivory) | Optional per-page share images once real photography exists | 1200×630 | Client | — |

## Retired

These were removed from the site and from `public/images/`. The client's original mockups remain untouched in `assets/client-supplied/`.

| Image | Was on | Why removed |
|---|---|---|
| `tilt-turn-open` (27 Nov, photography pass) | Modern Windows hero | Unrealistic configuration: the sash leans sideways rather than tilting inward |
| `workshop-chisel` | Restoration hero | Identifiable (AI-generated) craftsman next to "We repair…", so it read as a Warsaw employee |
| `wood-corner-sample` | Historic Replicas, Our Approach | 514 px wide (blurry), and showed a modern hinged sample captioned as a replica's record |
| `profile-section` | Our Approach | 440 px wide; cropped from a flat lay that included an invented Oknoplast brochure |

## Shot list for replacement photography

The subjects the client asked for, by page. Every photograph should follow one direction: premium architectural photography, natural light, realistic materials and construction, warm neutral colour, restrained editing, no watermarks or invented branding, no unrealistic window configurations, and room for both a desktop and a phone crop.

- **Homepage:** historic New York brownstone architecture; premium modern architectural windows; a large commercial or multifamily interior; historic wood window craftsmanship.
- **Modern Windows:** European tilt-and-turn windows; luxury multifamily developments; commercial architectural windows; modern frame and hardware details.
- **Historic Window Replicas:** traditional mahogany wood windows; historic double-hung windows; historic architectural details; traditional craftsmanship and joinery.
- **Window Restoration:** historic wood sashes; wood repair and restoration; traditional woodworking tools; restoration workshop details.
- **For Professionals:** architectural window details; plans and generic window drawings; commercial building architecture.

### Who to ask, in priority order

1. **Warsaw's own work** with the owner's permission: restoration before and after (genuine, same window), sash on the bench, installed replicas, completed modern-window projects.
2. **Oknoplast:** written permission and supplied photography of completed commercial, multifamily, high-rise and hospitality projects and of tilt-and-turn products, including whether any project in their gallery was supplied by Warsaw.
3. **Cypress:** written permission and photography of installed historic replicas, mahogany detail, and workshop.
4. **Licensed stock or newly generated imagery** only for generic subjects (NYC streetscapes, drawings on a table, tools), never presented as Warsaw projects or manufacturer products.
5. **People** only with signed consent.

Manufacturer imagery is requested from **Oknoplast and Cypress only**. Nothing is to be downloaded from either manufacturer's website until permission is in writing.

Specification for supplied files: the largest original available (at least 2400 px on the long edge, 3000 px for the homepage hero), no text, watermarks or logos burned in, plus the photographer's name and the permission record.

## Image audit, manufacturer update (27 November 2026)

Checked every file in `public/images/`, `public/brand/` (Warsaw logos, favicon, share image) and `assets/client-supplied/`, plus every alt text, caption and slot description in the code.

| Finding | Result |
|---|---|
| Images from the former second manufacturer (Aurora) or its website | **None.** No file was ever downloaded from it; no mockup board shows its name or products. Nothing removed. |
| Aurora in alt text, captions or slot descriptions | None remain. |
| Where the photographs come from | All are crops of the client-supplied mockup boards, recorded crop by crop in `scripts/process-client-photos.py`. Three come from Oknoplast-themed boards (`corner-glazing-terrace`, `tilt-turn-handle`, `multipoint-hardware`); none shows Oknoplast branding. |
| Origin that cannot be verified | **Flag:** where the client obtained the images on the mockup boards (generated, stock, or taken from a website) cannot be established from the files. They appear AI-generated and are used only as representative imagery under the footer disclosure. The client is asked to confirm (`docs/CLIENT_QUESTIONS.md` A.7). |
