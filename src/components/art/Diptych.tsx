import type { ReactNode } from "react";
import { ArchImage, hasPicture } from "@/components/art/ArchImage";
import type { PhotoId } from "@/content/images";
import type { SlotName } from "@/content/image-slots";

/**
 * Two images side by side (stacked on phones). Used for page openers where the available
 * photography is too small for a single full-width plate.
 */
export function Diptych({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`grid gap-4 sm:grid-cols-2 lg:gap-6 ${className}`}>{children}</div>;
}

type Picture = { name: SlotName; photo?: PhotoId; focal?: string };

/**
 * Page-opening pair of photographs at `aspect` (Tailwind aspect classes). While the second
 * slot has no photograph yet, the first runs full width as a wide band instead, so no frame
 * stands empty; saving the second photograph brings the pair back with no code change.
 */
export function HeroPair({ first, second, aspect }: { first: Picture; second: Picture; aspect: string }) {
  if (hasPicture(second)) {
    return (
      <Diptych>
        <ArchImage {...first} className={aspect} sizes="(min-width: 640px) 50vw, 100vw" priority />
        <ArchImage {...second} className={aspect} sizes="(min-width: 640px) 50vw, 100vw" eager />
      </Diptych>
    );
  }
  return <ArchImage {...first} className="aspect-[3/2] sm:aspect-[2/1] lg:aspect-[21/9]" sizes="(min-width: 1440px) 1360px, 100vw" priority />;
}
