"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getHero, getSiteSettings } from "@/lib/sanity/fetch";
import { urlFor } from "@/lib/sanity/client";
import type { HeroData, SiteSettings, NavItem } from "@/lib/sanity/types";

// Fallback navigation items
const fallbackNavItems: NavItem[] = [
  { number: "01", label: "Skills", href: "#skills" },
  { number: "02", label: "Experience", href: "#experience" },
  { number: "03", label: "Projects", href: "#projects" },
  { number: "04", label: "Contact", href: "#contact" },
];

// Fallback hero data
const fallbackHero: HeroData = {
  _id: "fallback",
  name: "Vivian Lepcha",
  title: "Lead Digital Engineer",
  description:
    "Crafting exceptional digital experiences through innovative architecture and meticulous attention to detail. Specializing in scalable e-commerce solutions.",
  highlightedText: "exceptional digital experiences",
  socialLinks: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  stats: {
    yearsExperience: "10+",
    projectsCount: "50+",
    locationCode: "DK",
    locationName: "Copenhagen",
  },
  availableForWork: true,
  availabilityText: "Available for work",
};

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const [heroData, setHeroData] = useState<HeroData>(fallbackHero);
  const [navItems, setNavItems] = useState<NavItem[]>(fallbackNavItems);

  useEffect(() => {
    setMounted(true);

    async function fetchData() {
      try {
        const [hero, settings] = await Promise.all([
          getHero(),
          getSiteSettings(),
        ]);

        if (hero) {
          setHeroData(hero);
        }

        if (settings?.navigation && settings.navigation.length > 0) {
          setNavItems(settings.navigation);
        }
      } catch (error) {
        console.error("Failed to fetch hero data:", error);
      }
    }

    fetchData();
  }, []);

  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Ambient gradient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-1/4 -right-1/4 h-[800px] w-[800px] rounded-full opacity-[0.03]"
          style={{
            background:
              "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-1/4 -left-1/4 h-[600px] w-[600px] rounded-full opacity-[0.02]"
          style={{
            background:
              "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Grid lines overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.02]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(var(--foreground) 1px, transparent 1px),
              linear-gradient(90deg, var(--foreground) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 lg:px-12">
        {/* Top bar */}
        <header
          className={`flex items-center justify-between py-8 ${
            mounted ? "animate-fade-in" : "opacity-0"
          }`}
        >
          {/* Logo/Name mark */}
          <div className="flex items-center gap-3">
            <div className={`h-2 w-2 rounded-full ${heroData.availableForWork ? "bg-primary animate-pulse-glow" : "bg-muted-foreground"}`} />
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
              {heroData.availabilityText || (heroData.availableForWork ? "Available for work" : "Not available")}
            </span>
          </div>

          {/* Desktop navigation */}
          <nav className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.number}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-2 text-sm transition-all duration-300"
                  >
                    <span className="font-mono text-[10px] text-primary/60 transition-colors group-hover:text-primary">
                      {item.number}
                    </span>
                    <span className="link-underline text-xs uppercase tracking-[0.15em] text-muted-foreground transition-colors group-hover:text-foreground">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        {/* Main content */}
        <div className="flex flex-1 items-center pb-24 lg:pb-32">
          <div className="grid w-full gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            {/* Left - Content */}
            <div className="order-1">
              {/* Editorial intro line */}
              <div
                className={`mb-6 flex items-center gap-4 ${
                  mounted ? "animate-slide-left delay-200" : "opacity-0"
                }`}
                style={{ animationFillMode: "both" }}
              >
                <div className="h-px w-12 bg-gradient-to-r from-primary to-transparent" />
                <span className="text-xs font-medium uppercase tracking-[0.3em] text-primary">
                  {heroData.title}
                </span>
              </div>

              {/* Main headline - Kinetic typography */}
              <div className="relative mb-8">
                <h1
                  className={`font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-normal leading-[1] tracking-[-0.02em] text-foreground whitespace-nowrap ${
                    mounted ? "animate-fade-up delay-300" : "opacity-0"
                  }`}
                  style={{ animationFillMode: "both" }}
                >
                  {heroData.name}
                </h1>
              </div>

              {/* Description */}
              <div
                className={`max-w-md ${
                  mounted ? "animate-fade-up delay-500" : "opacity-0"
                }`}
                style={{ animationFillMode: "both" }}
              >
                <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">
                  {heroData.description && heroData.highlightedText ? (
                    <>
                      {heroData.description.split(heroData.highlightedText)[0]}
                      <span className="text-gradient-primary font-medium">
                        {heroData.highlightedText}
                      </span>
                      {heroData.description.split(heroData.highlightedText)[1]}
                    </>
                  ) : (
                    heroData.description
                  )}
                </p>

                {/* Social links */}
                <div className="mt-8 flex items-center gap-6">
                  {heroData.socialLinks?.github && (
                    <Link
                      href={heroData.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 text-muted-foreground transition-all duration-300 hover:text-foreground"
                      aria-label="GitHub"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                    </Link>
                  )}
                  {heroData.socialLinks?.linkedin && (
                    <Link
                      href={heroData.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 text-muted-foreground transition-all duration-300 hover:text-foreground"
                      aria-label="LinkedIn"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                      >
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    </Link>
                  )}
                  {heroData.socialLinks?.twitter && (
                    <Link
                      href={heroData.socialLinks.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 text-muted-foreground transition-all duration-300 hover:text-foreground"
                      aria-label="Twitter"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                      >
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </Link>
                  )}
                </div>

                {/* Stats row */}
                <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
                  <div>
                    <p className="font-display text-3xl text-foreground">{heroData.stats?.yearsExperience || "10+"}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                      Years Exp
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-3xl text-foreground">{heroData.stats?.projectsCount || "50+"}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                      Projects
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-3xl text-primary">{heroData.stats?.locationCode || "DK"}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                      {heroData.stats?.locationName || "Copenhagen"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Profile Image */}
            <div
              className={`order-2 flex justify-center lg:justify-end ${
                mounted ? "animate-fade-up delay-400" : "opacity-0"
              }`}
              style={{ animationFillMode: "both" }}
            >
              <div className="relative">
                {/* Decorative frame - outer */}
                <div className="absolute -inset-4 border border-primary/20" />

                {/* Decorative frame - offset */}
                <div
                  className="absolute -inset-4 border border-primary/10 transition-transform duration-700 hover:translate-x-2 hover:translate-y-2"
                  style={{ transform: "translate(8px, 8px)" }}
                />

                {/* Floating accent elements */}
                <div className="absolute -top-8 -right-8 h-16 w-16">
                  <svg viewBox="0 0 64 64" className="h-full w-full text-primary/30">
                    <circle
                      cx="32"
                      cy="32"
                      r="30"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                      className="animate-[spin_20s_linear_infinite]"
                    />
                  </svg>
                </div>

                <div className="absolute -bottom-6 -left-6 h-12 w-12 border border-accent/30 bg-accent/5" />

                {/* Main image container */}
                <div className="relative h-[280px] w-[280px] sm:h-[340px] sm:w-[340px] lg:h-[400px] lg:w-[400px] overflow-hidden">
                  {/* Gradient overlay for blend */}
                  <div className="absolute inset-0 z-10 bg-gradient-to-tr from-background/80 via-transparent to-primary/10 mix-blend-overlay" />

                  {/* Color tint overlay */}
                  <div className="absolute inset-0 z-10 bg-primary/[0.03]" />

                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 z-20 h-8 w-8 border-l-2 border-t-2 border-primary" />
                  <div className="absolute bottom-0 right-0 z-20 h-8 w-8 border-r-2 border-b-2 border-primary" />

                  {/* Image */}
                  <Image
                    src={heroData.profileImage ? urlFor(heroData.profileImage).width(800).height(800).url() : "/vivian-lepcha.jpg"}
                    alt={heroData.name}
                    fill
                    className="object-cover grayscale-[20%] contrast-[1.05] transition-all duration-700 hover:grayscale-0 hover:scale-105"
                    priority
                  />

                  {/* Scanline effect */}
                  <div
                    className="pointer-events-none absolute inset-0 z-20 opacity-[0.03]"
                    style={{
                      backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, var(--foreground) 2px, var(--foreground) 3px)",
                    }}
                  />
                </div>

                {/* Label */}
                <div className="absolute -bottom-12 left-0 right-0 flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Based in {heroData.stats?.locationName || "Copenhagen"}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`h-1.5 w-1.5 rounded-full ${heroData.availableForWork ? "bg-primary animate-pulse" : "bg-muted-foreground"}`} />
                    <span className={`text-[10px] uppercase tracking-[0.2em] ${heroData.availableForWork ? "text-primary" : "text-muted-foreground"}`}>
                      {heroData.availableForWork ? "Available" : "Unavailable"}
                    </span>
                  </div>
                </div>

                {/* Vertical text */}
                <div
                  className="absolute -right-12 top-1/2 hidden -translate-y-1/2 lg:block"
                  style={{ writingMode: "vertical-rl" }}
                >
                  <span className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground/50">
                    {heroData.title}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:flex flex-col items-center gap-3 ${
            mounted ? "animate-fade-in delay-1000" : "opacity-0"
          }`}
          style={{ animationFillMode: "both" }}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Scroll to explore
          </span>
          <div className="relative h-12 w-px">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/50 to-transparent" />
            <div
              className="absolute top-0 h-3 w-px bg-primary"
              style={{
                animation: "scrollIndicator 2s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </div>

      {/* Inline keyframes for scroll indicator */}
      <style jsx>{`
        @keyframes scrollIndicator {
          0%,
          100% {
            transform: translateY(0);
            opacity: 1;
          }
          50% {
            transform: translateY(36px);
            opacity: 0;
          }
          51% {
            transform: translateY(0);
            opacity: 0;
          }
          60% {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
