/**
 * Utility functions for the e-menu platform
 */

export type SupportedLanguage = 'ar' | 'en' | 'du'

/**
 * Get localized text from a localized object
 */
export function getLocalizedText(
  localized: {ar?: string; en?: string; du?: string} | undefined,
  lang: SupportedLanguage,
  fallback?: string,
): string {
  if (!localized) return fallback || ''
  return localized[lang] || localized.en || localized.ar || localized.du || fallback || ''
}

/**
 * Detect if a language is RTL
 */
export function isRTL(lang: SupportedLanguage): boolean {
  return lang === 'ar'
}

/**
 * Format price with currency
 */
export function formatPrice(
  price: number,
  currency: {
    code: string
    symbol: string
    exchangeRateToBase: number
  },
  display: {
    position: 'before' | 'after'
    decimals: number
  },
): string {
  const convertedPrice = price * currency.exchangeRateToBase
  const formattedPrice = convertedPrice.toFixed(display.decimals)
  
  if (display.position === 'before') {
    return `${currency.symbol}${formattedPrice}`
  } else {
    return `${formattedPrice}${currency.symbol}`
  }
}

/**
 * Get language from URL or browser, with fallback
 */
export function detectLanguage(
  urlLang: string | null | undefined,
  supportedLanguages: SupportedLanguage[],
  defaultLanguage: SupportedLanguage,
): SupportedLanguage {
  if (urlLang && supportedLanguages.includes(urlLang as SupportedLanguage)) {
    return urlLang as SupportedLanguage
  }
  return defaultLanguage
}

/**
 * Validate language code
 */
export function isValidLanguage(lang: string | null | undefined): lang is SupportedLanguage {
  return lang === 'ar' || lang === 'en' || lang === 'du'
}
