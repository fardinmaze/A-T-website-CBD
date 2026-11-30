// Generates neutral SVG placeholder images with correct aspect ratios into
// public/images/placeholder/. Run: node scripts/generate-placeholders.mjs
// Replace these with real photography later (same filenames, or update content/*.json).
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public/images/placeholder')
mkdirSync(out, { recursive: true })

const services = JSON.parse(readFileSync(join(root, 'content/services.json'), 'utf8'))
const projects = JSON.parse(readFileSync(join(root, 'content/projects.json'), 'utf8'))

// Neutral tones drawn from the brand palette (stone / warm surface family).
const tones = ['#E8E2D8', '#EFEBE3', '#E2DCD1', '#F2EFE9', '#DDD6CA', '#ECE7DF']
const line = '#C9C0B2'
const ink = '#8A8174'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

// Simple line drawing of a cabinet run, scaled to the canvas.
function cabinets(w, h, variant) {
  const pad = w * 0.1
  const top = h * 0.16
  const upperH = h * 0.22
  const benchY = h * 0.56
  const lowerH = h * 0.26
  const run = w - pad * 2
  const doors = variant === 'before' ? 4 : 6
  const dw = run / doors
  let s = ''
  for (let i = 0; i < doors; i++) {
    const x = pad + i * dw
    s += `<rect x="${x + 4}" y="${top}" width="${dw - 8}" height="${upperH}" rx="3" fill="none" stroke="${line}" stroke-width="2"/>`
    s += `<rect x="${x + 4}" y="${benchY + 10}" width="${dw - 8}" height="${lowerH}" rx="3" fill="none" stroke="${line}" stroke-width="2"/>`
  }
  s += `<rect x="${pad - 8}" y="${benchY - 6}" width="${run + 16}" height="12" fill="${line}"/>`
  return s
}

function portrait(w, h) {
  const cx = w / 2
  return (
    `<circle cx="${cx}" cy="${h * 0.38}" r="${w * 0.16}" fill="none" stroke="${line}" stroke-width="2"/>` +
    `<path d="M ${w * 0.2} ${h * 0.82} Q ${cx} ${h * 0.5} ${w * 0.8} ${h * 0.82}" fill="none" stroke="${line}" stroke-width="2"/>`
  )
}

function svg({ w, h, label, tone, kind = 'cabinets', variant }) {
  const art = kind === 'portrait' ? portrait(w, h) : cabinets(w, h, variant)
  const fs = Math.round(Math.max(16, w * 0.022))
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
<rect width="${w}" height="${h}" fill="${tone}"/>
${art}
<text x="${w * 0.05}" y="${h - h * 0.06}" font-family="Arial, sans-serif" font-size="${fs}" fill="${ink}">${esc(label)}</text>
</svg>
`
}

const files = []
const add = (name, opts) => files.push([name, svg(opts)])
let t = 0
const tone = () => tones[t++ % tones.length]

add('hero.svg', { w: 1600, h: 900, label: 'Placeholder: hero kitchen photo (16:9)', tone: tones[1] })
add('workshop.svg', { w: 1200, h: 800, label: 'Placeholder: workshop photo (3:2)', tone: tone() })
add('studio-teaser.svg', { w: 1200, h: 900, label: 'Placeholder: Design Studio preview (4:3)', tone: tone() })
add('studio-preview.svg', { w: 1600, h: 1000, label: 'Placeholder: island kitchen template (16:10)', tone: tones[3] })
add('og-default.svg', { w: 1200, h: 630, label: 'A&T Cabinet Makers', tone: tones[0] })

services.forEach((s) =>
  add(`service-${s.slug}.svg`, { w: 1200, h: 900, label: `Placeholder: ${s.title} (4:3)`, tone: tone() }),
)

projects.forEach((p) => {
  p.images.forEach((_, i) =>
    add(`project-${p.slug}-${i + 1}.svg`, {
      w: 1200,
      h: 800,
      label: `Placeholder: ${p.title} photo ${i + 1} (3:2)`,
      tone: tone(),
    }),
  )
  add(`project-${p.slug}-before.svg`, {
    w: 1200,
    h: 800,
    label: `Placeholder: ${p.title}, before`,
    tone: '#D6D2CB',
    variant: 'before',
  })
  add(`project-${p.slug}-after.svg`, {
    w: 1200,
    h: 800,
    label: `Placeholder: ${p.title}, after`,
    tone: '#F2EFE9',
  })
})

for (let i = 1; i <= 3; i++) {
  add(`team-${i}.svg`, { w: 800, h: 1000, label: 'Placeholder: team portrait (4:5)', tone: tone(), kind: 'portrait' })
}

files.forEach(([name, body]) => writeFileSync(join(out, name), body))
console.log(`Wrote ${files.length} placeholders to public/images/placeholder/`)
