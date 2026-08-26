import Image from "next/image";
import { Readout, type ReadoutRow } from "@/components/Readout";
import { DeskScene, type DeskCardItem } from "@/components/desk/DeskScene";
import { StickyNote, TenureCard } from "@/components/desk/DeskCards";
import {
  fallbackContact,
  fallbackExperiences,
  fallbackHero,
} from "@/lib/data/fallbacks";
import { urlFor } from "@/lib/sanity/client";
import { getContact, getExperiences, getHero } from "@/lib/sanity/fetch";
import { yearsSince } from "@/lib/utils";

/** Splits the description around `highlightedText` so the phrase can be tinted. */
function renderThesis(description?: string, highlight?: string) {
  if (!description) return null;
  if (!highlight || !description.includes(highlight)) return description;

  const [before, after] = description.split(highlight);

  return (
    <>
      {before}
      <span className="text-[var(--accent-strong)]">{highlight}</span>
      {after}
    </>
  );
}

export async function Hero() {
  const [heroResult, contactResult, experienceResult] = await Promise.all([
    getHero().catch(() => null),
    getContact().catch(() => null),
    getExperiences().catch(() => []),
  ]);

  const hero = heroResult ?? fallbackHero;
  const contact = contactResult ?? fallbackContact;
  const experiences = experienceResult?.length
    ? experienceResult
    : fallbackExperiences;

  const currentRole =
    experiences.find((role) => role.current) ?? experiences[0];
  const tenureYears = currentRole ? yearsSince(currentRole.startDate) : 0;
  const city =
    hero.stats?.locationName ?? contact.location?.city ?? "Copenhagen";
  const handle = `${hero.name.split(" ")[0]?.toLowerCase()}@${city.toLowerCase()}`;

  const rows: ReadoutRow[] = [{ label: "role", value: hero.title }];
  if (hero.stats?.yearsExperience) {
    rows.push({ label: "years", value: hero.stats.yearsExperience });
  }
  if (hero.stats?.projectsCount) {
    rows.push({ label: "projects", value: hero.stats.projectsCount });
  }

  const avatar = hero.profileImage
    ? urlFor(hero.profileImage).width(224).height(224).fit("crop").url()
    : "/vivian-lepcha.jpg";

  // Photographed desk objects, in the order the slots expect them.
  const objects = (hero.deskObjects ?? []).map((image) =>
    urlFor(image).width(700).height(700).fit("clip").url(),
  );

  const cards: DeskCardItem[] = [
    {
      key: "readout",
      label: "Profile readout",
      z: 20,
      modes: {
        chaos: { x: "1%", y: "48%", rotate: -3 },
        clean: { x: "2%", y: "46%", rotate: 0 },
        notebook: { x: "1%", y: "48%", rotate: -3 },
      },
      node: (
        <div className="w-[19rem]">
          <Readout
            user={handle}
            rows={rows}
            available={hero.availableForWork}
            status={
              hero.availabilityText ??
              (hero.availableForWork ? "Available for work" : "Not available")
            }
            timeZoneLabel={contact.location?.timezone ?? "CET"}
          />
        </div>
      ),
    },
    {
      key: "sticky",
      label: "Availability note",
      z: 30,
      modes: {
        chaos: { x: "79%", y: "2%", rotate: 7 },
        clean: { x: "80%", y: "3%", rotate: 0 },
        notebook: { x: "79%", y: "2%", rotate: 7 },
      },
      node: (
        <StickyNote
          message={
            hero.availabilityText ??
            contact.availabilityStatus?.message ??
            "Available for work"
          }
          href="#contact"
        />
      ),
    },
  ];

  if (currentRole) {
    cards.push({
      key: "tenure",
      label: "Current role",
      z: 20,
      modes: {
        chaos: { x: "74%", y: "26%", rotate: -4 },
        clean: { x: "76%", y: "24%", rotate: 0 },
        notebook: { x: "74%", y: "26%", rotate: -4, hidden: true },
      },
      node: (
        <TenureCard
          company={currentRole.company}
          role={currentRole.role}
          startDate={currentRole.startDate}
          years={tenureYears}
          totalYears={
            Number(hero.stats?.yearsExperience?.replace(/\D/g, "")) || 14
          }
          stack={(currentRole.technologies ?? [])
            .slice(0, 3)
            .map((t) => t.trim())}
        />
      ),
    });
  }

  return (
    <section className="bg-[var(--paper)]">
      <DeskScene objects={objects} cards={cards}>
        <div className="mx-auto flex max-w-[40rem] flex-col items-center text-center">
          <Image
            src={avatar}
            alt={hero.name}
            width={112}
            height={112}
            priority
            className="animate-fade-in rounded-full border border-[var(--rule)] object-cover"
          />

          <h1 className="type-script animate-fade-up delay-100 mt-4 text-[var(--ink)]">
            {hero.name}
          </h1>

          <p className="animate-fade-up delay-200 mt-2 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]">
            {hero.title}
          </p>

          <p className="animate-fade-up delay-300 mt-1 font-[family-name:var(--font-mono)] text-[0.9375rem] italic tracking-[0.01em] text-[var(--graphite)]">
            {city} · {contact.location?.timezone ?? "CET"}
          </p>

          {hero.description ? (
            <p className="animate-fade-up delay-500 mt-7 font-[family-name:var(--font-mono)] text-[14px] leading-[1.75] tracking-[0.01em] text-[var(--graphite)]">
              {renderThesis(hero.description, hero.highlightedText)}
            </p>
          ) : null}
        </div>
      </DeskScene>
    </section>
  );
}
