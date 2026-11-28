/**
 * Image slot register — every photograph position on the public site (brief §11).
 *
 * Every image position is a named slot. A slot shows, in priority order: a file saved under
 * the slot's own name, then the representative photograph the page assigns from the manifest
 * (src/content/images.ts). A slot with neither shows nothing, and its section is laid out
 * without it; no drawings or empty frames are shown. A slot still waiting for a photograph is
 * marked with a `subject`, and IMAGE_REQUIREMENTS.md gives its file name, size and a brief.
 * Since 27 Nov 2026 every public slot has a photograph: the seven generated images supplied
 * by the client (warsaw-photo-assets/) are saved in their slots with provenance "representative".
 *
 * To put a photograph into a slot:
 *   1. python3 scripts/add-slot-photo.py <slot> <image file>
 *      (writes public/images/<slot>.webp plus smaller responsive copies; nothing is upscaled).
 *      Saving a single WebP as public/images/<slot>.webp also works.
 *   2. Set `alt` below to describe THAT photograph, and `provenance`.
 *   3. Rebuild. The page picks the photograph up with no other change; where a section was
 *      laid out without it, the layout with the photograph returns automatically.
 * The build fails if a file is present but its alt text is empty.
 */
export type SlotProvenance =
  /** Warsaw's own completed work, with the owner's permission. */
  | "project"
  /** Supplied or authorised by the named manufacturer for Warsaw's use. */
  | "manufacturer"
  /** Licensed stock or commissioned photography. */
  | "licensed"
  /** Generated or otherwise representative imagery, covered by the footer disclosure. Never captioned as a project, a product, a workshop or an employee. */
  | "representative";

export type ImageSlot = {
  page: string;
  section: string;
  aspect: string;
  /** Minimum width in pixels for a sharp result on large and high-density screens. */
  minWidth: number;
  /** Alt text for the photograph saved in the slot. Must describe the actual photo. */
  alt: string;
  /** Where the slot's photograph comes from, once supplied. */
  provenance?: SlotProvenance;
  /** Outstanding slots only: the subject still to be photographed or generated. */
  subject?: string;
};

export const imageSlots = {
  "home-hero-historic": { page: "/", section: "Hero, left half", aspect: "3:2 (3:4 on phones)", minWidth: 2000, alt: "" },
  "home-hero-modern": { page: "/", section: "Hero, right half", aspect: "3:2 (3:4 on phones)", minWidth: 2000, alt: "" },
  "home-distribution": { page: "/", section: "Architectural window distribution", aspect: "4:3", minWidth: 1600, alt: "" },
  "home-preservation": { page: "/", section: "Historic window preservation", aspect: "4:3", minWidth: 1600, alt: "" },
  "home-approach": {
    page: "/",
    section: "Our approach, right column",
    aspect: "3:4",
    minWidth: 1200,
    alt: "Six-over-six wood double-hung window with a dark green frame in a brick wall and carved stone surround.",
    provenance: "representative",
  },
  "home-craft-joinery": { page: "/", section: "Window details (large)", aspect: "4:3", minWidth: 1600, alt: "" },
  "home-craft-hardware": { page: "/", section: "Window details (small)", aspect: "4:3", minWidth: 1200, alt: "" },
  "home-craft-dutchman": {
    page: "/",
    section: "Window details (small, second)",
    aspect: "4:3",
    minWidth: 1200,
    alt: "New timber patch fitted into the bottom rail of a weathered painted wood sash.",
    provenance: "representative",
  },
  "modern-windows-hero-1": { page: "/modern-windows/", section: "Hero, left", aspect: "3:2", minWidth: 1600, alt: "" },
  "modern-windows-hero-2": { page: "/modern-windows/", section: "Hero, right", aspect: "3:2", minWidth: 1600, alt: "" },
  "historic-replicas-hero": { page: "/historic-replicas/", section: "Hero, left", aspect: "3:2", minWidth: 1600, alt: "" },
  "historic-replicas-hero-2": {
    page: "/historic-replicas/",
    section: "Hero, right",
    aspect: "3:2",
    minWidth: 1600,
    alt: "Six-over-six wood double-hung window in a carved brownstone surround.",
    provenance: "representative",
  },
  "historic-replicas-lpc": {
    page: "/historic-replicas/",
    section: "Landmark windows and the LPC, right column",
    aspect: "1:1",
    minWidth: 1200,
    alt: "Brass sash latch and varnished wooden meeting rails.",
    provenance: "representative",
  },
  "restoration-hero": { page: "/window-restoration/", section: "Hero, left", aspect: "4:3", minWidth: 1600, alt: "" },
  "restoration-hero-2": {
    page: "/window-restoration/",
    section: "Hero, right",
    aspect: "4:3",
    minWidth: 1600,
    alt: "Weathered wooden sash on a workbench with a fitted timber patch and hand tools.",
    provenance: "representative",
  },
  "restoration-choice": {
    page: "/window-restoration/",
    section: "Restoration or replication, right column",
    aspect: "4:5",
    minWidth: 1200,
    alt: "Representative cutaway of wooden sash rail profiles and glazing.",
    provenance: "representative",
  },
  "professionals-hero": { page: "/for-professionals/", section: "Hero, left", aspect: "4:3", minWidth: 1600, alt: "" },
  "professionals-hero-2": { page: "/for-professionals/", section: "Hero, right", aspect: "4:3 (about 1:1 on desktop, matching the left photo's height)", minWidth: 1200, alt: "" },
  "our-approach-hero-historic": {
    page: "/our-approach/",
    section: "Hero, left",
    aspect: "3:2",
    minWidth: 1600,
    alt: "Traditional wood sash windows along a brownstone facade with ivy.",
    provenance: "representative",
  },
  "our-approach-hero-modern": { page: "/our-approach/", section: "Hero, right", aspect: "3:2", minWidth: 1600, alt: "" },
  // Parked page (src/future/app/showroom/), not public.
  showroom: { page: "(parked) /showroom/", section: "Showroom", aspect: "4:3", minWidth: 1600, alt: "" },
} satisfies Record<string, ImageSlot>;

export type SlotName = keyof typeof imageSlots;
