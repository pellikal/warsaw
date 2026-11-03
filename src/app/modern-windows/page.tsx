import type { Metadata } from "next";
import Link from "next/link";
import { Band } from "@/components/editorial/Band";
import { DevelopmentNotice, PageIntro } from "@/components/editorial/PageIntro";
import { PlaceholderImage } from "@/components/editorial/PlaceholderImage";
import { Container } from "@/components/site/Container";

export const metadata: Metadata = {
  title: "Modern Architectural Windows — Oknoplast and Aurora",
  description:
    "European tilt-and-turn, fixed and lift-slide window systems from Oknoplast, and American-made windows from Aurora, supplied to developers, contractors and architects in New York.",
  alternates: { canonical: "/modern-windows" },
};

export default function ModernWindowsPage() {
  return (
    <>
      <PageIntro
        title="Modern architectural windows."
        standfirst="Engineered window systems for new multifamily and commercial buildings and for large renovations: European tilt-and-turn, fixed and lift-slide systems from Oknoplast, with a domestic option from Aurora where production location, lead time or familiar configurations matter."
        audience="For developers, general contractors, architects and multifamily owners."
      />
      <DevelopmentNotice>
        Manufacturer-specific product lines, performance data, finishes and technical downloads are added in
        Stage 5 once each manufacturer confirms what Warsaw may publish. No figures are shown until then.
      </DevelopmentNotice>

      <Band tone="zinc" id="oknoplast" labelledBy="oknoplast-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <h2 id="oknoplast-heading" className="text-3xl lg:text-4xl">
                Oknoplast
              </h2>
              <p className="mt-2 text-sm text-mute">Manufactured in Poland</p>
              <p className="mt-6 max-w-prose text-body">
                Oknoplast builds uPVC and aluminium window and door systems to European norms, with tilt-and-turn
                operation, double or triple insulated glazing, multipoint locking and a wide range of colours and
                finishes. For New York projects the appeal is architectural flexibility at scale: large fixed
                lights, narrow sightlines, inward-opening sash that is simple to clean from inside, and thermal
                performance that supports energy-efficiency targets.
              </p>
              <p className="mt-4 max-w-prose text-body">
                Imported European systems can represent attractive value against domestic premium brands on
                large schedules. We quote from your schedule rather than from a price list, so the comparison is
                made on the real project.
              </p>
              <p className="mt-8">
                <Link href="/for-professionals#window-schedule" className="btn-primary">
                  Submit your window schedule
                </Link>
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <PlaceholderImage
                tone="zinc"
                intent="Oknoplast tilt-and-turn unit, manufacturer-approved photograph, installed in a contemporary interior."
                className="aspect-[4/5]"
              />
            </div>
          </div>
        </Container>
      </Band>

      <section id="aurora" aria-labelledby="aurora-heading" className="py-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <PlaceholderImage
                tone="zinc"
                intent="Aurora double-hung or casement unit, manufacturer-approved photograph."
                className="aspect-[4/5]"
              />
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <h2 id="aurora-heading" className="text-3xl lg:text-4xl">
                Aurora Doors &amp; Windows
              </h2>
              <p className="mt-2 text-sm text-mute">Fabricated in Illinois, United States</p>
              <p className="mt-6 max-w-prose text-body">
                Aurora offers a domestic route to the same project: uPVC tilt-and-turn, double-hung, picture,
                sliding, hopper and egress windows fabricated in the United States on German-engineered profile
                systems, with NFRC-rated glazing options. It suits projects where a shorter supply chain, a
                conventional double-hung appearance or domestic production is a priority, and it lets a developer
                specify both manufacturers across a portfolio with one supplier relationship.
              </p>
              <p className="mt-8">
                <Link href="/for-professionals" className="link-rule text-sm">
                  How we support specification and procurement
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="ll97-heading" className="hairline-t py-band">
        <Container width="prose">
          <h2 id="ll97-heading" className="text-3xl">
            Windows and New York&rsquo;s energy laws.
          </h2>
          <p className="mt-6 text-body">
            Local Law 97 sets carbon emissions limits for most buildings over 25,000 square feet, assessed
            building-wide from reported energy use. High-performance windows reduce heating and cooling loads
            and are often part of a compliance plan, but window selection alone does not establish compliance.
            We provide manufacturer performance data for your energy consultant and design team; the compliance
            picture belongs to the whole building.
          </p>
          <p className="mt-4 text-body">
            Replacement windows in New York City must also meet the New York City Energy Conservation Code,
            with performance shown on NFRC ratings rather than European test values. We confirm the applicable
            fenestration requirements for each project with the design team.
          </p>
          <p className="mt-4 text-sm text-mute">
            On designated landmarks and in historic districts, the Landmarks Preservation Commission&rsquo;s
            rules govern what may be installed on visible façades, and vinyl or uPVC frames are not permitted
            there. For those buildings we start with the historic replica and restoration services.
          </p>
        </Container>
      </section>
    </>
  );
}
