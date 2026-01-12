import {defineField} from 'sanity'

/**
 * Helper to create localized string fields for multi-language support
 * Supports: ar (Arabic), en (English), du (Dutch)
 */
export function localizedString(name: string, title: string, required: boolean = false) {
  return defineField({
    name,
    title,
    type: 'object',
    fields: [
      {
        name: 'ar',
        title: 'Arabic (ar)',
        type: 'string',
        validation: required ? (Rule) => Rule.required() : undefined,
      },
      {
        name: 'en',
        title: 'English (en)',
        type: 'string',
        validation: required ? (Rule) => Rule.required() : undefined,
      },
      {
        name: 'du',
        title: 'Dutch (du)',
        type: 'string',
        validation: required ? (Rule) => Rule.required() : undefined,
      },
    ],
  })
}

/**
 * Helper to create localized text fields (longer content)
 */
export function localizedText(name: string, title: string, required: boolean = false) {
  return defineField({
    name,
    title,
    type: 'object',
    fields: [
      {
        name: 'ar',
        title: 'Arabic (ar)',
        type: 'text',
        rows: 4,
        validation: required ? (Rule) => Rule.required() : undefined,
      },
      {
        name: 'en',
        title: 'English (en)',
        type: 'text',
        rows: 4,
        validation: required ? (Rule) => Rule.required() : undefined,
      },
      {
        name: 'du',
        title: 'Dutch (du)',
        type: 'text',
        rows: 4,
        validation: required ? (Rule) => Rule.required() : undefined,
      },
    ],
  })
}
