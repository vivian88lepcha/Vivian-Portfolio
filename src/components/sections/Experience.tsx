"use client";

import { useEffect, useRef, useState } from "react";
import { getExperiences } from "@/lib/sanity/fetch";

interface Experience {
  _id: string;
  company: string;
  role: string;
  description: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  technologies: string[];
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function formatYear(dateString: string): string {
  return new Date(dateString).getFullYear().toString();
}

// Static fallback data
const fallbackExperiences: Experience[] = [
  {
    _id: "1",
    company: "Pandora",
    role: "Lead Digital Engineer",
    description:
      "Spearheading the progressive modernization of Pandora's digital ecosystem using PWA Kit and microfrontend architecture. Leading cross-functional teams in defining architecture strategies and driving innovation across global e-commerce platforms.",
    startDate: "2020-01-01",
    endDate: null,
    current: true,
    technologies: ["React", "PWA Kit", "TypeScript", "Storybook", "LaunchDarkly"],
  },
  {
    _id: "2",
    company: "Accenture",
    role: "Application Development Team Lead",
    description:
      "Led development teams for major e-commerce clients including Coty Covergirl, Pandora, Shiseido, and P&G. Successfully implemented SFRA architecture in different markets.",
    startDate: "2018-10-01",
    endDate: "2020-07-01",
    current: false,
    technologies: ["SFRA", "SFCC", "JavaScript", "HTML5", "CSS3"],
  },
  {
    _id: "3",
    company: "PFSWeb",
    role: "Sr. Software Engineer (UI Lead)",
    description:
      "Led UI development for multiple e-commerce projects including Gillette, Party City, and American Red Cross. Developed B2C and B2B applications with responsive design approach.",
    startDate: "2015-02-01",
    endDate: "2018-10-01",
    current: false,
    technologies: ["Demandware", "JavaScript", "jQuery", "HTML5", "CSS3"],
  },
];

function ExperienceCard({
  exp,
  index,
  isVisible,
}: {
  exp: Experience;
  index: number;
  isVisible: boolean;
}) {
  return (
    <div
      className={`group relative ${
        isVisible ? "animate-fade-up" : "opacity-0"
      }`}
      style={{
        animationFillMode: "both",
        animationDelay: `${index * 200}ms`,
      }}
    >
      {/* Timeline connector */}
      <div className="absolute left-0 top-0 hidden h-full w-px lg:block">
        <div
          className={`h-full w-full bg-gradient-to-b from-primary via-primary/50 to-transparent transition-all duration-1000 ${
            isVisible ? "scale-y-100" : "scale-y-0"
          }`}
          style={{
            transformOrigin: "top",
            transitionDelay: `${index * 200 + 300}ms`,
          }}
        />
      </div>

      {/* Timeline dot */}
      <div className="absolute -left-[5px] top-0 hidden lg:block">
        <div
          className={`h-[10px] w-[10px] rounded-full border-2 border-primary bg-background transition-all duration-500 ${
            exp.current ? "scale-125 bg-primary" : ""
          } ${isVisible ? "scale-100" : "scale-0"}`}
          style={{ transitionDelay: `${index * 200 + 200}ms` }}
        />
        {exp.current && (
          <div className="absolute -left-1 -top-1 h-4 w-4 animate-ping rounded-full bg-primary/30" />
        )}
      </div>

      <div className="pl-0 lg:pl-10">
        {/* Year badge */}
        <div className="mb-4 flex items-center gap-4">
          <span className="inline-block bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
            {formatYear(exp.startDate)}
            {exp.current ? " — Present" : ` — ${formatYear(exp.endDate!)}`}
          </span>
          {exp.current && (
            <span className="flex items-center gap-2 text-xs text-primary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Current
            </span>
          )}
        </div>

        {/* Company & Role */}
        <div className="mb-4">
          <h3 className="font-display text-3xl text-foreground transition-colors group-hover:text-primary lg:text-4xl">
            {exp.company}
          </h3>
          <p className="mt-2 text-sm uppercase tracking-[0.2em] text-muted-foreground">
            {exp.role}
          </p>
        </div>

        {/* Description */}
        <p className="mb-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {exp.description}
        </p>

        {/* Technologies */}
        {exp.technologies && exp.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {exp.technologies.map((tech, techIndex) => (
              <span
                key={tech}
                className="border border-border bg-secondary/50 px-3 py-1 text-xs text-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary"
                style={{
                  animationDelay: `${index * 200 + techIndex * 50}ms`,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function Experience() {
  const [experiences, setExperiences] = useState<Experience[]>(fallbackExperiences);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getExperiences();
        if (data && data.length > 0) {
          setExperiences(data);
        }
      } catch (error) {
        console.error("Failed to fetch experiences:", error);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative bg-card py-16 lg:py-24 overflow-hidden"
    >
      {/* Subtle gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-50" />

      {/* Background decorative element */}
      <div className="pointer-events-none absolute -left-20 top-1/3 hidden select-none text-[16rem] font-display font-normal leading-none text-foreground/[0.015] lg:block">
        02
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section header */}
        <div
          className={`mb-20 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationFillMode: "both" }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-sm text-primary">02</span>
            <div className="h-px w-12 bg-gradient-to-r from-primary to-transparent" />
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-5xl text-foreground lg:text-7xl">
                Work
              </h2>
              <h2 className="font-display text-5xl text-foreground lg:text-7xl">
                <span className="text-gradient-primary">Experience</span>
              </h2>
            </div>
            <p className="mt-6 max-w-md text-base text-muted-foreground lg:mt-0 lg:text-right">
              A decade of crafting digital experiences for global brands and
              enterprise platforms.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative space-y-20 lg:space-y-24">
          {experiences.map((exp, index) => (
            <ExperienceCard
              key={exp._id}
              exp={exp}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-20 flex justify-center ${
            isVisible ? "animate-fade-up delay-800" : "opacity-0"
          }`}
          style={{ animationFillMode: "both" }}
        >
          <a
            href="/VivianResume2025.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-3 border border-border bg-background px-8 py-4 text-sm uppercase tracking-[0.2em] text-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <span>Download Resume</span>
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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
          </a>
        </div>
      </div>
    </section>
  );
}
