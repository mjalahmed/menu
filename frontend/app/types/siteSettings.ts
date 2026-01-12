/**
 * Type definition for SiteSettings query result
 * Based on the siteSettingsQuery in sanity/lib/queries.ts
 */
import type {SanityImageSource} from '@sanity/image-url/lib/types/types'

export interface SiteSettings {
  _id?: string
  name?: string
  logoLight?: SanityImageSource
  logoDark?: SanityImageSource
  favicon?: SanityImageSource
  defaultLanguage?: string
  supportedLanguages?: string[]
  rtlLanguages?: string[]
  defaultCurrency?: string
  supportedCurrencies?: Array<{
    code: string
    symbol?: string
    exchangeRateToBase?: number
  }>
  currencyDisplay?: {
    position?: 'before' | 'after'
    decimals?: number
  }
  theme?: {
    colors?: {
      primary?: string
      secondary?: string
      accent?: string
      background?: string
      surface?: string
      text?: string
      textSecondary?: string
    }
    font?: string
    borderRadius?: string
  }
  seo?: {
    title?: string
    description?: string
    ogImage?: SanityImageSource
  }
  hideBranding?: boolean
}
