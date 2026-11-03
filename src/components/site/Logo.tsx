import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

type Props = {
  /** Black artwork on light grounds (default); white artwork on dark grounds. */
  variant?: "black" | "white";
  /** Rendered width in CSS pixels. Height follows the mark's locked 2.282:1 ratio. */
  width?: number;
  className?: string;
  priority?: boolean;
  /** When true the mark is not wrapped in a link (e.g. already inside one). */
  plain?: boolean;
};

// The approved mark is 2467 × 1081 px after trimming the supplied file's margins.
const RATIO = 2467 / 1081;

/**
 * The client-approved logo, used exactly as supplied. Only two renditions exist:
 * the original black artwork and a white version for dark grounds. Proportions,
 * artwork and typography are never altered — see docs/DESIGN_SYSTEM.md.
 */
export function Logo({ variant = "black", width = 208, className = "", priority = false, plain = false }: Props) {
  const height = Math.round(width / RATIO);
  // Pre-rendered 480 px WebP (≥2× the largest on-screen width) served directly, so the
  // header mark — the page's largest contentful paint — needs no image-optimizer round trip.
  const src = `/brand/warsaw-logo-${variant}-480.webp`;
  const img = (
    <Image
      src={src}
      alt={site.name}
      width={width}
      height={height}
      priority={priority}
      unoptimized
      className={`block h-auto ${className}`}
      style={{ width, height }}
    />
  );
  if (plain) return img;
  return (
    <Link href="/" className="inline-block" aria-label={`${site.name} — home`}>
      {img}
    </Link>
  );
}
