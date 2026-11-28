# Design System — Contemporary Heritage + Editorial Portfolio

Version 2, 3 November 2026. Replaces the Stage 2 "Architectural Folio" direction after the client's redesign brief fixed the visual direction, palette and typefaces. Implemented in `tailwind.config.ts`, `src/app/globals.css` and the components listed in §6.

## 1. What the brand has to hold

One company, two temperaments. Modern systems are about precision, geometry, light and performance data; historic work is about timber, hand skills, patience and permanence. The brief asks for a site that reads like a high-end architectural publication and a respected preservation specialist, built around a locked black-and-white logo.

The logo sets the terms: a fine black line illustration of a skyline above a heavy geometric wordmark. The imagery is photographic throughout. Architectural drawings once filled the positions without a photograph; since 27 Nov 2026 they are retired, and a section without its photograph is laid out without it. No image is presented as a Warsaw project, workshop or person unless it is one.

## 2. Tokens

### Colour (as approved)

| Token | Value | Use |
|---|---|---|
| `ivory` | #F5F2EB | page ground, header, form fields |
| `limestone` | #DCD3C4 | secondary bands, dividers, light plates |
| `limestone-deep` | #CBC0AD | hairlines on limestone, field borders |
| `olive` | #343D30 | hero, dark bands, primary buttons, dark plates |
| `olive-deep` | #2A3227 | primary button hover |
| `charcoal` | #24231F | all running text and headings, footer |
| `bronze` | #9C8060 | eyebrow rules, current-page hairline, hover underline — never body text. Since 27 Nov 2026 the focus ring is charcoal on light grounds and ivory on dark grounds, because bronze measured 2.5:1 on limestone |
| `bronze-text` | #6A533C | bronze at text sizes (eyebrow labels, "awaiting" notes, numerals) |
| `mute` | #5C574E | secondary text |
| `on-dark-mute` | #CFC6B4 | secondary text on olive and charcoal |
| `field` | #857C6E | form control borders (3.68:1 on ivory, meets WCAG 1.4.11) — added 27 Nov 2026 |
| `error` | #8C3A2E | form error text and borders (6.8:1 on ivory) — added 27 Nov 2026 |

Computed contrast (WCAG): charcoal/ivory 14.1 · charcoal/limestone 10.6 · mute/ivory 6.4 · mute/limestone 4.8 · bronze-text/ivory 6.3 · bronze-text/limestone 4.7 · ivory/olive 10.1 · on-dark-mute/olive 6.7 · bronze/ivory 3.3 (decorative and large text only). All text pairs meet AA; the supplied bronze is kept exactly for rules and accents and is not used for small text.

### Typography

- **Playfair Display** 400 for all headings and the large editorial statements. Self-hosted woff2 via `next/font/local`, `display: swap`, fallback Georgia / Times New Roman with metric adjustment.
- **Inter** variable (upright, weight axis) for body, navigation, labels, forms and tables. Fallback system-ui / Arial with metric adjustment.
- No third-party font requests; 2 files, ≈70 kB total.

Scale (17 px base): 7xl 88 · 6xl 72 (hero at ≥1280) · 5xl 58 · 4xl 46 (page titles mobile, h2 desktop) · 3xl 36 (h2) · 2xl 28 (h3, table heads) · xl 22 (dl terms, menu items) · lg 19 (standfirsts) · base 17 · sm 15 · xs 13 (labels, 0.14 em tracking).

Measure: body ≤ 38 rem (`max-w-prose`), standfirsts ≤ 44 rem. Headings `text-wrap: balance`, paragraphs `text-wrap: pretty`.

### Spacing and grid

12 columns to 1440 px; gutter `clamp(1.25rem, 4vw, 4.5rem)`; section band `clamp(4.5rem, 9vw, 9.5rem)`; short band `clamp(3rem, 6vw, 6rem)`. Editorial splits are asymmetric (7/5, 5/7, 6/5 with an empty column) and alternate sides down the page. Thin limestone dividers separate groups; there are no cards, shadows or gradients. The Expertise menu carries the single soft shadow on the site.

## 3. Navigation

Desktop (≥1024): a 84 px ivory bar — approved mark at 180 px wide on the left; Expertise (disclosure), Our approach, For professionals, Contact; one outlined action "Upload window schedule". After 32 px of scroll the bar compacts to 64 px and the mark to 150 px (CSS variable, 300 ms). Projects joins the bar automatically only when a verified project exists. The Expertise panel lists the three divisions in Playfair with one-line descriptors and a quieter row for the restoration-or-replica guide, Resources and Showroom.

