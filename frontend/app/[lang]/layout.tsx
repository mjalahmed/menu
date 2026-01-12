import {notFound, redirect} from 'next/navigation'
import type {Metadata} from 'next'
import {sanityFetch} from '@/sanity/lib/live'
import {siteSettingsQuery} from '@/sanity/lib/queries'
import {LanguageProvider} from '@/app/contexts/LanguageContext'
import {CurrencyProvider} from '@/app/contexts/CurrencyContext'
import {SupportedLanguage, detectLanguage, isValidLanguage} from '@/app/lib/utils'
import {urlForImage, resolveOpenGraphImage} from '@/sanity/lib/utils'
import HtmlAttributesUpdater from '@/app/components/HtmlAttributesUpdater'
import type {SiteSettings} from '@/app/types/siteSettings'

export const dynamicParams = false
export const revalidate = 60 // Revalidate every minute

interface LangLayoutProps {
  children: React.ReactNode
  params: Promise<{lang: string}>
}

export async function generateMetadata({params}: LangLayoutProps): Promise<Metadata> {
  const {lang} = await params
  const {data: settings} = await sanityFetch({
    query: siteSettingsQuery,
    stega: false,
  })

  if (!settings) {
    return {}
  }

  const typedSettings = settings as SiteSettings

  const detectedLanguage = detectLanguage(
    lang,
    (typedSettings.supportedLanguages || ['en']) as SupportedLanguage[],
    (typedSettings.defaultLanguage || 'en') as SupportedLanguage,
  )

  const seo = typedSettings.seo || {}
  const title = seo.title || typedSettings.name || 'E-Menu'
  const description = seo.description || ''
  const ogImage = resolveOpenGraphImage(seo.ogImage || typedSettings.logoLight)

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: ogImage ? [ogImage] : [],
      locale: detectedLanguage,
      type: 'website',
    },
  }
}

export async function generateStaticParams() {
  // This will be populated from siteSettings at build time
  // For now, return common languages
  return [{lang: 'en'}, {lang: 'ar'}, {lang: 'du'}]
}

export default async function LangLayout({children, params}: LangLayoutProps) {
  const {lang} = await params

  if (!isValidLanguage(lang)) {
    notFound()
  }

  const {data: settings} = await sanityFetch({
    query: siteSettingsQuery,
    stega: false,
  })

  if (!settings) {
    // Redirect to setup if no settings exist
    redirect('/setup')
  }

  const typedSettings = settings as SiteSettings

  const supportedLanguages = (typedSettings.supportedLanguages || ['en']) as SupportedLanguage[]
  const defaultLanguage = (typedSettings.defaultLanguage || 'en') as SupportedLanguage
  const detectedLanguage = detectLanguage(lang, supportedLanguages, defaultLanguage)

  // Redirect if language is not supported
  if (!supportedLanguages.includes(detectedLanguage)) {
    redirect(`/${defaultLanguage}`)
  }

  const defaultCurrency = typedSettings.defaultCurrency || 'USD'
  const rawSupportedCurrencies = typedSettings.supportedCurrencies || []
  // Ensure all currencies match the Currency type (required fields)
  const supportedCurrencies = rawSupportedCurrencies
    .filter((c): c is {code: string; symbol: string; exchangeRateToBase: number} => 
      !!c.code && !!c.symbol && typeof c.exchangeRateToBase === 'number'
    )
    .map((c) => ({
      code: c.code,
      symbol: c.symbol,
      exchangeRateToBase: c.exchangeRateToBase,
    }))
  
  const defaultCurrencyObj = supportedCurrencies.find((c) => c.code === defaultCurrency) || {
    code: defaultCurrency,
    symbol: '$',
    exchangeRateToBase: 1,
  }

  const rawCurrencyDisplay = typedSettings.currencyDisplay
  const currencyDisplay = {
    position: (rawCurrencyDisplay?.position || 'before') as 'before' | 'after',
    decimals: rawCurrencyDisplay?.decimals ?? 2,
  }

  const theme = typedSettings.theme || {}
  const colors = theme.colors || {}

  return (
    <>
      {/* Update html attributes via client component */}
      <HtmlAttributesUpdater lang={detectedLanguage} isRTL={detectedLanguage === 'ar'} />
      
      {/* Apply theme as style tag */}
      <style dangerouslySetInnerHTML={{
        __html: `
          :root {
            --color-primary: ${colors.primary || '#000000'};
            --color-secondary: ${colors.secondary || '#666666'};
            --color-accent: ${colors.accent || '#ff6b35'};
            --color-background: ${colors.background || '#ffffff'};
            --color-surface: ${colors.surface || '#f5f5f5'};
            --color-text: ${colors.text || '#000000'};
            --color-text-secondary: ${colors.textSecondary || '#666666'};
            --font-family: ${theme.font || 'system-ui, -apple-system, sans-serif'};
            --border-radius: ${theme.borderRadius || '8px'};
          }
          body {
            font-family: var(--font-family);
            background-color: var(--color-background);
            color: var(--color-text);
          }
        `
      }} />
      
      {/* Favicon */}
      {typedSettings.favicon && (
        <link
          rel="icon"
          href={urlForImage(typedSettings.favicon)?.width(32).height(32).url() || ''}
        />
      )}
      
      <LanguageProvider
        initialLanguage={detectedLanguage}
        supportedLanguages={supportedLanguages}
      >
        <CurrencyProvider
          initialCurrency={defaultCurrencyObj}
          currencyDisplay={currencyDisplay}
          availableCurrencies={supportedCurrencies}
        >
          {children}
        </CurrencyProvider>
      </LanguageProvider>
    </>
  )
}
