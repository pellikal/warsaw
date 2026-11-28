/**
 * Photograph manifest.
 *
 * Every photograph on the site is listed here with its provenance. Components refer to
 * photographs by id; the files live in public/images/ as `<id>-<width>.webp` and are
 * produced by scripts/process-client-photos.py (client-supplied images) or added by hand
 * (future authorized or project photography).
 *
 * Provenance decides how an image may be presented:
 *  - "illustrative": representative imagery cut from the client-supplied mockups (which
 *    appear to be AI-generated). Covered by the site-wide photography disclosure in the
 *    footer. Never captioned or described as a Warsaw project, a Warsaw workshop or
 *    employee, or a specific manufacturer's product, in alt text, captions or copy.
 *  - "manufacturer": supplied or authorized by the named manufacturer for Warsaw's use.
 *  - "project": Warsaw's own completed work, with the owner's permission and a credit.
 *
 * Where each image comes from and where it appears: IMAGE_REQUIREMENTS.md.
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
  "tilt-turn-handle": illustrative({
    id: "tilt-turn-handle",
    widths: [480, 800, 1112],
    width: 1112,
    height: 622,
    alt: "A hand on the handle of a dark-framed tilt-and-turn window opened inward, with locking hardware along the sash edge",
    focal: "60% 50%",
    source: "Client-supplied mockup “The Oknoplast Specification”, left photograph (no branding visible)",
  }),
  "multipoint-hardware": illustrative({
    id: "multipoint-hardware",
    widths: [480, 800, 1113],
    width: 1113,
    height: 622,
    alt: "Close-up of a window handle and the multipoint locking hardware on the edge of a dark sash",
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
    alt: "Hands holding a window corner sample over architectural drawings, with finish swatches and hardware samples on the table",
    focal: "50% 50%",
    source: "Client-supplied mockup “Design & Consultative Services”, right photograph; illegible sheet lettering softened",
  }),
  "sash-lock-fitting": illustrative({
    id: "sash-lock-fitting",
    widths: [480, 800, 1180],
    width: 1180,
    height: 602,
    alt: "Hands fitting a brass sash lock to the meeting rail of a wood window with arched glazing bars",
    focal: "45% 50%",
    source: "Client-supplied mockup “The Historic Replica Specification”, left photograph",
  }),
  "mortise-tenon-joint": illustrative({
    id: "mortise-tenon-joint",
    widths: [480, 800, 1182],
    width: 1182,
    height: 602,
    alt: "Pegged mortise-and-tenon joint where a molded wood rail meets a stile",
    focal: "45% 50%",
    source: "Client-supplied mockup “The Historic Replica Specification”, right photograph",
  }),
  "frame-section-sample": illustrative({
    id: "frame-section-sample",
    widths: [480, 808],
    width: 808,
    height: 694,
    alt: "Corner sample of a dark modern window frame, cut to show its multi-chamber profile and double glazing, beside handle samples on a marble table",
    focal: "62% 60%",
    source: "Client-supplied “Architectural Specification & Brand Book” flat lay, top right; cropped above the brochures, illegible sheet lettering softened",
  }),
  "modern-window-wall": illustrative({
    id: "modern-window-wall",
    widths: [480, 861],
    width: 861,
    height: 582,
    alt: "Dark-framed modern window wall with large glass panes and transom lights, trees reflected in the glass",
    focal: "50% 50%",
    source: "Client-supplied mockup “Historic / Modern split”, right photograph; cropped to the window wall",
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
