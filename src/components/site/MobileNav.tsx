"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/content/site";

type Props = { items: NavItem[]; cta: NavItem };

/**
 * Mobile navigation: a full-height panel with large serif links. Opens and closes
 * in response to the person's action only; Escape closes; focus moves into the
 * panel on open and returns to the button on close; body scroll is locked while open.
 */
export function MobileNav({ items, cta }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();

  // Close when navigating.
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
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        className="-mr-2 inline-flex h-12 w-12 items-center justify-center text-ink"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true" className="relative block h-4 w-6">
          <span
            className={`absolute left-0 top-0 block h-px w-6 bg-current transition-transform duration-200 ease-editorial ${
              open ? "translate-y-[7.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`absolute left-0 top-[7.5px] block h-px w-6 bg-current transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`absolute bottom-0 left-0 block h-px w-6 bg-current transition-transform duration-200 ease-editorial ${
              open ? "-translate-y-[7.5px] -rotate-45" : ""
            }`}
          />
        </span>
      </button>

      <div
        id={panelId}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--header-height)] z-40 overflow-y-auto bg-paper"
      >
        <nav className="flex min-h-full flex-col px-gutter pb-10 pt-6">
          <ul className="hairline-t">
            {items.map((item, i) => (
              <li key={item.href} className="hairline-b">
                <Link
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  className="block py-5 font-display text-3xl text-ink"
                  aria-current={(pathname ?? "").replace(/\/+$/, "") === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href={cta.href} className="btn-primary w-full">
              {cta.label}
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
