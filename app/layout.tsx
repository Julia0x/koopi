import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import './koopi.css'

const title = 'Koopi | Your own online store in Sri Lanka'
const description = 'Turn your Instagram or Facebook business into a storefront with one shareable link. Explore Koopi plans and preview setting up your shop in Sri Lanka.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', siteName: 'Koopi', locale: 'en_LK' },
  icons: { icon: '/koopi-icon.svg' },
}

export const viewport: Viewport = { themeColor: '#161411', colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-LK" className={`${GeistSans.variable} ${GeistMono.variable} bg-background`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
