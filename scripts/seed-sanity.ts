/**
 * Sanity CMS Seed Script
 * Run with: npx ts-node --skip-project scripts/seed-sanity.ts
 * Or: npx sanity exec scripts/seed-sanity.ts --with-user-token
 */

import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "sygkzff7",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

// Experience data from resume
const experiences: Array<{
  _type: string;
  company: string;
  role: string;
  description: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  technologies: string[];
}> = [
  {
    _type: "experience",
    company: "Pandora",
    role: "Lead Digital Engineer",
    description: `Spearheading the progressive modernization of Pandora's digital ecosystem using a hybrid phased approach with PWA Kit, enabling microfrontend architecture adoption while ensuring smooth migration from legacy systems.

Key achievements:
• Introduced a Digital Orchestration Layer to streamline communication between multiple services, APIs, and microfrontends
• Designed and established a comprehensive Design System using Storybook, standardizing UI components across microfrontends
• Implemented Trunk-Based Development practices, accelerating release cycles
• Leveraged LaunchDarkly feature flags to enable continuous deployment and A/B testing
• Led cross-functional teams in defining architecture strategies and conducting POCs`,
    startDate: "2020-01-01",
    endDate: null,
    current: true,
    technologies: [
      "React",
      "PWA Kit",
      "SFRA",
      "Storybook",
      "LaunchDarkly",
      "TypeScript",
      "Node.js",
      "Microfrontends",
    ],
  },
  {
    _type: "experience",
    company: "Accenture",
    role: "Application Development Team Lead",
    description: `Led development teams for major e-commerce clients including Coty Covergirl, Pandora, Shiseido, and P&G.

Key achievements:
• Successfully implemented SFRA for Pandora with a new architecture in different markets
• Conducted Proof of Concepts (POCs) for integrations and new concepts
• Mentored junior developers and conducted code reviews following W3C standards
• Developed sites with a mobile-first approach ensuring cross-browser compatibility`,
    startDate: "2018-10-01",
    endDate: "2020-07-01",
    current: false,
    technologies: [
      "SFRA",
      "Salesforce Commerce Cloud",
      "JavaScript",
      "HTML5",
      "CSS3",
      "ISML",
    ],
  },
  {
    _type: "experience",
    company: "PFSWeb",
    role: "Sr. Software Engineer (UI Lead)",
    description: `Led UI development for multiple high-profile e-commerce projects including Click & Collect, Price Smart, Gillette, Party City, American Red Cross, and Camping World.

Key achievements:
• Led the team and managed task assignments ensuring timely deliverables
• Responsible for PSD to HTML conversions with Pixel Perfect Testing
• Developed B2C and B2B E-Commerce applications with RWD approach
• Conducted code reviews as per W3C standards and Demandware checklist`,
    startDate: "2015-02-01",
    endDate: "2018-10-01",
    current: false,
    technologies: [
      "Demandware",
      "JavaScript",
      "HTML5",
      "CSS3",
      "jQuery",
      "Responsive Design",
    ],
  },
];

// Project data derived from resume
const projects = [
  {
    _type: "project",
    title: "Pandora Digital Ecosystem",
    slug: { _type: "slug", current: "pandora-digital-ecosystem" },
    description:
      "Led the progressive modernization of Pandora's global e-commerce platform using PWA Kit and microfrontend architecture, serving millions of customers worldwide.",
    technologies: [
      "React",
      "PWA Kit",
      "TypeScript",
      "Microfrontends",
      "LaunchDarkly",
    ],
    featured: true,
    order: 1,
  },
  {
    _type: "project",
    title: "Design System & Component Library",
    slug: { _type: "slug", current: "design-system" },
    description:
      "Designed and established a comprehensive Design System using Storybook, standardizing UI components across microfrontends and ensuring brand consistency across global markets.",
    technologies: ["Storybook", "React", "TypeScript", "CSS-in-JS", "Figma"],
    featured: true,
    order: 2,
  },
  {
    _type: "project",
    title: "Digital Orchestration Layer",
    slug: { _type: "slug", current: "digital-orchestration-layer" },
    description:
      "Introduced an orchestration layer to streamline communication between multiple services, APIs, and microfrontends, improving scalability and resilience.",
    technologies: ["Node.js", "GraphQL", "REST APIs", "Microservices"],
    featured: true,
    order: 3,
  },
  {
    _type: "project",
    title: "Coty Covergirl E-Commerce",
    slug: { _type: "slug", current: "coty-covergirl" },
    description:
      "Full e-commerce implementation using Salesforce Commerce Cloud SFRA architecture for a leading cosmetics brand.",
    technologies: ["SFRA", "SFCC", "JavaScript", "ISML", "SCSS"],
    featured: false,
    order: 4,
  },
  {
    _type: "project",
    title: "Shiseido Digital Platform",
    slug: { _type: "slug", current: "shiseido" },
    description:
      "E-commerce platform development for premium Japanese beauty brand with focus on luxury user experience.",
    technologies: ["SFCC", "JavaScript", "HTML5", "CSS3"],
    featured: false,
    order: 5,
  },
  {
    _type: "project",
    title: "P&G Consumer Brands",
    slug: { _type: "slug", current: "pg-consumer-brands" },
    description:
      "Digital commerce solutions for Procter & Gamble consumer brands portfolio.",
    technologies: ["SFCC", "SFRA", "JavaScript", "Responsive Design"],
    featured: false,
    order: 6,
  },
  {
    _type: "project",
    title: "Gillette E-Commerce",
    slug: { _type: "slug", current: "gillette" },
    description:
      "B2C e-commerce platform for Gillette with subscription and direct-to-consumer capabilities.",
    technologies: ["Demandware", "JavaScript", "jQuery", "HTML5", "CSS3"],
    featured: false,
    order: 7,
  },
  {
    _type: "project",
    title: "American Red Cross",
    slug: { _type: "slug", current: "american-red-cross" },
    description:
      "E-commerce and donation platform development for American Red Cross organization.",
    technologies: ["Demandware", "JavaScript", "Responsive Design"],
    featured: false,
    order: 8,
  },
];

async function seedData() {
  console.log("🌱 Starting Sanity seed...\n");

  // Seed experiences
  console.log("📝 Creating experiences...");
  for (const exp of experiences) {
    try {
      const result = await client.create(exp);
      console.log(`  ✅ Created: ${exp.company} - ${exp.role}`);
    } catch (error) {
      console.error(`  ❌ Failed: ${exp.company}`, error);
    }
  }

  // Seed projects
  console.log("\n📁 Creating projects...");
  for (const project of projects) {
    try {
      const result = await client.create(project);
      console.log(`  ✅ Created: ${project.title}`);
    } catch (error) {
      console.error(`  ❌ Failed: ${project.title}`, error);
    }
  }

  console.log("\n✨ Seed complete!");
}

seedData().catch(console.error);
