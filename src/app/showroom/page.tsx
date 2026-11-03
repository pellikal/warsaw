import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/editorial/PageIntro";
import { PlaceholderImage } from "@/components/editorial/PlaceholderImage";
import { Container } from "@/components/site/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Showroom — Coming Soon to Ridgewood, Queens",
  description:
    "Warsaw Windows & Preservation is preparing a showroom in Ridgewood, Queens, with full-size modern window units, historic replica sash and restored windows to compare in person. Not yet open.",
  alternates: { canonical: "/showroom/" },
};

export default function ShowroomPage() {
  return (
    <>
      <PageIntro
        title={`Coming soon: ${site.showroom.neighborhood}.`}
        standfirst={site.showroom.note}
      />
      <section className="pb-band">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <PlaceholderImage
                tone="zinc"
                intent="Showroom interior once fitted out: full-size Oknoplast and Aurora units beside Cypress replica sash and a restored historic window."
                className="aspect-[3/2]"
              />
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <h2 className="font-serif text-2xl">What it will hold</h2>
              <ul className="mt-4 divide-y divide-rule border-y border-rule text-sm text-body">
                <li className="py-3">Full-size modern units to operate: tilt-and-turn, fixed, lift-slide</li>
                <li className="py-3">Historic replica sash and profile samples</li>
                <li className="py-3">A restored original window, before and after</li>
                <li className="py-3">Glazing, finish and hardware samples</li>
                <li className="py-3">Space for private appointments and architect presentations</li>
              </ul>
              <p className="mt-8 text-sm text-mute">
                An address and opening date will be published once confirmed. Until then, samples can be
                brought to your office or site by arrangement.
              </p>
              <p className="mt-6">
                <Link href="/request-a-quote" className="btn-secondary">
                  Arrange a sample visit
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
