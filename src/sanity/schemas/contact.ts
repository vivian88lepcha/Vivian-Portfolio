import { defineField, defineType } from "sanity";

export const contact = defineType({
  name: "contact",
  title: "Contact Section",
  type: "document",
  fields: [
    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: "introText",
      title: "Introduction Text",
      type: "text",
      rows: 3,
      description: "The welcoming message in the contact section",
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "array",
      of: [
        {
          type: "object",
          name: "socialLink",
          fields: [
            defineField({
              name: "platform",
              title: "Platform",
              type: "string",
              options: {
                list: [
                  { title: "GitHub", value: "github" },
                  { title: "LinkedIn", value: "linkedin" },
                  { title: "Twitter/X", value: "twitter" },
                  { title: "Instagram", value: "instagram" },
                  { title: "YouTube", value: "youtube" },
                  { title: "Dribbble", value: "dribbble" },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "platform",
              subtitle: "url",
            },
          },
        },
      ],
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "object",
      fields: [
        defineField({
          name: "city",
          title: "City",
          type: "string",
        }),
        defineField({
          name: "country",
          title: "Country",
          type: "string",
        }),
        defineField({
          name: "timezone",
          title: "Timezone",
          type: "string",
          description: "e.g., 'CET (Central European Time)'",
        }),
      ],
    }),
    defineField({
      name: "availabilityStatus",
      title: "Availability Status",
      type: "object",
      fields: [
        defineField({
          name: "available",
          title: "Currently Available",
          type: "boolean",
          initialValue: true,
        }),
        defineField({
          name: "message",
          title: "Availability Message",
          type: "string",
          description: "e.g., 'Available for new projects'",
        }),
        defineField({
          name: "responseTime",
          title: "Response Time",
          type: "string",
          description: "e.g., 'Typically responds within 24 hours'",
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "email",
    },
    prepare({ title }) {
      return {
        title: "Contact Section",
        subtitle: title,
      };
    },
  },
});
