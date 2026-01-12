'use client'

import React from 'react'
import Image from 'next/image'
import {urlForImage} from '@/sanity/lib/utils'
import {useLanguage} from '@/app/contexts/LanguageContext'
import {useCurrency} from '@/app/contexts/CurrencyContext'

interface MenuItemCardProps {
  item: {
    _id: string
    title: {ar?: string; en?: string; du?: string}
    description?: {ar?: string; en?: string; du?: string}
    image?: any
    basePrice: number
    featured?: boolean
    availability?: string
  }
  onClick: () => void
}

export default function MenuItemCard({item, onClick}: MenuItemCardProps) {
  const {t} = useLanguage()
  const {formatPrice} = useCurrency()
  const imageUrl = item.image ? urlForImage(item.image)?.width(400).height(300).fit('crop').url() : null

  if (item.availability !== 'available') {
    return null
  }

  return (
    <button
      onClick={onClick}
      className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 text-left w-full border border-gray-100 hover:border-gray-200"
    >
      {/* Image */}
      <div className="relative aspect-video w-full bg-gray-100 overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={t(item.title, 'Menu item')}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
        )}
        {item.featured && (
          <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-semibold">
            ⭐ {t({en: 'Featured', ar: 'مميز', du: 'Uitgelicht'}, 'Featured')}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 group-hover:text-orange-600 transition-colors">
          {t(item.title, 'Menu item')}
        </h3>
        {item.description && (
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
            {t(item.description, '')}
          </p>
        )}
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold" style={{color: 'var(--color-accent)'}}>
            {formatPrice(item.basePrice)}
          </span>
        </div>
      </div>
    </button>
  )
}
