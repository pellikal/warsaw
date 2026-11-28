import { existsSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import { photos, photoSrc, photoSrcSet, type PhotoId } from "@/content/images";
import { imageSlots, type SlotName } from "@/content/image-slots";

/**
 * Image slot with an honest fallback, in priority order:
 *
 * 1. A real photograph dropped into public/images/ with the slot's planned file name
 *    (`<name>.webp`, optional `<name>-mobile.webp`). Real project or manufacturer-authorized
 *    photography always wins, with no code change.
 * 2. A photograph from the manifest (src/content/images.ts), rendered responsively and,
 *    when its provenance is "illustrative", tagged as such on the image.
 * 3. A captioned concept drawing, so nothing drawn is ever mistaken for a photograph.
 *
 * Static export only: the file check runs at build time in a server component.
 */
type Props = {
  /** Slot for a future real photograph (src/content/image-slots.ts), e.g. "home-hero-historic". */
  name?: SlotName;
  /** Manifest photograph to use until a real one exists. */
  photo?: PhotoId;
  /** Alt text for a planned real photograph (manifest photos carry their own). */
  alt?: string;
  /** Drawing used when neither photograph is available. */
  concept?: ReactNode;
  conceptCaption?: string;
  tone?: "olive" | "limestone" | "charcoal";
  /** Tailwind aspect classes, e.g. "aspect-[16/9]". */
  className?: string;
  /** Aspect classes for the drawing (defaults to className). */
  conceptClassName?: string;
  priority?: boolean;
  /** Load immediately without high priority (a second above-the-fold image). */
  eager?: boolean;
  /** `sizes` attribute, e.g. "(min-width: 1024px) 56vw, 100vw". */
  sizes?: string;
  /** Override the manifest focal point for this placement. */
  focal?: string;
  /** Where the "Illustrative image" tag sits (default bottom-right). */
  tag?: TagPosition;
};

type TagPosition = "bottom-right" | "top-right";

const IMAGE_DIR = join(process.cwd(), "public", "images");

export function hasImage(name: string): boolean {
  return existsSync(join(IMAGE_DIR, `${name}.webp`));
}

export function ArchImage({ name, photo, alt = "", concept, conceptCaption = "", tone = "olive", className = "", conceptClassName, priority = false, eager = false, sizes = "100vw", focal, tag }: Props) {
  // 1. A real, planned photograph. Its alt text comes from the slot register.
  if (name && hasImage(name)) {
    const slotAlt = alt || imageSlots[name].alt;
    if (!slotAlt.trim()) {
      throw new Error(`public/images/${name}.webp exists but has no alt text. Describe the photograph in src/content/image-slots.ts ("${name}".alt).`);
    }
    const mobile = existsSync(join(IMAGE_DIR, `${name}-mobile.webp`));
    return (
      <figure className={`relative overflow-hidden bg-limestone ${className}`}>
        <picture>
          {mobile && <source media="(max-width: 767px)" srcSet={`/images/${name}-mobile.webp`} />}
          {/* eslint-disable-next-line @next/next/no-img-element -- static export; files are pre-optimised WebP */}
          <img
            src={`/images/${name}.webp`}
            alt={slotAlt}
            width={1600}
            height={900}
            sizes={sizes}
            loading={priority || eager ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding={priority ? "auto" : "async"}
            className="absolute inset-0 h-full w-full object-cover"
            style={focal ? { objectPosition: focal } : undefined}
          />
        </picture>
      </figure>
    );
  }

  // 2. A manifest photograph.
  if (photo) return <Photo id={photo} className={className} priority={priority} eager={eager} sizes={sizes} focal={focal} tag={tag} />;

  // 3. A concept drawing.
  return (
    <ConceptPlate caption={conceptCaption} tone={tone} className={conceptClassName ?? className}>
      {concept}
    </ConceptPlate>
  );
}

/** A manifest photograph, cropped to its container with object-fit and a focal point. */
export function Photo({ id, className = "", priority = false, eager = false, sizes = "100vw", focal, tag = "bottom-right" }: { id: PhotoId; className?: string; priority?: boolean; eager?: boolean; sizes?: string; focal?: string; tag?: TagPosition }) {
  const p = photos[id];
  const illustrative = p.provenance === "illustrative";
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
        alt={illustrative ? `${p.alt} (illustrative image)` : p.alt}
        width={p.width}
        height={p.height}
        loading={priority || eager ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        // The hero (LCP) image paints as soon as it arrives; everything else may decode off the main thread.
        decoding={priority ? "auto" : "async"}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: focal ?? p.focal }}
      />
      {illustrative && (
        <span
          className={`pointer-events-none absolute right-3 bg-charcoal/60 px-2 py-0.5 font-sans text-[11px] leading-snug text-ivory/90 ${tag === "top-right" ? "top-3" : "bottom-3"}`}
          aria-hidden="true"
        >
          Illustrative image
        </span>
      )}
    </figure>
  );
}

const TONES = {
  // captionBg sits behind the caption so drawing lines never run through the text.
  olive: { bg: "bg-olive", ink: "text-ivory/90", caption: "text-on-dark-mute", captionBg: "bg-olive" },
  charcoal: { bg: "bg-charcoal", ink: "text-ivory/75", caption: "text-on-dark-mute", captionBg: "bg-charcoal" },
  limestone: { bg: "bg-limestone", ink: "text-olive/90", caption: "text-mute", captionBg: "bg-limestone" },
} as const;

/** A drawing on a toned ground with a quiet caption that says what it is. */
export function ConceptPlate({ children, caption, tone = "olive", className = "", padded = true }: { children: ReactNode; caption: string; tone?: keyof typeof TONES; className?: string; padded?: boolean }) {
  const t = TONES[tone];
  return (
    <div className={`relative overflow-hidden ${t.bg} ${className}`} role="img" aria-label={`Concept drawing: ${caption}`}>
      <div className={`absolute inset-0 ${padded ? "p-[7%]" : ""} ${t.ink}`}>
        <div className="h-full w-full [&>svg]:h-full [&>svg]:w-full">{children}</div>
      </div>
      <p className={`pointer-events-none absolute bottom-0 left-0 max-w-full px-4 py-3 font-sans text-[11px] leading-snug ${t.caption} ${t.captionBg}`} aria-hidden="true">
        Concept drawing · {caption}
      </p>
    </div>
  );
}
