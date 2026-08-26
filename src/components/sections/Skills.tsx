import { Reveal } from "@/components/Reveal";
import { SkillBar } from "@/components/SkillBar";
import { fallbackSkillCategories } from "@/lib/data/fallbacks";
import { getSkillCategories } from "@/lib/sanity/fetch";
import type { SkillCategory } from "@/lib/sanity/types";

function CategoryHeader({ category }: { category: SkillCategory }) {
  return (
    <div className="mb-8 flex items-center justify-between border-b border-[var(--rule)] pb-4">
      <h3 className="text-xs font-medium uppercase tracking-[0.3em] text-[var(--graphite)]">
        {category.name.trim()}
      </h3>
      <span className="font-mono text-xs text-[var(--accent-strong)]/70">
        {category.skills?.length || 0} skills
      </span>
    </div>
  );
}

export async function Skills() {
  const result = await getSkillCategories().catch(() => []);
  const categories = result?.length ? result : fallbackSkillCategories;

  const featuredCategory = categories[0];
  const otherCategories = categories.slice(1);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[var(--paper)] py-16 lg:py-24"
    >
      {/* Ghost numeral. On cream this needs ~5% ink; the dark theme's 1.5% is invisible here. */}
      <div className="pointer-events-none absolute right-0 top-1/4 hidden select-none font-display text-[16rem] font-normal leading-none text-[var(--ink)]/[0.05] lg:block">
        01
      </div>

      <Reveal bare className="group mx-auto max-w-7xl px-6 lg:px-12">
        <div
          className="mb-20 opacity-0 group-data-[reveal=shown]:animate-fade-up"
          style={{ animationFillMode: "both" }}
        >
          <div className="mb-4 flex items-center gap-4">
            <span className="font-mono text-sm text-[var(--accent-strong)]">01</span>
            <div className="h-px w-12 bg-gradient-to-r from-[var(--accent)] to-transparent" />
          </div>
          <h2 className="font-display text-5xl text-[var(--ink)] lg:text-7xl">
            Skills &amp;
          </h2>
          <h2 className="font-display text-5xl text-[var(--ink)] lg:text-7xl">
            <span className="text-gradient-primary">Expertise</span>
          </h2>
        </div>

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          {featuredCategory ? (
            <div
              className="opacity-0 group-data-[reveal=shown]:animate-fade-up lg:col-span-5"
              style={{ animationFillMode: "both", animationDelay: "200ms" }}
            >
              <CategoryHeader category={featuredCategory} />
              <div className="space-y-6">
                {featuredCategory.skills?.map((skill, index) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name.trim()}
                    level={skill.proficiency}
                    delay={index * 100}
                  />
                ))}
              </div>
            </div>
          ) : null}

          <div className="lg:col-span-7 lg:pl-12">
            {otherCategories.map((category, categoryIndex) => (
              <div
                key={category._id}
                className={`opacity-0 group-data-[reveal=shown]:animate-fade-up ${
                  categoryIndex < otherCategories.length - 1 ? "mb-16" : ""
                }`}
                style={{
                  animationFillMode: "both",
                  animationDelay: `${400 + categoryIndex * 200}ms`,
                }}
              >
                <CategoryHeader category={category} />
                <div className="grid gap-6 sm:grid-cols-2">
                  {category.skills?.map((skill, index) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name.trim()}
                      level={skill.proficiency}
                      delay={400 + categoryIndex * 200 + index * 100}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="mt-20 border-t border-[var(--rule)] pt-12 opacity-0 group-data-[reveal=shown]:animate-fade-up"
          style={{ animationFillMode: "both", animationDelay: "800ms" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-8">
            <p className="max-w-lg text-base text-[var(--graphite)]">
              Continuously evolving skill set with focus on{" "}
              <span className="text-[var(--ink)]">modern architecture patterns</span>,{" "}
              <span className="text-[var(--ink)]">performance optimization</span>, and{" "}
              <span className="text-[var(--ink)]">scalable solutions</span>.
            </p>
            <div className="flex items-center gap-4">
              <div className="h-3 w-3 animate-pulse rounded-full bg-[var(--accent)]" />
              <span className="text-xs uppercase tracking-[0.2em] text-[var(--graphite)]">
                Always learning
              </span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
