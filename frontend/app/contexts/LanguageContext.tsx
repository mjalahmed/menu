'use client'

import React, {createContext, useContext, useState, useEffect} from 'react'
import {SupportedLanguage, getLocalizedText, isRTL as checkRTL} from '@/app/lib/utils'

interface LanguageContextType {
  language: SupportedLanguage
  setLanguage: (lang: SupportedLanguage) => void
  isRTL: boolean
  t: (localized: {ar?: string; en?: string; du?: string} | undefined, fallback?: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({
  children,
  initialLanguage,
  supportedLanguages,
}: {
  children: React.ReactNode
  initialLanguage: SupportedLanguage
  supportedLanguages: SupportedLanguage[]
}) {
  const [language, setLanguageState] = useState<SupportedLanguage>(initialLanguage)

  const setLanguage = (lang: SupportedLanguage) => {
    if (supportedLanguages.includes(lang)) {
      setLanguageState(lang)
      // Update URL without reload
      const path = window.location.pathname
      const pathParts = path.split('/').filter(Boolean)
      if (pathParts[0] && ['ar', 'en', 'du'].includes(pathParts[0])) {
        // Replace language in path
        pathParts[0] = lang
        window.history.replaceState({}, '', `/${pathParts.join('/')}`)
      } else {
        // Add language to path
        window.history.replaceState({}, '', `/${lang}${path}`)
      }
      // Update HTML lang attribute
      document.documentElement.lang = lang
      document.documentElement.dir = checkRTL(lang) ? 'rtl' : 'ltr'
    }
  }

  useEffect(() => {
    // Set initial HTML attributes
    document.documentElement.lang = language
    document.documentElement.dir = checkRTL(language) ? 'rtl' : 'ltr'
  }, [language])

  const t = (localized: {ar?: string; en?: string; du?: string} | undefined, fallback?: string) =>
    getLocalizedText(localized, language, fallback)

  const isRTL = checkRTL(language)

  return (
    <LanguageContext.Provider value={{language, setLanguage, isRTL, t}}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
