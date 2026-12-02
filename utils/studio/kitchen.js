// Procedural island kitchen for the Design Studio viewer. Units are metres.
//
// Layout: a run of base and wall cabinets along the back wall (sink left of centre, cooktop
// and rangehood right of it, fridge at the end) and a freestanding island with stools.
//
// `buildKitchen` returns the scene graph plus:
//   surfaces[id]  meshes that take the material chosen for that surface
//   handleSpots   where handles go: { x, y, z, orient: 'v' | 'h', face: 1 | -1 }
// The caller owns the materials (so they can be swapped without rebuilding the geometry) and
// the neutral palette in `mats` (read from the CSS tokens, so no colours are hard-coded here).

export const SURFACE_IDS = ['upper', 'lower', 'island', 'benchtop', 'splashback', 'handles']

const RUN_X0 = -2.25 // left end of the cabinet run
const RUN_W = 4.5
const WALL_Z = -1.2
const WALL_H = 2.7
const PLINTH = 0.1
const TOP_Y = 0.91 // benchtop surface height
const TOP_T = 0.04
const GAP = 0.004

export function buildKitchen(THREE, RoundedBoxGeometry, mats) {
  const root = new THREE.Group()
  const surfaces = Object.fromEntries(SURFACE_IDS.map((id) => [id, []]))
  const handleSpots = []
  const pickables = []

  // UVs in physical metres, so textures keep their real scale on every size of panel.
  // Faces facing up/down swap axes, so timber grain runs along the length of a benchtop.
  function metreUVs(geometry, jitter) {
    const pos = geometry.attributes.position
    const nor = geometry.attributes.normal
    const uv = geometry.attributes.uv
    for (let i = 0; i < pos.count; i++) {
      const ax = Math.abs(nor.getX(i))
      const ay = Math.abs(nor.getY(i))
      const az = Math.abs(nor.getZ(i))
      let u
      let v
      if (ay >= ax && ay >= az) {
        u = pos.getZ(i)
        v = pos.getX(i)
      } else if (ax >= az) {
        u = pos.getZ(i)
        v = pos.getY(i)
      } else {
        u = pos.getX(i)
        v = pos.getY(i)
      }
      uv.setXY(i, u + jitter, v + jitter * 0.37)
    }
    uv.needsUpdate = true
  }

  let seed = 1
  const jitter = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 3

  function add(geometry, material, x, y, z, { surface = null, parent = root, cast = true } = {}) {
    if (geometry.attributes.uv) metreUVs(geometry, jitter())
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.set(x, y, z)
    mesh.castShadow = cast
    mesh.receiveShadow = true
    parent.add(mesh)
    if (surface) {
      mesh.userData.surface = surface
      surfaces[surface].push(mesh)
      pickables.push(mesh)
    }
    return mesh
  }

  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d)
  const front = (w, h, d = 0.02) => new RoundedBoxGeometry(w, h, d, 2, 0.004)

  // ── Room ────────────────────────────────────────────────────────────
  const floor = add(new THREE.PlaneGeometry(9, 7), mats.floor, 0, 0, 0.5, { cast: false })
  floor.rotation.x = -Math.PI / 2
  add(new THREE.PlaneGeometry(6.8, WALL_H), mats.wall, 0, WALL_H / 2, WALL_Z, { cast: false })
  const side = add(new THREE.PlaneGeometry(5.6, WALL_H), mats.wall, -3.4, WALL_H / 2, 1.6, {
    cast: false,
  })
  side.rotation.y = Math.PI / 2

  // ── Base cabinets ───────────────────────────────────────────────────
  // door = one door, double = pair, drawers = bank of three (under the cooktop).
  const lowerPlan = [
    ['door', 0.6],
    ['door', 0.6],
    ['double', 0.9], // sink
    ['drawers', 0.9], // cooktop
    ['door', 0.6],
    ['double', 0.9],
  ]
  const lowerDepth = 0.58
  add(box(RUN_W, TOP_Y - TOP_T - PLINTH, lowerDepth), mats.carcass, 0, 0.5, WALL_Z + lowerDepth / 2)
  add(box(RUN_W - 0.1, PLINTH, lowerDepth - 0.06), mats.carcass, 0, PLINTH / 2, WALL_Z + 0.32)
  const lowerFrontZ = WALL_Z + lowerDepth + 0.01
  const doorH = TOP_Y - TOP_T - PLINTH - 0.02 // 0.74

  function frontsRun(plan, x0, z, faceDir, surface, y0, h, handleY) {
    let x = x0
    for (const [kind, w] of plan) {
      const cx = x + w / 2
      if (kind === 'door') {
        const fw = w - GAP
        add(front(fw, h), mats[surface], cx, y0 + h / 2, z, { surface })
        const hx = cx + (fw / 2 - 0.05) * (faceDir > 0 ? -1 : 1)
        handleSpots.push({ x: hx, y: handleY, z, orient: 'v', face: faceDir })
      } else if (kind === 'double') {
        const fw = w / 2 - GAP
        for (const sgn of [-1, 1]) {
          const fx = cx + sgn * (w / 4)
          add(front(fw, h), mats[surface], fx, y0 + h / 2, z, { surface })
          handleSpots.push({
            x: fx - sgn * (fw / 2 - 0.05),
            y: handleY,
            z,
            orient: 'v',
            face: faceDir,
          })
        }
      } else {
        const dh = (h - GAP * 2) / 3
        for (let i = 0; i < 3; i++) {
          const fy = y0 + dh / 2 + i * (dh + GAP)
          add(front(w - GAP, dh), mats[surface], cx, fy, z, { surface })
          handleSpots.push({ x: cx, y: fy + dh / 2 - 0.05, z, orient: 'h', face: faceDir })
        }
      }
      x += w
    }
  }
  frontsRun(
    lowerPlan,
    RUN_X0,
    lowerFrontZ - 0.01,
    1,
    'lower',
    PLINTH + 0.01,
    doorH,
    PLINTH + doorH - 0.16,
  )

  // Benchtop along the run.
  add(box(RUN_W, TOP_T, 0.64), mats.benchtop, 0, TOP_Y - TOP_T / 2, WALL_Z + 0.32, {
    surface: 'benchtop',
  })

  // Splashback on the wall between benchtop and wall cabinets.
  const SB_BOTTOM = TOP_Y
  const SB_TOP = 1.5
  add(
    new THREE.PlaneGeometry(RUN_W, SB_TOP - SB_BOTTOM),
    mats.splashback,
    0,
    (SB_BOTTOM + SB_TOP) / 2,
    WALL_Z + 0.004,
    { surface: 'splashback', cast: false },
  )

  // ── Wall cabinets ───────────────────────────────────────────────────
  const upperDepth = 0.33
  const upperH = 0.72
  const upperY0 = SB_TOP
  const hoodX = RUN_X0 + 0.6 + 0.6 + 0.9 + 0.45 // centred over the cooktop
  const leftW = hoodX - 0.45 - RUN_X0
  const rightW = RUN_X0 + RUN_W - (hoodX + 0.45)
  const leftN = 3
  const rightN = 2
  add(
    box(leftW, upperH, upperDepth),
    mats.carcass,
    RUN_X0 + leftW / 2,
    upperY0 + upperH / 2,
    WALL_Z + upperDepth / 2,
  )
  add(
    box(rightW, upperH, upperDepth),
    mats.carcass,
    hoodX + 0.45 + rightW / 2,
    upperY0 + upperH / 2,
    WALL_Z + upperDepth / 2,
  )
  const upperFrontZ = WALL_Z + upperDepth + 0.01
  frontsRun(
    Array(leftN).fill(['door', leftW / leftN]),
    RUN_X0,
    upperFrontZ,
    1,
    'upper',
    upperY0 + 0.005,
    upperH - 0.01,
    upperY0 + 0.17,
  )
  frontsRun(
    Array(rightN).fill(['door', rightW / rightN]),
    hoodX + 0.45,
    upperFrontZ,
    1,
    'upper',
    upperY0 + 0.005,
    upperH - 0.01,
    upperY0 + 0.17,
  )

  // Rangehood: canopy plus chimney to the ceiling.
  add(box(0.9, 0.09, 0.52), mats.appliance, hoodX, SB_TOP - 0.04, WALL_Z + 0.26)
  add(box(0.34, WALL_H - SB_TOP, 0.28), mats.appliance, hoodX, (SB_TOP + WALL_H) / 2, WALL_Z + 0.14)

  // ── Sink and cooktop ────────────────────────────────────────────────
  const sinkX = RUN_X0 + 0.6 + 0.6 + 0.45
  add(box(0.64, 0.012, 0.4), mats.appliance, sinkX, TOP_Y + 0.006, WALL_Z + 0.34)
  add(
    new THREE.CylinderGeometry(0.012, 0.012, 0.26, 12),
    mats.metal,
    sinkX,
    TOP_Y + 0.13,
    WALL_Z + 0.12,
  )
  add(box(0.012, 0.012, 0.16), mats.metal, sinkX, TOP_Y + 0.255, WALL_Z + 0.2)
  add(box(0.6, 0.008, 0.5), mats.glass, hoodX, TOP_Y + 0.004, WALL_Z + 0.34)
  for (const [dx, dz, r] of [
    [-0.14, -0.1, 0.07],
    [0.14, -0.1, 0.06],
    [-0.14, 0.11, 0.06],
    [0.14, 0.11, 0.08],
  ]) {
    add(
      new THREE.CylinderGeometry(r, r, 0.004, 24),
      mats.appliance,
      hoodX + dx,
      TOP_Y + 0.01,
      WALL_Z + 0.34 + dz,
      { cast: false },
    )
  }

  // ── Fridge ──────────────────────────────────────────────────────────
  const fridgeX = RUN_X0 + RUN_W + 0.47
  add(box(0.88, 1.82, 0.7), mats.appliance, fridgeX, 0.91, WALL_Z + 0.35)
  add(box(0.006, 1.7, 0.01), mats.carcass, fridgeX, 0.95, WALL_Z + 0.705, { cast: false })
  add(box(0.02, 0.5, 0.03), mats.metal, fridgeX - 0.06, 1.25, WALL_Z + 0.72)
  add(box(0.02, 0.5, 0.03), mats.metal, fridgeX + 0.06, 1.25, WALL_Z + 0.72)

  // ── Island ──────────────────────────────────────────────────────────
  const IZ = 0.95
  const IW = 2.4
  const ID = 0.9
  const bodyH = TOP_Y - TOP_T - PLINTH
  add(box(IW - 0.04, bodyH, ID - 0.04), mats.carcass, 0, PLINTH + bodyH / 2, IZ)
  add(box(IW - 0.14, PLINTH, ID - 0.14), mats.carcass, 0, PLINTH / 2, IZ)
  const islandPlan = [
    ['door', 0.6],
    ['drawers', 0.6],
    ['drawers', 0.6],
    ['door', 0.6],
  ]
  // Kitchen side (faces the wall run) and stool side.
  frontsRun(
    islandPlan,
    -IW / 2,
    IZ - ID / 2 + 0.01,
    -1,
    'island',
    PLINTH + 0.01,
    doorH,
    PLINTH + doorH - 0.16,
  )
  frontsRun(
    islandPlan,
    -IW / 2,
    IZ + ID / 2 - 0.01,
    1,
    'island',
    PLINTH + 0.01,
    doorH,
    PLINTH + doorH - 0.16,
  )
  // Island top overhangs on the stool side.
  add(box(IW + 0.1, TOP_T, ID + 0.3), mats.benchtop, 0, TOP_Y - TOP_T / 2, IZ + 0.15, {
    surface: 'benchtop',
  })

  // ── Stools ──────────────────────────────────────────────────────────
  for (const sx of [-0.7, 0, 0.7]) {
    const stool = new THREE.Group()
    stool.position.set(sx, 0, IZ + 0.78)
    root.add(stool)
    add(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 28), mats.stool, 0, 0.66, 0, { parent: stool })
    for (const [lx, lz] of [
      [-0.11, -0.11],
      [0.11, -0.11],
      [-0.11, 0.11],
      [0.11, 0.11],
    ]) {
      add(new THREE.CylinderGeometry(0.014, 0.014, 0.64, 8), mats.stool, lx, 0.32, lz, {
        parent: stool,
      })
    }
    add(new THREE.TorusGeometry(0.12, 0.008, 6, 24), mats.stool, 0, 0.24, 0, {
      parent: stool,
    }).rotation.x = Math.PI / 2
  }

  return { root, surfaces, handleSpots, pickables }
}
