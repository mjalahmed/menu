import {ListIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'
import {localizedString} from '../lib/localizedFields'

/**
 * Modifier Group schema - Groups modifier options (e.g., "Size", "Toppings", "Extras")
 */
export const modifierGroup = defineType({
  name: 'modifierGroup',
  title: 'Modifier Group',
  type: 'document',
  icon: ListIcon,
  fields: [
    localizedString('title', 'Title', true),
    defineField({
      name: 'required',
      title: 'Required',
      type: 'boolean',
      description: 'At least one option must be selected',
      initialValue: false,
    }),
    defineField({
      name: 'minSelection',
      title: 'Minimum Selection',
      type: 'number',
      description: 'Minimum number of options to select',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'maxSelection',
      title: 'Maximum Selection',
      type: 'number',
      description: 'Maximum number of options to select (0 = unlimited)',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    }),
  ],
  preview: {
    select: {
      title: 'title.en',
      subtitle: 'title.ar',
      required: 'required',
    },
    prepare({title, subtitle, required}) {
      return {
        title: title || subtitle || 'Untitled Group',
        subtitle: `${required ? 'Required' : 'Optional'} • ${subtitle && title ? subtitle : ''}`,
      }
    },
  },
})
