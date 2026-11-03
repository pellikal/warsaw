"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavLink } from "./NavLink";
import { ExpertiseMenu } from "./ExpertiseMenu";
import { expertiseNav, navCta, primaryNav } from "@/content/site";

/**
 * Slim top navigation. Ivory bar with a hairline; the approved mark at its natural
 * proportions on the left, quiet Inter links, one restrained action. The bar is sticky
 * and compacts slightly after the first scroll so it never dominates a page.
 */
export function Header() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-ivory" data-compact={compact ? "true" : "false"}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-olive focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[var(--header-height)] w-full max-w-site items-center justify-between px-gutter transition-[height] duration-300 ease-editorial">
        <div className="shrink-0">
          <Logo priority className={`transition-[width] duration-300 ease-editorial ${compact ? "w-[150px] lg:w-[150px]" : "w-[150px] lg:w-[180px]"}`} />
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            <li>
              <ExpertiseMenu />
            </li>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
          <Link href={navCta.href} className="btn-secondary !min-h-0 !py-2.5">
            {navCta.label}
          </Link>
        </nav>

        <MobileNav expertise={expertiseNav} items={primaryNav} cta={navCta} />
      </div>
      <div className="hairline-b" />
    </header>
  );
}
