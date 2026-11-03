import Link from "next/link";
import { Container } from "@/components/site/Container";
import { services } from "@/content/site";

/**
 * The index of services. Its job is wayfinding: a visitor should recognise their
 * situation in the audience line and follow one link. Three columns under a single
 * hairline; no cards, no icons.
 */
export function ServiceIndex() {
  return (
    <section id="services" aria-labelledby="services-heading" className="hairline-t py-band">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 id="services-heading" className="text-3xl lg:text-4xl">
              Three ways we work with a building.
            </h2>
            <p className="mt-5 max-w-prose text-body">
              New construction and large renovations call for engineered systems. Landmark and period buildings
              call for faithful replicas, or for the care of the windows that are already there. Start with the
              one that describes your project.
            </p>
          </div>

          <ul className="grid gap-10 lg:col-span-8 lg:grid-cols-3 lg:gap-8">
            {services.map((s) => (
              <li key={s.slug} className="hairline-t pt-6">
                <h3 className="font-serif text-2xl">
                  <Link href={`/${s.slug}`} className="transition-colors hover:text-bronze">
                    {s.name}
                  </Link>
                </h3>
                <p className="mt-4 text-sm text-body">{s.summary}</p>
                <p className="mt-4 text-sm text-mute">
                  <span className="text-body">For </span>
                  {s.audience}
                </p>
                <p className="mt-6">
                  <Link href={s.cta.href} className="link-rule text-sm">
                    {s.cta.label}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