Mobile: 72 px fixed bar, mark at 150 px, a 48 px menu button; a full-height ivory panel with the three divisions in Playfair, the rest in Inter, and the primary action. Escape closes; focus moves in and returns; body scroll locks.

## 4. Imagery

Every image position is an `ArchImage` slot that resolves in this order at build time:

1. **A photograph saved in the slot**: `public/images/<slot>.webp` plus optional `<slot>-<width>.webp` copies (turned into `srcset`) and `<slot>-mobile.webp`. `scripts/add-slot-photo.py` writes them; the slot register (`src/content/image-slots.ts`) holds its alt text and provenance.
2. **A manifest photograph** from `src/content/images.ts`: responsive WebP at 480/800/native width with `srcset`/`sizes`, width/height for CLS, cropped with `object-fit` around a stored focal point, lazy except the hero (preloaded, high priority). Each entry records its provenance: `illustrative` (representative imagery from the client's mockups), `manufacturer` (with permission) or `project`. Since the photography pass of 27 Nov 2026, representative photographs carry no overlay: the footer disclosure on every page covers them, and their alt text never claims a project or a product.
3. **Nothing.** Pages ask `hasPicture()` at build time and lay the section out without the slot: `HeroPair` shows a single 21:9 band instead of a pair; a text section with a photograph column becomes heading-left, text-right; the home details row becomes two equal photographs. Saving the photograph restores the planned layout. (The `ConceptPlate` drawings that used to fill these positions were retired on 27 Nov 2026.)

Layout: the client-supplied photographs are about 800–1,300 px wide, so they are used in diptychs and half-width plates (near 1:1 on a 1440 screen) rather than full-bleed. If a pair's second photograph is ever missing, `HeroPair` falls back to a single 21:9 band. No photograph appears on more than one page (tested). Where a representative photograph could be taken for a manufacturer's product, a one-line caption under it says it is not (Modern Windows and For Professionals heroes).

Photography direction for the client: historic plates warm and raking; modern plates cool and geometric; one subject per frame; captions name what is shown and, with permission, the project; manufacturer imagery only where authorised.

## 5. Motion

One orchestrated hero entrance (eyebrow, headline, standfirst, actions at 0/150/300/450 ms). Header compaction, menu chevron and underline colour transitions answer the person's actions. `prefers-reduced-motion` disables all of it.

## 6. Components

- `site/Logo` — the locked mark; black on ivory/limestone, white on charcoal; width by class, ratio fixed.
- `site/Header`, `site/ExpertiseMenu`, `site/NavLink`, `site/MobileNav`, `site/Footer`, `site/Container`.
- `art/ArchImage` (+ `Photo`, `hasPicture`), `art/Diptych` (+ `HeroPair`); photo manifest `content/images.ts`; slot register `content/image-slots.ts`.
- `editorial/Hero`, `editorial/HomeSections` (Pathways, Introduction, BidBand, CraftDetails, ShowroomNotice, ContactClose), `editorial/ProjectShowcase` (renders only with verified content), `editorial/PageIntro` (+ `SectionHead`, `DevelopmentNotice`).
- `forms/InquiryForm` (three workflows), `forms/ContactForm`, `forms/QuotePage`, `forms/fields`, `forms/Turnstile`.
- Buttons: `.btn-primary` (olive), `.btn-secondary` (charcoal outline), `.btn-on-dark`, `.btn-on-dark-solid`. Links: `.link-rule`, `.link-on-dark`. Label: `.eyebrow` (used once per section opener).

## 7. Writing

Sentence case throughout; plain verbs; CTAs say what happens ("Upload a window schedule", "Request an assessment"). Claims depending on a manufacturer, a regulator or a date are qualified and tracked in `CLIENT_QUESTIONS.md`. Nothing about the company's history, people or past projects is stated unless supplied.

## 8. Logo system (unchanged, as supplied)

Files in `public/brand/` are the client-approved mark processed only for the web (noise removed, transparent background, white rendition). Rules: black mark on ivory and limestone; white mark on charcoal; minimum 150 px wide on screen; clear space at least the cap height of "WARSAW" on all sides; never over imagery; never recoloured, outlined, shadowed, rotated or cropped. The "WARSAW WINDOWS" wordmark shown in the mockup boards is not the approved logo and is not used.
