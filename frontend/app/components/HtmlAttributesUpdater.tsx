'use client'

import {useEffect} from 'react'

interface HtmlAttributesUpdaterProps {
  lang: string
  isRTL: boolean
}

export default function HtmlAttributesUpdater({lang, isRTL}: HtmlAttributesUpdaterProps) {
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
  }, [lang, isRTL])

  return null
}
