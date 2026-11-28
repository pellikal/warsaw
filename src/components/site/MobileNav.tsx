"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { business, type NavItem } from "@/content/site";
import { isCurrent } from "./NavLink";

type Props = { expertise: NavItem[]; items: NavItem[]; cta: NavItem };

/**
 * Mobile navigation: a full-height ivory panel beneath the header with large Playfair
 * links for the three services, Inter links for the rest, and the quote action. Opens
 * and closes only in response to the person; Escape closes; focus moves into the panel
 * on open, stays inside it (Tab wraps between the menu button and the panel), and returns
 * to the button on close; body scroll is locked while open. Choosing any link closes it,
 * even the current page, and widening the window to desktop closes it.
 */
export function MobileNav({ expertise, items, cta }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    const button = buttonRef.current;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !panelRef.current || !button) return;
      const items = [button, ...Array.from(panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"))];
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : i === -1 || i === items.length - 1 ? 0 : i + 1;
      e.preventDefault();
      items[next]?.focus();
    };
    // Rotating a tablet or widening the window hides the menu button: close the panel so the
    // page is not left scroll-locked.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
      button?.focus();
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        className="-mr-2 inline-flex h-12 w-12 items-center justify-center text-charcoal"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true" className="relative block h-4 w-6">
          <span className={`absolute left-0 top-0 block h-px w-6 bg-current transition-transform duration-200 ease-editorial ${open ? "translate-y-[7.5px] rotate-45" : ""}`} />
          <span className={`absolute left-0 top-[7.5px] block h-px w-6 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`absolute bottom-0 left-0 block h-px w-6 bg-current transition-transform duration-200 ease-editorial ${open ? "-translate-y-[7.5px] -rotate-45" : ""}`} />
        </span>
      </button>

      <div ref={panelRef} id={panelId} role="dialog" aria-modal="true" aria-label="Site navigation" hidden={!open} onClick={(e) => (e.target as Element).closest("a") && setOpen(false)} className="fixed inset-x-0 bottom-0 top-[var(--header-height)] z-40 overflow-y-auto bg-ivory">
        <nav className="flex min-h-full flex-col px-gutter pb-10 pt-4">
          <p className="eyebrow pt-4">Expertise</p>
          <ul className="mt-3 hairline-t">
            {expertise.map((item, i) => (
              <li key={item.href} className="hairline-b">
                <Link ref={i === 0 ? firstLinkRef : undefined} href={item.href} className="block py-4 font-display text-2xl text-charcoal" aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-3 font-sans text-base text-charcoal" aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-4">
            <Link href={cta.href} className="btn-primary w-full" data-track="quote_cta" data-track-label="mobile-menu">
              {cta.label}
            </Link>
            <a href={business.phone.href} className="btn-secondary w-full" data-track-label="mobile-menu">
              Call {business.phone.display}
            </a>
            <p className="text-center font-sans text-sm text-mute">{business.hours}</p>
          </div>
        </nav>
      </div>
    </div>
  );
}
