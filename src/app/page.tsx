import type { Metadata } from "next";
import { Hero } from "@/components/editorial/Hero";
import { ServiceIndex } from "@/components/editorial/ServiceIndex";
import {
  DeveloperBand,
  PartnersRow,
  PreservationStatement,
  ShowroomNotice,
} from "@/components/editorial/HomeSections";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceIndex />
      <DeveloperBand />
      <PreservationStatement />
      <PartnersRow />
      <ShowroomNotice />
    </>
  );
}
