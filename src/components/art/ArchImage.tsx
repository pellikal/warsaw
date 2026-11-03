import { existsSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";

/**
 * Photograph slot with an honest fallback.
 *
 * Each slot has a planned file name (docs/REQUIREMENTS_MATRIX.md → Image handling).
 * At build time this component looks for `public/images/<name>.webp` (and
 * `<name>-mobile.webp` for a portrait variant). When the file exists it is rendered as a
 * responsive <picture>; when it does not, the supplied concept drawing is rendered in a
 * captioned plate so nothing drawn is ever mistaken for a photograph. Dropping a
 * licensed photograph into public/images with the planned name switches the slot over
 * on the next build — no code change.
 *
 * Static export only: the file check runs at build time in a server component.
 */
type Props = {
  /** Planned asset name without extension, e.g. "home-hero". */
  name: string;
  /** Alt text for the photograph when present. */
  alt: string;
  /** What the drawing shows (used in the plate caption). */
  conceptCaption: string;
  concept: ReactNode;
  tone?: "olive" | "limestone" | "charcoal";
  /** Tailwind aspect classes, e.g. "aspect-[16/9]". */
  className?: string;
  /** Aspect classes for the drawing when no photograph exists (defaults to className). */
  conceptClassName?: string;
  priority?: boolean;
  /** Intrinsic size of the photograph, for CLS. Defaults to 1600×900. */
  width?: number;
  height?: number;
  /** `sizes` attribute for the photograph. */
  sizes?: string;
};

const IMAGE_DIR = join(process.cwd(), "public", "images");

export function hasImage(name: string): boolean {
  return existsSync(join(IMAGE_DIR, `${name}.webp`));
}

export function ArchImage({ name, alt, conceptCaption, concept, tone = "olive", className = "", conceptClassName, priority = false, width = 1600, height = 900, sizes = "100vw" }: Props) {
  const photo = hasImage(name);
  const mobile = existsSync(join(IMAGE_DIR, `${name}-mobile.webp`));

  if (photo) {
    return (
      <figure className={`relative overflow-hidden ${className}`}>
        <picture>
          {mobile && <source media="(max-width: 767px)" srcSet={`/images/${name}-mobile.webp`} />}
          {/* eslint-disable-next-line @next/next/no-img-element -- static export; files are pre-optimised WebP */}
          <img
            src={`/images/${name}.webp`}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding={priority ? "sync" : "async"}
            className="h-full w-full object-cover"
          />
        </picture>
      </figure>
    );
  }

  return <ConceptPlate caption={conceptCaption} tone={tone} className={conceptClassName ?? className}>{concept}</ConceptPlate>;
}

const TONES = {
  olive: { bg: "bg-olive", ink: "text-ivory/90", caption: "text-on-dark-mute" },
  charcoal: { bg: "bg-charcoal", ink: "text-ivory/75", caption: "text-on-dark-mute" },
  limestone: { bg: "bg-limestone", ink: "text-olive/90", caption: "text-mute" },
} as const;

/** A drawing on a toned ground with a quiet caption that says what it is. */
export function ConceptPlate({ children, caption, tone = "olive", className = "", padded = true }: { children: ReactNode; caption: string; tone?: keyof typeof TONES; className?: string; padded?: boolean }) {
  const t = TONES[tone];
  return (
    <div className={`relative overflow-hidden ${t.bg} ${className}`} role="img" aria-label={`Concept drawing: ${caption}`}>
      <div className={`absolute inset-0 ${padded ? "p-[7%]" : ""} ${t.ink}`}>
        <div className="h-full w-full [&>svg]:h-full [&>svg]:w-full">{children}</div>
      </div>
      <p className={`pointer-events-none absolute bottom-0 left-0 p-4 font-sans text-[11px] leading-snug ${t.caption}`} aria-hidden="true">
        Concept drawing · {caption}
      </p>
    </div>
  );
}
