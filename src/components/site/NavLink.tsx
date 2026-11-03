"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function isCurrent(pathname: string | null, href: string) {
  const path = (pathname ?? "/").replace(/\/+$/, "") || "/";
  const target = href.split("#")[0].replace(/\/+$/, "") || "/";
  return path === target || (target !== "/" && path.startsWith(`${target}/`));
}

/** Desktop navigation link with a current-page indicator (a bronze hairline). */
export function NavLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const pathname = usePathname();
  const current = isCurrent(pathname, href);
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`relative py-2 font-sans text-sm text-charcoal transition-colors duration-200 hover:text-bronze-text ${
        current ? "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-bronze" : ""
      } ${className}`}
    >
      {children}
    </Link>
  );
}
