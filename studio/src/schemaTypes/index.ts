import {menuCategory} from './documents/menuCategory'
import {menuItem} from './documents/menuItem'
import {modifierGroup} from './documents/modifierGroup'
import {modifierOption} from './documents/modifierOption'
import {siteSettings} from './singletons/siteSettings'

// Export an array of all the schema types.  This is used in the Sanity Studio configuration. https://www.sanity.io/docs/studio/schema-types

export const schemaTypes = [
  // Singletons
  siteSettings,
  // Menu Documents
  menuCategory,
  menuItem,
  modifierGroup,
  modifierOption,
]
