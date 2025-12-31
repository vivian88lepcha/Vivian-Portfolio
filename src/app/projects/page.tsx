import Link from "next/link";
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
    technologies: ["React", "PWA Kit", "TypeScript", "Microfrontends", "LaunchDarkly"],
    featured: true,
  },
  {
    _id: "2",
    title: "Design System & Component Library",
    slug: { current: "design-system" },
    description:
      "Comprehensive Design System using Storybook, standardizing UI components across microfrontends and ensuring brand consistency across global markets.",
    technologies: ["Storybook", "React", "TypeScript", "CSS-in-JS", "Figma"],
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
    technologies: ["SFRA", "SFCC", "JavaScript", "ISML", "SCSS"],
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
    technologies: ["SFCC", "SFRA", "JavaScript", "Responsive Design"],
    featured: false,
  },
  {
    _id: "7",
    title: "Gillette E-Commerce",
    slug: { current: "gillette" },
    description:
      "B2C e-commerce platform for Gillette with subscription and direct-to-consumer capabilities.",
    technologies: ["Demandware", "JavaScript", "jQuery", "HTML5", "CSS3"],
    featured: false,
  },
  {
    _id: "8",
    title: "American Red Cross",
    slug: { current: "american-red-cross" },
    description:
      "E-commerce and donation platform development for American Red Cross organization.",
    technologies: ["Demandware", "JavaScript", "Responsive Design"],
    featured: false,
  },
];

export const metadata = {
  title: "Projects | Vivian Lepcha",
  description: "Featured projects and work by Vivian Lepcha",
};

export default async function ProjectsPage() {
  let projects: Project[] = fallbackProjects;

  try {
    const data = await getProjects();
    if (data && data.length > 0) {
      projects = data;
    }
  } catch (error) {
    console.error("Failed to fetch projects:", error);
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
          <Link
            href="/"
            className="text-sm font-medium tracking-wider text-foreground transition-colors hover:text-primary"
          >
            ← Back
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/#skills"
              className="text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Skills
            </Link>
            <Link
              href="/#experience"
              className="text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Experience
            </Link>
            <Link
              href="/#contact"
              className="text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* Page content */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-24">
        {/* Page title */}
        <div className="mb-16">
          <h1 className="text-5xl font-extralight tracking-[0.15em] text-foreground lg:text-6xl">
            PROJECTS
          </h1>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground">
            A collection of projects I&apos;ve worked on, from global e-commerce platforms
            to design systems and orchestration layers.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article key={project._id} className="group relative flex flex-col">
              {/* Project number */}
              <span className="mb-4 font-mono text-7xl font-extralight text-muted-foreground/10 transition-colors group-hover:text-primary/20">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Content */}
              <div className="flex-1">
                <h2 className="text-xl font-medium text-foreground transition-colors group-hover:text-primary">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </div>

              {/* Technologies */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies?.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-secondary px-2 py-1 text-xs text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="mt-6 flex gap-4">
                {project.projectUrl && (
                  <Link
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
                  >
                    Live Site →
                  </Link>
                )}
                {project.githubUrl && (
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
                  >
                    Source Code →
                  </Link>
                )}
              </div>

              {/* Featured badge */}
              {project.featured && (
                <span className="absolute -top-2 right-0 text-[10px] uppercase tracking-widest text-primary">
                  Featured
                </span>
              )}
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
