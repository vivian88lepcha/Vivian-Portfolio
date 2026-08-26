import { defineField, defineType } from "sanity";

export const hero = defineType({
  name: "hero",
  title: "Hero Section",
  type: "document",
  fields: [
    defineField({
      name: "profileImage",
      title: "Profile Image",
      type: "image",
      options: {
        hotspot: true,
      },
      description: "Your profile photo (recommended: square, at least 800x800px)",
    }),
    defineField({
      name: "deskObjects",
      title: "Desk Objects",
      type: "array",
      of: [{ type: "image" }],
      description:
        "Cut-out objects scattered behind the hero. Shoot or generate them square, isolated on a pure white background — the page multiplies them onto the paper, so white drops out. Placement and rotation are set in code; order here controls which slot each image takes.",
    }),
    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Professional Title",
      type: "string",
      description: "e.g., 'Lead Digital Engineer'",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: "Brief professional introduction (2-3 sentences)",
    }),
    defineField({
      name: "highlightedText",
      title: "Highlighted Text in Description",
      type: "string",
      description: "Text to highlight with accent color (e.g., 'exceptional digital experiences')",
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "object",
      fields: [
        defineField({
          name: "github",
          title: "GitHub URL",
          type: "url",
        }),
        defineField({
          name: "linkedin",
          title: "LinkedIn URL",
          type: "url",
        }),
        defineField({
          name: "twitter",
          title: "Twitter/X URL",
          type: "url",
        }),
      ],
    }),
    defineField({
      name: "stats",
      title: "Stats",
      type: "object",
      fields: [
        defineField({
          name: "yearsExperience",
          title: "Years of Experience",
          type: "string",
          description: "e.g., '10+' or '8'",
        }),
        defineField({
          name: "projectsCount",
          title: "Projects Count",
          type: "string",
          description: "e.g., '50+' or '30'",
        }),
        defineField({
          name: "locationCode",
          title: "Location Code",
          type: "string",
          description: "Short code like 'DK' or 'US'",
        }),
        defineField({
          name: "locationName",
          title: "Location Name",
          type: "string",
          description: "e.g., 'Copenhagen' or 'New York'",
        }),
      ],
    }),
    defineField({
      name: "availableForWork",
      title: "Available for Work",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "availabilityText",
      title: "Availability Status Text",
      type: "string",
      description: "e.g., 'Available for work' or 'Currently employed'",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "title",
      media: "profileImage",
    },
  },
});
