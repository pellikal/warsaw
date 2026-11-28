# Photo Plan — Warsaw Windows & Preservation

> **Drawing-replacement pass, 27 Nov 2026:** the architectural drawings mentioned below are retired; the site is photographic only. Outstanding photographs and their generation briefs are in `IMAGE_REQUIREMENTS.md`.

> **27 Nov 2026:** slot names and the list of photographs in use have changed. The current, authoritative list is `IMAGE_REQUIREMENTS.md` (repository root) and `src/content/image-slots.ts`. This file remains the record of where the client-supplied images came from and the generated-image prompt pack.

> **Manufacturer update, 27 Nov 2026:** Warsaw no longer works with Aurora. Oknoplast (architectural window distribution) and Cypress (historic window preservation) are the only manufacturers. Mentions of Aurora below are kept as the historical record and no longer describe the site; the current state is in `WARSAW_PROGRESS.md` §12.

3 November 2026. Inventory of the client-supplied images, where each photograph is used, what was held back and why, the photographs still needed, and a prompt pack for generating conceptual stand-ins.

## 1. What the client supplied

Ten files: nine website mockups (2752 × 1536 px; the flat lay is 2048 × 1529) with photographs placed inside them, plus the approved logo. The photographs were cut out of the mockups at full source resolution (about 1,100–1,300 px wide each), stopping above any caption text printed over them. The untouched originals are kept in `assets/client-supplied/`; the crops are reproduced by `scripts/process-client-photos.py`.

**Provenance.** The mockups appear to be AI-generated: the caption printed across the penthouse photo in the "Modern Systems" mockup is garbled ("Expansting NY penthouse and resporting…"), and the flat lay carries an invented Oknoplast brochure. The photographs inside them are therefore treated as **illustrative**. On the site each one carries a small "Illustrative image" tag and says so in its alt text. None is captioned as a Warsaw project, workshop, employee or a specific manufacturer's product. Please confirm which tool made them and that its terms allow commercial use.

## 2. Inventory: used and held back

| Source mockup | Photograph | Status | Where / why |
|---|---|---|---|
| Historic Replicas | Brownstone façade with ivy, man on stoop | **Used** `brownstone-facade` | Homepage hero (historic half, cropped to the window); Historic Replicas hero |
| Historic Replicas | Wood sash with bronze lifts | **Used** `wood-sash-detail` | Homepage pathway two |
| Historic / Modern split | Brownstone (same as above) | Duplicate | — |
| Historic / Modern split | Modern house on a coast | **Held** | Not a New York building; doesn't fit a NYC distributor. Available for a future residential page |
| Modern Systems | Corner glazing and terrace doors | **Used** `corner-glazing-terrace` | Modern Windows hero (left) |
| Modern Systems | Sash tilted open | **Used** `tilt-turn-open` | Modern Windows hero (right) |
| Modern Architectural Portfolio | High-rise living room, skyline | **Used** `highrise-interior` | Homepage hero (modern half) |
| Modern Architectural Portfolio | Loft with black-framed windows | **Used** `loft-windows` | Homepage pathway one |
| The Oknoplast Specification | Hand on tilt-and-turn handle | **Used** `tilt-turn-handle` | Modern Windows, Oknoplast section (captioned as the operating style, not as an Oknoplast product) |
| The Oknoplast Specification | Handle and multipoint hardware | **Used** `multipoint-hardware` | Homepage craft section |
| The Craftsman Workshop | Craftsman with chisel at bench | **Used** `workshop-chisel` | Restoration hero, paired with the Dutchman drawing |
| The Craftsman Workshop | Hands clamping a sash joint | **Used** `joinery-clamp` | Homepage craft section |
| Design & Consultative Services | Three people meeting at a table | **Held** | Prominent faces posed as a client meeting would read as Warsaw's team. Use only if the client accepts that, or replace with real staff photos taken with consent |
| Design & Consultative Services | Hands with corner sample and swatches | **Used** `specification-samples` | For Professionals hero |
| The Showroom | Wood double-hung being opened | **Held** | "EXPERIENCE THE CRAFT" is printed across the middle; removing it leaves a visible smear. Need the clean original |
| The Showroom | Modern room with table and sash | **Held** | Same: "EXPERIENCE THE PERFORMANCE" across the middle |
| Brand-book flat lay | Whole image | **Held** | Shows an invented Oknoplast brochure and "Partnered with Oknoplast" — implies an unverified partnership and mimics a manufacturer's branding |
| Brand-book flat lay | Wood window corner sample only | **Used** `wood-corner-sample` | Historic Replicas (compatibility); Our Approach (philosophy pair) |
| Brand-book flat lay | Modern frame profile section only | **Used** `profile-section` | Our Approach (philosophy pair) |
| Logo | Approved black logo | Already in use | Unchanged |

Thirteen photographs are used across 16 placements. Two appear twice (`brownstone-facade` and `wood-corner-sample`, never twice on one page). Drawings remain where no suitable photograph exists: homepage introduction, Dutchman detail (homepage and Restoration), Aurora section, LPC section, Restoration "why", For Professionals (paired with the samples photo), Our Approach opener and the Showroom.

## 3. How images behave on the site

- `src/content/images.ts` lists every photograph with its alt text, provenance, source crop and focal point. Components ask for a photograph by id and crop it to the layout with `object-fit` around that focal point, so one file serves every aspect ratio.
- Each photograph ships at 480 px, 800 px and native width as WebP (60–150 KB at full width), with `srcset`/`sizes`. The first hero photo loads eagerly with high priority; everything else lazy-loads.
- **Real photography always wins.** Each slot also has a planned file name. Drop a real photograph into `public/images/` with that name, rebuild, and it replaces the illustrative image with no code change:

