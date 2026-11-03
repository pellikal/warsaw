import Link from "next/link";
import { Container } from "@/components/site/Container";
import { publishedProjects } from "@/content/projects";

/**
 * Homepage project showcase. Renders nothing until a verified project with
 * photographs and permission exists in src/content/projects.ts — no placeholder
 * "featured project" is ever shown.
 */
export function ProjectShowcase() {
  const project = publishedProjects[0];
  if (!project) return null;
  const image = project.images[0];
  return (
    <section aria-labelledby="showcase-heading" className="py-band">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <figure className="lg:col-span-7">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export; pre-optimised WebP */}
            <img src={`/images/${image.src}`} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
            <figcaption className="mt-3 font-sans text-sm text-mute">
              {image.caption} Photograph: {image.credit}.
            </figcaption>
          </figure>
          <div className="lg:col-span-5 lg:pl-6">
            <p className="eyebrow">Project</p>
            <h2 id="showcase-heading" className="mt-5 text-3xl">
              {project.title}
            </h2>
            <p className="mt-2 font-sans text-sm text-mute">
              {project.location} · {project.year}
            </p>
            <p className="mt-5 max-w-prose font-sans text-body">{project.summary}</p>
            <p className="mt-8">
              <Link href={`/projects/${project.slug}/`} className="link-rule font-sans text-sm">
                View the project
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
