// Three.js viewer for the Design Studio. Client only: components/studio/StudioScene.vue
// imports this lazily, so three.js is only downloaded on /design-studio.
//
//   const viewer = await createViewer({ canvas, onPick })
//   viewer.setSelection({ upper: material, lower: material, … })   // material objects
//   viewer.setFocus('benchtop')                                      // outline it, fade the rest (null = show all)
//   viewer.setView('island')                                         // camera preset
//   viewer.dispose()
//
// Renders only while the canvas is on screen. Scene colours come from the CSS tokens.
import { textureCanvas, TEXTURE_METRES } from './textures.js'
import { buildKitchen, SURFACE_IDS } from './kitchen.js'

const VIEWS = {
  overview: { pos: [4.7, 2.3, 6.3], target: [0, 1.0, 0.2] },
  kitchen: { pos: [0.6, 1.6, 3.1], target: [0, 1.3, -1.0] },
  island: { pos: [-2.5, 1.7, 4.4], target: [0, 0.9, 1.0] },
}
export const VIEW_IDS = Object.keys(VIEWS)

// Metres one copy of each texture covers (tile maps are to real scale; others read well larger).
const METRES = { grain: 0.9, veins: 1.2, speckle: 0.6, flat: 1, terrazzo: 0.6, ...TEXTURE_METRES }

