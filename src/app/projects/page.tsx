import type { Metadata } from "next";
import Link from "next/link";
import { fallbackProjects } from "@/lib/data/fallbacks";
import { getProjects } from "@/lib/sanity/fetch";

export const metadata: Metadata = {
  title: "Projects | Vivian Lepcha",
  description: "Featured projects and work by Vivian Lepcha",
};

// Sections render on the server, so the page is static by default. Revalidate
// hourly so Studio edits appear without a redeploy.
export const revalidate = 3600;

export default async function ProjectsPage() {
  const result = await getProjects().catch(() => []);
  const projects = result?.length ? result : fallbackProjects;

  return (
    <main className="bg-[var(--paper)] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-16">
          <div className="mb-4 flex items-center gap-4">
            <Link
              href="/"
              className="font-mono text-sm text-[var(--accent-strong)] transition-colors hover:text-[var(--ink)]"
            >
              ← Back
            </Link>
            <div className="h-px w-12 bg-gradient-to-r from-[var(--accent)] to-transparent" />
          </div>
          <h1 className="font-display text-5xl text-[var(--ink)] lg:text-7xl">
            All <span className="text-gradient-primary">Projects</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm text-[var(--graphite)]">
            A collection of projects I&apos;ve worked on, from global e-commerce
            platforms to design systems and orchestration layers.
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article key={project._id} className="group relative flex flex-col">
              <span className="mb-4 font-mono text-7xl font-extralight text-[var(--ink)]/10 transition-colors group-hover:text-[var(--accent)]/25">
                {String(index + 1).padStart(2, "0")}
              </span>

              {project.featured && (
                <span className="absolute -top-2 right-0 text-[10px] uppercase tracking-widest text-[var(--accent-strong)]">
                  Featured
                </span>
              )}

              <div className="flex-1">
                <h2 className="text-xl font-medium text-[var(--ink)] transition-colors group-hover:text-[var(--accent-strong)]">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--graphite)]">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies?.map((tech) => (
                  <span
                    key={tech}
                    className="bg-[var(--wash)] px-2 py-1 text-xs text-[var(--graphite)]"
                  >
                    {tech.trim()}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-4">
                {project.projectUrl && (
                  <Link
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-wider text-[var(--graphite)] transition-colors hover:text-[var(--accent-strong)]"
                  >
                    Live Site →
                  </Link>
                )}
                {project.githubUrl && (
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-wider text-[var(--graphite)] transition-colors hover:text-[var(--accent-strong)]"
                  >
                    Source Code →
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
