/**
 * Image slot register — every photograph position on the public site (brief §11).
 *
 * To replace an image with a real photograph:
 *   1. Save it as public/images/<slot>.webp (and optionally <slot>-mobile.webp), at least
 *      `minWidth` pixels wide, in roughly the slot's aspect ratio.
 *   2. Set `alt` below to describe THAT photograph (who/what/where), and `provenance`.
 *   3. Rebuild. The slot uses the file automatically; the "Illustrative image" tag disappears.
 * The build fails if a real file is present but its alt text is empty.
 *
 * IMAGE_REQUIREMENTS.md lists the same slots with the recommended subjects and sources.
 */
export type SlotProvenance = "project" | "manufacturer" | "licensed";

export type ImageSlot = {
  page: string;
  section: string;
  aspect: string;
  /** Minimum width in pixels for a sharp result on large and high-density screens. */
  minWidth: number;
  /** Alt text for the real photograph once supplied. Must describe the actual photo. */
  alt: string;
  /** Where the real photograph comes from, once supplied. */
  provenance?: SlotProvenance;
};

export const imageSlots = {
  "home-hero-historic": { page: "/", section: "Hero, left half", aspect: "3:2 (3:4 on phones)", minWidth: 2000, alt: "" },
  "home-hero-modern": { page: "/", section: "Hero, right half", aspect: "3:2 (3:4 on phones)", minWidth: 2000, alt: "" },
  "home-distribution": { page: "/", section: "Architectural window distribution", aspect: "4:3", minWidth: 1600, alt: "" },
  "home-preservation": { page: "/", section: "Historic window preservation", aspect: "4:3", minWidth: 1600, alt: "" },
  "home-craft-joinery": { page: "/", section: "Window details (large)", aspect: "4:3", minWidth: 1600, alt: "" },
  "home-craft-hardware": { page: "/", section: "Window details (small)", aspect: "4:3", minWidth: 1200, alt: "" },
  "modern-windows-hero-1": { page: "/modern-windows/", section: "Hero, left", aspect: "3:2", minWidth: 1600, alt: "" },
  "modern-windows-hero-2": { page: "/modern-windows/", section: "Hero, right", aspect: "3:2", minWidth: 1600, alt: "" },
  "historic-replicas-hero": { page: "/historic-replicas/", section: "Hero, left", aspect: "3:2", minWidth: 1600, alt: "" },
  "restoration-hero": { page: "/window-restoration/", section: "Hero, left", aspect: "4:3", minWidth: 1600, alt: "" },
  "professionals-hero": { page: "/for-professionals/", section: "Hero, left", aspect: "4:3", minWidth: 1600, alt: "" },
  "our-approach-hero": { page: "/our-approach/", section: "Hero (currently a drawing)", aspect: "21:9 (16:9 on phones)", minWidth: 2400, alt: "" },
  // Parked page (src/future/app/showroom/), not public.
  showroom: { page: "(parked) /showroom/", section: "Showroom", aspect: "4:3", minWidth: 1600, alt: "" },
} satisfies Record<string, ImageSlot>;

export type SlotName = keyof typeof imageSlots;