export async function createViewer({ canvas, onPick = () => {}, reducedMotion = false }) {
  const [THREE, { OrbitControls }, { RoundedBoxGeometry }, { RoomEnvironment }] = await Promise.all(
    [
      import('three'),
      import('three/addons/controls/OrbitControls.js'),
      import('three/addons/geometries/RoundedBoxGeometry.js'),
      import('three/addons/environments/RoomEnvironment.js'),
    ],
  )

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'default' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.NeutralToneMapping // keeps product colours close to their hex
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  // ── Palette from tokens ─────────────────────────────────────────────
  const css = getComputedStyle(document.documentElement)
  const token = (name) => new THREE.Color(css.getPropertyValue(name).trim() || '#808080')
  const cream = token('--c-cream')
  const creamDeep = token('--c-cream-deep')
  const inkSoft = token('--c-ink-soft')
  const ink = token('--c-ink')
  const accent = token('--c-accent')
  const mix = (a, b, t) => a.clone().lerp(b, t)

  const std = (color, roughness, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness })

  const neutral = {
    wall: std(mix(cream, inkSoft, 0.07), 0.95),
    floor: std(mix(creamDeep, inkSoft, 0.42), 0.7),
    carcass: std(inkSoft, 0.9),
    appliance: std(mix(inkSoft, cream, 0.16), 0.4, 0.6),
    metal: std(mix(creamDeep, inkSoft, 0.3), 0.28, 1),
    glass: std(ink, 0.12, 0.2),
    stool: std(inkSoft, 0.7),
  }
  const surfaceMats = Object.fromEntries(SURFACE_IDS.map((id) => [id, std(cream, 0.6)]))
  const mats = { ...neutral, ...surfaceMats }

  // ── Scene ───────────────────────────────────────────────────────────
  const scene = new THREE.Scene()
  scene.background = mix(cream, creamDeep, 0.5)
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTex
  scene.environmentIntensity = 0.75

  const sun = new THREE.DirectionalLight(0xffffff, 1.5)
  sun.position.set(3.5, 5.5, 4.5)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 16 })
  sun.shadow.bias = -0.0004
  sun.shadow.normalBias = 0.02
  scene.add(sun)

  const kitchen = buildKitchen(THREE, RoundedBoxGeometry, mats)
  scene.add(kitchen.root)

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60)
  const start = VIEWS.overview
  camera.position.set(...start.pos)
  const controls = new OrbitControls(camera, canvas)
  controls.target.set(...start.target)
  controls.enableDamping = !reducedMotion
  controls.dampingFactor = 0.08
  controls.enablePan = false
  controls.enableZoom = false // plain wheel scrolls the page; zoom is Ctrl/⌘ + wheel or the buttons
  canvas.style.touchAction = 'pan-y' // vertical swipes scroll the page, horizontal drags orbit
  controls.minDistance = 2
  controls.maxDistance = 9.5
  controls.minPolarAngle = 0.6
  controls.maxPolarAngle = 1.55
  controls.minAzimuthAngle = -1.15
  controls.maxAzimuthAngle = 1.15
  controls.update()

  // ── Materials ───────────────────────────────────────────────────────
  const textures = new Map()
  function textureFor(kind) {
    if (textures.has(kind)) return textures.get(kind)
    const src = textureCanvas(kind)
    let tex = null
    if (src) {
      tex = new THREE.CanvasTexture(src)
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping
      tex.repeat.set(1 / (METRES[kind] || 1), 1 / (METRES[kind] || 1))
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    }
    textures.set(kind, tex)
    return tex
  }

  function paint(mat, material) {
    const map = textureFor(material.texture)
    if ((mat.map || null) !== map) {
      mat.map = map
      mat.needsUpdate = true
    }
    mat.color.set(material.hex)
    mat.roughness = material.roughness ?? 0.6
    mat.metalness = material.metalness ?? 0
  }

  // ── Handles ─────────────────────────────────────────────────────────
  const handleGroup = new THREE.Group()
  scene.add(handleGroup)
  let handleStyle = null
  const handleGeos = []

  function buildHandles(style) {
    handleGroup.clear()
    handleGeos.splice(0).forEach((g) => g.dispose())
    kitchen.surfaces.handles.length = 0
    kitchen.pickables.splice(
      0,
      kitchen.pickables.length,
      ...kitchen.pickables.filter((m) => m.userData.surface !== 'handles'),
    )
    if (style === 'none') return
    const bar = (len, vertical) => {
      const g = new THREE.BoxGeometry(vertical ? 0.012 : len, vertical ? len : 0.012, 0.014)
      handleGeos.push(g)
      return g
    }
    const knob = new THREE.SphereGeometry(0.018, 16, 12)
    const post = new THREE.CylinderGeometry(0.006, 0.006, 0.02, 8)
    handleGeos.push(knob, post)
    for (const s of kitchen.handleSpots) {
      const g = new THREE.Group()
      g.position.set(s.x, s.y, s.z + s.face * 0.03)
      const meshes = []
      if (style === 'knob') {
        const k = new THREE.Mesh(knob, surfaceMats.handles)
        k.position.z = s.face * 0.012
        const p = new THREE.Mesh(post, surfaceMats.handles)
        p.rotation.x = Math.PI / 2
        meshes.push(k, p)
      } else {
        const len = s.orient === 'v' ? 0.2 : 0.22
        meshes.push(new THREE.Mesh(bar(len, s.orient === 'v'), surfaceMats.handles))
      }
      for (const m of meshes) {
        m.castShadow = true
        m.userData.surface = 'handles'
        g.add(m)
        kitchen.surfaces.handles.push(m)
        kitchen.pickables.push(m)
      }
      handleGroup.add(g)
    }
    handleStyle = style
  }

  // ── Selection outline ───────────────────────────────────────────────
  const outlines = []
  const outlineMat = new THREE.LineBasicMaterial({
    color: accent,
    transparent: true,
    opacity: 0.95,
  })
  function outlineSurface(surface) {
    for (const o of outlines.splice(0)) {
      o.parent?.remove(o)
      o.geometry.dispose()
    }
    for (const mesh of kitchen.surfaces[surface] || []) {
      if (mesh.geometry.type === 'PlaneGeometry') continue
      const line = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 35), outlineMat)
      mesh.add(line)
      outlines.push(line)
    }
    dirty = true
  }

  // ── Focus: outline one surface and fade everything else ─────────────
  // Walls and floor stay put so the room still grounds the picture.
  const FADED = 0.12
  const fadeable = new Map() // material -> surface id it belongs to (null = neutral)
  for (const id of SURFACE_IDS) fadeable.set(surfaceMats[id], id)
  for (const key of ['carcass', 'appliance', 'metal', 'glass', 'stool'])
    fadeable.set(neutral[key], null)
  const targets = new Map([...fadeable.keys()].map((m) => [m, 1]))
  let focus = null

  function setOpacity(mat, value) {
    const wasOpaque = !mat.transparent
    mat.opacity = value
    mat.transparent = value < 1
    mat.depthWrite = value >= 1
    if (wasOpaque !== !mat.transparent) mat.needsUpdate = true
  }

  function setFocus(surface) {
    focus = surface || null
    for (const [mat, id] of fadeable) {
      const keep = !focus || id === focus
      targets.set(mat, keep ? 1 : FADED)
      if (reducedMotion) setOpacity(mat, keep ? 1 : FADED)
    }
    // Faded parts shouldn't cast shadows onto the highlighted ones.
    scene.traverse((o) => {
      if (o.isMesh && targets.has(o.material)) o.castShadow = targets.get(o.material) === 1
    })
    outlineSurface(focus)
    dirty = true
  }

  function fadeStep(dt) {
    let moving = false
    for (const [mat, target] of targets) {
      if (mat.opacity === target) continue
      const next =
        mat.opacity +
        Math.sign(target - mat.opacity) * Math.min(Math.abs(target - mat.opacity), dt / 260)
      setOpacity(mat, Math.abs(next - target) < 0.01 ? target : next)
      moving = true
    }
    return moving
  }

  // ── Public: selection ───────────────────────────────────────────────
  function setSelection(selection) {
    for (const id of SURFACE_IDS) {
      const material = selection[id]
      if (!material) continue
      paint(surfaceMats[id], material)
      if (id === 'handles') {
        const style = material.handleStyle || 'bar'
        if (style !== handleStyle) {
          buildHandles(style)
          scene.traverse((o) => {
            if (o.isMesh && targets.has(o.material)) o.castShadow = targets.get(o.material) === 1
          })
          if (focus) outlineSurface(focus)
        }
      }
    }
    dirty = true
  }

  // ── Camera presets (tweened; instant under reduced motion) ──────────
  let tween = null
  function setView(id) {
    const v = VIEWS[id]
    if (!v) return
    if (reducedMotion) {
      camera.position.set(...v.pos)
      controls.target.set(...v.target)
      controls.update()
      dirty = true
      return
    }
    tween = {
      t0: performance.now(),
      dur: 700,
      fromPos: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toPos: new THREE.Vector3(...v.pos),
      toTarget: new THREE.Vector3(...v.target),
    }
  }

  // ── Keyboard: arrows orbit, +/- zoom (OrbitControls only pans with arrows) ──
  function onKey(e) {
    const offset = camera.position.clone().sub(controls.target)
    const sph = new THREE.Spherical().setFromVector3(offset)
    const step = 0.1
    if (e.key === 'ArrowLeft') sph.theta -= step
    else if (e.key === 'ArrowRight') sph.theta += step
    else if (e.key === 'ArrowUp') sph.phi -= step
    else if (e.key === 'ArrowDown') sph.phi += step
    else if (e.key === '+' || e.key === '=') sph.radius *= 0.9
    else if (e.key === '-' || e.key === '_') sph.radius *= 1.1
    else return
    e.preventDefault()
    offset.setFromSpherical(sph)
    camera.position.copy(controls.target).add(offset)
    controls.update()
    dirty = true
  }
  canvas.addEventListener('keydown', onKey)

  function zoom(factor) {
    const offset = camera.position.clone().sub(controls.target)
    offset.multiplyScalar(factor)
    camera.position.copy(controls.target).add(offset)
    controls.update()
    dirty = true
  }
  const onWheel = (e) => {
    if (!e.ctrlKey && !e.metaKey) return
    e.preventDefault()
    zoom(e.deltaY > 0 ? 1.08 : 0.92)
  }
  canvas.addEventListener('wheel', onWheel, { passive: false })

  // ── Picking ─────────────────────────────────────────────────────────
  const ray = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  function pickAt(clientX, clientY) {
    const r = canvas.getBoundingClientRect()
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(ndc, camera)
    const hit = ray.intersectObjects(kitchen.pickables, false)[0]
    return hit ? hit.object.userData.surface : null
  }
  let down = null
  const onDown = (e) => (down = { x: e.clientX, y: e.clientY, t: performance.now() })
  const onUp = (e) => {
    if (!down) return
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y)
    const quick = performance.now() - down.t < 450
    down = null
    if (moved < 5 && quick) {
      onPick(pickAt(e.clientX, e.clientY)) // null = clicked empty space or a fixture
    }
  }
  let hoverQueued = false
  const onMove = (e) => {
    if (down || hoverQueued) return
    hoverQueued = true
    requestAnimationFrame(() => {
      hoverQueued = false
      canvas.style.cursor = pickAt(e.clientX, e.clientY) ? 'pointer' : 'grab'
    })
  }
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointermove', onMove)

  // ── Sizing and render loop ──────────────────────────────────────────
  let dirty = true
  let raf = 0
  let visible = false
  function resize() {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    dirty = true
  }
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  resize()

  const ease = (t) => 1 - Math.pow(1 - t, 3)
  let lastNow = 0
  function frame(now) {
    raf = requestAnimationFrame(frame)
    const dt = Math.min(now - lastNow, 50)
    lastNow = now
    if (fadeStep(dt)) dirty = true
    if (tween) {
      const k = Math.min(1, (now - tween.t0) / tween.dur)
      const e = ease(k)
      camera.position.lerpVectors(tween.fromPos, tween.toPos, e)
      controls.target.lerpVectors(tween.fromTarget, tween.toTarget, e)
      if (k >= 1) tween = null
      dirty = true
    }
    if (controls.update()) dirty = true
    if (dirty) {
      renderer.render(scene, camera)
      dirty = false
    }
  }
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible && !raf) raf = requestAnimationFrame(frame)
    else if (!visible && raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
  })
  io.observe(canvas)

  function dispose() {
    cancelAnimationFrame(raf)
    raf = 0
    io.disconnect()
    ro.disconnect()
    canvas.removeEventListener('keydown', onKey)
    canvas.removeEventListener('wheel', onWheel)
    canvas.removeEventListener('pointerdown', onDown)
    canvas.removeEventListener('pointerup', onUp)
    canvas.removeEventListener('pointermove', onMove)
    controls.dispose()
    scene.traverse((o) => {
      o.geometry?.dispose()
    })
    for (const m of Object.values(mats)) m.dispose()
    outlineMat.dispose()
    handleGeos.forEach((g) => g.dispose())
    textures.forEach((t) => t?.dispose())
    envTex.dispose()
    pmrem.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
  }

  return { setSelection, setFocus, setView, zoom, dispose }
}
