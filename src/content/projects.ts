/**
 * Editorial portfolio content model.
 *
 * Deliberately empty: no project is published until Warsaw supplies verified
 * photographs, the project facts, and the client's permission. When the first entry is
 * added here, /projects joins the navigation and the sitemap automatically, and the
 * homepage showcase appears. Nothing is fabricated to fill the space.
 */
export type ProjectImage = {
  /** File in public/images, e.g. "project-01.webp". */
  src: string;
  alt: string;
  caption?: string;
  /** Who took the photograph; required for publication. */
  credit: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  /** Neighbourhood or borough; exact addresses only with permission. */
  location: string;
  year: string;
  division: "modern_windows" | "historic_replica" | "restoration";
  /** Short editorial standfirst. */
  summary: string;
  /** What was done, in plain terms. No performance claims without a datasheet reference. */
  scope: string[];
  manufacturer?: "Oknoplast" | "Aurora" | "Cypress";
  /** Architect / preservation consultant, named only with their consent. */
  collaborators?: string[];
  images: ProjectImage[];
  /** Internal: client permission on file. Must be true to publish. */
  permissionOnFile: boolean;
};

export const projects: Project[] = [];

export const publishedProjects = projects.filter((p) => p.permissionOnFile && p.images.length > 0);
