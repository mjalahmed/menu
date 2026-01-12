'use client'

import React, {useState, useEffect} from 'react'
import Image from 'next/image'
import {urlForImage} from '@/sanity/lib/utils'
import {useLanguage} from '@/app/contexts/LanguageContext'
import {useCurrency} from '@/app/contexts/CurrencyContext'
import {getLocalizedText} from '@/app/lib/utils'

interface MenuItemModalProps {
  item: {
    _id: string
    title: {ar?: string; en?: string; du?: string}
    description?: {ar?: string; en?: string; du?: string}
    image?: any
    basePrice: number
    allergens?: string[]
    calories?: number
    modifierGroups?: Array<{
      _id: string
      title: {ar?: string; en?: string; du?: string}
      required: boolean
      minSelection: number
      maxSelection: number
      options?: Array<{
        _id: string
        title: {ar?: string; en?: string; du?: string}
        priceDelta: number
      }>
    }>
  }
  isOpen: boolean
  onClose: () => void
}

const allergenLabels: Record<string, {en: string; ar: string; du: string}> = {
  gluten: {en: 'Gluten', ar: 'الغلوتين', du: 'Gluten'},
  dairy: {en: 'Dairy', ar: 'منتجات الألبان', du: 'Zuivel'},
  eggs: {en: 'Eggs', ar: 'بيض', du: 'Eieren'},
  fish: {en: 'Fish', ar: 'أسماك', du: 'Vis'},
  shellfish: {en: 'Shellfish', ar: 'المحار', du: 'Schaaldieren'},
  tree_nuts: {en: 'Tree Nuts', ar: 'المكسرات', du: 'Noten'},
  peanuts: {en: 'Peanuts', ar: 'الفول السوداني', du: 'Pinda\'s'},
  soy: {en: 'Soy', ar: 'فول الصويا', du: 'Soja'},
  sesame: {en: 'Sesame', ar: 'السمسم', du: 'Sesam'},
}

export default function MenuItemModal({item, isOpen, onClose}: MenuItemModalProps) {
  const {t, isRTL} = useLanguage()
  const {formatPrice, convertPrice} = useCurrency()
  const [selectedModifiers, setSelectedModifiers] = useState<Record<string, string[]>>({})

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleModifierSelect = (groupId: string, optionId: string, maxSelection: number) => {
    setSelectedModifiers((prev) => {
      const current = prev[groupId] || []
      if (current.includes(optionId)) {
        return {...prev, [groupId]: current.filter((id) => id !== optionId)}
      }
      if (maxSelection > 0 && current.length >= maxSelection) {
        return prev
      }
      return {...prev, [groupId]: [...current, optionId]}
    })
  }

  const calculateTotalPrice = () => {
    let total = item.basePrice
    item.modifierGroups?.forEach((group) => {
      const selected = selectedModifiers[group._id] || []
      selected.forEach((optionId) => {
        const option = group.options?.find((opt) => opt._id === optionId)
        if (option) {
          total += option.priceDelta
        }
      })
    })
    return total
  }

  const imageUrl = item.image ? urlForImage(item.image)?.width(800).height(600).fit('crop').url() : null

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={onClose}
      />

      {/* Bottom Sheet */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-slide-up`}
        style={{direction: isRTL ? 'rtl' : 'ltr'}}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-12 h-1 bg-gray-300 rounded-full" />
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          style={{[isRTL ? 'left' : 'right']: '1rem'}}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image */}
        {imageUrl && (
          <div className="relative w-full h-64 bg-gray-100">
            <Image
              src={imageUrl}
              alt={t(item.title, 'Menu item')}
              fill
              className="object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-2">{t(item.title, 'Menu item')}</h2>
          {item.description && (
            <p className="text-gray-600 mb-4">{t(item.description, '')}</p>
          )}

          {/* Allergens */}
          {item.allergens && item.allergens.length > 0 && (
            <div className="mb-4">
              <p className="text-sm font-medium mb-2">
                {t({en: 'Allergens', ar: 'مسببات الحساسية', du: 'Allergenen'}, 'Allergens')}:
              </p>
              <div className="flex flex-wrap gap-2">
                {item.allergens.map((allergen) => (
                  <span
                    key={allergen}
                    className="px-2 py-1 bg-red-50 text-red-700 rounded text-xs"
                  >
                    {t(allergenLabels[allergen] || {en: allergen}, allergen)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Calories */}
          {item.calories && (
            <p className="text-sm text-gray-500 mb-4">
              {t({en: 'Calories', ar: 'السعرات الحرارية', du: 'Calorieën'}, 'Calories')}: {item.calories}
            </p>
          )}

          {/* Modifier Groups */}
          {item.modifierGroups && item.modifierGroups.length > 0 && (
            <div className="space-y-6 mb-6">
              {item.modifierGroups.map((group) => (
                <div key={group._id}>
                  <h3 className="font-semibold mb-2">
                    {t(group.title, 'Option')}
                    {group.required && (
                      <span className="text-red-500 ml-1">
                        {t({en: '*', ar: '*', du: '*'}, '*')}
                      </span>
                    )}
                    {group.maxSelection > 0 && (
                      <span className="text-sm text-gray-500 ml-2">
                        ({t({en: 'Select up to', ar: 'اختر حتى', du: 'Selecteer maximaal'}, 'Select up to')} {group.maxSelection})
                      </span>
                    )}
                  </h3>
                  <div className="space-y-2">
                    {group.options?.map((option) => {
                      const isSelected = selectedModifiers[group._id]?.includes(option._id) || false
                      return (
                        <label
                          key={option._id}
                          className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                            isSelected ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type={group.maxSelection === 1 ? 'radio' : 'checkbox'}
                              name={group._id}
                              checked={isSelected}
                              onChange={() => handleModifierSelect(group._id, option._id, group.maxSelection)}
                              className="w-4 h-4"
                            />
                            <span>{t(option.title, 'Option')}</span>
                          </div>
                          {option.priceDelta !== 0 && (
                            <span className={`text-sm font-medium ${option.priceDelta > 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {option.priceDelta > 0 ? '+' : ''}
                              {formatPrice(option.priceDelta)}
                            </span>
                          )}
                        </label>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Total Price */}
          <div className="sticky bottom-0 bg-white border-t border-gray-200 -mx-6 px-6 py-4 flex items-center justify-between">
            <span className="text-lg font-semibold">
              {t({en: 'Total', ar: 'الإجمالي', du: 'Totaal'}, 'Total')}:
            </span>
            <span className="text-2xl font-bold" style={{color: 'var(--color-accent)'}}>
              {formatPrice(calculateTotalPrice())}
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </>
  )
}
