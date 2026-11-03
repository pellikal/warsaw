import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro, SectionHead } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { partners } from "@/content/site";

export const metadata: Metadata = {
  title: "Technical Resources",
  description:
    "Manufacturer-authorised specification sheets, CAD details and performance documents for Oknoplast, Aurora and Cypress windows, organised for architects and specifiers. Documents are published as each manufacturer authorises them.",
  alternates: { canonical: "/resources/" },
};

/**
 * Resource library structure. Every entry is a slot: nothing is linked until the
 * manufacturer authorises the document, and no figure is ever typed in by hand.
 * Add { href, label, date } objects to `documents` to publish.
 */
type Doc = { href: string; label: string; date?: string };
type Section = { manufacturer: string; categories: { name: string; description: string; documents: Doc[] }[] };

const library: Section[] = partners.map((p) => ({
  manufacturer: p.name,
  categories: [
    { name: "Specification sheets", description: "Product data and three-part specifications for the lines Warsaw supplies.", documents: [] },
    { name: "CAD and BIM details", description: "Section drawings, installation details and model files.", documents: [] },
    { name: "Performance documents", description: "NFRC-rated U-factor, SHGC, VT and air leakage; acoustic (STC/OITC) and structural (DP) test reports.", documents: [] },
    { name: "Finishes and hardware", description: "Colour ranges, finish samples and hardware options.", documents: [] },
  ],
}));

export default function ResourcesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Resources"
        title="Technical resources for specifiers."
        standfirst="Specification sheets, CAD details and performance documents, organised by manufacturer and published as each manufacturer authorises them. Nothing here is retyped by hand: every figure arrives on the manufacturer's own document with its NFRC or test reference."
        audience="For architects, specification writers, energy consultants and estimators."
      />

      <section aria-labelledby="library-heading" className="py-band">
        <Container>
          <SectionHead id="library-heading" title="Document library." lede="Each manufacturer's documents sit under four headings. A heading with no documents yet says so plainly; use the request below and we will send what is available directly." />
          <div className="mt-12 space-y-14">
            {library.map((s) => (
              <section key={s.manufacturer} aria-labelledby={`lib-${s.manufacturer.replace(/\W+/g, "-")}`}>
                <h3 id={`lib-${s.manufacturer.replace(/\W+/g, "-")}`} className="border-b border-limestone pb-4 font-display text-2xl text-charcoal">
                  {s.manufacturer}
                </h3>
                <dl className="grid gap-x-8 gap-y-6 pt-6 sm:grid-cols-2 lg:grid-cols-4">
                  {s.categories.map((c) => (
                    <div key={c.name}>
                      <dt className="font-sans text-sm font-medium text-charcoal">{c.name}</dt>
                      <dd className="mt-1 font-sans text-sm text-mute">{c.description}</dd>
                      <dd className="mt-3">
                        {c.documents.length === 0 ? (
                          <span className="font-sans text-xs text-bronze-text">Awaiting manufacturer authorisation</span>
                        ) : (
                          <ul className="space-y-1.5">
                            {c.documents.map((d) => (
                              <li key={d.href}>
                                <a href={d.href} className="link-rule font-sans text-sm" rel="noopener noreferrer" target="_blank">
                                  {d.label}
                                </a>
                                {d.date && <span className="ml-2 font-sans text-xs text-mute">{d.date}</span>}
                              </li>
                            ))}
                          </ul>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </Container>
      </section>

      <section id="request" aria-labelledby="request-heading" className="bg-limestone py-band-sm">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 id="request-heading" className="text-3xl lg:text-4xl">
                Request a technical document.
              </h2>
              <p className="mt-4 max-w-prose font-sans text-body">
                Tell us the manufacturer, the product line and what you need (sections, performance data, specification text, finishes) and
                we will send the current manufacturer document by email, with its reference.
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Link href="/contact/" className="btn-primary">
                Request documents
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="reading-heading" className="py-band">
        <Container width="prose">
          <h2 id="reading-heading" className="text-3xl">
            Reading performance data across standards.
          </h2>
          <p className="mt-6 font-sans text-body">
            European manufacturers publish whole-window U-values (Uw) in W/m²·K under EN standards; New York filings require NFRC ratings in
            BTU/h·ft²·°F. The unit conversion (multiply by 0.176) is only part of the difference: the two standards use different test
            conditions, so a converted European figure is not an NFRC rating. We supply the NFRC-rated figures for the exact unit and glazing
            build-up quoted, from the manufacturer&rsquo;s certified product directory entry.
          </p>
        </Container>
      </section>
    </>
  );
}
