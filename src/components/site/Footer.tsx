import Link from "next/link";
import { Logo } from "./Logo";
import { CookiePreferencesButton } from "./ConsentManager";
import { business, footerNav, legalNav, partners, serviceAreaSentence, site } from "@/content/site";
import { inquiryHref } from "@/lib/inquiry-services";

/**
 * Footer on charcoal: the white rendition of the mark with phone and hours, link
 * columns, manufacturers, the service areas, and the legal row.
 * Column headings are <p> rather than <h2> so the footer does not add to each page's outline.
 */
export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory" data-section="footer">
      <div className="mx-auto w-full max-w-site px-gutter py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo variant="white" className="w-[200px]" />
            <p className="mt-6 max-w-[36ch] font-sans text-sm text-on-dark-mute">
              Architectural window distribution and historic window preservation for New York City, Nassau and Suffolk counties, New Jersey, Pennsylvania and Connecticut.
            </p>
            <p className="mt-6 font-sans text-sm">
              <a href={business.phone.href} className="text-lg text-ivory underline decoration-ivory/30 underline-offset-4 hover:decoration-ivory" data-track-label="footer">
                {business.phone.display}
              </a>
              <span className="mt-1 block text-on-dark-mute">Hours: {business.hours}</span>
            </p>
            <p className="mt-6">
              <Link href={inquiryHref()} className="btn-on-dark !min-h-0 !py-2.5" data-track="quote_cta" data-track-label="footer">
                Request a quote
              </Link>
            </p>
          </div>

          {footerNav.map((group) => (
            <nav key={group.heading} aria-label={group.heading} className="lg:col-span-2">
              <p className="font-sans text-xs font-medium uppercase tracking-label text-on-dark-mute">{group.heading}</p>
              <ul className="mt-3 space-y-1">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="inline-block py-1 font-sans text-sm text-ivory/85 transition-colors hover:text-ivory">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-2">
            <p className="font-sans text-xs font-medium uppercase tracking-label text-on-dark-mute">Manufacturers</p>
            <ul className="mt-3 space-y-1">
              {partners.map((p) => (
                <li key={p.name}>
                  {p.url ? (
                    <a href={p.url} rel="noopener noreferrer" target="_blank" className="inline-block py-1 font-sans text-sm text-ivory/85 transition-colors hover:text-ivory">
                      {p.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="inline-block py-1 font-sans text-sm text-ivory/85">{p.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-sans text-xs font-medium uppercase tracking-label text-on-dark-mute">Service areas</p>
            <p className="mt-4 font-sans text-sm text-ivory/85">{serviceAreaSentence()}.</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/15 pt-6 font-sans text-xs text-on-dark-mute lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <p>
              © {new Date().getFullYear()} {site.name}.
            </p>
            <p className="max-w-[60ch]">Images marked &ldquo;Illustrative image&rdquo; do not show Warsaw projects, staff or specific manufacturer products.</p>
          </div>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-1.5 text-on-dark-mute underline-offset-4 hover:text-ivory hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <CookiePreferencesButton className="inline-block py-1.5 text-on-dark-mute underline-offset-4 hover:text-ivory hover:underline" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
