import {sanityFetch} from '@/sanity/lib/live'
import {menuCategoriesQuery, menuItemsQuery} from '@/sanity/lib/menuQueries'
import {siteSettingsQuery} from '@/sanity/lib/queries'
import MenuPageClient from '@/app/components/menu/MenuPageClient'
import {notFound} from 'next/navigation'

export const revalidate = 60

interface MenuPageProps {
  params: Promise<{lang: string}>
}

export default async function MenuPage({params}: MenuPageProps) {
  const {lang} = await params

  const {data: settings} = await sanityFetch({
    query: siteSettingsQuery,
    stega: false,
  })

  const {data: categories} = await sanityFetch({
    query: menuCategoriesQuery,
    stega: false,
  })

  const {data: items} = await sanityFetch({
    query: menuItemsQuery,
    stega: false,
  })

  if (!settings) {
    notFound()
  }

  return (
    <MenuPageClient
      settings={settings}
      categories={categories || []}
      items={items || []}
    />
  )
}
