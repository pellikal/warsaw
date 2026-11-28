# Image requirements

Brief §11. Every image on the public site, what is wrong with it today, and what should replace it. Updated 27 November 2026, including the manufacturer update of the same date: **Oknoplast and Cypress are the only manufacturers**, and only their imagery is requested.

## Where things stand

- **No real photographs yet.** Every photograph on the site is a crop from the client-supplied mockup boards, which appear to be AI-generated (garbled caption text, an invented Oknoplast brochure; see `docs/PHOTO_PLAN.md`). Each one carries a visible **"Illustrative image"** tag and says "(illustrative image)" in its alt text. None is captioned or described as a Warsaw project, employee, workshop or manufacturer product.
- **Drawings** (labelled "Concept drawing") fill the other positions. They are design elements and may stay after launch.
- **No manufacturer logos or certification badges** are used anywhere.
- **Manufacturer update (27 Nov 2026):** no image on the site, in `public/` or in `assets/client-supplied/` shows or came from the former second manufacturer (Aurora) or its website, so none needed removing. See "Image audit, manufacturer update" below.
- **Alt text:** every photograph has descriptive alt text and every drawing has an accessible label. None is missing.
- **Resolution:** the illustrative crops are 1,086–1,275 px wide, below what the larger slots need on wide or high-density screens (minimums below).

## How to replace an image

1. Save the photograph as `public/images/<slot>.webp` at or above the minimum width, in roughly the slot's aspect ratio. Optionally add `<slot>-mobile.webp` (portrait, about 1200 px wide) for phones.
2. In `src/content/image-slots.ts`, write that slot's `alt` text to describe the actual photograph, and set `provenance` to `project`, `manufacturer` or `licensed`.
3. Rebuild. The slot picks up the file automatically and the "Illustrative image" tag disappears. The build stops with a message if a real file has no alt text.

Keep a written record of who granted permission for every project and manufacturer photograph (owner, manufacturer contact, date). Do not download images from manufacturer websites without written permission.

## Slot by slot

