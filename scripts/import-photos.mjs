// Copies the client's photos (downloaded from the existing atcabinetmakers.com.au site) into
// public/images/photos/ with descriptive names, auto-rotated, max 2000 px, re-encoded as JPEG q82.
// Also builds a 1200x630 Open Graph image from the hero photo.
//
// Usage: node scripts/import-photos.mjs <folder-with-original-downloads>
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const src = process.argv[2]
if (!src) throw new Error('Pass the folder containing the original downloads')
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public/images/photos')
mkdirSync(out, { recursive: true })

// original file name -> new name (without extension)
const map = {
  '20250904_101532-scaled.jpg': 'kitchen-white-timber-pendants',
  '20250528_100116-scaled.jpg': 'kitchen-marble-waterfall-island',
  'Ruiz_063.jpg': 'kitchen-concrete-floor-island',
  'Ruiz_057.jpg': 'kitchen-concrete-floor-dining',
  '20241121_093827-scaled.jpg': 'kitchen-charcoal-shaker-island',
  '20150217_DSC4214-940919c9.jpg': 'kitchen-classic-white-display',
  '40976399-e7e9dy.jpg': 'kitchen-queenslander-grey-island',
  '85Agnew_-82.jpg': 'kitchen-white-linear-pendant',
  'Sphinx-2.jpg': 'kitchen-black-white-island',
  '721803963_1591663275834431_6356539936961724238_n.jpg': 'kitchen-detail-stone-timber',
  '3-A-T-Cabinets-kitchen-1.jpg': 'kitchen-timber-black-island',
  '20250520_103418-scaled.jpg': 'bathroom-arched-mirrors-timber-vanity',
  'Flanagan2.jpg': 'bathroom-curved-vanity-brass',
  '10-A-T-Cabinets-bathroom.jpg': 'bathroom-floating-timber-vanity',
  '20150217_DSC4154.jpg': 'bathroom-black-shaker-vanity',
  '6.jpg': 'bathroom-double-vessel-basins',
  'IMG_7778-002.jpg': 'bathroom-corner-vanity-round-mirrors',
  '20181213_113238.jpg': 'laundry-timber-tall-cabinets',
  'IMG_20170825_122920.jpg': 'laundry-subway-tile-timber',
  '20160812_RRP7163.jpg': 'laundry-galley-long-bench',
  'IMG_0015-1.jpg': 'laundry-stacked-machines-bathroom',
  'FOSTER2.jpg': 'custom-walk-in-robe',
  'Thorsby-Study.jpg': 'custom-home-study-l-shaped',
  'IMG_7025.jpg': 'custom-entertainment-unit-fireplace',
  'IMG_8098.jpg': 'custom-built-in-wall-unit',
  'pro-I3ovtnRs-scaled.jpeg': 'custom-floating-tv-unit',
  'IMG_4786.jpg': 'custom-home-office-desk',
  'Outdoor-area-5-Large.jpg': 'outdoor-covered-patio-kitchen',
  '489092494_1224225359244893_4779324551371521703_n.jpg': 'outdoor-timber-look-bbq',
  'IMG_0169.jpg': 'outdoor-deck-bbq-dining',
  '20180907_092316.jpg': 'outdoor-concrete-look-bbq',
}

for (const [from, to] of Object.entries(map)) {
  const info = await sharp(join(src, from))
    .rotate()
    .resize(2000, 2000, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, progressive: true, mozjpeg: true })
    .toFile(join(out, `${to}.jpg`))
  console.log(`${to}.jpg ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`)
}

await sharp(join(src, '20250904_101532-scaled.jpg'))
  .rotate()
  .resize(1200, 630, { fit: 'cover' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(join(root, 'public/images/og-default.jpg'))
console.log('og-default.jpg 1200x630')
