/**
 * Fallback content, mirrored from the live Sanity dataset (project `sygkzff7`,
 * dataset `production`).
 *
 * These values are null-guards: sections render Sanity data and only fall back
 * here when a fetch returns nothing. Keep them in sync with the CMS — stale
 * fallbacks were previously shipping outdated experience, skill and project
 * lists to the browser.
 */
import type {
  ContactData,
  Experience,
  HeroData,
  NavItem,
  Project,
  SiteSettings,
  SkillCategory,
} from "@/lib/sanity/types";

export const fallbackHero: HeroData = {
  _id: "hero",
  name: "Vivian Lepcha",
  title: "Lead Digital Engineer",
  description:
    "Crafting exceptional digital experiences through innovative architecture and meticulous attention to detail. Specializing in scalable e-commerce solutions.",
  highlightedText: "exceptional digital experiences",
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/vivian-lepcha-253651102",
  },
  stats: {
    yearsExperience: "14",
    projectsCount: "20+",
    locationCode: "DK",
    locationName: "Copenhagen",
  },
  availableForWork: true,
  availabilityText: "Available for Work",
};

export const fallbackContact: ContactData = {
  _id: "contact",
  email: "vivian.job7@gmail.com",
  introText:
    "I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you.",
  socialLinks: [
    {
      platform: "linkedin",
      url: "https://www.linkedin.com/in/vivian-lepcha-253651102",
    },
  ],
  location: {
    city: "Copenhagen",
    country: "Denmark",
    timezone: "CET",
  },
  availabilityStatus: {
    available: true,
    message: "Available for new projects",
    responseTime: "Typically responds within 24 hours",
  },
};

export const fallbackNavItems: NavItem[] = [
  { number: "01", label: "Skills", href: "#skills" },
  { number: "02", label: "Experience", href: "#experience" },
  { number: "03", label: "Projects", href: "#projects" },
  { number: "04", label: "Contact", href: "#contact" },
];

export const fallbackSiteSettings: SiteSettings = {
  _id: "siteSettings",
  siteTitle: "Vivian Lepcha",
  siteDescription:
    "As a Lead Digital Engineer at Pandora, I lead the implementation of end-to-end E-commerce architecture using Salesforce Commerce Cloud (SFCC), leveraging the Salesforce PWAkit app and the composable landscape with Salesforce. I am a Salesforce Certified Commerce Cloud Developer with over 14 years of experience in UI/UX Development, SFCC/SFRA (Demandware), CMS, and the JavaScript ecosystem.\n\nI am passionate about creating scalable and user-friendly web applications using cutting-edge technologies such as Micro-Frontends and Mono Repo using NX build tools. I have a strong understanding of various JavaScript design patterns, Object-Oriented JavaScript, JavaScript frameworks like React, Next JS, and CSS frameworks like Bootstrap, Chakra UI, Material UI, Foundation, etc. I also have a good knowledge of Design Systems and their implementation using Storybook and Chromatic. I enjoy translating business requirements into elegant and efficient designs that meet the needs of customers and stakeholders.",
  keywords: [
    "Digital Engineer",
    "React",
    "E-Commerce",
    "Frontend",
    "Copenhagen",
  ],
  navigation: fallbackNavItems,
  footerText: "Designed & built with care.",
};

export const fallbackExperiences: Experience[] = [
  {
    _id: "pandora",
    company: "Pandora",
    role: "Lead Digital Engineer",
    description:
      "Spearheading the progressive modernization of Pandora's digital ecosystem using PWA Kit and microfrontend architecture. Leading cross-functional teams in defining architecture strategies and driving innovation across global e-commerce platforms.",
    startDate: "2020-10-01",
    current: true,
    technologies: [
      "React",
      "PWA Kit",
      "Micro Frontend",
      "Storybook",
      "LaunchDarkly",
      "Microservices",
      "SCAPI",
      "Bloomreach",
      "Amplience",
    ],
  },
  {
    _id: "accenture",
    company: "Accenture",
    role: "Application Development Team Lead",
    description:
      "Led development teams for major e-commerce clients including Coty Covergirl, Pandora, Shiseido, and P&G. Successfully implemented SFRA architecture in different markets.",
    startDate: "2018-09-01",
    endDate: "2020-09-30",
    current: false,
    technologies: [
      "SFRA",
      "SFCC",
      "JavaScript",
      "JQuery",
      "Bootstrap",
      "Page Designer",
      "Jenkins",
    ],
  },
  {
    _id: "pfsweb",
    company: "PFSWeb",
    role: "Sr. Software Engineer (UI Lead)",
    description:
      "Led UI development for multiple e-commerce projects including Gillette, Party City, and American Red Cross. Developed B2C and B2B applications with responsive design approach.",
    startDate: "2015-09-28",
    endDate: "2018-08-30",
    current: false,
    technologies: [
      "Demandware",
      "SFCC",
      "SFRA",
      "jQuery",
      "HTML5",
      "CSS3",
      "Bootstrap",
    ],
  },
  {
    _id: "technoidentity",
    company: "TechnoIdentity Solutions Pvt Ltd",
    role: "Sr. Software Engineer",
    description:
      "Led development for multiple E-Governance projects with Government of Sikkim including Permit Tracking System, Online Bus Booking System, and 15 Government Departmental Websites.",
    startDate: "2012-12-28",
    endDate: "2015-06-29",
    current: false,
    technologies: [
      "JavaScript",
      "Angular JS",
      "E-Governance",
      "CSS3",
      "HTML5",
      "Wordpress",
    ],
  },
];

