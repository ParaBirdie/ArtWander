import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import '@/styles/globals.css'
import { TabBar } from '@/components/layout/tab-bar'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ArtWander',
  description: '发现最适合你的艺术馆',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'ArtWander',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-stone-100 font-sans antialiased">
        <div className="app-container">
          <main className="page-content scroll-smooth hide-scrollbar">
            {children}
          </main>
          <TabBar />
        </div>
      </body>
    </html>
  )
}
