import type { Metadata } from "next";
import Link from "next/link";
import { inquiryHref } from "@/lib/inquiry-services";
import { ArchImage, hasImage } from "@/components/art/ArchImage";
import { Diptych } from "@/components/art/Diptych";
import { PageIntro, SectionHead } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { JsonLd, breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const DESCRIPTION =
  "Oknoplast European tilt-and-turn and architectural window systems for commercial developments, multifamily, high-rise and hospitality projects in New York.";

export const metadata: Metadata = pageMetadata({
  path: "/modern-windows/",
  title: "Oknoplast European Windows, NYC",
  description: DESCRIPTION,
});

/**
 * Architectural window distribution: Oknoplast only (client update of 27 Nov 2026; see
 * WARSAW_PROGRESS.md). Offerings of the former second manufacturer (domestic, double-hung or casement
 * modern windows, smaller-contractor positioning) are not transferred to Oknoplast. Oknoplast positioning follows
 * brief §6. No product-line names, specifications, performance figures, origins, lead times or prices
 * are published until Oknoplast confirms them.
 */
const oknoplastSuited = [
  "European tilt-and-turn windows",
  "Modern architectural window systems",
  "Large commercial projects",
  "High-rise buildings and condominiums",
  "Hospitality projects",
  "Developers and builders",
];

/** Project types from the client's division list: one plain line each, no capabilities added. */
const projectTypes: { name: string; what: string }[] = [
  { name: "Commercial developments", what: "Window systems selected against the design, the specification and the construction schedule." },
  { name: "Multifamily buildings", what: "Apartment buildings, new or converted, quoted from the project’s window schedule." },
  { name: "High-rise buildings", what: "Architectural window systems for tall residential and commercial buildings." },
  { name: "Condominiums", what: "European windows for condominium developments, coordinated with the developer and the design team." },
  { name: "Hospitality projects", what: "Window systems for hotels and hospitality buildings, selected with the architect." },
];

/** From first window choices to coordination. Describes Warsaw's own process, not manufacturer capability. */
const coordination: { name: string; what: string }[] = [
  { name: "Product selection", what: "Window types and operating styles matched to the architecture and to the requirements written into the specification." },
  { name: "Commercial quotation", what: "A quotation prepared from the window schedule and drawings, and reviewed by a person rather than generated automatically." },
  { name: "Project coordination", what: "Manufacturer information for the design team and energy consultant, and contact with the architect and builder as the project develops." },
];

export default function ModernWindowsPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({ name: "Architectural window distribution", serviceType: "European architectural window supply", description: DESCRIPTION, path: "/modern-windows/" }),
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Modern Windows", path: "/modern-windows/" }]),
        ]}
      />
      <PageIntro
        eyebrow="Architectural window distribution"
        title="Oknoplast European windows for commercial and multifamily projects."
        standfirst="Premium European tilt-and-turn and modern architectural window systems from Oknoplast, for commercial developments, multifamily and high-rise buildings, condominiums and hospitality projects — selected with the design team and quoted to the project."
        audience="For architects, developers, builders and general contractors."
        plate={
          <figure>
            <Diptych>
              <ArchImage name="modern-windows-hero-1" photo="corner-glazing-terrace" className="aspect-[3/2]" sizes="(min-width: 640px) 50vw, 100vw" priority />
              <ArchImage name="modern-windows-hero-2" photo="tilt-turn-handle" className="aspect-[3/2]" sizes="(min-width: 640px) 50vw, 100vw" eager />
            </Diptych>
            {/* Under an Oknoplast heading, representative photographs could be taken for Oknoplast products
                (brief: "use approved product photography or a clear local caption"). The caption goes
                once authorised Oknoplast photographs are saved in both slots. */}
            {!(hasImage("modern-windows-hero-1") && hasImage("modern-windows-hero-2")) && (
              <figcaption className="mt-3 font-sans text-sm text-mute">Representative photographs of modern European windows, not of specific Oknoplast products or projects.</figcaption>
            )}
          </figure>
        }
      />

      {/* Oknoplast */}
      <section id="oknoplast" aria-labelledby="oknoplast-heading" className="scroll-mt-28 py-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <p className="eyebrow">The manufacturer</p>
              <h2 id="oknoplast-heading" className="mt-5 text-3xl lg:text-4xl">
                About Oknoplast
              </h2>
              <p className="mt-6 max-w-prose font-sans text-body">
                Oknoplast is a premium European window manufacturer. Its tilt-and-turn windows and architectural window systems are suited to large
                commercial projects, and to developers and builders working on high-rise, condominium and hospitality buildings.
              </p>
              <p className="mt-4 max-w-prose font-sans text-body">
                For each project we select the Oknoplast system with the architect, quote it to the project, and coordinate manufacturer
                information with the design team as the work develops.
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <h3 className="font-sans text-xs font-medium uppercase tracking-label text-bronze-text">Suited to</h3>
              <ul className="mt-3 divide-y divide-limestone border-y border-limestone">
                {oknoplastSuited.map((s) => (
                  <li key={s} className="py-2.5 font-sans text-sm text-charcoal">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Project types */}
      <section aria-labelledby="projects-heading" className="bg-limestone py-band">
        <Container>
          <SectionHead
            id="projects-heading"
            title="Windows for commercial and multifamily developments."
            lede="Large projects with many repeated openings, performance targets written into the specification, and procurement tied to a construction schedule."
          />
          <ul className="mt-12 grid gap-px overflow-hidden border border-limestone-deep bg-limestone-deep sm:grid-cols-2 lg:grid-cols-3">
            {projectTypes.map((t) => (
              <li key={t.name} className="bg-ivory p-7 lg:p-8">
                <h3 className="font-display text-2xl">{t.name}</h3>
                <p className="mt-3 font-sans text-sm text-body">{t.what}</p>
              </li>
            ))}
            <li className="bg-ivory p-7 lg:p-8">
              <h3 className="font-display text-2xl">Who we work with</h3>
              <p className="mt-3 font-sans text-sm text-body">Architects, developers, builders and general contractors.</p>
              <p className="mt-4">
                <Link href="/for-professionals/" className="link-rule font-sans text-sm">
                  For professionals
                </Link>
              </p>
            </li>
          </ul>
        </Container>
      </section>

      {/* Selection to coordination */}
      <section aria-labelledby="coordination-heading" className="py-band">
        <Container>
          <SectionHead
            id="coordination-heading"
            eyebrow="How a project runs"
            title="Architectural requirements and project coordination."
            lede="We make our recommendation from the project drawings, then stay involved as the design and the order develop."
          />
          <ol className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {coordination.map((step, i) => (
              <li key={step.name} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-limestone pt-5">
                <span className="font-display text-2xl text-bronze-text" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl text-charcoal">{step.name}</h3>
                  <p className="mt-2 font-sans text-sm text-body">{step.what}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-14 flex flex-col items-start gap-4 border-t border-limestone pt-8 sm:flex-row sm:items-center sm:justify-between" data-section="modern-windows">
            <p className="max-w-prose font-sans text-sm text-body">
              Window schedules, drawings and manufacturer technical documents: mention them in your inquiry or call us, and we will arrange the exchange
              directly.
            </p>
            <Link href={inquiryHref("modern-windows")} className="btn-primary shrink-0" data-track="quote_cta" data-track-label="modern-windows">
              Request a commercial quote
            </Link>
          </div>
        </Container>
      </section>

      {/* Energy requirements */}
      <section aria-labelledby="ll97-heading" className="border-t border-limestone py-band">
        <Container width="prose">
          <h2 id="ll97-heading" className="text-3xl">
            Windows and New York&rsquo;s energy requirements.
          </h2>
          <p className="mt-6 font-sans text-body">
            Local Law 97 sets carbon emissions limits for most buildings over 25,000 square feet, assessed across the whole building from reported
            energy use. High-performance windows reduce heating and cooling loads and are often part of a compliance plan, but window selection alone
            does not establish compliance. We provide manufacturer information for your energy consultant and design team.
          </p>
          <p className="mt-4 font-sans text-body">
            Windows in New York City projects must also meet the applicable energy code requirements, which the project&rsquo;s design team
            confirms.
          </p>
          <p className="mt-4 font-sans text-sm text-mute">
            Working on a landmark or a building in a historic district? See{" "}
            <Link href="/historic-replicas/" className="link-rule">
              historic window replicas
            </Link>{" "}
            and{" "}
            <Link href="/window-restoration/" className="link-rule">
              historic window restoration
            </Link>
            .
          </p>
          <p className="mt-10">
            <Link href="/for-professionals/" className="link-rule font-sans text-sm">
              How we work with architects, developers and builders
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
