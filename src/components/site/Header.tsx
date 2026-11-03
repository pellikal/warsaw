import Link from "next/link";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavLink } from "./NavLink";
import { navCta, primaryNav } from "@/content/site";

/**
 * Site header. The mark sits on the paper ground at its natural proportions with
 * clear space on every side; navigation is quiet sentence-case sans so the mark
 * is the only graphic element in the band.
 */
export function Header() {
  return (
    <header className="relative z-50 bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[var(--header-height)] w-full max-w-site items-center justify-between px-gutter">
        <div className="shrink-0">
          <span className="block lg:hidden">
            <Logo width={176} priority />
          </span>
          <span className="hidden lg:block">
            <Logo width={220} priority />
          </span>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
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

        <MobileNav items={primaryNav} cta={navCta} />
      </div>
      <div className="hairline-b" />
    </header>
  );
}
