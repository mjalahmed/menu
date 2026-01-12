import {redirect} from 'next/navigation'
import {sanityFetch} from '@/sanity/lib/live'
import {siteSettingsQuery} from '@/sanity/lib/queries'
import {SupportedLanguage} from '@/app/lib/utils'
import type {SiteSettings} from '@/app/types/siteSettings'

/**
 * Root page - redirects to default language
 */
export default async function RootPage() {
  const {data: settings} = await sanityFetch({
    query: siteSettingsQuery,
    stega: false,
  })

  const typedSettings = (settings as unknown as SiteSettings) || {}
  const defaultLanguage = (typedSettings.defaultLanguage || 'en') as SupportedLanguage
  redirect(`/${defaultLanguage}`)
}
