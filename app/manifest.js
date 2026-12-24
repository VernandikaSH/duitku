import { palette } from '@/lib/tokens'

// Disajikan Next.js di /manifest.webmanifest dan otomatis di-link dari <head>.
// Membuat Duitku bisa di-"install" ke layar utama HP (PWA).
export default function manifest() {
  return {
    id: '/',
    name: 'Duitku — Manajemen Keuangan Pribadi',
    short_name: 'Duitku',
    description: 'Catat dan pantau keuangan pribadimu dengan mudah',
    lang: 'id',
    start_url: '/dashboard',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: palette.charcoal,
    theme_color: palette.charcoal,
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
