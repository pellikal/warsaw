import Link from "next/link";
import { Logo } from "./Logo";
import { footerNav, partners, site, territories } from "@/content/site";

/**
 * Footer on charcoal: the white rendition of the mark, three short link columns,
 * partners and territory, and the compliance footnote.
 */
export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto w-full max-w-site px-gutter py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo variant="white" className="w-[200px]" eager />
            <p className="mt-6 max-w-[34ch] font-sans text-sm text-on-dark-mute">
              Architectural window distribution and historic window preservation for New York City and the Northeast.
            </p>
            <p className="mt-6 font-sans text-sm text-on-dark-mute">{site.showroom.neighborhood} showroom coming soon.</p>
          </div>

          {footerNav.map((group) => (
            <nav key={group.heading} aria-label={group.heading} className="lg:col-span-2">
              <h2 className="font-sans text-xs font-medium uppercase tracking-label text-on-dark-mute">{group.heading}</h2>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="font-sans text-sm text-ivory/85 transition-colors hover:text-ivory">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-medium uppercase tracking-label text-on-dark-mute">Manufacturers</h2>
            <ul className="mt-4 space-y-2.5">
              {partners.map((p) => (
                <li key={p.name}>
                  <a href={p.url} rel="noopener noreferrer" target="_blank" className="font-sans text-sm text-ivory/85 transition-colors hover:text-ivory">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-4 border-t border-ivory/15 pt-6 font-sans text-xs text-on-dark-mute lg:grid-cols-12 lg:gap-8">
          <p className="lg:col-span-4">
            © {new Date().getFullYear()} {site.name}.
          </p>
          <p className="lg:col-span-5">Serving {territories.join(", ")}.</p>
          <p className="lg:col-span-3">Window selection contributes to building performance; compliance with NYC energy law is assessed building-wide.</p>
        </div>
      </div>
    </footer>
  );
}
