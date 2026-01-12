'use client'

import React, {useState} from 'react'
import {useCurrency} from '@/app/contexts/CurrencyContext'

export default function CurrencySwitcher() {
  const {currency, setCurrency, availableCurrencies} = useCurrency()
  const [isOpen, setIsOpen] = useState(false)

  if (!availableCurrencies || availableCurrencies.length <= 1) return null

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
      >
        <span>{currency.symbol}</span>
        <span className="text-xs">{currency.code}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-200 z-20">
            {availableCurrencies.map((curr) => (
              <button
                key={curr.code}
                onClick={() => {
                  setCurrency(curr)
                  setIsOpen(false)
                }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg ${
                  currency.code === curr.code ? 'bg-gray-50 font-medium' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{curr.code}</span>
                  <span className="text-gray-600">{curr.symbol}</span>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
