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
} from "./types";

export async function getProjects() {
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

export async function getExperiences() {
  return client.fetch(experiencesQuery);
}

export async function getFeaturedProjects() {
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

export async function getSiteSettings(): Promise<SiteSettings | null> {
  return client.fetch(siteSettingsQuery);
}
