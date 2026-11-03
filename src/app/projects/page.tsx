import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/editorial/PageIntro";
import { Container } from "@/components/site/Container";
import { publishedProjects } from "@/content/projects";
import { INQUIRY_TYPE_LABELS } from "@shared/schemas.ts";

/**
 * Editorial portfolio. Hidden from navigation, the sitemap and search engines until
 * verified projects with photographs and permission exist in src/content/projects.ts.
 */
export const metadata: Metadata = {
  title: "Projects",
  description: "Selected window projects by Warsaw Windows & Preservation, published with the owner's permission.",
  alternates: { canonical: "/projects/" },
  robots: publishedProjects.length > 0 ? undefined : { index: false, follow: false },
};

export default function ProjectsPage() {
  if (publishedProjects.length === 0) {
    return (
      <>
        <PageIntro
          eyebrow="Projects"
          title="A portfolio in preparation."
          standfirst="Project photographs are published here only with the owner's permission and a photographer's credit, and only for work Warsaw has actually done. None are published yet."
        />
        <section className="py-band">
          <Container width="prose">
            <p className="font-sans text-body">
              In the meantime, the expertise pages describe how we work on{" "}
              <Link href="/modern-windows/" className="link-rule">
                new buildings
              </Link>
              ,{" "}
              <Link href="/historic-replicas/" className="link-rule">
                landmark replicas
              </Link>{" "}
              and{" "}
              <Link href="/window-restoration/" className="link-rule">
                restoration
              </Link>
              .
            </p>
          </Container>
        </section>
      </>
    );
  }

  return (
    <>
      <PageIntro eyebrow="Projects" title="Selected work." standfirst="Windows we have supplied, replicated or restored, published with each owner's permission." />
      <section className="py-band">
        <Container>
          <ul className="grid gap-x-8 gap-y-14 border-t border-limestone pt-12 md:grid-cols-2">
            {publishedProjects.map((p) => (
              <li key={p.slug}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export; pre-optimised WebP */}
                <img src={`/images/${p.images[0].src}`} alt={p.images[0].alt} width={p.images[0].width} height={p.images[0].height} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                <p className="eyebrow mt-5">{INQUIRY_TYPE_LABELS[p.division]}</p>
                <h2 className="mt-3 font-display text-2xl">{p.title}</h2>
                <p className="mt-1 font-sans text-sm text-mute">
                  {p.location} · {p.year}
                </p>
                <p className="mt-3 max-w-prose font-sans text-sm text-body">{p.summary}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
