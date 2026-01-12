'use client'

import React, {useState} from 'react'
import MenuHeader from './MenuHeader'
import MenuCategories from './MenuCategories'
import MenuItems from './MenuItems'

interface MenuPageClientProps {
  settings: any
  categories: any[]
  items: any[]
}

export default function MenuPageClient({settings, categories, items}: MenuPageClientProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null)

  return (
    <div className="min-h-screen">
      <MenuHeader settings={settings} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MenuCategories
          categories={categories}
          onCategoryChange={setActiveCategoryId}
          activeCategoryId={activeCategoryId}
        />
        <MenuItems
          items={items}
          categories={categories}
          activeCategoryId={activeCategoryId}
        />
      </div>
    </div>
  )
}
