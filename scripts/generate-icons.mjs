// Membuat ikon PWA (public/icons/*) dari satu SVG: huruf "D" serif italic brass
// di atas charcoal, sesuai Logo. Jalankan ulang kalau desain ikon berubah:
//   node scripts/generate-icons.mjs
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { palette } = require('../lib/tokens.js')

const OUT = fileURLToPath(new URL('../public/icons/', import.meta.url))
mkdirSync(OUT, { recursive: true })

// scale < 1 mengecilkan huruf agar tetap di dalam "safe zone" ikon maskable (80% tengah)
function svg({ scale = 1, rounded = false }) {
  const size = 512
  const fontSize = 400 * scale
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${rounded ? 112 : 0}" fill="${palette.charcoal}"/>
  <text x="50%" y="50%" dy="0.35em" text-anchor="middle"
    font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="500"
    font-size="${fontSize}" fill="${palette.brass.soft}">D</text>
</svg>`
}

const icons = [
  { file: 'icon-192.png', size: 192, opts: { rounded: true } },
  { file: 'icon-512.png', size: 512, opts: { rounded: true } },
  { file: 'icon-maskable-512.png', size: 512, opts: { scale: 0.7 } },
  // iOS memotong sudut sendiri, jadi apple-touch-icon harus kotak penuh
  { file: 'apple-touch-icon.png', size: 180, opts: {} },
]

for (const { file, size, opts } of icons) {
  await sharp(Buffer.from(svg(opts))).resize(size, size).png().toFile(OUT + file)
  console.log('✓', file)
}
