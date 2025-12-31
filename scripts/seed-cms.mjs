import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "sygkzff7",
  dataset: "production",
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

// Hero Section
const heroData = {
  _id: "hero",
  _type: "hero",
  name: "Vivian Lepcha",
  title: "Lead Digital Engineer",
  description:
    "Crafting exceptional digital experiences through innovative architecture and meticulous attention to detail. Specializing in scalable e-commerce solutions.",
  highlightedText: "exceptional digital experiences",
  availableForWork: true,
  availabilityText: "Available for work",
  socialLinks: {
    github: "https://github.com/vivianlepcha",
    linkedin: "https://linkedin.com/in/vivianlepcha",
    twitter: "https://twitter.com/vivianlepcha",
  },
  stats: {
    yearsExperience: "10+",
    projectsCount: "50+",
    locationCode: "DK",
    locationName: "Copenhagen",
  },
};

// Contact Section
const contactData = {
  _id: "contact",
  _type: "contact",
  email: "vivian.job7@gmail.com",
  introText:
    "I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you.",
  socialLinks: [
    { _key: "github", platform: "github", url: "https://github.com/vivianlepcha" },
    { _key: "linkedin", platform: "linkedin", url: "https://linkedin.com/in/vivianlepcha" },
    { _key: "twitter", platform: "twitter", url: "https://twitter.com/vivianlepcha" },
  ],
  location: {
    city: "Copenhagen",
    country: "Denmark",
    timezone: "CET (Central European Time)",
  },
  availabilityStatus: {
    available: true,
    message: "Available for new projects",
    responseTime: "Typically responds within 24 hours",
  },
};

// Site Settings
const siteSettingsData = {
  _id: "siteSettings",
  _type: "siteSettings",
  siteTitle: "Vivian Lepcha | Lead Digital Engineer",
  siteDescription:
    "Lead Digital Engineer specializing in scalable e-commerce solutions, React, and modern web architecture.",
  keywords: ["Digital Engineer", "React", "E-Commerce", "Frontend", "Copenhagen"],
  navigation: [
    { _key: "nav1", number: "01", label: "Skills", href: "#skills" },
    { _key: "nav2", number: "02", label: "Experience", href: "#experience" },
    { _key: "nav3", number: "03", label: "Projects", href: "#projects" },
    { _key: "nav4", number: "04", label: "Contact", href: "#contact" },
  ],
  footerText: "Designed & built with care.",
};

// Skill Categories
const skillCategories = [
  {
    _type: "skillCategory",
    name: "Frontend Development",
    slug: { _type: "slug", current: "frontend-development" },
    icon: "code",
    order: 1,
    skills: [
      { _key: "react", name: "React", proficiency: 95 },
      { _key: "typescript", name: "TypeScript", proficiency: 92 },
      { _key: "nextjs", name: "Next.js", proficiency: 90 },
      { _key: "pwakit", name: "PWA Kit", proficiency: 88 },
      { _key: "javascript", name: "JavaScript", proficiency: 95 },
      { _key: "html5css3", name: "HTML5/CSS3", proficiency: 95 },
      { _key: "scss", name: "SCSS", proficiency: 85 },
      { _key: "tailwind", name: "Tailwind CSS", proficiency: 90 },
    ],
  },
  {
    _type: "skillCategory",
    name: "E-Commerce Platforms",
    slug: { _type: "slug", current: "e-commerce-platforms" },
    icon: "shopping-cart",
    order: 2,
    skills: [
      { _key: "sfcc", name: "SFCC", proficiency: 92 },
      { _key: "sfra", name: "SFRA", proficiency: 90 },
      { _key: "demandware", name: "Demandware", proficiency: 88 },
      { _key: "microfrontends", name: "Microfrontends", proficiency: 85 },
      { _key: "ecommerce", name: "E-Commerce", proficiency: 95 },
    ],
  },
  {
    _type: "skillCategory",
    name: "Tools & APIs",
    slug: { _type: "slug", current: "tools-apis" },
    icon: "wrench",
    order: 3,
    skills: [
      { _key: "storybook", name: "Storybook", proficiency: 88 },
      { _key: "launchdarkly", name: "LaunchDarkly", proficiency: 85 },
      { _key: "git", name: "Git", proficiency: 92 },
      { _key: "nodejs", name: "Node.js", proficiency: 85 },
      { _key: "graphql", name: "GraphQL", proficiency: 82 },
      { _key: "restapis", name: "REST APIs", proficiency: 92 },
    ],
  },
];

async function seedCMS() {
  console.log("🌱 Seeding Sanity CMS...\n");

  try {
    // Create/update Hero
    console.log("📝 Creating Hero section...");
    await client.createOrReplace(heroData);
    console.log("   ✅ Hero created\n");

    // Create/update Contact
    console.log("📝 Creating Contact section...");
    await client.createOrReplace(contactData);
    console.log("   ✅ Contact created\n");

    // Create/update Site Settings
    console.log("📝 Creating Site Settings...");
    await client.createOrReplace(siteSettingsData);
    console.log("   ✅ Site Settings created\n");

    // Create Skill Categories
    console.log("📝 Creating Skill Categories...");
    for (const category of skillCategories) {
      const result = await client.create(category);
      console.log(`   ✅ Created: ${category.name}`);
    }

    console.log("\n✨ CMS seeding complete!");
    console.log("\n🔗 View your content at: http://localhost:3000/studio");
  } catch (error) {
    console.error("❌ Error seeding CMS:", error.message);
  }
}

seedCMS();
