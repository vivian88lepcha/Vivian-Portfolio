import { project } from "./project";
import { blog } from "./blog";
import { experience } from "./experience";
import { hero } from "./hero";
import { skillCategory } from "./skillCategory";
import { contact } from "./contact";
import { siteSettings } from "./siteSettings";

export const schemaTypes = [
  // Content types
  project,
  blog,
  experience,
  skillCategory,
  // Singletons
  hero,
  contact,
  siteSettings,
];
