import type { Metadata } from "next";
import { Hero } from "@/components/editorial/Hero";
import { BidBand, ContactClose, CraftDetails, Introduction, Pathways, ShowroomNotice } from "@/components/editorial/HomeSections";
import { ProjectShowcase } from "@/components/editorial/ProjectShowcase";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pathways />
      <Introduction />
      <ProjectShowcase />
      <BidBand />
      <CraftDetails />
      <ShowroomNotice />
      <ContactClose />
    </>
  );
}
