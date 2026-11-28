import type { Metadata } from "next";
import Link from "next/link";
import { ArchImage, hasImage } from "@/components/art/ArchImage";
import { Diptych } from "@/components/art/Diptych";
import { GeneralInquiryForm } from "@/components/forms/GeneralInquiryForm";
import { PageIntro, SectionHead } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { business } from "@/content/site";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/for-professionals/",
  title: "For Architects, Builders & Developers",
  description:
    "Window product selection, commercial quotations, manufacturer information and historic window projects for architects, developers, builders and contractors.",
});

/** Audiences from brief §8. */
const audiences = ["Architects", "Developers", "Builders", "General contractors", "Interior designers", "Preservation professionals"];

/** How Warsaw helps, from brief §8. No uploads, portals, automated quotes or published lead times. */
const help: { name: string; what: string }[] = [
  { name: "Window product selection", what: "Window types, operating styles and manufacturers matched to the building, the design intent and the project’s requirements." },
  { name: "Commercial window quotations", what: "Quotations prepared for the project from its window schedule and drawings, reviewed by a person rather than generated automatically." },
  { name: "Manufacturer information", what: "Information from Oknoplast and Cypress for the design team, the energy consultant and the specification." },
  { name: "Historic replication projects", what: "Historic wood window replicas with Cypress, detailed with the project architect to respect the original windows." },
  { name: "Historic restoration projects", what: "Assessment and restoration of original wood windows on historic and landmark buildings." },
  { name: "Architectural coordination", what: "Working alongside the architect and the wider project team as window decisions develop." },
  { name: "Project-specific window requirements", what: "Answers to the questions particular to your building, from operation and sightlines to performance targets." },
];

/** When to involve us. Lead times and prices are not published (brief §6). */
const stages: { stage: string; what: string }[] = [
  { stage: "Concept and schematic design", what: "Window types, operating styles, sightlines and which manufacturer suits the project." },
  { stage: "Design development", what: "Manufacturer information for the design team and energy consultant as the details develop." },
  { stage: "Construction documents and bidding", what: "A quotation against the window schedule and drawings." },
  { stage: "Procurement and construction", what: "Coordination with the project team as the order proceeds." },
];

export default function ForProfessionalsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "For Professionals", path: "/for-professionals/" }])} />
      <PageIntro
        eyebrow="For professionals"
        title="Windows for architects, developers and builders."
        standfirst="We work with design and construction professionals on modern window systems, historic wood window replicas and the restoration of original windows — from first window choices to quotation and coordination."
        plate={
          <figure>
            {/* Unequal pair on desktop: the frame sample fills the row at the specification photo's height. */}
            <Diptych className="lg:grid-cols-[7fr_5fr]">
              <ArchImage name="professionals-hero" photo="specification-samples" className="aspect-[4/3]" sizes="(min-width: 1024px) 56vw, (min-width: 640px) 50vw, 100vw" priority />
              <ArchImage name="professionals-hero-2" photo="frame-section-sample" className="aspect-[4/3] lg:aspect-auto" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" eager />
            </Diptych>
            {/* A frame section sample could be taken for a manufacturer's product, so it carries a local caption
                until a photograph is saved in the slot. */}
            {!hasImage("professionals-hero-2") && (
              <figcaption className="mt-3 font-sans text-sm text-mute">Representative photographs; the frame section sample is not a specific manufacturer’s product.</figcaption>
            )}
          </figure>
        }
      />

      <section aria-labelledby="audience-heading" className="pt-band">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 id="audience-heading" className="text-3xl lg:col-span-5 lg:text-4xl">
              Who we work with.
            </h2>
            <ul className="grid gap-x-8 border-t border-limestone sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {audiences.map((a) => (
                <li key={a} className="border-b border-limestone py-3 font-display text-xl text-charcoal">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="help-heading" className="py-band">
        <Container>
          <SectionHead id="help-heading" title="How we can help on your project." lede="Across commercial window distribution and historic window preservation, from first window choices to quotation." />
          <dl className="mt-10 grid gap-x-8 gap-y-8 border-t border-limestone sm:grid-cols-2 xl:grid-cols-4">
            {help.map((o) => (
              <div key={o.name} className="pt-6">
                <dt className="font-display text-xl text-charcoal">{o.name}</dt>
                <dd className="mt-3 font-sans text-sm text-body">{o.what}</dd>
              </div>
            ))}
            <div className="pt-6">
              <dt className="font-display text-xl text-charcoal">Our services</dt>
              <dd className="mt-3 font-sans text-sm text-body">
                <ul className="space-y-1.5">
                  <li>
                    <Link href="/modern-windows/" className="link-rule">
                      Modern windows
                    </Link>
                  </li>
                  <li>
                    <Link href="/historic-replicas/" className="link-rule">
                      Historic window replicas
                    </Link>
                  </li>
                  <li>
                    <Link href="/window-restoration/" className="link-rule">
                      Historic window restoration
                    </Link>
                  </li>
                </ul>
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      <section aria-labelledby="stages-heading" className="bg-limestone py-band">
        <Container>
          <SectionHead
            id="stages-heading"
            eyebrow="Timing"
            title="When to involve us, by project stage."
            lede="Window decisions taken early shape the façade, the energy model and the construction schedule. Taken late, they are constrained by all three."
          />
          <ol className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {stages.map((s, i) => (
              <li key={s.stage} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-limestone-deep pt-5">
                <span className="font-display text-2xl text-bronze-text" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl text-charcoal">{s.stage}</h3>
                  <p className="mt-2 font-sans text-sm text-body">{s.what}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="inquiry" aria-labelledby="inquiry-heading" className="scroll-mt-28 py-band" data-section="for-professionals">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="eyebrow">Get in touch</p>
              <h2 id="inquiry-heading" className="mt-5 text-3xl lg:text-4xl">
                Start a professional inquiry.
              </h2>
              <p className="mt-6 max-w-prose font-sans text-body">
                Contact us directly about architectural drawings, window schedules and technical documents. Describe the project here, or call, and we
                will arrange how to exchange them.
              </p>
              <p className="mt-6 font-sans">
                <a href={business.phone.href} className="text-xl text-charcoal underline decoration-limestone-deep underline-offset-4 hover:decoration-olive" data-track-label="for-professionals">
                  {business.phone.display}
                </a>
                <span className="mt-1 block text-sm text-mute">Hours: {business.hours}</span>
              </p>
            </div>
            <div className="border border-limestone p-6 sm:p-10 lg:col-span-8">
              <GeneralInquiryForm initialService="professional" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
