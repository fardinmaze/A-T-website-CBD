// Procedural surface textures for the Design Studio viewer (client only, imported lazily).
//
// Every texture is a near-white detail map (grain, veins, grout lines…). The material's own
// hex from content/materials.json multiplies it in the shader, so one grain map serves oak,
// blackbutt and spotted gum alike. No image files are downloaded.

const SIZE = 512

function canvas() {
  const c = document.createElement('canvas')
  c.width = c.height = SIZE
  return c
}

// Small seeded PRNG so a texture looks the same on every visit.
function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const grey = (v, a = 1) => `rgb(${v} ${v} ${v} / ${a})`

function fill(ctx, v) {
  ctx.fillStyle = grey(v)
  ctx.fillRect(0, 0, SIZE, SIZE)
}

function grain() {
  const c = canvas()
  const ctx = c.getContext('2d')
  const r = rng(11)
  fill(ctx, 245)
  // Long wavy growth lines running top to bottom.
  for (let i = 0; i < 190; i++) {
    const x0 = r() * SIZE
    const amp = 2 + r() * 10
    const freq = 0.004 + r() * 0.012
    const phase = r() * 6.28
    ctx.strokeStyle = grey(Math.floor(150 + r() * 70), 0.12 + r() * 0.3)
    ctx.lineWidth = 0.5 + r() * 2.2
    ctx.beginPath()
    for (let y = 0; y <= SIZE; y += 8) {
      const x = x0 + Math.sin(y * freq * 6.28 + phase) * amp
      if (y === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  // A few darker cathedral swirls.
  for (let i = 0; i < 5; i++) {
    const cx = r() * SIZE
    const cy = r() * SIZE
    for (let k = 1; k < 6; k++) {
      ctx.strokeStyle = grey(175, 0.08)
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.ellipse(cx, cy, 5 + k * 5, 40 + k * 26, 0, 0, 6.28)
      ctx.stroke()
    }
  }
  return c
}

function veins() {
  const c = canvas()
  const ctx = c.getContext('2d')
  const r = rng(23)
  fill(ctx, 250)
  const stroke = (width, alpha, shade, count) => {
    for (let i = 0; i < count; i++) {
      let x = r() * SIZE
      let y = -10
      ctx.strokeStyle = grey(shade, alpha)
      ctx.lineWidth = width * (0.5 + r())
      ctx.beginPath()
      ctx.moveTo(x, y)
      while (y < SIZE + 10) {
        x += (r() - 0.42) * 38
        y += 14 + r() * 26
        ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
  }
  stroke(9, 0.05, 190, 5) // soft cloud under the veins
  stroke(2.6, 0.22, 150, 5)
  stroke(0.9, 0.5, 105, 7)
  return c
}

function speckle() {
  const c = canvas()
  const ctx = c.getContext('2d')
  const r = rng(37)
  fill(ctx, 246)
  for (let i = 0; i < 5200; i++) {
    const v = Math.floor(r() < 0.5 ? 170 + r() * 50 : 255 - r() * 16)
    ctx.fillStyle = grey(v, 0.45 + r() * 0.5)
    ctx.fillRect(r() * SIZE, r() * SIZE, 1 + r() * 2, 1 + r() * 2)
  }
  return c
}

function flat() {
  const c = canvas()
  const ctx = c.getContext('2d')
  const r = rng(41)
  fill(ctx, 252)
  for (let i = 0; i < 2400; i++) {
    ctx.fillStyle = grey(Math.floor(236 + r() * 19), 0.5)
    ctx.fillRect(r() * SIZE, r() * SIZE, 2, 2)
  }
  return c
}

// Running-bond subway tile. The map covers 2 × 4 tiles (300 mm square at 150 × 75 mm tiles).
function tileSubway() {
  const c = canvas()
  const ctx = c.getContext('2d')
  const r = rng(53)
  const cw = SIZE / 2
  const ch = SIZE / 4
  fill(ctx, 205) // grout
  for (let row = 0; row < 4; row++) {
    const off = row % 2 ? cw / 2 : 0
    for (let col = -1; col < 3; col++) {
      ctx.fillStyle = grey(Math.floor(246 + r() * 9))
      ctx.fillRect(col * cw + off + 3, row * ch + 3, cw - 6, ch - 6)
    }
  }
  return c
}

// Hand-made square tile with uneven tone. 4 × 4 tiles (500 mm square at 125 mm tiles).
function tileZellige() {
  const c = canvas()
  const ctx = c.getContext('2d')
  const r = rng(67)
  const n = 4
  const s = SIZE / n
  fill(ctx, 190)
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      const v = Math.floor(215 + r() * 40)
      ctx.fillStyle = grey(v)
      ctx.fillRect(col * s + 3, row * s + 3, s - 6, s - 6)
      // Uneven glaze pooling toward one corner.
      ctx.fillStyle = grey(v - 30, 0.18)
      ctx.beginPath()
      ctx.ellipse(col * s + s * r(), row * s + s * r(), s * 0.4, s * 0.28, r() * 3, 0, 6.28)
      ctx.fill()
    }
  }
  return c
}

function terrazzo() {
  const c = canvas()
  const ctx = c.getContext('2d')
  const r = rng(79)
  fill(ctx, 244)
  for (let i = 0; i < 360; i++) {
    const x = r() * SIZE
    const y = r() * SIZE
    const size = 3 + r() * 11
    ctx.fillStyle = grey(Math.floor(r() < 0.35 ? 110 + r() * 60 : 190 + r() * 55), 0.9)
    ctx.beginPath()
    const sides = 4 + Math.floor(r() * 3)
    for (let k = 0; k < sides; k++) {
      const a = (k / sides) * 6.28 + r() * 0.6
      const d = size * (0.6 + r() * 0.5)
      ctx[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * d, y + Math.sin(a) * d)
    }
    ctx.closePath()
    ctx.fill()
  }
  return c
}

const BUILDERS = {
  grain,
  veins,
  speckle,
  flat,
  'tile-subway': tileSubway,
  'tile-zellige': tileZellige,
  terrazzo,
}

// How many metres one copy of the map covers, for tile-like textures that must stay to scale.
export const TEXTURE_METRES = { 'tile-subway': 0.3, 'tile-zellige': 0.5 }

const cache = new Map()

/** Source canvas for a texture kind (cached). Returns null for kinds with no map (metal, none). */
export function textureCanvas(kind) {
  if (!BUILDERS[kind]) return null
  if (!cache.has(kind)) cache.set(kind, BUILDERS[kind]())
  return cache.get(kind)
}
