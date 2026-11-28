/**
 * Photograph manifest.
 *
 * Every photograph on the site is listed here with its provenance. Components refer to
 * photographs by id; the files live in public/images/ as `<id>-<width>.webp` and are
 * produced by scripts/process-client-photos.py (client-supplied images) or added by hand
 * (future authorized or project photography).
 *
 * Provenance decides how an image may be presented:
 *  - "illustrative": client-supplied concept imagery (the supplied mockups appear to be
 *    AI-generated). Shown with a visible "Illustrative image" tag; never captioned as a
 *    Warsaw project, a Warsaw workshop or employee, or a specific manufacturer's product.
 *  - "manufacturer": supplied or authorized by the named manufacturer for Warsaw's use.
 *  - "project": Warsaw's own completed work, with the owner's permission and a credit.
 *
 * See docs/PHOTO_PLAN.md for the full inventory, including images held back.
 */
export type Provenance = "illustrative" | "manufacturer" | "project";

export type Photo = {
  id: string;
  /** Widths available as `<id>-<width>.webp`, ascending. */
  widths: number[];
  /** Intrinsic size of the largest file. */
  width: number;
  height: number;
  alt: string;
  provenance: Provenance;
  /** Default CSS object-position, so crops keep the subject at every aspect ratio. */
  focal: string;
  /** Where the image came from. */
  source: string;
  credit?: string;
};

const illustrative = (p: Omit<Photo, "provenance">): Photo => ({ ...p, provenance: "illustrative" });

export const photos = {
  "brownstone-facade": illustrative({
    id: "brownstone-facade",
    widths: [480, 800, 1275],
    width: 1275,
    height: 577,
    alt: "Brick rowhouse façade with a carved wood entrance and a wood double-hung window framed by ivy",
    focal: "100% 45%",
    source: "Client-supplied mockup “Historic Replicas”, left photograph",
  }),
  "wood-sash-detail": illustrative({
    id: "wood-sash-detail",
    widths: [480, 800, 1274],
    width: 1274,
    height: 577,
    alt: "Close view of a stained wood sash with bronze sash lifts on the bottom rails",
    focal: "45% 60%",
    source: "Client-supplied mockup “Historic Replicas”, right photograph",
  }),
  "highrise-interior": illustrative({
    id: "highrise-interior",
    widths: [480, 800, 1086],
    width: 1086,
    height: 614,
    alt: "High-rise living room with floor-to-ceiling windows overlooking the Manhattan skyline",
    focal: "55% 50%",
    source: "Client-supplied mockup “Modern Architectural Portfolio”, left photograph",
  }),
  "loft-windows": illustrative({
    id: "loft-windows",
    widths: [480, 800, 1086],
    width: 1086,
    height: 614,
    alt: "Converted loft with tall black-framed multi-light windows in exposed brick walls",
    focal: "40% 45%",
    source: "Client-supplied mockup “Modern Architectural Portfolio”, right photograph",
  }),
  "corner-glazing-terrace": illustrative({
    id: "corner-glazing-terrace",
    widths: [480, 800, 1275],
    width: 1275,
    height: 577,
    alt: "Apartment corner with floor-to-ceiling glazing and glazed terrace doors above the city",
    focal: "60% 50%",
    source: "Client-supplied mockup “Modern Systems”, left photograph",
  }),
  "tilt-turn-open": illustrative({
    id: "tilt-turn-open",
    widths: [480, 800, 1274],
    width: 1274,
    height: 577,
    alt: "A tall dark-framed sash tilted open from the top in a contemporary interior",
    focal: "50% 50%",
    source: "Client-supplied mockup “Modern Systems”, right photograph",
  }),
  "multipoint-hardware": illustrative({
    id: "multipoint-hardware",
    widths: [480, 800, 1113],
    width: 1113,
    height: 622,
    alt: "Close-up of a window handle and the concealed multipoint locking hardware on the sash edge",
    focal: "55% 50%",
    source: "Client-supplied mockup “The Oknoplast Specification”, right photograph",
  }),
  "joinery-clamp": illustrative({
    id: "joinery-clamp",
    widths: [480, 800, 1139],
    width: 1139,
    height: 668,
    alt: "Hands squaring a wood sash frame at its mortise-and-tenon joint, with clamps on the bench",
    focal: "45% 55%",
    source: "Client-supplied mockup “The Craftsman Workshop”, right photograph",
  }),
  "specification-samples": illustrative({
    id: "specification-samples",
    widths: [480, 800, 1116],
    width: 1116,
    height: 630,
    alt: "Hands holding a window corner sample over specification sheets, finish swatches and hardware",
    focal: "55% 50%",
    source: "Client-supplied mockup “Design & Consultative Services”, right photograph",
  }),
} satisfies Record<string, Photo>;

export type PhotoId = keyof typeof photos;

export function photoSrcSet(p: Photo): string {
  return p.widths.map((w) => `/images/${p.id}-${w}.webp ${w}w`).join(", ");
}

export function photoSrc(p: Photo, maxWidth = Infinity): string {
  const w = [...p.widths].reverse().find((x) => x <= maxWidth) ?? p.widths[0];
  return `/images/${p.id}-${w}.webp`;
}
