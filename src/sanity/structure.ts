import type {StructureResolver} from 'sanity/structure'

// Singleton document types
const singletonTypes = ['hero', 'contact', 'siteSettings']

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      // Singletons section
      S.listItem()
        .title('Site Settings')
        .id('siteSettings')
        .child(
          S.document().schemaType('siteSettings').documentId('siteSettings')
        ),
      S.listItem()
        .title('Hero Section')
        .id('hero')
        .child(S.document().schemaType('hero').documentId('hero')),
      S.listItem()
        .title('Contact Section')
        .id('contact')
        .child(S.document().schemaType('contact').documentId('contact')),
      S.divider(),
      // Portfolio content
      S.documentTypeListItem('skillCategory').title('Skill Categories'),
      S.documentTypeListItem('experience').title('Experience'),
      S.documentTypeListItem('project').title('Projects'),
      S.documentTypeListItem('blog').title('Blog Posts'),
      S.divider(),
      // Default blog types (from Sanity template)
      S.documentTypeListItem('post').title('Posts'),
      S.documentTypeListItem('category').title('Categories'),
      S.documentTypeListItem('author').title('Authors'),
    ])
