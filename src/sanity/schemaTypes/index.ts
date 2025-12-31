import { type SchemaTypeDefinition } from 'sanity'

// Default Sanity types
import {blockContentType} from './blockContentType'
import {categoryType} from './categoryType'
import {postType} from './postType'
import {authorType} from './authorType'

// Custom portfolio schemas
import { project } from '../schemas/project'
import { blog } from '../schemas/blog'
import { experience } from '../schemas/experience'
import { hero } from '../schemas/hero'
import { skillCategory } from '../schemas/skillCategory'
import { contact } from '../schemas/contact'
import { siteSettings } from '../schemas/siteSettings'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Default types
    blockContentType,
    categoryType,
    postType,
    authorType,
    // Portfolio content types
    project,
    blog,
    experience,
    skillCategory,
    // Singletons
    hero,
    contact,
    siteSettings,
  ],
}
