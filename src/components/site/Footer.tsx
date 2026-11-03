import Link from "next/link";
import { Logo } from "./Logo";
import { footerNav, partners, site, territories } from "@/content/site";

/**
 * Footer on an ink ground, where the white rendition of the mark closes the page
 * as the black one opened it.
 */
export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto w-full max-w-site px-gutter py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo variant="white" width={240} />
            <p className="mt-6 max-w-prose text-sm text-paper/75">
              Architectural window distribution and historic window preservation for New York City and the
              Northeast. Modern systems from Oknoplast and Aurora; historic replicas with Cypress Windows &amp;
              Doors; restoration of original windows by Warsaw.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="font-sans text-sm font-medium text-paper">Pages</h2>
            <ul className="mt-4 space-y-2.5">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-paper/75 transition-colors hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="font-sans text-sm font-medium text-paper">Manufacturer partners</h2>
            <ul className="mt-4 space-y-2.5">
              {partners.map((p) => (
                <li key={p.name} className="text-sm text-paper/75">
                  <a
                    href={p.url}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="transition-colors hover:text-paper"
                  >
                    {p.name}
                  </a>
                  <span className="text-paper/60"> — {p.role}</span>
                </li>
              ))}
            </ul>
            <h2 className="mt-8 font-sans text-sm font-medium text-paper">Service area</h2>
            <p className="mt-3 text-sm text-paper/75">{territories.join(", ")}.</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/15 pt-6 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.showroom.neighborhood} showroom coming soon.
          </p>
          <p>
            Window selection contributes to building performance; compliance with NYC energy law is assessed
            building-wide.
          </p>
        </div>
      </div>
    </footer>
  );
}
