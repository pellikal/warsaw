import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/site/Container";
import { business } from "@/content/site";
import { inquiryHref } from "@/lib/inquiry-services";

// Next.js adds <meta name="robots" content="noindex"> to the not-found page itself.
export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="py-band">
      <Container width="prose">
        <h1 className="text-4xl sm:text-5xl">That page is not here.</h1>
        <p className="mt-6 font-sans text-body">
          The address may have changed. The homepage lists everything we do, or you can send us an inquiry or call{" "}
          <a href={business.phone.href} className="link-rule whitespace-nowrap" data-track-label="404">
            {business.phone.display}
          </a>
          .
        </p>
        <p className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Link href="/" className="btn-primary">
            Go to the homepage
          </Link>
          <Link href={inquiryHref()} className="link-rule text-sm" data-track="quote_cta" data-track-label="404">
            Request a quote
          </Link>
        </p>
      </Container>
    </section>
  );
}
