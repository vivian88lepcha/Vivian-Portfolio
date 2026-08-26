import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { fallbackProjects } from "@/lib/data/fallbacks";
import { getProjects } from "@/lib/sanity/fetch";
import type { Project } from "@/lib/sanity/types";

function FeaturedProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const isLarge = index === 0;

  return (
    <article
      className={`group relative opacity-0 group-data-[reveal=shown]:animate-fade-up ${
        isLarge ? "lg:col-span-2 lg:row-span-2" : ""
      }`}
      style={{ animationFillMode: "both", animationDelay: `${index * 150}ms` }}
    >
      <div
        className={`relative flex h-full flex-col overflow-hidden border border-[var(--rule)] bg-[var(--wash)] transition-all duration-500 hover:border-[var(--accent)]/40 ${
          isLarge ? "p-8 lg:p-12" : "p-6 lg:p-8"
        }`}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--accent)]/[0.06] via-transparent to-[var(--accent)]/[0.03] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <span
          className={`absolute -right-4 -top-8 font-display font-normal leading-none text-[var(--ink)]/[0.05] ${
            isLarge ? "text-[10rem] lg:text-[14rem]" : "text-[8rem]"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="relative flex flex-1 flex-col">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-1 w-8 bg-gradient-to-r from-[var(--accent)] to-transparent" />
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
              Featured
            </span>
          </div>

          <h3
            className={`font-display text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent-strong)] ${
              isLarge ? "text-3xl lg:text-5xl" : "text-2xl lg:text-3xl"
            }`}
          >
            {project.title}
          </h3>

          <p
            className={`mt-4 flex-1 leading-relaxed text-[var(--graphite)] ${
              isLarge ? "text-base lg:text-lg" : "text-sm"
            }`}
          >
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies?.slice(0, isLarge ? 6 : 4).map((tech) => (
              <span
                key={tech}
                className="bg-[var(--paper)] px-3 py-1 text-xs text-[var(--graphite)] transition-colors group-hover:text-[var(--ink)]"
              >
                {tech.trim()}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-4">
            {project.projectUrl && (
              <Link
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--graphite)] transition-colors hover:text-[var(--accent-strong)]"
              >
                <span>View Project</span>
                <svg
                  className="h-3 w-3 transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 17L17 7M17 7H7M17 7v10"
                  />
                </svg>
              </Link>
            )}
            {project.githubUrl && (
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[var(--graphite)] transition-colors hover:text-[var(--accent-strong)]"
              >
                <span>Source</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3 w-3"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </Link>
            )}
          </div>
        </div>

        <div className="absolute bottom-0 right-0 h-16 w-16 overflow-hidden">
          <div className="absolute -bottom-8 -right-8 h-16 w-16 rotate-45 bg-gradient-to-br from-[var(--accent)]/20 to-transparent transition-all duration-500 group-hover:scale-150" />
        </div>
      </div>
    </article>
  );
}

function OtherProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className="group relative border-b border-[var(--rule)] pb-6 opacity-0 group-data-[reveal=shown]:animate-fade-up"
      style={{ animationFillMode: "both", animationDelay: `${600 + index * 100}ms` }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="text-base font-medium text-[var(--ink)] transition-colors group-hover:text-[var(--accent-strong)]">
            {project.title}
          </h4>
          <p className="mt-1 text-xs text-[var(--graphite)]">
            {project.technologies?.slice(0, 3).join(" / ")}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {project.projectUrl && (
            <Link
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--graphite)] transition-colors hover:text-[var(--accent-strong)]"
              aria-label="View project"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export async function Projects() {
  const result = await getProjects().catch(() => []);
  const projects = result?.length ? result : fallbackProjects;

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[var(--paper)] py-16 lg:py-24"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 hidden select-none font-display text-[16rem] font-normal leading-none text-[var(--ink)]/[0.05] lg:block">
        03
      </div>

      <Reveal bare className="group mx-auto max-w-7xl px-6 lg:px-12">
        <div
          className="mb-16 opacity-0 group-data-[reveal=shown]:animate-fade-up"
          style={{ animationFillMode: "both" }}
        >
          <div className="mb-4 flex items-center gap-4">
            <span className="font-mono text-sm text-[var(--accent-strong)]">03</span>
            <div className="h-px w-12 bg-gradient-to-r from-[var(--accent)] to-transparent" />
          </div>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-5xl text-[var(--ink)] lg:text-7xl">
                Selected
              </h2>
              <h2 className="font-display text-5xl text-[var(--ink)] lg:text-7xl">
                <span className="text-gradient-primary">Projects</span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="group/all inline-flex items-center gap-3 text-sm uppercase tracking-[0.15em] text-[var(--graphite)] transition-colors hover:text-[var(--accent-strong)]"
            >
              <span>View all projects</span>
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover/all:translate-x-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectCard key={project._id} project={project} index={index} />
          ))}
        </div>

        {otherProjects.length > 0 && (
          <div
            className="mt-24 opacity-0 group-data-[reveal=shown]:animate-fade-up"
            style={{ animationFillMode: "both", animationDelay: "600ms" }}
          >
            <div className="mb-8 flex items-center justify-between">
              <h3 className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--graphite)]">
                Other Work
              </h3>
              <span className="font-mono text-xs text-[var(--accent-strong)]/70">
                {otherProjects.length} projects
              </span>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((project, index) => (
                <OtherProjectCard key={project._id} project={project} index={index} />
              ))}
            </div>
          </div>
        )}
      </Reveal>
    </section>
  );
}
