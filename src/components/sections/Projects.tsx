"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getProjects } from "@/lib/sanity/fetch";

interface Project {
  _id: string;
  title: string;
  slug: { current: string };
  description: string;
  technologies: string[];
  projectUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

// Static fallback data
const fallbackProjects: Project[] = [
  {
    _id: "1",
    title: "Pandora Digital Ecosystem",
    slug: { current: "pandora-digital-ecosystem" },
    description:
      "Led the progressive modernization of Pandora's global e-commerce platform using PWA Kit and microfrontend architecture, serving millions of customers worldwide.",
    technologies: ["React", "PWA Kit", "TypeScript", "Microfrontends"],
    featured: true,
  },
  {
    _id: "2",
    title: "Design System & Component Library",
    slug: { current: "design-system" },
    description:
      "Comprehensive Design System using Storybook, standardizing UI components across microfrontends and ensuring brand consistency across global markets.",
    technologies: ["Storybook", "React", "TypeScript", "CSS-in-JS"],
    featured: true,
  },
  {
    _id: "3",
    title: "Digital Orchestration Layer",
    slug: { current: "digital-orchestration-layer" },
    description:
      "Orchestration layer streamlining communication between services, APIs, and microfrontends, improving scalability and resilience.",
    technologies: ["Node.js", "GraphQL", "REST APIs", "Microservices"],
    featured: true,
  },
  {
    _id: "4",
    title: "Coty Covergirl E-Commerce",
    slug: { current: "coty-covergirl" },
    description:
      "Full e-commerce implementation using Salesforce Commerce Cloud SFRA architecture for a leading cosmetics brand.",
    technologies: ["SFRA", "SFCC", "JavaScript", "ISML"],
    featured: false,
  },
  {
    _id: "5",
    title: "Shiseido Digital Platform",
    slug: { current: "shiseido" },
    description:
      "E-commerce platform development for premium Japanese beauty brand with focus on luxury user experience.",
    technologies: ["SFCC", "JavaScript", "HTML5", "CSS3"],
    featured: false,
  },
  {
    _id: "6",
    title: "P&G Consumer Brands",
    slug: { current: "pg-consumer-brands" },
    description:
      "Digital commerce solutions for Procter & Gamble consumer brands portfolio.",
    technologies: ["SFCC", "SFRA", "JavaScript"],
    featured: false,
  },
];

function FeaturedProjectCard({
  project,
  index,
  isVisible,
}: {
  project: Project;
  index: number;
  isVisible: boolean;
}) {
  const isLarge = index === 0;

  return (
    <article
      className={`group relative ${isLarge ? "lg:col-span-2 lg:row-span-2" : ""} ${
        isVisible ? "animate-fade-up" : "opacity-0"
      }`}
      style={{
        animationFillMode: "both",
        animationDelay: `${index * 150}ms`,
      }}
    >
      <div
        className={`relative flex h-full flex-col overflow-hidden border border-border bg-card transition-all duration-500 hover:border-primary/30 ${
          isLarge ? "p-8 lg:p-12" : "p-6 lg:p-8"
        }`}
      >
        {/* Hover gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Project number */}
        <span
          className={`font-display font-normal leading-none text-foreground/[0.03] ${
            isLarge ? "text-[10rem] lg:text-[14rem]" : "text-[8rem]"
          } absolute -right-4 -top-8`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Content */}
        <div className="relative flex flex-1 flex-col">
          {/* Category tag */}
          <div className="mb-6 flex items-center gap-3">
            <div className="h-1 w-8 bg-gradient-to-r from-primary to-transparent" />
            <span className="text-xs uppercase tracking-[0.2em] text-primary">
              Featured
            </span>
          </div>

          {/* Title */}
          <h3
            className={`font-display text-foreground transition-colors duration-300 group-hover:text-primary ${
              isLarge ? "text-3xl lg:text-5xl" : "text-2xl lg:text-3xl"
            }`}
          >
            {project.title}
          </h3>

          {/* Description */}
          <p
            className={`mt-4 flex-1 leading-relaxed text-muted-foreground ${
              isLarge ? "text-base lg:text-lg" : "text-sm"
            }`}
          >
            {project.description}
          </p>

          {/* Technologies */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies?.slice(0, isLarge ? 6 : 4).map((tech) => (
              <span
                key={tech}
                className="bg-secondary/50 px-3 py-1 text-xs text-muted-foreground transition-colors group-hover:text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="mt-6 flex items-center gap-4">
            {project.projectUrl && (
              <Link
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-primary"
              >
                <span>View Project</span>
                <svg
                  className="h-3 w-3 transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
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
                className="group/link inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-primary"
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

        {/* Corner accent */}
        <div className="absolute bottom-0 right-0 h-16 w-16 overflow-hidden">
          <div className="absolute -bottom-8 -right-8 h-16 w-16 rotate-45 bg-gradient-to-br from-primary/20 to-transparent transition-all duration-500 group-hover:scale-150" />
        </div>
      </div>
    </article>
  );
}

function OtherProjectCard({
  project,
  index,
  isVisible,
}: {
  project: Project;
  index: number;
  isVisible: boolean;
}) {
  return (
    <article
      className={`group relative border-b border-border pb-6 ${
        isVisible ? "animate-fade-up" : "opacity-0"
      }`}
      style={{
        animationFillMode: "both",
        animationDelay: `${600 + index * 100}ms`,
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="text-base font-medium text-foreground transition-colors group-hover:text-primary">
            {project.title}
          </h4>
          <p className="mt-1 text-xs text-muted-foreground">
            {project.technologies?.slice(0, 3).join(" / ")}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {project.projectUrl && (
            <Link
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
              aria-label="View project"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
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

export function Projects() {
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getProjects();
        if (data && data.length > 0) {
          setProjects(data);
        }
      } catch (error) {
        console.error("Failed to fetch projects:", error);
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

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative bg-background py-16 lg:py-24 overflow-hidden"
    >
      {/* Background decorative element */}
      <div className="pointer-events-none absolute right-0 top-1/4 hidden select-none text-[16rem] font-display font-normal leading-none text-foreground/[0.015] lg:block">
        03
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section header */}
        <div
          className={`mb-16 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationFillMode: "both" }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-sm text-primary">03</span>
            <div className="h-px w-12 bg-gradient-to-r from-primary to-transparent" />
          </div>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-5xl text-foreground lg:text-7xl">
                Selected
              </h2>
              <h2 className="font-display text-5xl text-foreground lg:text-7xl">
                <span className="text-gradient-primary">Projects</span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 text-sm uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-primary"
            >
              <span>View all projects</span>
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2"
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

        {/* Featured projects - Bento grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectCard
              key={project._id}
              project={project}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Other projects */}
        {otherProjects.length > 0 && (
          <div
            className={`mt-24 ${
              isVisible ? "animate-fade-up delay-600" : "opacity-0"
            }`}
            style={{ animationFillMode: "both" }}
          >
            <div className="mb-8 flex items-center justify-between">
              <h3 className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
                Other Work
              </h3>
              <span className="font-mono text-xs text-primary/60">
                {otherProjects.length} projects
              </span>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((project, index) => (
                <OtherProjectCard
                  key={project._id}
                  project={project}
                  index={index}
                  isVisible={isVisible}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
