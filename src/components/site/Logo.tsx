import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

type Props = {
  /** Black artwork on light grounds (default); white artwork on dark grounds. */
  variant?: "black" | "white";
  /**
   * Width classes, e.g. "w-[150px] lg:w-[184px]". The height follows the mark's locked
   * 2.282:1 ratio automatically because the image carries its intrinsic size.
   */
  className?: string;
  priority?: boolean;
  /** Load immediately without a preload hint (footer mark, below the fold). */
  eager?: boolean;
  plain?: boolean;
};

// The approved mark is 2467 × 1081 px after trimming the supplied file's margins.
const W = 480;
const H = 210;

/**
 * The client-approved logo, used exactly as supplied. Only two renditions exist:
 * the original black artwork and a white version for dark grounds. Proportions,
 * artwork and typography are never altered — see docs/DESIGN_SYSTEM.md.
 */
export function Logo({ variant = "black", className = "w-[160px]", priority = false, eager = false, plain = false }: Props) {
  const img = (
    <Image
      src={`/brand/warsaw-logo-${variant}-480.webp`}
      alt={site.name}
      width={W}
      height={H}
      priority={priority}
      loading={eager && !priority ? "eager" : undefined}
      unoptimized
      className={`block h-auto ${className}`}
    />
  );
  if (plain) return img;
  return (
    <Link href="/" className="inline-block" aria-label={`${site.name} — home`}>
      {img}
    </Link>
  );
}
