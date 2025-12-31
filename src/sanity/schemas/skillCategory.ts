import { defineField, defineType } from "sanity";

export const skillCategory = defineType({
  name: "skillCategory",
  title: "Skill Category",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Category Name",
      type: "string",
      description:
        "e.g., 'Frontend Development', 'E-Commerce Platforms', 'Tools & APIs'",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "name",
        maxLength: 50,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "icon",
      title: "Icon Identifier",
      type: "string",
      description:
        "Lucide icon name (e.g., 'code', 'shopping-cart', 'wrench'). See lucide.dev/icons",
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 0,
      description: "Lower numbers appear first",
    }),
    defineField({
      name: "skills",
      title: "Skills",
      type: "array",
      of: [
        {
          type: "object",
          name: "skill",
          fields: [
            defineField({
              name: "name",
              title: "Skill Name",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "proficiency",
              title: "Proficiency Level",
              type: "number",
              description: "0-100 (percentage shown in skill bar)",
              validation: (Rule) => Rule.required().min(0).max(100),
              initialValue: 80,
            }),
          ],
          preview: {
            select: {
              title: "name",
              proficiency: "proficiency",
            },
            prepare({ title, proficiency }) {
              return {
                title: title,
                subtitle: `${proficiency}%`,
              };
            },
          },
        },
      ],
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "name",
      skills: "skills",
    },
    prepare({ title, skills }) {
      const skillCount = skills?.length || 0;
      return {
        title: title,
        subtitle: `${skillCount} skill${skillCount !== 1 ? "s" : ""}`,
      };
    },
  },
});
