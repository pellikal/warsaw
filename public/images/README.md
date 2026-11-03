# Photography slots

Drop licensed or authorised photographs into this folder with the planned file names below
and rebuild; the matching slot switches from its captioned concept drawing to the photograph
automatically (see `src/components/art/ArchImage.tsx`). Nothing in this folder is published
until it is placed here deliberately.

| File | Where it appears | Ratio | Notes |
|---|---|---|---|
| `home-hero.webp` | Homepage hero | 16:9, ≥ 1600 px wide | Conceptual architectural atmosphere or a genuine Warsaw project |
| `home-hero-mobile.webp` | Homepage hero on phones | 4:5, ≥ 800 px wide | Optional portrait crop |
| `modern-architecture.webp` | Modern Windows hero; homepage pathway one | 16:9 | Contemporary façade; not presented as a Warsaw project unless it is one |
| `historic-brownstone.webp` | Historic Replicas hero; homepage pathway two | 16:9 | Brownstone / landmark façade |
| `restoration-detail.webp` | Restoration hero; homepage craft detail | 16:9 | Genuine process photograph preferred |
| `window-joinery.webp` | Our Approach hero | 16:9 | Joinery detail |
| `professional-drawings.webp` | For Professionals hero | 16:9 | Drawings / schedule on a desk |
| `modern-glazing-detail.webp` | Modern Windows (Oknoplast); homepage craft detail | 4:5 and 4:3 crops both fine | Manufacturer-authorised only |
| `project-01.webp` | Projects / homepage showcase | 4:3 | Genuine project with owner permission; register it in `src/content/projects.ts` |
| `showroom.webp` | Showroom page | 4:3 | Real showroom, or a concept explicitly labelled as such in the alt text |

Guidelines: export as WebP at quality 80–85; keep the largest dimension ≤ 2400 px; strip EXIF;
write the alt text in the page where the slot is used; credit the photographer in
`docs/REDESIGN_REPORT.md` → Images used and their provenance.
