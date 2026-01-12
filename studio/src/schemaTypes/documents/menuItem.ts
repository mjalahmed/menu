import {DocumentIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'
import {localizedString, localizedText} from '../lib/localizedFields'

/**
 * Menu Item schema - Individual menu items with prices, modifiers, and localized content
 */
export const menuItem = defineType({
  name: 'menuItem',
  title: 'Menu Item',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    localizedString('title', 'Title', true),
    localizedText('description', 'Description'),
    defineField({
      name: 'image',
      title: 'Item Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
        },
      ],
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{type: 'menuCategory'}],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'basePrice',
      title: 'Base Price',
      type: 'number',
      description: 'Price in the base currency (from site settings)',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: 'availability',
      title: 'Availability',
      type: 'string',
      options: {
        list: [
          {title: 'Available', value: 'available'},
          {title: 'Unavailable', value: 'unavailable'},
          {title: 'Out of Stock', value: 'out_of_stock'},
        ],
        layout: 'radio',
      },
      initialValue: 'available',
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      description: 'Show this item as featured',
      initialValue: false,
    }),
    defineField({
      name: 'allergens',
      title: 'Allergens',
      type: 'array',
      of: [
        {
          type: 'string',
          options: {
            list: [
              {title: 'Gluten', value: 'gluten'},
              {title: 'Dairy', value: 'dairy'},
              {title: 'Eggs', value: 'eggs'},
              {title: 'Fish', value: 'fish'},
              {title: 'Shellfish', value: 'shellfish'},
              {title: 'Tree Nuts', value: 'tree_nuts'},
              {title: 'Peanuts', value: 'peanuts'},
              {title: 'Soy', value: 'soy'},
              {title: 'Sesame', value: 'sesame'},
            ],
          },
        },
      ],
    }),
    defineField({
      name: 'calories',
      title: 'Calories',
      type: 'number',
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'modifierGroups',
      title: 'Modifier Groups',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{type: 'modifierGroup'}],
        },
      ],
      description: 'Groups of modifiers that can be applied to this item',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Order within category (lower numbers appear first)',
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: 'Order, Asc',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
    {
      title: 'Featured First',
      name: 'featuredFirst',
      by: [
        {field: 'featured', direction: 'desc'},
        {field: 'order', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'title.en',
      subtitle: 'title.ar',
      media: 'image',
      price: 'basePrice',
      availability: 'availability',
      featured: 'featured',
    },
    prepare({title, subtitle, media, price, availability, featured}) {
      const statusEmoji = availability === 'available' ? '✅' : availability === 'unavailable' ? '⏸️' : '❌'
      const featuredBadge = featured ? '⭐ ' : ''
      return {
        title: `${featuredBadge}${title || subtitle || 'Untitled Item'}`,
        subtitle: `$${price?.toFixed(2) || '0.00'} • ${statusEmoji} • ${subtitle && title ? subtitle : ''}`,
        media,
      }
    },
  },
})