export const fallbackSkillCategories: SkillCategory[] = [
  {
    _id: "frontend-development",
    name: "Frontend Development",
    slug: { current: "frontend-development" },
    order: 0,
    skills: [
      { name: "JavaScript", proficiency: 90 },
      { name: "React", proficiency: 80 },
      { name: "HTML5/CSS3", proficiency: 95 },
      { name: "SCSS", proficiency: 95 },
      { name: "Chakra UI", proficiency: 90 },
      { name: "Bootstrap 2/3/4", proficiency: 95 },
      { name: "Tailwind CSS", proficiency: 80 },
      { name: "TypeScript", proficiency: 80 },
      { name: "Object Oriented JavaScript", proficiency: 80 },
      { name: "JQuery", proficiency: 95 },
      { name: "Next JS", proficiency: 80 },
    ],
  },
  {
    _id: "e-commerce-platforms",
    name: "E-Commerce Platforms",
    slug: { current: "e-commerce-platforms" },
    order: 1,
    skills: [
      { name: "PWAkit", proficiency: 95 },
      { name: "SFRA", proficiency: 95 },
      { name: "Site Genesis", proficiency: 95 },
      { name: "Shopify", proficiency: 80 },
      { name: "SFCC Hybrid Approach (SLAS)", proficiency: 80 },
    ],
  },
  {
    _id: "cms-platform",
    name: "CMS Platform",
    slug: { current: "cms-platform" },
    order: 2,
    skills: [
      { name: "Amplience", proficiency: 95 },
      { name: "Core Media", proficiency: 95 },
      { name: "Wordpress", proficiency: 80 },
      { name: "Sanity", proficiency: 80 },
    ],
  },
  {
    _id: "tools-and-apis",
    name: "Tools & APIs",
    slug: { current: "tools-and-apis" },
    order: 3,
    skills: [
      { name: "Git", proficiency: 95 },
      { name: "Micro Frontend", proficiency: 95 },
      { name: "Launch Darkly", proficiency: 95 },
      { name: "Azure CI/CD", proficiency: 95 },
      { name: "REST API", proficiency: 95 },
    ],
  },
];

export const fallbackProjects: Project[] = [
  {
    _id: "pandora-digital",
    title: "Pandora Digital",
    slug: { current: "pandora-digital" },
    description:
      "Led the modernization of Pandora's global e-commerce platform using PWA Kit and microfrontend architecture. Introduced a Digital Orchestration Layer for seamless API communication, established a comprehensive Design System with Storybook, and implemented Trunk-Based Development with LaunchDarkly feature flags for continuous deployment and A/B testing across distributed teams.",
    technologies: [
      "React",
      "PWA Kit",
      "TypeScript",
      "Microfrontends",
      "LaunchDarkly",
    ],
    featured: true,
  },
  {
    _id: "design-system",
    title: "Design System & Component Library",
    slug: { current: "design-system" },
    description:
      "Designed and established a comprehensive Design System using Storybook, standardizing UI components across microfrontends and ensuring brand consistency across global markets.",
    technologies: ["Storybook", "React", "TypeScript", "CSS-in-JS", "Figma"],
    featured: true,
  },
  {
    _id: "digital-orchestration-layer",
    title: "Digital Orchestration Layer",
    slug: { current: "digital-orchestration-layer" },
    description:
      "Introduced an orchestration layer to streamline communication between multiple services, APIs, and microfrontends, improving scalability and resilience.",
    technologies: ["Node.js", "GraphQL", "REST APIs", "Microservices"],
    featured: true,
  },
  {
    _id: "coty-covergirl",
    title: "Coty Covergirl E-Commerce",
    slug: { current: "coty-covergirl" },
    description:
      "Full e-commerce implementation using Salesforce Commerce Cloud SFRA architecture for a leading cosmetics brand.",
    technologies: ["SFRA", "SFCC", "JavaScript", "ISML", "SCSS"],
    featured: false,
  },
  {
    _id: "shiseido",
    title: "Shiseido Digital Platform",
    slug: { current: "shiseido" },
    description:
      "E-commerce platform development for premium Japanese beauty brand with focus on luxury user experience.",
    technologies: ["SFCC", "JavaScript", "HTML5", "CSS3"],
    featured: false,
  },
  {
    _id: "pg-consumer-brands",
    title: "P&G Consumer Brands",
    slug: { current: "pg-consumer-brands" },
    description:
      "Digital commerce solutions for Procter & Gamble consumer brands portfolio.",
    technologies: ["SFCC", "SFRA", "JavaScript", "Responsive Design"],
    featured: false,
  },
  {
    _id: "gillette",
    title: "Gillette E-Commerce",
    slug: { current: "gillette" },
    description:
      "B2C e-commerce platform for Gillette with subscription and direct-to-consumer capabilities.",
    technologies: ["Demandware", "JavaScript", "jQuery", "HTML5", "CSS3"],
    featured: false,
  },
  {
    _id: "american-red-cross",
    title: "American Red Cross",
    slug: { current: "american-red-cross" },
    description:
      "E-commerce and donation platform development for American Red Cross organization.",
    technologies: ["Demandware", "JavaScript", "Responsive Design"],
    featured: false,
  },
];
