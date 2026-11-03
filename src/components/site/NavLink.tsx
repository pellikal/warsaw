"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Desktop navigation link with a current-page indicator (a bronze hairline). */
export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = (usePathname() ?? "/").replace(/\/+$/, "") || "/";
  const target = href.replace(/\/+$/, "") || "/";
  const current = pathname === target || pathname.startsWith(`${target}/`);
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`relative py-2 text-sm text-ink transition-colors duration-200 hover:text-bronze ${
        current ? "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-bronze" : ""
      }`}
    >
      {children}
    </Link>
  );
}
