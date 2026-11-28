import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { photos, photoSrc, photoSrcSet, type PhotoId } from "@/content/images";
import { imageSlots, type ImageSlot, type SlotName } from "@/content/image-slots";
import { webpSize } from "@/lib/webp-size";

/**
 * A photograph position (slot), filled in priority order:
 *
 * 1. A photograph saved in public/images/ under the slot's own name (`<name>.webp`, with
 *    optional `<name>-<width>.webp` responsive copies and `<name>-mobile.webp`). Real project
 *    or manufacturer-authorised photography, or a generated image, always wins, with no code
 *    change (scripts/add-slot-photo.py writes the files).
 * 2. A photograph from the manifest (src/content/images.ts), rendered responsively.
 *    Representative photographs carry no overlay; the footer's photography disclosure covers
 *    them, and their alt text never claims a project or a product.
 * 3. Nothing. Pages check `hasPicture` and lay the section out without the slot, so the public
 *    site never shows an empty frame or a stand-in drawing.
 *
 * Static export only: the file checks run at build time in a server component.
 */
type Props = {
  /** Slot name (src/content/image-slots.ts), e.g. "home-hero-historic". */
  name?: SlotName;
  /** Manifest photograph used until a file is saved in the slot. */
  photo?: PhotoId;
  /** Alt text override for a slot photograph (normally taken from the slot register). */
  alt?: string;
  /** Tailwind aspect classes, e.g. "aspect-[16/9]". */
  className?: string;
  priority?: boolean;
  /** Load immediately without high priority (a second above-the-fold image). */
  eager?: boolean;
  /** `sizes` attribute, e.g. "(min-width: 1024px) 56vw, 100vw". */
  sizes?: string;
  /** Override the manifest focal point for this placement. */
  focal?: string;
};

const IMAGE_DIR = join(process.cwd(), "public", "images");

export function hasImage(name: string): boolean {
  return existsSync(join(IMAGE_DIR, `${name}.webp`));
}

/** True when the slot has something to show: its own file or a manifest photograph. */
export function hasPicture({ name, photo }: { name?: SlotName; photo?: PhotoId }): boolean {
  return Boolean((name && hasImage(name)) || photo);
}

/**
 * Responsive copies saved next to a slot photograph, as `<name>-<width>.webp`. Widths have at
 * least three digits, so "restoration-hero-2.webp" (another slot) is never taken for a copy.
 */
function slotWidths(name: string): number[] {
  const re = new RegExp(`^${name}-(\\d{3,})\\.webp$`);
  return readdirSync(IMAGE_DIR)
    .map((f) => re.exec(f)?.[1])
    .filter((w): w is string => Boolean(w))
    .map(Number)
    .sort((a, b) => a - b);
}

export function ArchImage({ name, photo, alt = "", className = "", priority = false, eager = false, sizes = "100vw", focal }: Props) {
  // 1. A photograph saved in the slot. Its alt text comes from the slot register.
  if (name && hasImage(name)) {
    const slot: ImageSlot = imageSlots[name];
    const slotAlt = alt || slot.alt;
    if (!slotAlt.trim()) {
      throw new Error(`public/images/${name}.webp exists but has no alt text. Describe the photograph in src/content/image-slots.ts ("${name}".alt).`);
    }
    const file = join(IMAGE_DIR, `${name}.webp`);
    const size = webpSize(file) ?? { width: 1600, height: 1200 };
    const smaller = slotWidths(name).filter((w) => w < size.width);
    const srcSet = smaller.length ? [...smaller.map((w) => `/images/${name}-${w}.webp ${w}w`), `/images/${name}.webp ${size.width}w`].join(", ") : undefined;
    const mobile = existsSync(join(IMAGE_DIR, `${name}-mobile.webp`));
    return (
      <figure className={`relative overflow-hidden bg-limestone ${className}`} data-slot={name} data-provenance={slot.provenance}>
        <picture>
          {mobile && <source media="(max-width: 767px)" srcSet={`/images/${name}-mobile.webp`} />}
          {/* eslint-disable-next-line @next/next/no-img-element -- static export; files are pre-optimised WebP */}
          <img
            src={`/images/${name}.webp`}
            srcSet={srcSet}
            alt={slotAlt}
            width={size.width}
            height={size.height}
            sizes={sizes}
            loading={priority || eager ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : eager ? "low" : "auto"}
            decoding={priority ? "auto" : "async"}
            className="absolute inset-0 h-full w-full object-cover"
            style={focal ? { objectPosition: focal } : undefined}
          />
        </picture>
      </figure>
    );
  }

  // 2. A manifest photograph.
  if (photo) return <Photo id={photo} className={className} priority={priority} eager={eager} sizes={sizes} focal={focal} />;

  // 3. Nothing to show: the page lays the section out without this slot.
  return null;
}

/** A manifest photograph, cropped to its container with object-fit and a focal point. */
export function Photo({ id, className = "", priority = false, eager = false, sizes = "100vw", focal }: { id: PhotoId; className?: string; priority?: boolean; eager?: boolean; sizes?: string; focal?: string }) {
  const p = photos[id];
  // Above-the-fold photographs are announced in <head> so they start downloading before layout.
  // No preload() here: in a static export React replays preload hints from prefetched routes,
  // so other pages' hero images were downloaded and never shown. The eager, fetchpriority=high
  // <img> in the initial HTML is found by the browser's preload scanner anyway.
  return (
    <figure className={`relative overflow-hidden bg-limestone ${className}`} data-photo={p.id} data-provenance={p.provenance}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export; files are pre-optimised WebP */}
      <img
        src={photoSrc(p, 800)}
        srcSet={photoSrcSet(p)}
        sizes={sizes}
        alt={p.alt}
        width={p.width}
        height={p.height}
        loading={priority || eager ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : eager ? "low" : "auto"}
        // The hero (LCP) image paints as soon as it arrives; everything else may decode off the main thread.
        decoding={priority ? "auto" : "async"}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: focal ?? p.focal }}
      />
    </figure>
  );
}
