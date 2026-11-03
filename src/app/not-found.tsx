import Link from "next/link";
import { Container } from "@/components/site/Container";

export default function NotFound() {
  return (
    <section className="py-band">
      <Container width="prose">
        <h1 className="text-4xl sm:text-5xl">That page is not here.</h1>
        <p className="mt-6 font-sans text-body">
          The address may have changed. The homepage lists everything we do, or you can go straight to a quote
          request.
        </p>
        <p className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Link href="/" className="btn-primary">
            Go to the homepage
          </Link>
          <Link href="/request-a-quote" className="link-rule text-sm">
            Request a quote
          </Link>
        </p>
      </Container>
    </section>
  );
}
