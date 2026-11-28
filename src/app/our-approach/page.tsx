import type { Metadata } from "next";
import Link from "next/link";
import { ArchImage, hasPicture } from "@/components/art/ArchImage";
import { Diptych } from "@/components/art/Diptych";
import { PageIntro, SectionHead } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { partners } from "@/content/site";
import { inquiryHref } from "@/lib/inquiry-services";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/our-approach/",
  title: "About Us & Our Approach",
  description:
    "About Warsaw Windows & Preservation: how we approach architectural window projects and historic window preservation, and the manufacturers we work with.",
});

/** The business process as it actually runs. Numbered because it is a sequence. */
const steps: { name: string; what: string }[] = [
  { name: "Understand the building", what: "Drawings and a window schedule for a new building; an assessment of the existing windows for a historic one. We do not price what we have not understood." },
  { name: "Recommend, with reasons", what: "Which manufacturer and system, or restoration versus replication, and why. Where the honest answer is the smaller job, that is the answer we give." },
  { name: "Work it out with the design team", what: "Window types, operating styles, finishes and hardware, developed with the architect, designer or preservation professional." },
  { name: "Quote for the project", what: "A quotation prepared for the building in question, not taken from a price list." },
];

export default function OurApproachPage() {
  // A historic and a modern photograph side by side. The pair is shown only once both exist:
  // the modern one is ready; the historic one is still to be photographed or generated
  // (IMAGE_REQUIREMENTS.md, "our-approach-hero-historic").
  const historic = { name: "our-approach-hero-historic" } as const;
  const modern = { name: "our-approach-hero-modern", photo: "modern-window-wall" } as const;
  const pair = hasPicture(historic) && hasPicture(modern);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Our Approach", path: "/our-approach/" }])} />
      <PageIntro
        eyebrow="About us"
        title="Our approach to architectural windows and historic preservation."
        standfirst="A window company that takes both sides of the question seriously: modern window systems for buildings that are being made, and the preservation of windows in buildings that were made long ago. The principle is the same for both: understand before proposing."
        plate={
          pair ? (
            <Diptych>
              <ArchImage {...historic} className="aspect-[3/2]" sizes="(min-width: 640px) 50vw, 100vw" priority />
              <ArchImage {...modern} className="aspect-[3/2]" sizes="(min-width: 640px) 50vw, 100vw" eager />
            </Diptych>
          ) : undefined
        }
      />

      <section aria-labelledby="process-heading" className="py-band">
        <Container>
          <SectionHead id="process-heading" eyebrow="Process" title="How a window project runs with us." />
          <ol className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.name} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-limestone pt-5">
                <span className="font-display text-2xl text-bronze-text" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl text-charcoal">{s.name}</h3>
                  <p className="mt-2 font-sans text-sm text-body">{s.what}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="philosophy-heading" className="bg-limestone py-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="eyebrow">Philosophy</p>
              <h2 id="philosophy-heading" className="mt-5 text-3xl lg:text-4xl">
                Window distribution and preservation: two practices, one standard.
              </h2>
            </div>
            <div className="font-sans text-body lg:col-span-6 lg:col-start-7">
              <p>
                On a new building, the standard is precision: the right system for the building, clear information, and a quotation the project
                can rely on. On an old one, it is restraint: the original window assessed before anything is proposed, restored where that is the
                right course, and replicated with respect for the original design where it is not. On designated buildings we work alongside the
                architects and preservation professionals who prepare applications to the Landmarks Preservation Commission; approvals are decided
                for each project, and we describe them that way.
              </p>
              <p className="mt-5">
                We publish only what we can support, so you will not find unconfirmed figures or claims here.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="partners-heading" className="py-band">
        <Container>
          <SectionHead
            id="partners-heading"
            title="The window manufacturers we work with."
            lede="Rather than a catalog of brands, two manufacturers chosen for the work: premium European window systems from Oknoplast, and historic wood windows from Cypress."
          />
          <ul className="mt-10 divide-y divide-limestone border-y border-limestone">
            {partners.map((p) => (
              <li key={p.name} className="grid gap-2 py-5 sm:grid-cols-[16rem_1fr_auto] sm:items-baseline sm:gap-6">
                <span className="font-display text-xl text-charcoal">{p.name}</span>
                <span className="font-sans text-sm text-body">
                  {p.role}
                </span>
                {p.url ? (
                  <a href={p.url} rel="noopener noreferrer" target="_blank" className="link-rule font-sans text-sm">
                    Manufacturer site<span className="sr-only"> for {p.name} (opens in a new tab)</span>
                  </a>
                ) : (
                  <span aria-hidden="true" />
                )}
              </li>
            ))}
          </ul>
          <p className="mt-12">
            <Link href={inquiryHref()} className="btn-primary" data-track="quote_cta" data-track-label="our-approach">
              Send an inquiry
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