| Planned file | Slot |
|---|---|
| `home-hero-historic.webp`, `home-hero-modern.webp` | Homepage hero halves |
| `modern-architecture.webp` | Homepage pathway one |
| `historic-brownstone.webp` | Homepage pathway two; Historic Replicas hero |
| `restoration-detail.webp` | Homepage craft (large) |
| `modern-glazing-detail.webp` | Homepage craft (small); Modern Windows Oknoplast section |
| `modern-architecture-wide.webp`, `modern-tilt-turn.webp` | Modern Windows hero pair |
| `window-profile-detail.webp` | Historic Replicas compatibility |
| `restoration-bench.webp` | Restoration hero |
| `professional-drawings.webp` | For Professionals hero |
| `window-joinery.webp` | Our Approach opener |
| `showroom.webp` | Showroom |
| `project-01.webp` | Projects (register it in `src/content/projects.ts`) |

## 4. Photographs still needed

### Priority 1 — before launch

1. **Clean originals of the client's images**, without text overlays, at full resolution (ideally ≥ 2400 px on the long edge): above all the two **showroom** photos, plus the rest so the hero can be sharper on large screens.
2. **Real Warsaw work** — any completed restoration, replica or installation, with the owner's permission and the photographer's name. Before-and-after pairs of restored sash are the single most valuable thing for the Restoration page and the Projects section.
3. **Oknoplast, with written permission for web and advertising use.** Their `/inspirations/` gallery has 34 projects, including the **Queens residence ("Realisation 6", PIXEL windows)** and **Seney Avenue, Mamaroneck (PIXEL + COMPACT)**. If either was a Warsaw installation, those are ideal. Also product photography for PAVA, PIXEL, MIRU EVO and HORIZON, and a tilt-and-turn hardware close-up. Sources: https://oknoplast.us/inspirations/ and https://oknoplast.us/get-inspired/ (Lookbooks). Status: **pending permission — nothing downloaded.**
4. **Cypress, with written permission**: replica double-hung (cords and weights), true divided lights, joinery and workshop photographs. Source: https://www.cypresswd.com/cypresswindows. Status: **pending permission.**
5. **The Ridgewood showroom** as it is now, even unfinished, or a render explicitly labelled as a concept.

### Priority 2 — to deepen the pages

6. **Restoration process on Warsaw jobs**: a Dutchman repair before and after, epoxy consolidation, raking out and re-bedding putty, restoration glass (its slight waver), restored hardware, a sash being rehung.
7. ~~**Aurora product photos** (double-hung, tilt-and-turn), only once the relationship is confirmed. The Aurora section keeps its drawing until then.~~ Withdrawn 27 Nov 2026: Warsaw no longer works with Aurora; request Oknoplast and Cypress imagery only (`IMAGE_REQUIREMENTS.md`).
8. **New York context exteriors**: a brownstone row in a historic district, a pre-war apartment façade, a new multifamily building. These can be licensed stock (Adobe Stock, Getty) or a commissioned photographer.
9. **People**, only if wanted: real staff photographed with consent. No staff, workshop or project images are invented on the site.

### Specification for anything supplied

Original files (JPEG/TIFF/PNG/HEIC), ≥ 2400 px on the long edge (≥ 3000 px for the homepage hero), landscape unless noted, natural light, no text, watermarks or logos burned in, and the photographer's name for the credit. Name the file what it shows; I'll do the optimisation.

## 5. Prompt pack for generated stand-ins

This environment can't generate images. These prompts are written for an image generator (ChatGPT/DALL·E, Midjourney, Adobe Firefly). Anything generated goes on the site tagged "Illustrative image", never as a real project or product. Export at the largest size available, landscape 3:2 unless noted.

Common suffix for every prompt:
> Photorealistic editorial architectural photography, natural warm daylight, restrained composition with negative space, muted palette of limestone, ivory, charcoal and deep olive, accurate window proportions and mullion geometry, no people, no text, no signage, no logos, no watermark, not glossy, no HDR look.

| File | Prompt (add the common suffix) | Ratio |
|---|---|---|
| `showroom.webp` | Interior of a small architectural window showroom in a converted Queens industrial building: a full-size wood double-hung window and a dark-framed tilt-and-turn window displayed side by side on freestanding plinths, exposed brick, polished concrete floor, a long stone table with drawings | 3:2 |
| `historic-district-street.webp` | Street-level view along a row of 1880s Brooklyn brownstones in autumn, stoops and cast-iron railings, original two-over-two wood double-hung windows, soft morning light | 3:2 |
| `restoration-putty.webp` | Close-up of a glazier's putty knife bedding a pane of old wavy glass into a wood sash with linseed oil putty, on a workbench | 4:3 |
| `restoration-dutchman.webp` | Close-up of a newly fitted Dutchman repair: a fresh piece of pale timber let into the weathered corner of an old painted wood window sill, crisp joint lines, before painting | 4:3 |
| `restoration-rehang.webp` | An old wood double-hung window sash, freshly restored and primed, leaning against a brownstone window opening, sash cords and pulley visible in the frame | 4:3 |
| `professional-drawings.webp` | Overhead view of architectural elevation drawings and a printed window schedule on a pale oak desk, a scale ruler, a pencil and a small window corner sample | 3:2 |
| `prewar-facade.webp` | Upward view of a pre-war Manhattan limestone apartment façade with regular rows of tall windows, carved lintels, clear sky | 3:2 |
| `new-multifamily.webp` | Contemporary mid-rise New York multifamily building with large dark-framed windows and terrace doors, brick and glass, late afternoon light | 3:2 |

Don't generate: completed "projects", named neighbourhoods presented as Warsaw's work, manufacturer products, or before-and-after transformations.
