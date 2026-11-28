# Image requirements

Brief §11. Every image on the public site: where it comes from, where it appears, what is wrong with it, and what should replace it. Updated 28 November 2026, after the seven generated photographs supplied by the client were added. **Oknoplast and Cypress are the only manufacturers**, and only their imagery is requested.

## Where things stand

- **Every image position on the public site has a photograph.** No architectural drawings, diagrams or empty frames remain, and a test fails if one appears.
- **The seven positions left open by the drawing removal now hold generated photographs supplied by the client** (`warsaw-photo-assets/`, with its `README.txt`). They were added with `scripts/add-slot-photo.py --grade` and use the README's alt text, with provenance `representative`. All planned layouts are back: the hero pairs on Historic Replicas, Restoration and Our Approach; the photo columns in the landmarks, restoration-or-replication and home "Our approach" sections; and the three-photo window-details row on the homepage.
- **Sources:** the client's mockup boards (13 crops) and the client's generated set (7 images). Nothing was generated or downloaded in the development environment. Licensed libraries were unreachable from it.
- **Representative imagery:** none of it is a record of Warsaw's work or a manufacturer's product. Every page's footer carries *"Architectural imagery is representative and may not depict completed Warsaw projects or specific manufacturer products."* Terms of Use section 3 says the same. There are no per-image overlays.
- **Specialist check needed:** the meeting-rail cutaway (`restoration-choice`) is conceptual. The client's README says it "must be checked by a window specialist before public use". It shows double-glazed units and a loose spline between the rails rather than the bevelled check rails of a traditional sash. It is on the site as requested, flagged for review before launch (`docs/CLIENT_QUESTIONS.md` A.9).
- **Local captions where an image could be taken for a product:**
  - **Modern Windows hero:** "Representative photographs of modern European windows, not of specific Oknoplast products or projects."
  - **For Professionals hero:** "Representative photographs; the frame section sample is not a specific manufacturer's product."
- **No claims:** no photograph is captioned, described or alt-texted as a Warsaw project, workshop or employee, or as an Oknoplast or Cypress product. This is tested for manifest and slot photographs alike.
- **No duplicates:** each photograph appears on one page only (tested).
- **Resolution:** the crops are 808–1,275 px wide and the generated images 1,086–1,536 px. Five of the seven generated images are below their slot's minimum width (noted per image below). Nothing was upscaled. All are sharp at normal desktop sizes and soft on large high-density screens.

## Drawing-replacement audit (27 November 2026)

Every public page was reviewed for architectural line drawings, concept drawings, technical illustrations, SVG window diagrams, empty image containers, missing, low-quality, repeated and unrealistic photographs.

### Drawings and diagrams found, and what replaced them

| # | Page / section | Drawing (SVG) | Brief's photographic equivalent | Now | Slot / file |
|---|---|---|---|---|---|
| 1 | Home / "Our approach" (right column) | Six-over-six double-hung sash in a masonry opening, elevation (`SashElevation`) | Six-over-six wood window in a brick or brownstone building | **Replaced** with the supplied generated photograph (six-over-six in brick, green sash). | `home-approach` |
| 2 | Home / "Window details" (third image) | Sash corner with a Dutchman repair (`DutchmanDetail`) | Dutchman repair, close-up | **Replaced** with the supplied generated photograph (timber patch in a painted bottom rail). | `home-craft-dutchman` |
| 3 | Historic Replicas / hero, right | Six-over-six double-hung sash in a masonry opening, elevation (`SashElevation`) | Six-over-six in a masonry opening; also the straight-on "conventional American double-hung elevation" | **Replaced** with the supplied generated photograph (six-over-six in a carved brownstone surround, straight on). | `historic-replicas-hero-2` |
| 4 | Historic Replicas / "Landmark windows and the LPC" | Section through the meeting rails (`MeetingRailSection`) | Meeting rails, close-up | **Replaced** with the supplied generated photograph (brass sash latch on the meeting rails). | `historic-replicas-lpc` |
| 5 | Window Restoration / hero, right | Sash corner with a Dutchman repair (`DutchmanDetail`) | Dutchman repair | **Replaced** with the supplied generated photograph (patched sash on the bench with plane and chisel). | `restoration-hero-2` |
| 6 | Window Restoration / "Restoration or replication" | Section through the meeting rails (`MeetingRailSection`) | Meeting rails, physical cutaway | **Replaced** with the supplied generated cutaway. **Conceptual: needs a window specialist's check before launch.** | `restoration-choice` |
| 7 | For Professionals / hero, right | Three-light European window with tilt-and-turn sashes, elevation (`TiltTurnElevation`) | Modern window technical sections: samples, cross sections, glazing, hardware | **Replaced** with `frame-section-sample`: a dark multi-chamber frame corner sample with double glazing and handle samples. It carries a local caption. | `professionals-hero-2` |
| 8 | Our Approach / hero | Historic six-over-six sash and modern three-light system on one sheet (`HeroComposition`) | Two photographs side by side: historic windows and modern European windows | **Replaced** with a pair: the supplied generated brownstone façade with ivy (historic) and `modern-window-wall` (modern). | `our-approach-hero-historic`, `our-approach-hero-modern` |
| — | Modern Windows / product section (Aurora-era page) | Double-hung sash in a conventional American format, elevation | Straight-on photograph of a traditional American double-hung window | **Already gone from `main`.** The section was removed with Aurora. The live preview (warsaw-5ty.pages.dev) still shows it until the new build is deployed. The straight-on elevation brief is folded into #3. | — |

