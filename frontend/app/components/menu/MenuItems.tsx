'use client'

import React, {useState, useMemo, Suspense} from 'react'
import MenuItemCard from './MenuItemCard'
import MenuItemModal from './MenuItemModal'
import {MenuItemsSkeleton} from './SkeletonLoader'
import {useLanguage} from '@/app/contexts/LanguageContext'

interface MenuItem {
  _id: string
  title: {ar?: string; en?: string; du?: string}
  description?: {ar?: string; en?: string; du?: string}
  image?: any
  category?: {_id: string; title: {ar?: string; en?: string; du?: string}}
  basePrice: number
  featured?: boolean
  availability?: string
  allergens?: string[]
  calories?: number
  modifierGroups?: any[]
}

interface MenuCategory {
  _id: string
  title: {ar?: string; en?: string; du?: string}
}

interface MenuItemsProps {
  items: MenuItem[]
  categories: MenuCategory[]
  activeCategoryId?: string | null
}

export default function MenuItems({items, categories, activeCategoryId}: MenuItemsProps) {
  const {t} = useLanguage()
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)

  const filteredItems = useMemo(() => {
    if (!activeCategoryId) return items
    return items.filter((item) => item.category?._id === activeCategoryId)
  }, [items, activeCategoryId])

  // Group items by category for display
  const groupedItems = useMemo(() => {
    const groups: {category: MenuCategory; items: MenuItem[]}[] = []
    
    if (activeCategoryId) {
      // Show items from selected category only
      const category = categories.find((c) => c._id === activeCategoryId)
      if (category) {
        groups.push({category, items: filteredItems})
      }
    } else {
      // Show all items grouped by category
      categories.forEach((category) => {
        const categoryItems = items.filter((item) => item.category?._id === category._id)
        if (categoryItems.length > 0) {
          groups.push({category, items: categoryItems})
        }
      })
    }

    return groups
  }, [filteredItems, categories, activeCategoryId, items])

  if (groupedItems.length === 0) {
    return (
      <div className="mt-8 text-center py-12">
        <p className="text-gray-500">
          {t(
            {en: 'No items available', ar: 'لا توجد عناصر متاحة', du: 'Geen items beschikbaar'},
            'No items available',
          )}
        </p>
      </div>
    )
  }

  return (
    <Suspense fallback={<MenuItemsSkeleton />}>
      <div className="mt-8">
        {groupedItems.map(({category, items: categoryItems}) => (
          <div key={category._id} id={`category-${category._id}`} className="mb-12 scroll-mt-24">
            <h2 className="text-2xl font-bold mb-6">{t(category.title, 'Category')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryItems.map((item) => (
                <MenuItemCard
                  key={item._id}
                  item={item}
                  onClick={() => setSelectedItem(item)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <MenuItemModal
          item={selectedItem}
          isOpen={!!selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </Suspense>
  )
}
