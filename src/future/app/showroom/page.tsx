import type { Metadata } from "next";
import Link from "next/link";
import { ArchImage } from "@/components/art/ArchImage";
import { TiltTurnElevation } from "@/components/art/drawings";
import { PageIntro } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";


/** PARKED: the client has not confirmed the showroom (brief §2). Do not publish. */
const showroomDraft = {
  neighborhood: "Ridgewood, Queens",
  note: "A showroom in Ridgewood, Queens is in preparation and is not yet open. We will share an opening date once it is confirmed.",
};

export const metadata: Metadata = {
  title: "Showroom — Coming Soon to Ridgewood, Queens",
  description:
    "Warsaw Windows & Preservation is preparing a showroom in Ridgewood, Queens, with full-size modern window units, historic replica sash and restored windows to compare in person. Not yet open; no address or date published.",
  alternates: { canonical: "/showroom/" },
};

export default function ShowroomPage() {
  return (
    <>
      <PageIntro eyebrow="Coming soon" title={`New York showroom — ${showroomDraft.neighborhood}.`} standfirst={showroomDraft.note} />
      <section className="pb-band pt-12">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <ArchImage
                name="showroom"
                alt="Showroom concept: full-size window units displayed in a daylit room"
                conceptCaption="three-light European window, elevation — a showroom photograph or labelled concept will replace this"
                concept={<TiltTurnElevation />}
                tone="limestone"
                className="aspect-[4/3]"
                sizes="(min-width: 1024px) 56vw, 100vw"
              />
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <h2 className="font-display text-2xl">What it will hold</h2>
              <ul className="mt-4 divide-y divide-limestone border-y border-limestone font-sans text-sm text-body">
                <li className="py-3">Full-size modern units to operate: tilt-and-turn, fixed, lift-slide</li>
                <li className="py-3">Historic replica sash and profile samples</li>
                <li className="py-3">A restored original window, before and after</li>
                <li className="py-3">Glazing, finish and hardware samples</li>
                <li className="py-3">Space for private appointments and architect presentations</li>
              </ul>
              <p className="mt-8 font-sans text-sm text-mute">
                An address and opening date will be published once confirmed. Until then, samples can be brought to your office or site by
                arrangement.
              </p>
              <p className="mt-6">
                <Link href="/contact/" className="btn-secondary">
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
