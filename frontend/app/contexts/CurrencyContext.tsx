'use client'

import React, {createContext, useContext, useState} from 'react'
import {formatPrice as formatPriceUtil} from '@/app/lib/utils'

interface Currency {
  code: string
  symbol: string
  exchangeRateToBase: number
}

interface CurrencyDisplay {
  position: 'before' | 'after'
  decimals: number
}

interface CurrencyContextType {
  currency: Currency
  setCurrency: (currency: Currency) => void
  currencyDisplay: CurrencyDisplay
  availableCurrencies: Currency[]
  formatPrice: (basePrice: number) => string
  convertPrice: (basePrice: number) => number
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined)

export function CurrencyProvider({
  children,
  initialCurrency,
  currencyDisplay,
  availableCurrencies,
}: {
  children: React.ReactNode
  initialCurrency: Currency
  currencyDisplay: CurrencyDisplay
  availableCurrencies: Currency[]
}) {
  const [currency, setCurrencyState] = useState<Currency>(initialCurrency)

  const setCurrency = (newCurrency: Currency) => {
    setCurrencyState(newCurrency)
    // Store in localStorage for persistence
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferredCurrency', newCurrency.code)
    }
  }

  const formatPrice = (basePrice: number): string => {
    return formatPriceUtil(basePrice, currency, currencyDisplay)
  }

  const convertPrice = (basePrice: number): number => {
    return basePrice * currency.exchangeRateToBase
  }

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        currencyDisplay,
        availableCurrencies,
        formatPrice,
        convertPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const context = useContext(CurrencyContext)
  if (!context) {
    throw new Error('useCurrency must be used within CurrencyProvider')
  }
  return context
}
