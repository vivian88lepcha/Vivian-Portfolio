import { groq } from "next-sanity";

// Fetch all projects
export const projectsQuery = groq`
  *[_type == "project"] | order(order asc) {
    _id,
    title,
    slug,
    description,
    mainImage,
    technologies,
    projectUrl,
    githubUrl,
    featured
  }
`;

// Fetch a single project by slug
export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    content,
    mainImage,
    technologies,
    projectUrl,
    githubUrl,
    featured
  }
`;

// Fetch all blog posts
export const postsQuery = groq`
  *[_type == "blog"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    mainImage,
    publishedAt,
    author
  }
`;

// Fetch a single blog post by slug
export const postBySlugQuery = groq`
  *[_type == "blog" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    content,
    mainImage,
    publishedAt,
    author
  }
`;

// Fetch all experiences
export const experiencesQuery = groq`
  *[_type == "experience"] | order(startDate desc) {
    _id,
    company,
    role,
    description,
    startDate,
    endDate,
    current,
    technologies
  }
`;

// Fetch featured projects
export const featuredProjectsQuery = groq`
  *[_type == "project" && featured == true] | order(order asc) {
    _id,
    title,
    slug,
    description,
    mainImage,
    technologies,
    projectUrl,
    githubUrl
  }
`;

// Hero Section (singleton)
export const heroQuery = groq`
  *[_type == "hero"][0] {
    _id,
    profileImage,
    deskObjects,
    name,
    title,
    description,
    highlightedText,
    socialLinks {
      github,
      linkedin,
      twitter
    },
    stats {
      yearsExperience,
      projectsCount,
      locationCode,
      locationName
    },
    availableForWork,
    availabilityText
  }
`;

// Skill Categories (ordered)
export const skillCategoriesQuery = groq`
  *[_type == "skillCategory"] | order(order asc) {
    _id,
    name,
    slug,
    icon,
    order,
    skills[] {
      name,
      proficiency
    }
  }
`;

// Contact Section (singleton)
export const contactQuery = groq`
  *[_type == "contact"][0] {
    _id,
    email,
    introText,
    socialLinks[] {
      platform,
      url
    },
    location {
      city,
      country,
      timezone
    },
    availabilityStatus {
      available,
      message,
      responseTime
    }
  }
`;

// Site Settings (singleton)
// Two siteSettings documents exist in the dataset: the singleton `siteSettings`
// (which holds the long bio) and a stray document (which holds navigation,
// keywords and footerText). Returning both — singleton first — lets
// getSiteSettings() merge them deterministically instead of `[0]` picking one
// at random. Safe to simplify back to `[0]` once the duplicate is deleted.
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"] | order(_id == "siteSettings" desc) {
    _id,
    siteTitle,
    siteDescription,
    keywords,
    ogImage,
    navigation[] {
      label,
      href,
      number
    },
    footerText
  }
`;
