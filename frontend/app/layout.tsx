import './globals.css'
import {SpeedInsights} from '@vercel/speed-insights/next'
import {SanityLive} from '@/sanity/lib/live'
import {VisualEditing} from 'next-sanity/visual-editing'
import {Toaster} from 'sonner'
import {handleError} from '@/app/client-utils'
import {draftMode} from 'next/headers'

/**
 * Root layout - provides html/body structure
 * Language-specific layout is in [lang]/layout.tsx
 */
export default async function RootLayout({children}: {children: React.ReactNode}) {
  const {isEnabled: isDraftMode} = await draftMode()

  return (
    <html lang="en" dir="ltr">
      <body>
        <Toaster />
        {isDraftMode && <VisualEditing />}
        <SanityLive onError={handleError} />
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
