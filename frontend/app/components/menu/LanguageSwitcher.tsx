'use client'

import React from 'react'
import {useLanguage} from '@/app/contexts/LanguageContext'
import {SupportedLanguage} from '@/app/lib/utils'

const languageNames: Record<SupportedLanguage, string> = {
  en: 'EN',
  ar: 'العربية',
  du: 'NL',
}

export default function LanguageSwitcher() {
  const {language, setLanguage} = useLanguage()

  return (
    <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
      {(['en', 'ar', 'du'] as SupportedLanguage[]).map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
            language === lang
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          {languageNames[lang]}
        </button>
      ))}
    </div>
  )
}
