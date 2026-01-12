'use client'

import React, {useRef, useEffect} from 'react'
import {useLanguage} from '@/app/contexts/LanguageContext'
import {useCurrency} from '@/app/contexts/CurrencyContext'
import {getLocalizedText} from '@/app/lib/utils'

interface MenuCategory {
  _id: string
  title: {ar?: string; en?: string; du?: string}
  slug: string
  image?: any
}

interface MenuCategoriesProps {
  categories: MenuCategory[]
  onCategoryChange?: (categoryId: string | null) => void
  activeCategoryId?: string | null
}

export default function MenuCategories({
  categories,
  onCategoryChange,
  activeCategoryId,
}: MenuCategoriesProps) {
  const {language, t} = useLanguage()
  const {isRTL} = useLanguage()
  const scrollRef = useRef<HTMLDivElement>(null)
  const activeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    // Scroll active category into view
    if (activeRef.current && scrollRef.current) {
      const container = scrollRef.current
      const button = activeRef.current
      const containerRect = container.getBoundingClientRect()
      const buttonRect = button.getBoundingClientRect()
      const scrollLeft = buttonRect.left - containerRect.left + container.scrollLeft - containerRect.width / 2 + buttonRect.width / 2
      container.scrollTo({left: scrollLeft, behavior: 'smooth'})
    }
  }, [activeCategoryId])

  const handleAllClick = () => {
    onCategoryChange?.(null)
  }

  return (
    <div
      ref={scrollRef}
      className="sticky top-16 md:top-20 z-30 bg-white border-b border-gray-200 overflow-x-auto scrollbar-hide -mx-4 sm:mx-0"
      style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}
    >
      <div className="flex gap-2 px-4 sm:px-0 py-4" style={{direction: isRTL ? 'rtl' : 'ltr'}}>
        {/* All Categories Button */}
        <button
          onClick={handleAllClick}
          className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
            activeCategoryId === null
              ? 'bg-black text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {t({en: 'All', ar: 'الكل', du: 'Alles'}, 'All')}
        </button>

        {/* Category Buttons */}
        {categories.map((category) => (
          <button
            key={category._id}
            ref={activeCategoryId === category._id ? activeRef : null}
            onClick={() => onCategoryChange?.(category._id)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
              activeCategoryId === category._id
                ? 'bg-black text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {t(category.title, category.title?.en || 'Category')}
          </button>
        ))}
      </div>
    </div>
  )
}
