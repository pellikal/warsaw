import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/editorial/Hero";
import { BidBand, ContactClose, CraftDetails, Introduction, Pathways } from "@/components/editorial/HomeSections";
import { ProjectShowcase } from "@/components/editorial/ProjectShowcase";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Warsaw Windows & Preservation | Architectural & Historic Windows, NYC",
  absoluteTitle: true,
  description:
    "Architectural window distribution and historic window preservation in NYC: Oknoplast European tilt-and-turn windows, historic wood replicas and restoration.",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pathways />
      <Introduction />
      <ProjectShowcase />
      <BidBand />
      <CraftDetails />
      <ContactClose />
    </>
  );
}
