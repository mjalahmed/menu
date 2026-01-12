import {defineQuery} from 'next-sanity'

/**
 * GROQ queries for menu data
 */

export const menuCategoriesQuery = defineQuery(`
  *[_type == "menuCategory" && isActive == true] | order(order asc) {
    _id,
    title,
    "slug": slug.current,
    image,
    order,
    isActive,
  }
`)

export const menuItemsQuery = defineQuery(`
  *[_type == "menuItem" && availability == "available"] | order(featured desc, order asc) {
    _id,
    title,
    description,
    image,
    "category": category->{
      _id,
      title,
      "slug": slug.current,
    },
    basePrice,
    availability,
    featured,
    allergens,
    calories,
    "modifierGroups": modifierGroups[]->{
      _id,
      title,
      required,
      minSelection,
      maxSelection,
      "options": *[_type == "modifierOption" && references(^._id)] | order(title.en asc) {
        _id,
        title,
        priceDelta,
      },
    },
    order,
  }
`)

export const menuItemsByCategoryQuery = defineQuery(`
  *[_type == "menuItem" && category._ref == $categoryId && availability == "available"] | order(featured desc, order asc) {
    _id,
    title,
    description,
    image,
    basePrice,
    availability,
    featured,
    allergens,
    calories,
    "modifierGroups": modifierGroups[]->{
      _id,
      title,
      required,
      minSelection,
      maxSelection,
      "options": *[_type == "modifierOption" && references(^._id)] | order(title.en asc) {
        _id,
        title,
        priceDelta,
      },
    },
    order,
  }
`)

export const menuItemQuery = defineQuery(`
  *[_type == "menuItem" && _id == $itemId][0] {
    _id,
    title,
    description,
    image,
    "category": category->{
      _id,
      title,
      "slug": slug.current,
    },
    basePrice,
    availability,
    featured,
    allergens,
    calories,
    "modifierGroups": modifierGroups[]->{
      _id,
      title,
      required,
      minSelection,
      maxSelection,
      "options": *[_type == "modifierOption" && references(^._id)] | order(title.en asc) {
        _id,
        title,
        priceDelta,
      },
    },
    order,
  }
`)
