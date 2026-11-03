# Design System and Creative Direction

Stage 2 deliverable: three distinct directions, a recommendation, and the token system implemented in the Stage 4 homepage prototype (`tailwind.config.ts`, `src/app/globals.css`).

## 1. What the brand has to hold

One company, two temperaments. Modern systems are about precision, geometry, light and performance data; historic work is about timber, hand skills, patience and permanence. The brief asks for two expressions of one brand with a Rolex/Bentley level of restraint, built around a locked black-and-white logo.

The logo itself sets the terms: a fine black line illustration of a skyline above a heavy geometric wordmark, on white. It is monochrome, drawn, and architectural. Anything the site does with colour, type and imagery has to sit comfortably next to it.

## 2. Three directions

### Direction A — "Architectural Folio" (recommended, built in the prototype)

- **Idea.** The site reads like a folio from an architectural practice: white paper, black ink, editorial serif headlines, a precise sans for everything else, and photographs placed as plates with captions. The two temperaments are expressed as *material grounds*: historic sections sit on limestone (the warm stone of brownstone cornices and lintels), modern sections on zinc (the cool grey of aluminium frames and roof flashing). The page is white between them.
- **Palette.** Paper `#FFFFFF`, Ink `#000000`, Body `#2A2A2A`, Mute `#616161`, Rule `#D9D6D0`, Limestone `#EBE7E0` (deep `#DED8CE`), Zinc `#E8EAED` (deep `#D5D9DE`), Bronze `#7D6240` (deep `#5E4A30`). Bronze is the only accent and is used for focus rings, the current-page hairline and one small rule per page; it references restored sash hardware rather than a "brand colour".
- **Typography.** *Libre Caslon Display* for h1/h2 (a Caslon with fine hairlines that reads as architectural and American; Caslon has been the typeface of American civic printing since the 18th century), *Libre Caslon Text* for h3 and long editorial passages, *Archivo* (variable weight) for navigation, body, specifications and interface. All self-hosted; no runtime font requests.
- **Layout.** 12-column grid to 1440 px, generous gutters (`clamp(1.25rem, 4vw, 4rem)`), vertical rhythm of one "band" (`clamp(4rem, 9vw, 9rem)`), content left-aligned throughout, hairline rules to separate sections instead of boxes. No cards, no icons, no numbered markers unless the content is a sequence.
- **Hero.** A diptych: the two-sentence headline sits across two columns, each sentence above the photograph that belongs to it (historic left on limestone, modern right on zinc). It is the one memorable move; everything after it is quiet.
- **Motion.** One orchestrated entrance on the homepage hero (headline, plates, standfirst at 0/150/300 ms). Hover: underline darkens, nav colour shifts to bronze. Nothing else moves. `prefers-reduced-motion` disables all of it.
- **Logo integration.** Black mark in the white header at natural proportions with clear space, white mark closing the page on the ink footer; the OG image is the mark on paper. The mark is never watermarked, faded, recoloured or cropped.
- **Why recommended.** It is the direction that lets the logo be the logo: the rest of the page is built from the same materials (black line, white ground) and adds only two stone tones and one metal. It is the most defensible reading of "Rolex/Bentley" — spend on typography and photography, nothing on decoration — and it gives historic and modern pages genuinely different atmospheres without two visual systems.

### Direction B — "Workshop and Gallery"

- **Idea.** A warmer, more tactile site that leans into craft on every page: full-bleed photography, a soft warm-grey ground throughout, serif used for body copy as well as headings, hand-drawn section rules echoing the logo's line quality, and the modern pages treated as a "gallery" within the same warm world.
- **Palette.** Warm grey `#F2EFEA` ground, Ink `#1C1A17`, Walnut `#4A3B2E` accent, Brass `#A07A3A` for links.
- **Typography.** *Cormorant Garamond* display + body, *Manrope* for interface.
- **Trade-off.** Stronger emotional pull for owners of historic houses; weaker for developers comparing NFRC data, who read warmth as less technical. Harder to keep the logo's pure black-on-white from looking out of place on a warm ground. The warm-cream-plus-serif combination is also now the most common look on generated websites, which the client specifically wants to avoid.

### Direction C — "Technical Monochrome"

- **Idea.** A strictly black-and-white site that takes the logo's monochrome literally: no tints at all, large photography in black and white with colour only inside the photographs of finished work, a grotesque sans for everything, data tables and section drawings as the visual language, very tight grid.
- **Palette.** `#FFFFFF`, `#000000`, one grey `#8A8A8A`.
- **Typography.** *Archivo* for everything, with a narrow width for specifications; no serif.
- **Trade-off.** Looks sophisticated to architects and reads instantly as "systems"; but it flattens the historic practice, which lives on warmth and material, and the brief asks explicitly for a refined serif for editorial headings.

**Recommendation: Direction A.** It satisfies every explicit brief instruction (serif headings, sans body, generous whitespace, two expressions of one brand, logo-centred identity) and avoids the generic tells of B and C.

## 3. Tokens (as implemented)

| Token | Value | Use |
|---|---|---|
| `paper` | #FFFFFF | page ground, header, cards-that-are-not-cards (form panel) |
| `ink` | #000000 | display type, primary buttons, footer, the logo |
| `body` | #2A2A2A | running text |
| `mute` | #616161 | secondary text, captions |
| `rule` | #D9D6D0 | hairlines, field borders |
| `limestone` / `limestone-deep` | #EBE7E0 / #DED8CE | historic section grounds, placeholder frames |
| `zinc` / `zinc-deep` | #E8EAED / #D5D9DE | modern section grounds, placeholder frames |
| `bronze` / `bronze-deep` | #7D6240 / #5E4A30 | focus ring, current-page hairline, stage notes |

