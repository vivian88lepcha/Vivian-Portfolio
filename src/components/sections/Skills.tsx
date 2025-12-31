"use client";

import { useEffect, useRef, useState } from "react";
import { getSkillCategories } from "@/lib/sanity/fetch";
import type { SkillCategory } from "@/lib/sanity/types";

// Fallback skill categories (current hardcoded values)
const fallbackCategories: SkillCategory[] = [
  {
    _id: "frontend",
    name: "Frontend Development",
    slug: { current: "frontend" },
    order: 1,
    skills: [
      { name: "React", proficiency: 95 },
      { name: "TypeScript", proficiency: 92 },
      { name: "Next.js", proficiency: 90 },
      { name: "PWA Kit", proficiency: 88 },
      { name: "JavaScript", proficiency: 95 },
      { name: "HTML5/CSS3", proficiency: 95 },
      { name: "SCSS", proficiency: 85 },
      { name: "Tailwind CSS", proficiency: 90 },
    ],
  },
  {
    _id: "commerce",
    name: "E-Commerce Platforms",
    slug: { current: "commerce" },
    order: 2,
    skills: [
      { name: "SFCC", proficiency: 92 },
      { name: "SFRA", proficiency: 90 },
      { name: "Demandware", proficiency: 88 },
      { name: "Microfrontends", proficiency: 85 },
      { name: "E-Commerce", proficiency: 95 },
    ],
  },
  {
    _id: "tools",
    name: "Tools & APIs",
    slug: { current: "tools" },
    order: 3,
    skills: [
      { name: "Storybook", proficiency: 88 },
      { name: "LaunchDarkly", proficiency: 85 },
      { name: "Git", proficiency: 92 },
      { name: "Node.js", proficiency: 85 },
      { name: "GraphQL", proficiency: 82 },
      { name: "REST APIs", proficiency: 92 },
    ],
  },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={barRef} className="group">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-sm text-foreground transition-colors group-hover:text-primary">
          {name}
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          {isVisible ? level : 0}%
        </span>
      </div>
      <div className="h-[2px] w-full overflow-hidden bg-border">
        <div
          className="h-full bg-gradient-to-r from-primary to-primary/50 transition-all duration-1000 ease-out"
          style={{
            width: isVisible ? `${level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [categories, setCategories] = useState<SkillCategory[]>(fallbackCategories);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getSkillCategories();
        if (data && data.length > 0) {
          setCategories(data);
        }
      } catch (error) {
        console.error("Failed to fetch skill categories:", error);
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

  // Get categories - first one is featured (large), rest are in right column
  const featuredCategory = categories[0];
  const otherCategories = categories.slice(1);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative bg-background py-16 lg:py-24 overflow-hidden"
    >
      {/* Background decorative element */}
      <div className="pointer-events-none absolute right-0 top-1/4 hidden select-none text-[16rem] font-display font-normal leading-none text-foreground/[0.015] lg:block">
        01
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section header */}
        <div
          className={`mb-20 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationFillMode: "both" }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-sm text-primary">01</span>
            <div className="h-px w-12 bg-gradient-to-r from-primary to-transparent" />
          </div>
          <h2 className="font-display text-5xl text-foreground lg:text-7xl">
            Skills &
          </h2>
          <h2 className="font-display text-5xl text-foreground lg:text-7xl">
            <span className="text-gradient-primary">Expertise</span>
          </h2>
        </div>

        {/* Skills grid - Editorial asymmetric layout */}
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          {/* Featured category - Large column */}
          {featuredCategory && (
            <div
              className={`lg:col-span-5 ${
                isVisible ? "animate-fade-up delay-200" : "opacity-0"
              }`}
              style={{ animationFillMode: "both" }}
            >
              <div className="mb-8 flex items-center justify-between border-b border-border pb-4">
                <h3 className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
                  {featuredCategory.name}
                </h3>
                <span className="font-mono text-xs text-primary/60">
                  {featuredCategory.skills?.length || 0} skills
                </span>
              </div>
              <div className="space-y-6">
                {featuredCategory.skills?.map((skill, index) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.proficiency}
                    delay={index * 100}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Right side - Stacked sections */}
          <div className="lg:col-span-7 lg:pl-12">
            {otherCategories.map((category, categoryIndex) => (
              <div
                key={category._id}
                className={`${categoryIndex < otherCategories.length - 1 ? "mb-16" : ""} ${
                  isVisible ? `animate-fade-up delay-${400 + categoryIndex * 200}` : "opacity-0"
                }`}
                style={{
                  animationFillMode: "both",
                  animationDelay: `${400 + categoryIndex * 200}ms`
                }}
              >
                <div className="mb-8 flex items-center justify-between border-b border-border pb-4">
                  <h3 className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
                    {category.name}
                  </h3>
                  <span className="font-mono text-xs text-primary/60">
                    {category.skills?.length || 0} skills
                  </span>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  {category.skills?.map((skill, index) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.proficiency}
                      delay={400 + categoryIndex * 200 + index * 100}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom highlight */}
        <div
          className={`mt-20 border-t border-border pt-12 ${
            isVisible ? "animate-fade-up delay-800" : "opacity-0"
          }`}
          style={{ animationFillMode: "both" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-8">
            <p className="max-w-lg text-base text-muted-foreground">
              Continuously evolving skill set with focus on{" "}
              <span className="text-foreground">modern architecture patterns</span>,{" "}
              <span className="text-foreground">performance optimization</span>, and{" "}
              <span className="text-foreground">scalable solutions</span>.
            </p>
            <div className="flex items-center gap-4">
              <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Always learning
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