"Source" is where the replacement should come from: **client** (Warsaw's own project or staff photography, with the owner's or person's consent), **manufacturer** (supplied or authorised in writing), or **licensed** (paid stock or commissioned work, clearly not presented as a Warsaw project).

| Page / section | Slot | Current image | Issue | Recommended replacement | Size / aspect | Source | Suggested alt text (edit to match the photo) |
|---|---|---|---|---|---|---|---|
| Home / hero, left | `home-hero-historic` | `/images/brownstone-facade-*.webp` (1275 px) | Illustrative (AI); too small for a half-screen hero | NYC brownstone or rowhouse façade with original or restored wood windows; ideally a Warsaw job | ≥ 2000 px, 3:2; phone crop 3:4 | Client, or licensed | "Brownstone façade in [neighborhood] with restored wood double-hung windows" |
| Home / hero, right | `home-hero-modern` | `/images/highrise-interior-*.webp` (1086 px) | Illustrative (AI); too small | Modern NYC building with large European tilt-and-turn windows, exterior or interior | ≥ 2000 px, 3:2; phone crop 3:4 | Manufacturer (authorised) or client project | "Tilt-and-turn windows on a new multifamily building in [location]" |
| Home / Architectural window distribution | `home-distribution` | `/images/loft-windows-*.webp` (1086 px) | Illustrative (AI) | Commercial or multifamily project with modern window systems | ≥ 1600 px, 4:3 | Manufacturer or client | "Floor-to-ceiling window system in a [building type] in [location]" |
| Home / Historic window preservation | `home-preservation` | `/images/wood-sash-detail-*.webp` (1274 px) | Illustrative (AI) | Close view of a restored or replica wood sash on a historic building | ≥ 1600 px, 4:3 | Client project | "Restored wood sash with divided lights on a [year/period] building" |
| Home / Window details, large | `home-craft-joinery` | `/images/joinery-clamp-*.webp` (1139 px) | Illustrative (AI); also used on the restoration page | Joinery or sash repair in progress, hands only unless the person consents | ≥ 1600 px, 4:3 | Client | "Sash joint being glued and clamped during restoration" |
| Home / Window details, small | `home-craft-hardware` | `/images/multipoint-hardware-*.webp` (1113 px) | Illustrative (AI); cropped from an Oknoplast-themed mockup (no branding visible) | Close-up of tilt-and-turn hardware on an actual product | ≥ 1200 px, 4:3 | Manufacturer (authorised) | "Multipoint locking hardware on a tilt-and-turn window" |
| Home / Window details, small 2 | — (drawing) | Dutchman repair drawing | Drawing | Optional: photograph of an actual Dutchman repair | ≥ 1200 px, 4:3 | Client | "Dutchman repair let into a sash rail" |
| Home / Our approach | — (drawing) | Six-over-six sash drawing | Drawing; fine to keep | — | — | — | — |
| Modern Windows / hero, left | `modern-windows-hero-1` | `/images/corner-glazing-terrace-*.webp` (1275 px) | Illustrative (AI); now under an H1 naming only Oknoplast, so it is a **first priority** to replace (the "Illustrative image" tag is what keeps it from reading as an Oknoplast product) | Completed commercial or multifamily project with Oknoplast windows | ≥ 1600 px, 3:2 | Manufacturer (Oknoplast, authorised) or client project | "Oknoplast tilt-and-turn windows on [project], [location]" |
| Modern Windows / hero, right | `modern-windows-hero-2` | `/images/tilt-turn-open-*.webp` (1274 px) | Illustrative (AI); same Oknoplast-H1 concern, **first priority** | Oknoplast tilt-and-turn window shown open, installed on a project | ≥ 1600 px, 3:2 | Manufacturer (Oknoplast, authorised) or client project | "Oknoplast tilt-and-turn window tilted open in a [building type], [location]" |
| Modern Windows / Oknoplast section | — (no image) | Text only | Intentional until Oknoplast supplies photography | Optional: one Oknoplast product or project photograph | ≥ 1200 px, 4:3 | Manufacturer (Oknoplast, authorised) | Describe the product shown |
| Modern Windows / project types, coordination, energy | — (no image) | Text only | Intentional | Optional: Oknoplast project photographs by building type (commercial, multifamily, high-rise, hospitality) | ≥ 1600 px, 3:2 | Manufacturer (Oknoplast, authorised) or client project | "Oknoplast windows on a [building type] in [location]" |
| Historic Replicas / hero, left | `historic-replicas-hero` | `/images/brownstone-facade-*.webp`, cropped to exclude a figure | Illustrative (AI); same picture as the home hero | Installed Cypress replica windows on a historic façade | ≥ 1600 px, 3:2 | Manufacturer (Cypress, authorised) or client project | "Mahogany replica windows on a landmarked rowhouse in [location]" |
| Historic Replicas / hero, right; Landmarks section | — (drawings) | Sash elevation; meeting-rail section | Drawings; fine to keep | — | — | — | — |
| Restoration / hero, left | `restoration-hero` | `/images/joinery-clamp-*.webp` (1139 px) | Illustrative (AI); duplicate of the home craft image | A Warsaw restoration in progress (sash on the bench, frame repair on site) | ≥ 1600 px, 4:3 | Client, with owner consent | "Original sash being restored in Warsaw's workshop" (only if true) |
| Restoration / hero, right; Restoration or replication | — (drawings) | Dutchman detail; meeting-rail section | Drawings; fine to keep | Optional before/after pair from a real job, never fabricated | — | Client | — |
| For Professionals / hero, left | `professionals-hero` | `/images/specification-samples-*.webp` (1116 px) | Illustrative (AI) with visible garbled "text" on the spec sheet | Window schedule or elevations on a table, or Warsaw meeting a design team (with consent) | ≥ 1600 px, 4:3 | Client, or licensed | "Window schedule and elevation drawings for a [project type]" |
| For Professionals / hero, right | — (drawing) | Tilt-and-turn elevation | Drawing; fine to keep | — | — | — | — |
| Our Approach / hero | `our-approach-hero` | Drawing (historic and modern window on one sheet) | Drawing used as a hero | Optional: photograph pairing a historic and a modern window | ≥ 2400 px, 21:9 (16:9 phones) | Client or licensed | "A restored historic window and a modern tilt-and-turn window" |
| All pages / header and footer logo | — | `/brand/warsaw-logo-black-*.{png,webp}`, `warsaw-logo-white-*.webp` | Approved logo, keep | — | — | — | Alt: "Warsaw Windows & Preservation" (already set) |
| All pages / favicon | — | `/favicon.ico`, `/brand/favicon-A-*.png` (clock tower from the logo) | **Needs client approval** (candidate A of two) | Client's choice of A or B | 512 px square source | Client approval | — |
| All pages / share image | — | `/brand/og-default.png` (1200×630, logo on ivory) | Same image for every page | Optional per-page share images once real photography exists | 1200×630 | Client | — |

## Retired on 27 November 2026

These were removed from the site and from `public/images/`. The client's original mockups remain untouched in `assets/client-supplied/`.

| Image | Was on | Why removed |
|---|---|---|
| `tilt-turn-handle` | Modern Windows, Oknoplast section | Cropped from the "Oknoplast Specification" mockup and placed under the Oknoplast heading, so it read as an Oknoplast product |
| `workshop-chisel` | Restoration hero | Shows an identifiable (AI-generated) craftsman next to "We repair…", so it read as a Warsaw employee |
| `wood-corner-sample` | Historic Replicas, Our Approach | 514 px wide (blurry), and showed a modern hinged sample captioned as a replica's record |
| `profile-section` | Our Approach | 440 px wide; cropped from a flat lay that included an invented Oknoplast brochure |

Also not used, as before: the two showroom mockups (text printed across them, and the showroom is not to be announced), the meeting photo (would read as Warsaw staff), the coastal house (not New York), and the brand-book flat lay as a whole (invented Oknoplast brochure).

## Photographs to request, in priority order

1. **Warsaw's own work** with the owner's permission: restoration before and after (genuine, same window), sash on the bench, installed replicas, completed modern-window projects.
2. **Oknoplast:** written permission and supplied photography of completed commercial, multifamily, high-rise and hospitality projects and of tilt-and-turn products, including whether any project in their gallery was supplied by Warsaw.
3. **Cypress:** written permission and photography of installed historic replicas, mahogany detail, and workshop.
4. **Licensed stock** only for generic subjects (NYC streetscapes, drawings on a table), never presented as Warsaw projects.
5. **People** only with signed consent.

Manufacturer imagery is requested from **Oknoplast and Cypress only**. Nothing is to be downloaded from either manufacturer's website until permission is in writing.

Specification for supplied files: the largest original available (at least 2400 px on the long edge, 3000 px for the homepage hero), no text, watermarks or logos burned in, plus the photographer's name and the permission record.

## Image audit, manufacturer update (27 November 2026)

Checked every file in `public/images/` (9 photographs, each in 2–3 widths), `public/brand/` (Warsaw logos, favicon, share image) and `assets/client-supplied/`, plus every alt text, caption and slot description in the code.

| Finding | Result |
|---|---|
| Images from the former second manufacturer (Aurora) or its website | **None.** No file was ever downloaded from it; no mockup board shows its name or products. Nothing removed. |
| Aurora in alt text, captions or slot descriptions | None remain (the only one was a replacement suggestion in this file, now Oknoplast). |
| Where the nine photographs come from | All are crops of the client-supplied mockup boards, recorded crop by crop in `scripts/process-client-photos.py`. Three come from Oknoplast-themed boards (`corner-glazing-terrace`, `tilt-turn-open`, `multipoint-hardware`); none shows Oknoplast branding. |
| Origin that cannot be verified | **Flag:** where the client obtained the images on the mockup boards (generated, stock, or taken from a website) cannot be established from the files. They appear AI-generated and stay only as tagged illustrative images. The client is asked to confirm (`docs/CLIENT_QUESTIONS.md` A.7). |
| Retained | All nine illustrative photographs, all drawings, the Warsaw logos, favicon and share image. |
