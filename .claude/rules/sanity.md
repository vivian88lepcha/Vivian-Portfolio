---
paths: src/sanity/**/*.ts, src/lib/sanity/**/*.ts
---

# Sanity CMS Rules

## Schema Definitions

Schemas are in `src/sanity/schemas/`. Follow this pattern:

```ts
import { defineType, defineField } from "sanity";

export const schemaName = defineType({
  name: "schemaName",
  title: "Schema Title",
  type: "document",
  fields: [
    defineField({
      name: "fieldName",
      title: "Field Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
  ],
});
```

Register new schemas in `src/sanity/schemas/index.ts`.

## GROQ Queries

Define queries in `src/lib/sanity/queries.ts`:

```ts
import { groq } from "next-sanity";

export const myQuery = groq`
  *[_type == "typeName"] | order(orderField desc) {
    _id,
    field1,
    field2,
    // Expand references
    "authorName": author->name
  }
`;
```

## Fetch Helpers

Add fetch functions in `src/lib/sanity/fetch.ts`:

```ts
import { client } from "./client";
import { myQuery } from "./queries";
import type { MyType } from "./types";

export async function getMyData(): Promise<MyType[]> {
  return client.fetch(myQuery);
}
```

## Type Definitions

Define types in `src/lib/sanity/types.ts` matching your GROQ projections.

## Image Handling

```ts
import { urlFor } from "@/lib/sanity/client";

// In component:
const imageUrl = urlFor(data.image).width(800).height(600).url();
```

## Singletons vs Collections

- **Singletons** (hero, contact, siteSettings): Fetch with `[0]` in query
- **Collections** (project, blog, experience): Fetch as arrays with ordering

## Studio Structure

Edit `src/sanity/structure.ts` for custom desk organization.
Singletons use fixed document IDs matching their type name.