Contrast (computed): body on paper 14.4:1; mute on paper 6.2:1; mute on limestone 5.0:1; mute on zinc 5.1:1; body on zinc 11.9:1; paper on ink 21:1; bronze on paper 5.7:1. All text pairs meet WCAG AA for normal text. (Mute was darkened from #6B6B6B after the first contrast check failed at 4.3:1 on limestone.)

### Type scale (17 px base, ratio ≈ 1.25)

| Step | Size / line-height | Face | Use |
|---|---|---|---|
| 6xl | 76 px / 1.0 | Caslon Display | homepage h1 at ≥1024 px |
| 5xl | 60 px / 1.04 | Caslon Display | h1 at ≥640 px |
| 4xl | 48 px / 1.08 | Caslon Display | h1 mobile; h2 desktop |
| 3xl | 36 px / 1.15 | Caslon Display | h2 |
| 2xl | 28 px / 1.25 | Caslon Text | h3, definition terms |
| lg | 19 px / 1.55 | Archivo or Caslon Text | standfirsts, editorial passages |
| base | 17 px / 1.6 | Archivo | body |
| sm | 15 px / 1.55 | Archivo | navigation, lists, captions |
| xs | 13 px / 1.5 | Archivo | hints, legal |

Measure: body ≤ 38 rem (`max-w-prose`), editorial columns ≤ 44 rem. Headings use `text-wrap: balance`; paragraphs `text-wrap: pretty`.

### Spacing and grid
- `gutter` = `clamp(1.25rem, 4vw, 4rem)`; `band` = `clamp(4rem, 9vw, 9rem)` vertical section padding.
- Site width 1440 px; 12 columns at ≥1024 px; most editorial sections use 7/5 or 6/5 splits with an empty column between.
- Header height 92 px (mobile) / 112 px (desktop), set as `--header-height` so the mobile navigation panel can sit beneath it.

### Components (in `src/components`)
- `site/Logo` — the locked mark, black or white, width-driven with the ratio fixed at 2467:1081.
- `site/Header`, `site/NavLink`, `site/MobileNav` — sentence-case navigation, bronze current-page hairline, outlined CTA; full-height mobile panel with large serif links, Escape-to-close, focus return, scroll lock.
- `site/Footer` — ink ground, white mark, pages, partners, service area, LL97 footnote.
- `editorial/Hero` — the diptych.
- `editorial/ServiceIndex` — three-column index under one hairline.
- `editorial/Band` — tone-ground section wrapper.
- `editorial/PlaceholderImage` — marked plate naming the intended photograph; replace with `next/image`.
- `editorial/PageIntro`, `DevelopmentNotice` — inner-page opening; discreet stage note.
- `forms/InquiryForm` — the three quote workflows (modern windows, historic replica, restoration) with upload, built on `forms/fields` and `forms/Turnstile`; `forms/ContactForm` — Formspree contact form; `forms/QuotePage` — shared quote-page layout.
- Buttons: `.btn-primary` (solid ink), `.btn-secondary` (hairline outline), `.btn-on-dark`. Links: `.link-rule` (hairline underline that darkens).

## 4. Photography direction (for the client's photographer or licensing)

- **Historic plates:** warm, natural daylight; raking light across timber; close detail of joinery, putty lines, hardware; brownstone and masonry façades with the window as subject; hands at work are welcome, faces are not required. No staged "craftsman portraits".
- **Modern plates:** overcast or soft light; frames as clean geometry; interiors looking out; city context through glass; anthracite and white frames; no renders presented as photographs (Oknoplast's own lookbook policy is a good model).
- **Composition:** one subject per frame, room for a caption, 3:2 or 4:5. Captions state what is shown and, where relevant, the manufacturer and the project name with permission.
- Until real photography is supplied, every image position holds a `PlaceholderImage` plate that says so.

## 5. Logo system (as supplied, unaltered)

Source: client JPEG, 2576 × 1438. Processing (see `scripts` note in `README.md`): JPEG noise removed from the white ground, artwork converted to an alpha-matted PNG, margins trimmed to 2467 × 1081 (ratio 2.282:1). No geometry, line weight or letterform was changed.

Files in `public/brand/`:
- `warsaw-logo-black.png` / `warsaw-logo-white.png` — full-resolution masters (transparent background).
- `warsaw-logo-{black,white}-{480,960}.png|webp` — header sizes (1× and 2× of ~220 px).
- `og-default.png` — 1200 × 630 social card, mark on paper.
- `favicon-A-*.png`, `favicon-candidate-A.ico` — clock-tower candidate (working default).
- `favicon-B-*.png`, `favicon-candidate-B.ico` — "W" candidate.

Rules: black mark on paper, limestone and zinc; white mark on ink only; minimum width 160 px on screen; clear space of at least the height of the "WARSAW" cap height on all sides; never placed over photography; never recoloured, outlined, shadowed, rotated or cropped. A future SVG tracing would improve crispness at large sizes and should be produced from the client's original vector file rather than by auto-tracing this raster.

## 6. Writing rules

Sentence case everywhere, including navigation. Plain verbs; CTAs say what happens ("Submit your window schedule", "Request a restoration assessment"). No eyebrow labels, no middle-dot meta strings, no arrows appended to links. Claims that depend on a manufacturer, a regulator or a date are written in qualified language and listed in `CLIENT_QUESTIONS.md`.
