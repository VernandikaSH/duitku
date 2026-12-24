import { Newsreader, Space_Grotesk } from 'next/font/google'
import './globals.css'
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister'
import { palette } from '@/lib/tokens'

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
})

export const metadata = {
  title: 'Duitku — Manajemen Keuangan Pribadi',
  description: 'Catat dan pantau keuangan pribadimu dengan mudah',
  applicationName: 'Duitku',
  // Saat di-"Add to Home Screen" di iPhone: buka fullscreen dengan nama & ikon ini
  appleWebApp: { capable: true, title: 'Duitku', statusBarStyle: 'black' },
  icons: { apple: '/icons/apple-touch-icon.png' },
}

export const viewport = {
  themeColor: palette.charcoal,
}

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${newsreader.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-charcoal text-parchment antialiased font-sans">
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  )
}
