import type { ReactNode } from "react";

/**
 * Two images side by side (stacked on phones). Used for page openers where the
 * available photography is too small for a single full-width plate, and to pair a
 * photograph with the technical drawing that explains it.
 */
export function Diptych({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`grid gap-4 sm:grid-cols-2 lg:gap-6 ${className}`}>{children}</div>;
}
