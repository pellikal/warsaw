"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { expertiseNav, expertiseSecondary } from "@/content/site";
import { isCurrent } from "./NavLink";

/**
 * "Expertise" disclosure in the desktop navigation. Opens on click (and on hover for
 * pointer devices), closes on Escape, on focus leaving the menu, and on outside click.
 * The three services are listed with one-line descriptors; a quieter second row links to
 * the restoration-or-replication explanation.
 */
export function ExpertiseMenu() {
  const [open, setOpen] = useState(false);
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  /** When hover opened the menu; a click straight after a hover-open must not close it again. */
  const hoverOpenedAt = useRef(0);
  const pathname = usePathname();
  const sectionCurrent = expertiseNav.some((i) => isCurrent(pathname, i.href));

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        rootRef.current?.querySelector("button")?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 250);
  };
  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        if (window.matchMedia("(hover: hover)").matches) {
          hoverOpenedAt.current = Date.now();
          setOpen(true);
        }
      }}
      onMouseLeave={scheduleClose}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        className={`relative inline-flex items-center gap-1.5 py-2 font-sans text-sm text-charcoal transition-colors duration-200 hover:text-bronze-text ${
          sectionCurrent ? "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-bronze" : ""
        }`}
        aria-expanded={open}
        aria-controls={id}
        aria-haspopup="true"
        onClick={() => {
          // Hover and click arrive together for a mouse user; the click must not undo the
          // hover's open (React may not have re-rendered between the two events).
          if (Date.now() - hoverOpenedAt.current < 800) {
            setOpen(true);
            return;
          }
          setOpen((v) => !v);
        }}
      >
        Expertise
        <svg aria-hidden="true" viewBox="0 0 12 12" className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M2 4.5l4 4 4-4" />
        </svg>
      </button>

      <div
        id={id}
        hidden={!open}
        className="absolute left-1/2 top-full z-50 mt-6 w-[36rem] -translate-x-1/2 xl:w-[42rem] border border-limestone bg-ivory shadow-[0_18px_40px_-24px_rgba(36,35,31,0.35)]"
      >
        <ul className="grid grid-cols-3 divide-x divide-limestone">
          {expertiseNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="group block h-full px-6 py-6 transition-colors hover:bg-limestone/40" aria-current={isCurrent(pathname, item.href) ? "page" : undefined}>
                <span className="block font-display text-xl text-charcoal group-hover:text-olive">{item.label}</span>
                <span className="mt-2 block text-sm leading-snug text-mute">{item.description}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="flex items-center gap-6 border-t border-limestone px-6 py-3.5">
          {expertiseSecondary.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="link-rule text-sm">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
