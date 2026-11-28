import type { ReactNode } from "react";
import { InquiryForm } from "@/future/components/InquiryForm";
import { PageIntro } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import type { InquiryType } from "@shared/schemas.ts";

type Props = {
  type: InquiryType;
  title: string;
  standfirst: string;
  aside: { heading: string; items: string[] };
  children?: ReactNode;
};

/** Shared layout for the three quote pages: intro, "before you send" aside, and the form. */
export function QuotePage({ type, title, standfirst, aside, children }: Props) {
  return (
    <>
      <PageIntro eyebrow="Request a quote" title={title} standfirst={standfirst} />
      <section className="pb-band pt-12">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-2xl">{aside.heading}</h2>
              <ul className="mt-4 space-y-3 font-sans text-sm text-body">
                {aside.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {children}
            </div>
            <div className="border border-limestone p-6 sm:p-10 lg:col-span-8">
              <InquiryForm type={type} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
