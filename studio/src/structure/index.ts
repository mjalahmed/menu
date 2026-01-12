import {CogIcon, DocumentIcon, TagIcon, ListIcon, CircleIcon} from '@sanity/icons'
import type {StructureBuilder, StructureResolver} from 'sanity/structure'

/**
 * Structure builder for organizing the e-menu platform documents
 * Learn more: https://www.sanity.io/docs/structure-builder-introduction
 */

const DISABLED_TYPES = ['siteSettings', 'assist.instruction.context']

export const structure: StructureResolver = (S: StructureBuilder) =>
  S.list()
    .title('E-Menu Platform')
    .items([
      // Site Settings Singleton
      S.listItem()
        .title('Site Settings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings'))
        .icon(CogIcon),
      
      // Menu Section
      S.divider(),
      S.listItem()
        .title('Menu Categories')
        .schemaType('menuCategory')
        .child(S.documentTypeList('menuCategory').title('Menu Categories'))
        .icon(TagIcon),
      
      S.listItem()
        .title('Menu Items')
        .schemaType('menuItem')
        .child(S.documentTypeList('menuItem').title('Menu Items'))
        .icon(DocumentIcon),
      
      // Modifiers Section
      S.divider(),
      S.listItem()
        .title('Modifier Groups')
        .schemaType('modifierGroup')
        .child(S.documentTypeList('modifierGroup').title('Modifier Groups'))
        .icon(ListIcon),
      
      S.listItem()
        .title('Modifier Options')
        .schemaType('modifierOption')
        .child(S.documentTypeList('modifierOption').title('Modifier Options'))
        .icon(CircleIcon),
    ])
