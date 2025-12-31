import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "siteTitle",
      title: "Site Title",
      type: "string",
      description: "Used in browser tab and SEO",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "siteDescription",
      title: "Site Description",
      type: "text",
      rows: 3,
      description: "Meta description for SEO (recommended: 150-160 characters)",
    }),
    defineField({
      name: "keywords",
      title: "SEO Keywords",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    }),
    defineField({
      name: "ogImage",
      title: "Open Graph Image",
      type: "image",
      description:
        "Image shown when sharing on social media (recommended: 1200x630px)",
    }),
    defineField({
      name: "navigation",
      title: "Navigation Items",
      type: "array",
      of: [
        {
          type: "object",
          name: "navItem",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "href",
              title: "Link (href)",
              type: "string",
              description: "e.g., '#skills' or '/about'",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "number",
              title: "Number",
              type: "string",
              description: "e.g., '01', '02' for display",
            }),
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "href",
              number: "number",
            },
            prepare({ title, subtitle, number }) {
              return {
                title: number ? `${number}. ${title}` : title,
                subtitle: subtitle,
              };
            },
          },
        },
      ],
    }),
    defineField({
      name: "footerText",
      title: "Footer Text",
      type: "string",
      description: "e.g., 'Designed & built with care.'",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Site Settings",
        subtitle: "Global site configuration",
      };
    },
  },
});
