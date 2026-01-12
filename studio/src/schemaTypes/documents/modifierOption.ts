import {CircleIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'
import {localizedString} from '../lib/localizedFields'

/**
 * Modifier Option schema - Individual options within a modifier group (e.g., "Small", "Medium", "Large")
 */
export const modifierOption = defineType({
  name: 'modifierOption',
  title: 'Modifier Option',
  type: 'document',
  icon: CircleIcon,
  fields: [
    localizedString('title', 'Title', true),
    defineField({
      name: 'priceDelta',
      title: 'Price Delta',
      type: 'number',
      description: 'Price change relative to base price (can be negative)',
      initialValue: 0,
    }),
  ],
  preview: {
    select: {
      title: 'title.en',
      subtitle: 'title.ar',
      priceDelta: 'priceDelta',
    },
    prepare({title, subtitle, priceDelta}) {
      const priceText = priceDelta !== 0 ? (priceDelta > 0 ? `+$${priceDelta.toFixed(2)}` : `-$${Math.abs(priceDelta).toFixed(2)}`) : 'No price change'
      return {
        title: title || subtitle || 'Untitled Option',
        subtitle: `${priceText} • ${subtitle && title ? subtitle : ''}`,
      }
    },
  },
})