Unused drawing components that were never placed (`FacadeBay`, `GlazingSection`) were deleted with the rest. The parked showroom page (`src/future/`, not public) no longer uses a drawing either.

### Other findings

| Check | Result |
|---|---|
| Empty image containers | None. Every slot has a photograph. If a slot file were removed, the section would be laid out without it rather than leaving a frame. Tested on every page. |
| Missing photographs | None since 28 Nov 2026 (the seven generated photographs were supplied). |
| Repeated photographs | None (tested). The ivy-covered brownstone on the "Historic / Modern split" board is the same picture as `brownstone-facade` (home hero), so it was not used again. |
| Unrealistic images | None on the site. `tilt-turn-open` was retired in the previous pass. Both new crops were checked for configuration: the frame sample shows a plausible multi-chamber profile, double glazing and spacer; the window wall shows fixed lights, transoms and a door in consistent frames. |
| Low quality | All photographs are below the slots' minimum widths (808–1,275 px against 1,200–2,000 px). The two new crops are the smallest (808 and 861 px). They are placed where they display at about 520–640 px wide on desktop. |
| Watermarks, fake logos | None. The frame sample is cropped above the invented "Oknoplast" brochure and away from the Warsaw logo book. The window wall is cropped away from the board's caption text. |
| SVG still on public pages | Interface icons only (menu chevrons, the logo files). The test caps SVG in page content at 48 px. |

## Generated photographs supplied by the client (28 November 2026)

