'use client'

import React from 'react'
import Image from 'next/image'
import {urlForImage} from '@/sanity/lib/utils'
import LanguageSwitcher from './LanguageSwitcher'
import CurrencySwitcher from './CurrencySwitcher'
import {useLanguage} from '@/app/contexts/LanguageContext'

interface MenuHeaderProps {
  settings: {
    name?: string
    logoLight?: any
    logoDark?: any
    hideBranding?: boolean
  }
}

export default function MenuHeader({settings}: MenuHeaderProps) {
  const {isRTL} = useLanguage()
  const logo = settings.logoLight || settings.logoDark

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center">
            {logo && (
              <div className="relative h-10 w-auto md:h-12">
                <Image
                  src={urlForImage(logo)?.width(200).height(80).fit('contain').url() || ''}
                  alt={settings.name || 'Logo'}
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
            )}
            {!logo && settings.name && (
              <h1 className="text-xl md:text-2xl font-bold" style={{color: 'var(--color-primary)'}}>
                {settings.name}
              </h1>
            )}
          </div>

          {/* Language & Currency Switchers */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <CurrencySwitcher />
          </div>
        </div>
      </div>

      {/* Powered by branding */}
      {!settings.hideBranding && (
        <div className="text-center py-2 text-xs text-gray-400 border-t border-gray-100">
          <span>Powered by E-Menu Platform</span>
        </div>
      )}
    </header>
  )
}
