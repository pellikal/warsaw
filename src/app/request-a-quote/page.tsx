import type { Metadata } from "next";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { PageIntro } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a quotation or start a conversation with Warsaw Windows & Preservation about modern window systems, historic replicas or restoration of original windows.",
  alternates: { canonical: "/request-a-quote" },
};

export default function RequestQuotePage() {
  return (
    <>
      <PageIntro
        title="Request a quote."
        standfirst="Tell us about the project and attach what you have. Window schedules and drawings for modern systems; photographs and any designation details for historic replicas and restoration. We reply personally."
      />
      <section className="pb-band">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-2xl">Before you send</h2>
              <ul className="mt-4 space-y-3 text-sm text-body">
                <li>Project address or neighbourhood, and the building type.</li>
                <li>Approximate number of windows, even as a range.</li>
                <li>For landmark buildings, the designation if you know it and the architect involved.</li>
                <li>Files up to 25 MB; larger sets by file-transfer link in the notes.</li>
              </ul>
            </div>
            <div className="border border-rule p-6 sm:p-10 lg:col-span-8">
              <InquiryForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