The client generated the seven outstanding photographs from the briefs below and supplied them in `warsaw-photo-assets/` (kept in the repository as the originals, with the client's `README.txt`). Each was added with `python3 scripts/add-slot-photo.py <slot> warsaw-photo-assets/<slot>.webp --grade`. The script writes `public/images/<slot>.webp` plus 480/800/1200 px copies below the native width, with no upscaling. The alt text is the README's, and provenance is `representative`. Each was reviewed at 390, 768, 1024, 1440 and 1920 px.

| Slot | Size supplied | Verdict | Findings | Displayed on |
|---|---|---|---|---|
| `home-approach` | 1086×1448 (3:4; below the 1200 px minimum) | **Used** | Six-over-six wood double-hung, dark green, in red brick with a carved brownstone lintel and sill. Accurate configuration (upper sash outside the lower at the meeting rails), no text, logos or faces. The heaviest file (brick texture): 168 KB at 800 px, lazy-loaded. | Home, "Our approach", right column |
| `home-craft-dutchman` | 1448×1086 (4:3) | **Used** | A new timber piece let into the bottom rail of a weathered cream-painted sash, joints tight, grain along the rail. Realistic. | Home, "Window details", stacked under the hardware photo |
| `historic-replicas-hero-2` | 1536×1024 (3:2; below 1600 px) | **Used** | Straight-on six-over-six in a carved brownstone surround with corbels; true verticals. It also serves the "conventional American double-hung elevation" subject. | Historic Replicas hero, right |
| `historic-replicas-lpc` | 1254×1254 (1:1) | **Used** | Brass sash fastener closed across varnished meeting rails, glazing above and below. Plausible hardware and rails. | Historic Replicas, "Landmark windows and the LPC", right column |
| `restoration-hero-2` | 1448×1086 (4:3; below 1600 px) | **Used** | Old four-light sash on a bench with a new timber piece in the bottom rail, block plane, chisel and shavings. Distinct from the homepage Dutchman (wider, stripped wood, tools). | Window Restoration hero, right |
| `restoration-choice` | 1121×1402 (4:5; below 1200 px) | **Used, flagged** | Studio cutaway of two meeting rails with glazing and putty, and a clean mahogany end grain. **Conceptual:** it shows double-glazed units and a loose spline between the rails rather than traditional bevelled check rails. The client's README requires a window specialist's check before public use (`docs/CLIENT_QUESTIONS.md` A.9). | Window Restoration, "Restoration or replication", right column |
| `our-approach-hero-historic` | 1448×965 (3:2; below 1600 px) | **Used** | Brownstone façade with ivy, stoop railings and wood double-hung windows in carved surrounds, in warm late light. An alternate composition (not the three-window elevation in the brief); the tops of the upper sashes are cropped. Pairs with `modern-window-wall`. | Our Approach hero, left |

### Generation briefs, as issued

Kept as the record. They can be reused if any of these images is regenerated at a higher resolution, at least each slot's minimum width.

**Style block** (append to every prompt):

> Photorealistic architectural photograph, premium editorial quality, natural daylight, warm neutral colour palette (ivory, oak, brick, deep green), realistic wood grain, old glass with soft reflections, real metal and masonry textures, true vertical lines, shot on a full-frame camera, restrained editing. No people's faces, no text, no lettering, no logos, no brand names, no watermarks.

**Negative prompt** (where the tool supports one):

> text, letters, signage, logo, watermark, brand, face, extra muntins, warped or curved glazing bars, mismatched panes, floating hardware, impossible sash configuration, CGI, 3D render, illustration, drawing, blueprint, HDR halos, oversaturated, fisheye, tilt-shift

### 1. `home-approach`: Home, "Our approach" (right column)

- **File:** `public/images/home-approach.webp`
- **Size:** 1800 × 2400 px, portrait 3:4 (minimum 1200 px wide)
- **Placement:** homepage, the "Precision for new buildings. Patience for old ones." section, right-hand column (about 30% of the page width on desktop; full width on phones)
- **Alt text:** "Six-over-six wood double-hung window in a red-brick wall, with a brownstone lintel and sill"
- **Prompt:** Exterior architectural photograph of a single historic six-over-six wood double-hung window set in the red-brick wall of a nineteenth-century New York rowhouse. Painted wood sashes in deep green, slender muntins dividing each sash into six panes (three across, two high) of old glass with gentle wavy reflections. The upper sash sits outside the lower sash and the meeting rails line up at mid-height. Carved brownstone lintel above, projecting brownstone sill below, brick in running bond with weathered mortar. Soft overcast morning light, camera at window height, nearly square-on with a slight angle from the left. Portrait 3:4 framing with brick showing on all four sides of the window.

### 2. `home-craft-dutchman`: Home, "Window details" (third photograph)

- **File:** `public/images/home-craft-dutchman.webp`
- **Size:** 2400 × 1800 px, landscape 4:3 (minimum 1200 px wide)
- **Placement:** homepage, "The window details that decide how long a window lasts", stacked under the hardware photograph (once it exists, the section returns to one large and two small photographs)
- **Alt text:** "Dutchman repair: a new piece of matching wood let into the bottom rail of an old painted sash"
- **Prompt:** Close-up photograph of a Dutchman repair in the bottom rail of an old painted wood window sash: a rectangular piece of new, unpainted Douglas fir has been let into the rail where rot was cut out, its grain running the same direction as the original wood, with crisp, tight glued joint lines on all four sides. Around it, the original wood carries worn layers of old cream paint; a strip of glazing putty and old glass shows above the rail. The sash lies flat on a wooden workbench. Raking natural window light from the left picks out the grain and the joint lines. 90 mm macro lens, shallow depth of field, landscape 4:3.

### 3. `historic-replicas-hero-2`: Historic Replicas, hero (right)

- **File:** `public/images/historic-replicas-hero-2.webp`
- **Size:** 2400 × 1600 px, landscape 3:2 (minimum 1600 px wide)
- **Placement:** top of the Historic Replicas page, beside the sash-lock photograph (once it exists, the full-width single photograph becomes a pair)
- **Alt text:** "Six-over-six wood double-hung window in a brownstone façade, seen straight on"
- **Prompt:** Straight-on architectural elevation photograph of a traditional American six-over-six wood double-hung window in a New York brownstone façade. Camera centred on the window and perpendicular to the wall, all lines perfectly vertical and horizontal, like an architect's elevation. Dark-stained mahogany sashes with narrow muntins, each sash divided into six panes (three across, two high); the upper sash sits slightly outside the lower sash at the meeting rails. Carved brownstone lintel and sill, deep brownstone reveals, the interior dark behind the glass with faint reflections of street trees. Soft, even daylight without hard shadows. Landscape 3:2, window centred with brownstone on both sides.

### 4. `historic-replicas-lpc`: Historic Replicas, "Landmark windows and the Landmarks Preservation Commission"

- **File:** `public/images/historic-replicas-lpc.webp`
- **Size:** 2400 × 2400 px, square 1:1 (minimum 1200 px wide)
- **Placement:** Historic Replicas page, right-hand column of the landmarks section (once it exists, the section returns to text on the left, photograph on the right)
- **Alt text:** "Meeting rails of a mahogany double-hung window, with a brass sash lock closed across them"
- **Prompt:** Close-up interior photograph of the meeting rails of a traditional wood double-hung window: the bottom rail of the upper sash and the top rail of the lower sash overlap where the two sashes meet, their bevelled check rails interlocking. A brass cam sash lock sits closed across the two rails. Clear-finished mahogany with straight grain, old glass above and below with soft reflections, neat glazing putty lines along the muntins. Natural side light from the window, 90 mm lens, focus on the meeting rails with the glass falling softly out of focus. Square 1:1 framing.

### 5. `restoration-hero-2`: Window Restoration, hero (right)

- **File:** `public/images/restoration-hero-2.webp`
- **Size:** 2400 × 1800 px, landscape 4:3 (minimum 1600 px wide)
- **Placement:** top of the Window Restoration page, beside the joinery photograph (once it exists, the full-width single photograph becomes a pair)
- **Alt text:** "Old wood sash on a workbench with a new Dutchman glued into the bottom rail and planed flush"
- **Prompt:** Photograph of an old wood window sash lying on a restoration workbench mid-repair: a Dutchman (a new piece of clear pine) has been glued into the lower corner of the bottom rail and planed flush, the paler new wood contrasting with the paint-stripped original, grain aligned. Old wavy glass still in the sash, glazing putty partly raked out, a bench chisel and a block plane beside it, a few wood shavings. Hands may appear at the edge of the frame, but no face. Soft daylight from a workshop window, 35–50 mm lens at a three-quarter overhead angle. Landscape 4:3. Different from the homepage Dutchman close-up: wider, stripped wood, the whole corner of the sash visible.

### 6. `restoration-choice`: Window Restoration, "Restoration or replication: an assessment decides"

- **File:** `public/images/restoration-choice.webp`
- **Size:** 1920 × 2400 px, portrait 4:5 (minimum 1200 px wide)
- **Placement:** Window Restoration page, right-hand column of the restoration-or-replication section (once it exists, the section returns to text on the left, photograph on the right)
- **Alt text:** "Cutaway section through the meeting rails of a wood double-hung window, showing how the two sashes meet"
- **Prompt:** Studio photograph of a physical cutaway sample: a short length of both sashes of a traditional wood double-hung window, sawn through vertically at the meeting rails so the profile is seen end-on. It shows the bevelled check rails meeting, the glazing rabbets with two panes of glass held in putty, and the parting bead between the sashes. Clean saw-cut mahogany end grain, crisp edges. The sample stands on a pale limestone surface against a warm neutral background. Soft diffused window light from the left, 100 mm macro lens, everything sharp. Portrait 4:5 with the section filling the centre.

### 7. `our-approach-hero-historic`: Our Approach, hero (left)

- **File:** `public/images/our-approach-hero-historic.webp`
- **Size:** 2400 × 1600 px, landscape 3:2 (minimum 1600 px wide)
- **Placement:** top of the Our Approach page, left of the modern window wall (`modern-window-wall`); the pair appears only once this photograph exists
- **Alt text:** "Three six-over-six wood double-hung windows on a brick rowhouse, with brownstone lintels and sills"
- **Prompt:** Exterior photograph of historic six-over-six wood double-hung windows on a nineteenth-century New York brick rowhouse: three windows in a row on one floor, each with a brownstone lintel and sill. Wood sashes painted warm off-white, slender muntins, old glass with gentle reflections of a tree-lined street. Shot from across the street at second-floor height with a long lens, so the façade is flat and verticals are true. Soft late-afternoon light, warm neutral tones. Landscape 3:2, with the windows filling the frame about as fully as the window wall in the modern photograph it sits beside.

## Photography audit

Each image was reviewed for realism, resolution, accuracy to the service described, duplication, cropping, fit with the design, and window hardware and construction details.

| Image | Verdict | Findings | Displayed on |
|---|---|---|---|
| `brownstone-facade` | **Kept** | Convincing NYC brick rowhouse with a wood double-hung window. A man in an apron stands at the left of the original, so the crop always keeps him out of frame. | Home hero, left (historic) |
| `highrise-interior` | **Kept** | Realistic high-rise living room with large window walls; premium and on-message. | Home hero, right (modern) |
| `loft-windows` | **Kept** | Realistic black-framed windows in a brick loft; reads as a large commercial or multifamily interior. | Home, "Architectural window distribution" |
| `wood-sash-detail` | **Kept** | Stained wood sash with bronze sash lifts on the bottom rails; plausible construction. Shallow focus, slightly soft. | Home, "Historic window preservation" |
| `mortise-tenon-joint` | **Kept** | Pegged mortise-and-tenon joint in a molded rail; realistic and accurate joinery. | Home, "Window details" (left, now equal size with the hardware photo) |
| `multipoint-hardware` | **Kept** | Handle and locking hardware on a dark sash edge; the caption describes what is visible. | Home, "Window details" (right) |
| `corner-glazing-terrace` | **Kept, captioned** | Realistic corner glazing and terrace doors in a high-rise apartment. Under the Oknoplast heading it now has a local caption saying it is not a specific Oknoplast product or project. | Modern Windows hero, left |
| `tilt-turn-handle` | **Kept, captioned** | A hand on the handle of an inward-opening tilt-and-turn sash; same local caption. | Modern Windows hero, right |
| `sash-lock-fitting` | **Kept** | Hands fitting a brass sash lock to a meeting rail. Paired again with the generated straight-on elevation. | Historic Replicas hero, left |
| `joinery-clamp` | **Kept** | Hands squaring a sash frame with clamps and chisels on the bench. Paired again with the generated Dutchman-on-the-bench photograph. | Window Restoration hero, left |
| `specification-samples` | **Kept** | Hands with a window corner sample, finish swatches, hardware and drawings; the sheet's illegible pseudo-text is softened. | For Professionals hero, left (wider column) |
| `frame-section-sample` | **Added** | Dark multi-chamber window frame corner sample cut to show the profile, double glazing and spacer, beside two handle samples on marble. Replaces the tilt-and-turn elevation drawing ("modern window technical sections"). The drawing sheet's pseudo-text is softened; the crop stops above the invented brochures. 808 px wide. It carries a local caption saying it is not a specific manufacturer's product. | For Professionals hero, right |
| `modern-window-wall` | **Added** | Dark-framed modern window wall with transoms and trees reflected in the glass, the modern half of the Our Approach pair. Cropped to the window wall so the coastal setting that ruled the board out (sky, sea, beach planting) is gone. 861 px wide. | Our Approach hero, right |

Grade for the whole set (`scripts/process-client-photos.py`): saturation reduced slightly (0.88–0.93), a small warm shift on the cool modern images, no other retouching except the softening noted above. WebP at 480 px, 800 px and native width (a standard width within 10% of the native width is skipped). Every image has `srcset`, `sizes`, width and height, so nothing shifts. The hero image loads with high priority and everything below the fold lazy-loads.

### Considered and not used

| Source | Why not |
|---|---|
| "The Craftsman Workshop", left (craftsman at the bench) | Identifiable face. A no-face crop is only about 720 px wide and still reads as a Warsaw workshop and employee. |
| "Design & Consultative Services", left (three people meeting) | Faces, posed as a client meeting; would read as Warsaw staff. |
| "The Showroom", both photographs | Text printed across the middle (it crosses the window that would have served as a double-hung elevation); the showroom is not to be announced. |
| "Historic / Modern split", left (ivy-covered brownstone) | The same picture as `brownstone-facade` on the home hero; using it again would repeat a photograph. |
| Brand-book flat lay, wood corner sample (top left) | A hinged casement-style sample, not a double-hung meeting rail or a historic sash; it would misrepresent the subject. |
| Brand-book flat lay, brochures and book | Invented Oknoplast brochure, "partnered with" wording, Warsaw logo book. |

## How to replace an image

1. `python3 scripts/add-slot-photo.py <slot> <image file>`. Or save a single WebP as `public/images/<slot>.webp` at or above the minimum width, in roughly the slot's aspect ratio. Optionally add `<slot>-mobile.webp` (portrait, about 1200 px wide) for phones.
2. In `src/content/image-slots.ts`, write that slot's `alt` text to describe the actual photograph, and set `provenance` to `project`, `manufacturer`, `licensed` or `representative`. Remove the slot's `subject` once it is filled.
3. Rebuild. The slot uses the file automatically, in place of the representative image, and any section laid out without it returns to its full layout. The build stops with a message if a file has no alt text.

Keep a written record of who granted permission for every project and manufacturer photograph (owner, manufacturer contact, date). Do not download images from manufacturer websites without written permission. If images are generated with an AI tool, keep them representative (no fake branding, no invented projects) and the footer disclosure in place.

## Slot by slot

"Source" is where the replacement should come from: **client** (Warsaw's own project or staff photography, with the owner's or person's consent), **manufacturer** (supplied or authorised in writing), **licensed** (paid stock or commissioned work, clearly not presented as a Warsaw project), or **generated** (the briefs above; representative only).

| Page / section | Slot | Current image | Recommended replacement | Size / aspect | Source | Suggested alt text (edit to match the photo) |
|---|---|---|---|---|---|---|
| Home / hero, left | `home-hero-historic` | `brownstone-facade` (1275 px) | NYC brownstone or rowhouse façade with original or restored wood windows; ideally a Warsaw job | ≥ 2000 px, 3:2; phone crop 3:4 | Client, or licensed | "Brownstone façade in [neighborhood] with restored wood double-hung windows" |
| Home / hero, right | `home-hero-modern` | `highrise-interior` (1086 px) | Modern NYC building with large European tilt-and-turn windows | ≥ 2000 px, 3:2; phone crop 3:4 | Manufacturer (Oknoplast, authorised) or client project | "Tilt-and-turn windows on a new multifamily building in [location]" |
| Home / Architectural window distribution | `home-distribution` | `loft-windows` (1086 px) | Commercial or multifamily interior with modern window systems | ≥ 1600 px, 4:3 | Manufacturer or client | "Floor-to-ceiling window system in a [building type] in [location]" |
| Home / Historic window preservation | `home-preservation` | `wood-sash-detail` (1274 px) | Close view of a restored or replica wood sash on a historic building | ≥ 1600 px, 4:3 | Client project or Cypress (authorised) | "Restored wood sash with divided lights on a [year/period] building" |
| Home / Our approach | `home-approach` | Generated, supplied (1086 px) | A real six-over-six window on a Warsaw job, or a larger generated image | ≥ 1200 px, 3:4 | Client, or generated | Set (README) |
| Home / Window details, left | `home-craft-joinery` | `mortise-tenon-joint` (1182 px) | Joinery on a sash or frame, close up | ≥ 1600 px, 4:3 | Client or Cypress (authorised) | "Pegged mortise-and-tenon joint in a wood sash" |
| Home / Window details, right | `home-craft-hardware` | `multipoint-hardware` (1113 px) | Tilt-and-turn hardware on an actual product | ≥ 1200 px, 4:3 | Manufacturer (Oknoplast, authorised) | "Multipoint locking hardware on a tilt-and-turn window" |
| Home / Window details, third | `home-craft-dutchman` | Generated, supplied (1448 px) | A real Dutchman repair from a Warsaw job | ≥ 1200 px, 4:3 | Client | Set (README) |
| Modern Windows / hero, left | `modern-windows-hero-1` | `corner-glazing-terrace` (1275 px), captioned | Completed project with Oknoplast windows | ≥ 1600 px, 3:2 | Manufacturer (Oknoplast, authorised) or client project | "Oknoplast tilt-and-turn windows on [project], [location]" |
| Modern Windows / hero, right | `modern-windows-hero-2` | `tilt-turn-handle` (1112 px), captioned | Oknoplast tilt-and-turn window in operation | ≥ 1600 px, 3:2 | Manufacturer (Oknoplast, authorised) or client project | "Oknoplast tilt-and-turn window opened inward in a [building type]" |
| Historic Replicas / hero, left | `historic-replicas-hero` | `sash-lock-fitting` (1180 px) | Installed Cypress replicas or a mahogany replica sash detail | ≥ 1600 px, 3:2 | Manufacturer (Cypress, authorised) or client project | "Mahogany replica windows on a landmarked rowhouse in [location]" |
| Historic Replicas / hero, right | `historic-replicas-hero-2` | Generated, supplied (1536 px) | Installed replicas, straight on | ≥ 1600 px, 3:2 | Client or Cypress (authorised) | Set (README) |
| Historic Replicas / Landmarks section | `historic-replicas-lpc` | Generated, supplied (1254 px) | Meeting rails of a real replica or restored sash | ≥ 1200 px, 1:1 | Client or Cypress (authorised) | Set (README) |
| Restoration / hero, left | `restoration-hero` | `joinery-clamp` (1139 px) | A restoration in progress | ≥ 1600 px, 4:3 | Client, with owner consent | "Original sash being restored in Warsaw's workshop" (only if true) |
| Restoration / hero, right | `restoration-hero-2` | Generated, supplied (1448 px) | A genuine repair from a Warsaw job (never a fabricated before/after) | ≥ 1600 px, 4:3 | Client | Set (README) |
| Restoration / Restoration or replication | `restoration-choice` | Generated cutaway, supplied (1121 px). **Specialist check needed** | A photographed real meeting-rail section sample, or a cutaway approved by a window specialist | ≥ 1200 px, 4:5 | Client, or specialist-approved | Set (README) |
| For Professionals / hero, left | `professionals-hero` | `specification-samples` (1116 px) | Window schedule or elevations on a table | ≥ 1600 px, 4:3 | Client, or licensed | "Window schedule and elevation drawings for a [project type]" |
| For Professionals / hero, right | `professionals-hero-2` | `frame-section-sample` (808 px), captioned | Photographed frame section and hardware samples (authorised if branded) | ≥ 1200 px, 4:3 (about 1:1 on desktop) | Manufacturer (authorised), client or licensed | "Corner section sample of a [system] window frame with double glazing" |
| Our Approach / hero, left | `our-approach-hero-historic` | Generated, supplied (1448 px) | Historic windows on a Warsaw job | ≥ 1600 px, 3:2 | Client, or generated | Set (README) |
| Our Approach / hero, right | `our-approach-hero-modern` | `modern-window-wall` (861 px) | A modern window wall on a New York building | ≥ 1600 px, 3:2 | Manufacturer (authorised) or client | "Modern window wall on a [building type] in [location]" |
| All pages / header and footer logo | — | `/brand/warsaw-logo-black-*.{png,webp}`, `warsaw-logo-white-*.webp` | Approved logo, keep | — | — | Alt: "Warsaw Windows & Preservation" (already set) |
| All pages / favicon | — | `/favicon.ico`, `/brand/favicon-A-*.png` (clock tower from the logo) | **Needs client approval** (candidate A of two) | 512 px square source | Client approval | — |
| All pages / share image | — | `/brand/og-default.png` (1200×630, logo on ivory) | Optional per-page share images once real photography exists | 1200×630 | Client | — |

## Retired

These were removed from the site. The client's original mockups remain untouched in `assets/client-supplied/`.

| Image | Was on | Why removed |
|---|---|---|
| All architectural drawings: `SashElevation`, `DutchmanDetail`, `MeetingRailSection`, `TiltTurnElevation`, `HeroComposition` (and the unused `FacadeBay`, `GlazingSection`) | Home, Historic Replicas, Restoration, For Professionals, Our Approach | Drawing-replacement brief: photography only, no architectural line drawings or blueprint-style graphics. |
| `tilt-turn-open` (photography pass) | Modern Windows hero | Unrealistic configuration: the sash leans sideways rather than tilting inward. |
| `workshop-chisel` | Restoration hero | Identifiable (AI-generated) craftsman next to "We repair…", so it read as a Warsaw employee. |
| `wood-corner-sample` | Historic Replicas, Our Approach | 514 px wide (blurry), and showed a modern hinged sample captioned as a replica's record. |
| `profile-section` | Our Approach | 440 px wide, cut tight from the flat lay. The new, wider `frame-section-sample` crop (808 px) replaces it. |

## Shot list for replacement photography

The subjects the client asked for, by page. Every photograph should follow one direction: premium architectural photography, natural light, realistic materials and construction, warm neutral colour, restrained editing, no watermarks or invented branding, no unrealistic window configurations, and room for both a desktop and a phone crop.

- **Homepage:** historic New York brownstone architecture; premium modern architectural windows; a large commercial or multifamily interior; historic wood window craftsmanship; a Dutchman repair.
- **Modern Windows:** European tilt-and-turn windows; luxury multifamily developments; commercial architectural windows; modern frame and hardware details.
- **Historic Window Replicas:** traditional mahogany wood windows; historic double-hung windows, straight on; meeting rails; traditional craftsmanship and joinery.
- **Window Restoration:** historic wood sashes; Dutchman and other wood repairs; a meeting-rail section; traditional woodworking tools.
- **For Professionals:** frame sections and hardware samples; plans and generic window drawings; commercial building architecture.
- **Our Approach:** a historic window and a modern window system, as a pair.

### Who to ask, in priority order

1. **Warsaw's own work** with the owner's permission: restoration before and after (genuine, same window), sash on the bench, installed replicas, completed modern-window projects.
2. **Oknoplast:** written permission and supplied photography of completed commercial, multifamily, high-rise and hospitality projects and of tilt-and-turn products and frame sections, including whether any project in their gallery was supplied by Warsaw.
3. **Cypress:** written permission and photography of installed historic replicas, mahogany detail, meeting rails and the workshop.
4. **Generated imagery** (the briefs above), **licensed stock** or commissioned photography only for generic subjects, never presented as Warsaw projects or manufacturer products.
5. **People** only with signed consent.

Manufacturer imagery is requested from **Oknoplast and Cypress only**. Nothing is to be downloaded from either manufacturer's website until permission is in writing.

Specification for supplied files: the largest original available (at least 2400 px on the long edge, 3000 px for the homepage hero), no text, watermarks or logos burned in, plus the photographer's name and the permission record.

## Image audit, manufacturer update (27 November 2026)

Checked every file in `public/images/`, `public/brand/` (Warsaw logos, favicon, share image) and `assets/client-supplied/`, plus every alt text, caption and slot description in the code.

| Finding | Result |
|---|---|
| Images from the former second manufacturer (Aurora) or its website | **None.** No file was ever downloaded from it; no mockup board shows its name or products. Nothing removed. |
| Aurora in alt text, captions or slot descriptions | None remain. |
| Where the photographs come from | The seven slot photographs are the client's generated set (`warsaw-photo-assets/`). The rest are crops of the client-supplied mockup boards, recorded crop by crop in `scripts/process-client-photos.py`. Three come from Oknoplast-themed boards (`corner-glazing-terrace`, `tilt-turn-handle`, `multipoint-hardware`) and one from the brand-book flat lay (`frame-section-sample`); none shows Oknoplast branding. |
| Origin that cannot be verified | **Flag:** where the client obtained the images on the mockup boards (generated, stock, or taken from a website) cannot be established from the files. They appear AI-generated and are used only as representative imagery under the footer disclosure. The client is asked to confirm (`docs/CLIENT_QUESTIONS.md` A.7). |
