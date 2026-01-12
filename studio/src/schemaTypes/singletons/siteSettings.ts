import {CogIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

/**
 * Site Settings Singleton - Global configuration for the white-label e-menu platform
 * Everything configurable from Sanity: branding, languages, currencies, theme, SEO
 */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  __experimental_formPreviewTitle: false,
  fields: [
    // Basic Information
    defineField({
      name: 'name',
      title: 'Site Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'The name of your restaurant/business',
    }),

    // Branding
    defineField({
      name: 'logoLight',
      title: 'Logo (Light Mode)',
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
      name: 'logoDark',
      title: 'Logo (Dark Mode)',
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
      name: 'favicon',
      title: 'Favicon',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),

    // Language Configuration
    defineField({
      name: 'defaultLanguage',
      title: 'Default Language',
      type: 'string',
      options: {
        list: [
          {title: 'Arabic (ar)', value: 'ar'},
          {title: 'English (en)', value: 'en'},
          {title: 'Dutch (du)', value: 'du'},
        ],
        layout: 'radio',
      },
      initialValue: 'en',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'supportedLanguages',
      title: 'Supported Languages',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Arabic (ar)', value: 'ar'},
          {title: 'English (en)', value: 'en'},
          {title: 'Dutch (du)', value: 'du'},
        ],
      },
      initialValue: ['en'],
      validation: (Rule) => Rule.required().min(1),
    }),

    defineField({
      name: 'rtlLanguages',
      title: 'RTL Languages',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Arabic (ar)', value: 'ar'},
        ],
      },
      initialValue: ['ar'],
      description: 'Languages that should be displayed right-to-left',
    }),

    // Currency Configuration
    defineField({
      name: 'defaultCurrency',
      title: 'Default Currency',
      type: 'string',
      description: 'Currency code (e.g., USD, EUR, SAR)',
      initialValue: 'USD',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'supportedCurrencies',
      title: 'Supported Currencies',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'code',
              title: 'Currency Code',
              type: 'string',
              validation: (Rule) => Rule.required(),
              description: 'ISO currency code (e.g., USD, EUR, SAR)',
            },
            {
              name: 'symbol',
              title: 'Currency Symbol',
              type: 'string',
              validation: (Rule) => Rule.required(),
              description: 'Symbol to display (e.g., $, €, ر.س)',
            },
            {
              name: 'exchangeRateToBase',
              title: 'Exchange Rate to Base',
              type: 'number',
              validation: (Rule) => Rule.required().positive(),
              description: 'Exchange rate relative to the base currency (default currency)',
              initialValue: 1,
            },
          ],
          preview: {
            select: {
              code: 'code',
              symbol: 'symbol',
            },
            prepare({code, symbol}) {
              return {
                title: `${code} (${symbol})`,
              }
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),

    defineField({
      name: 'currencyDisplay',
      title: 'Currency Display Settings',
      type: 'object',
      fields: [
        {
          name: 'position',
          title: 'Position',
          type: 'string',
          options: {
            list: [
              {title: 'Before price (e.g., $10)', value: 'before'},
              {title: 'After price (e.g., 10$)', value: 'after'},
            ],
            layout: 'radio',
          },
          initialValue: 'before',
        },
        {
          name: 'decimals',
          title: 'Decimal Places',
          type: 'number',
          initialValue: 2,
          validation: (Rule) => Rule.min(0).max(4),
        },
      ],
    }),

    // Theme Configuration
    defineField({
      name: 'theme',
      title: 'Theme',
      type: 'object',
      fields: [
        {
          name: 'colors',
          title: 'Colors',
          type: 'object',
          fields: [
            {
              name: 'primary',
              title: 'Primary Color',
              type: 'string',
              initialValue: '#000000',
            },
            {
              name: 'secondary',
              title: 'Secondary Color',
              type: 'string',
              initialValue: '#666666',
            },
            {
              name: 'accent',
              title: 'Accent Color',
              type: 'string',
              initialValue: '#ff6b35',
            },
            {
              name: 'background',
              title: 'Background Color',
              type: 'string',
              initialValue: '#ffffff',
            },
            {
              name: 'surface',
              title: 'Surface Color',
              type: 'string',
              initialValue: '#f5f5f5',
            },
            {
              name: 'text',
              title: 'Text Color',
              type: 'string',
              initialValue: '#000000',
            },
            {
              name: 'textSecondary',
              title: 'Secondary Text Color',
              type: 'string',
              initialValue: '#666666',
            },
          ],
        },
        {
          name: 'font',
          title: 'Font Family',
          type: 'string',
          description: 'CSS font-family value (e.g., "Inter, sans-serif")',
          initialValue: 'system-ui, -apple-system, sans-serif',
        },
        {
          name: 'borderRadius',
          title: 'Border Radius',
          type: 'string',
          description: 'CSS border-radius value (e.g., "8px", "0.5rem")',
          initialValue: '8px',
        },
      ],
    }),

    // SEO
    defineField({
      name: 'seo',
      title: 'SEO Settings',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'SEO Title',
          type: 'string',
          description: 'Default meta title',
        },
        {
          name: 'description',
          title: 'SEO Description',
          type: 'text',
          description: 'Default meta description',
          rows: 3,
        },
        {
          name: 'ogImage',
          title: 'Open Graph Image',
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
        },
      ],
    }),

    // White Label Settings
    defineField({
      name: 'hideBranding',
      title: 'Hide Branding',
      type: 'boolean',
      description: 'Hide "powered by" branding if you have a premium license',
      initialValue: false,
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Site Settings',
      }
    },
  },
})
