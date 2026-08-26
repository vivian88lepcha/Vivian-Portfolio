import { client } from "./client";
import {
  projectsQuery,
  projectBySlugQuery,
  postsQuery,
  postBySlugQuery,
  experiencesQuery,
  featuredProjectsQuery,
  heroQuery,
  skillCategoriesQuery,
  contactQuery,
  siteSettingsQuery,
} from "./queries";
import type {
  HeroData,
  SkillCategory,
  ContactData,
  SiteSettings,
  Experience,
  Project,
} from "./types";

export async function getProjects(): Promise<Project[]> {
  return client.fetch(projectsQuery);
}

export async function getProjectBySlug(slug: string) {
  return client.fetch(projectBySlugQuery, { slug });
}

export async function getPosts() {
  return client.fetch(postsQuery);
}

export async function getPostBySlug(slug: string) {
  return client.fetch(postBySlugQuery, { slug });
}

export async function getExperiences(): Promise<Experience[]> {
  return client.fetch(experiencesQuery);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return client.fetch(featuredProjectsQuery);
}

export async function getHero(): Promise<HeroData | null> {
  return client.fetch(heroQuery);
}

export async function getSkillCategories(): Promise<SkillCategory[]> {
  return client.fetch(skillCategoriesQuery);
}

export async function getContact(): Promise<ContactData | null> {
  return client.fetch(contactQuery);
}

/**
 * Merges the dataset's multiple `siteSettings` documents into one.
 *
 * The query returns them with the `siteSettings` singleton first, so the first
 * document that actually defines a field wins. Without this, navigation,
 * keywords and footerText (which live on a stray duplicate document) would
 * disappear whenever `[0]` happened to resolve to the singleton, and the long
 * bio would disappear whenever it resolved the other way.
 */
export async function getSiteSettings(): Promise<SiteSettings | null> {
  const docs: SiteSettings[] = await client.fetch(siteSettingsQuery);

  if (!docs?.length) return null;

  return docs.reduce((merged, doc) => {
    const next = { ...merged };

    for (const [key, value] of Object.entries(doc) as [
      keyof SiteSettings,
      SiteSettings[keyof SiteSettings],
    ][]) {
      const isEmpty =
        value === null ||
        value === undefined ||
        (Array.isArray(value) && value.length === 0);

      if (!isEmpty && next[key] === undefined) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (next as any)[key] = value;
      }
    }

    return next;
  }, {} as SiteSettings);
}
