import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { fallbackExperiences } from "@/lib/data/fallbacks";
import { getExperiences } from "@/lib/sanity/fetch";
import type { Experience as ExperienceType } from "@/lib/sanity/types";

function formatYear(date?: string | null) {
  if (!date) return "";
  return new Date(date).getFullYear().toString();
}

function ExperienceCard({
  role,
  index,
}: {
  role: ExperienceType;
  index: number;
}) {
  return (
    <div
      className="group relative opacity-0 group-data-[reveal=shown]:animate-fade-up"
      style={{ animationFillMode: "both", animationDelay: `${index * 200}ms` }}
    >
      {/* Timeline rail */}
      <div className="absolute left-0 top-0 hidden h-full w-px lg:block">
        <div
          className="h-full w-full origin-top scale-y-0 bg-gradient-to-b from-[var(--accent)] via-[var(--accent)]/50 to-transparent transition-transform duration-1000 group-data-[reveal=shown]:scale-y-100"
          style={{ transitionDelay: `${index * 200 + 300}ms` }}
        />
      </div>

      {/* Timeline dot */}
      <div className="absolute -left-[5px] top-0 hidden lg:block">
        <div
          className={`h-[10px] w-[10px] scale-0 rounded-full border-2 border-[var(--accent)] bg-[var(--paper)] transition-transform duration-500 group-data-[reveal=shown]:scale-100 ${
            role.current ? "bg-[var(--accent)] group-data-[reveal=shown]:scale-125" : ""
          }`}
          style={{ transitionDelay: `${index * 200 + 200}ms` }}
        />
        {role.current && (
          <div className="absolute -left-1 -top-1 h-4 w-4 animate-ping rounded-full bg-[var(--accent)]/30" />
        )}
      </div>

      <div className="pl-0 lg:pl-10">
        <div className="mb-4 flex items-center gap-4">
          <span className="inline-block bg-[var(--accent)]/10 px-3 py-1 font-mono text-xs text-[var(--accent-strong)]">
            {formatYear(role.startDate)}
            {role.current ? " — Present" : ` — ${formatYear(role.endDate)}`}
          </span>
          {role.current && (
            <span className="flex items-center gap-2 text-xs text-[var(--accent-strong)]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
              Current
            </span>
          )}
        </div>

        <div className="mb-4">
          <h3 className="font-display text-3xl text-[var(--ink)] transition-colors group-hover:text-[var(--accent-strong)] lg:text-4xl">
            {role.company}
          </h3>
          <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[var(--graphite)]">
            {role.role}
          </p>
        </div>

        {role.description ? (
          <p className="mb-6 max-w-2xl text-base leading-relaxed text-[var(--graphite)]">
            {role.description.trim()}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-2">
          {role.technologies?.map((tech) => (
            <span
              key={tech}
              className="border border-[var(--rule)] bg-[var(--wash)] px-3 py-1 text-xs text-[var(--ink)] transition-all duration-300 hover:border-[var(--accent)]/50 hover:text-[var(--accent-strong)]"
            >
              {tech.trim()}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export async function Experience() {
  const result = await getExperiences().catch(() => []);
  const experiences = result?.length ? result : fallbackExperiences;

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[var(--wash)] py-16 lg:py-24"
    >
      {/* Band fades into the paper above and below it. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--paper)] via-transparent to-[var(--paper)] opacity-50" />

      <div className="pointer-events-none absolute -left-20 top-1/3 hidden select-none font-display text-[16rem] font-normal leading-none text-[var(--ink)]/[0.05] lg:block">
        02
      </div>

      <Reveal bare className="group relative mx-auto max-w-7xl px-6 lg:px-12">
        <div
          className="mb-20 opacity-0 group-data-[reveal=shown]:animate-fade-up"
          style={{ animationFillMode: "both" }}
        >
          <div className="mb-4 flex items-center gap-4">
            <span className="font-mono text-sm text-[var(--accent-strong)]">02</span>
            <div className="h-px w-12 bg-gradient-to-r from-[var(--accent)] to-transparent" />
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-5xl text-[var(--ink)] lg:text-7xl">
                Work
              </h2>
              <h2 className="font-display text-5xl text-[var(--ink)] lg:text-7xl">
                <span className="text-gradient-primary">Experience</span>
              </h2>
            </div>
            <p className="mt-6 max-w-md text-base text-[var(--graphite)] lg:mt-0 lg:text-right">
              A decade of crafting digital experiences for global brands and
              enterprise platforms.
            </p>
          </div>
        </div>

        <div className="relative space-y-20 lg:space-y-24">
          {experiences.map((role, index) => (
            <ExperienceCard key={role._id} role={role} index={index} />
          ))}
        </div>

        <div
          className="mt-20 flex justify-center opacity-0 group-data-[reveal=shown]:animate-fade-up"
          style={{ animationFillMode: "both", animationDelay: "800ms" }}
        >
          <Link
            href="/VivianResume2025.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group/cta relative inline-flex items-center gap-3 border border-[var(--rule)] bg-[var(--paper)] px-8 py-4 text-sm uppercase tracking-[0.2em] text-[var(--ink)] transition-all duration-300 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
          >
            <span>Download Resume</span>
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-y-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
