// 3D Shadow Fight Arena - Environment, Lighting & Atmospheric Particles
// Built for Three.js

class ShadowArena {
  constructor(scene) {
    this.scene = scene
    this.lanternLights = []
    this.time = 0
    this.floatingParticles = null
    this.runesMesh = null

    this.initEnvironment()
  }

  initEnvironment() {
    // 1. Atmospheric Fog
    this.scene.fog = new THREE.FogExp2(0x07060f, 0.022)

    // 2. Lighting Setup
    // Ambient Light (subtle dark blue mystical glow)
    this.ambientLight = new THREE.AmbientLight(0x1e1b4b, 1.2)
    this.scene.add(this.ambientLight)

    // Directional Celestial Light (Moonlight / Sun from upper-front-left)
    this.dirLight = new THREE.DirectionalLight(0xdbeafe, 1.8)
    this.dirLight.position.set(-8, 18, 12)
    this.dirLight.castShadow = true
    this.dirLight.shadow.mapSize.width = 2048
    this.dirLight.shadow.mapSize.height = 2048
    this.dirLight.shadow.camera.near = 1
    this.dirLight.shadow.camera.far = 45
    this.dirLight.shadow.camera.left = -22
    this.dirLight.shadow.camera.right = 22
    this.dirLight.shadow.camera.top = 18
    this.dirLight.shadow.camera.bottom = -4
    this.dirLight.shadow.bias = -0.0005
    this.scene.add(this.dirLight)

    // Secondary fill light (rim/backlight to enhance fighter silhouettes)
    this.rimLight = new THREE.DirectionalLight(0x7c3aed, 0.9)
    this.rimLight.position.set(10, 10, -15)
    this.scene.add(this.rimLight)

    // 3. Sky Dome / Celestial Backdrop
    this.createSkyBackdrop()

    // 4. Ground Arena Platform
    this.createArenaPlatform()

    // 5. Architectural Scenery (Pillars, Torii/Gates, Lanterns)
    this.createArchitecture()

    // 6. Atmospheric Floating Particles (Embers & Spiritual Motes)
    this.createAtmosphericParticles()
  }

  createSkyBackdrop() {
    // Large celestial sphere with gradient background shader or material
    const skyGeo = new THREE.SphereGeometry(65, 32, 24)
    // Invert geometry so inside faces inward
    skyGeo.scale(-1, 1, 1)

    // Procedural sky canvas texture with deep twilight/night gradient
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')
    const grad = ctx.createLinearGradient(0, 0, 0, 512)
    grad.addColorStop(0, '#030206')
    grad.addColorStop(0.35, '#0c0a1f')
    grad.addColorStop(0.7, '#1e1b4b')
    grad.addColorStop(0.9, '#31103f')
    grad.addColorStop(1, '#110c1f')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 512, 512)

    // Distant stars
    ctx.fillStyle = '#ffffff'
    for (let i = 0; i < 180; i++) {
      const sx = Math.random() * 512
      const sy = Math.random() * 320
      const sr = Math.random() * 1.5 + 0.5
      ctx.globalAlpha = Math.random() * 0.8 + 0.2
      ctx.beginPath()
      ctx.arc(sx, sy, sr, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.globalAlpha = 1.0

    const skyTex = new THREE.CanvasTexture(canvas)
    const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, depthWrite: false })
    const sky = new THREE.Mesh(skyGeo, skyMat)
    sky.rotation.y = Math.PI / 4
    this.scene.add(sky)

    // Celestial Moon / Spiritual Astral Orb
    const moonGeo = new THREE.CircleGeometry(4.2, 32)
    const moonMat = new THREE.MeshBasicMaterial({
      color: 0xfff7ed,
      side: THREE.DoubleSide
    })
    const moon = new THREE.Mesh(moonGeo, moonMat)
    moon.position.set(-14, 18, -35)
    this.scene.add(moon)

    // Moon Glow Aura Ring
    const haloGeo = new THREE.RingGeometry(4.2, 8.5, 32)
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide
    })
    const halo = new THREE.Mesh(haloGeo, haloMat)
    halo.position.set(-14, 18, -35.1)
    this.scene.add(halo)

    // Distant Mountain Silhouettes (2 layers for parallax depth)
    this.createMountainSilhouettes(-28, 0x05040a, 0.95)
    this.createMountainSilhouettes(-18, 0x0a0817, 0.85)
  }

  createMountainSilhouettes(zDepth, color, scaleY) {
    const shape = new THREE.Shape()
    shape.moveTo(-60, -5)
    // Mountain peaks
    const peaks = [
      [-50, 4], [-40, 9], [-32, 6], [-22, 14], [-12, 8],
      [-2, 16], [8, 7], [18, 12], [28, 5], [40, 11], [50, 4], [60, -5]
    ]
    for (let pt of peaks) {
      shape.lineTo(pt[0], pt[1] * scaleY)
    }
    shape.lineTo(60, -5)
    shape.closePath()

    const geo = new THREE.ShapeGeometry(shape)
    const mat = new THREE.MeshBasicMaterial({ color: color, side: THREE.DoubleSide })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(0, 0, zDepth)
    this.scene.add(mesh)
  }

  createArenaPlatform() {
    // Procedural Dark Stone Floor Texture
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#111019'
    ctx.fillRect(0, 0, 512, 512)

    // Stone tile grid lines
    ctx.strokeStyle = '#1e1b2e'
    ctx.lineWidth = 4
    const tileSize = 64
    for (let x = 0; x <= 512; x += tileSize) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, 512)
      ctx.stroke()
    }
    for (let y = 0; y <= 512; y += tileSize) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(512, y)
      ctx.stroke()
    }

    // Subtle stone texture noise & edge scratches
    for (let i = 0; i < 2000; i++) {
      const px = Math.random() * 512
      const py = Math.random() * 512
      const brightness = Math.floor(Math.random() * 25 + 18)
      ctx.fillStyle = `rgba(${brightness}, ${brightness + 4}, ${brightness + 12}, 0.35)`
      ctx.fillRect(px, py, Math.random() * 3 + 1, Math.random() * 3 + 1)
    }

    const floorTex = new THREE.CanvasTexture(canvas)
    floorTex.wrapS = THREE.RepeatWrapping
    floorTex.wrapT = THREE.RepeatWrapping
    floorTex.repeat.set(12, 4)

    // Main Fighting Arena Stage: 38 units wide, 14 units deep
    const stageGeo = new THREE.BoxGeometry(42, 2, 16)
    const stageMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.35,
      metalness: 0.25,
      color: 0x9ca3af
    })
    const stage = new THREE.Mesh(stageGeo, stageMat)
    stage.position.set(0, -1, 0)
    stage.receiveShadow = true
    this.scene.add(stage)

    // Golden / Mystical Trim borders
    const trimGeo = new THREE.BoxGeometry(42.4, 0.3, 0.4)
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.3,
      metalness: 0.8,
      emissive: 0x78350f,
      emissiveIntensity: 0.4
    })
    const frontTrim = new THREE.Mesh(trimGeo, trimMat)
    frontTrim.position.set(0, 0.05, 8)
    frontTrim.receiveShadow = true
    this.scene.add(frontTrim)

    const backTrim = new THREE.Mesh(trimGeo, trimMat)
    backTrim.position.set(0, 0.05, -8)
    backTrim.receiveShadow = true
    this.scene.add(backTrim)

    // Center Arena Mystic Astral Runes (Surya Mandala)
    const runesCanvas = document.createElement('canvas')
    runesCanvas.width = 512
    runesCanvas.height = 512
    const rctx = runesCanvas.getContext('2d')
    rctx.clearRect(0, 0, 512, 512)

    rctx.strokeStyle = '#f59e0b'
    rctx.lineWidth = 6
    rctx.beginPath()
    rctx.arc(256, 256, 220, 0, Math.PI * 2)
    rctx.stroke()

    rctx.lineWidth = 3
    rctx.beginPath()
    rctx.arc(256, 256, 175, 0, Math.PI * 2)
    rctx.stroke()

    rctx.beginPath()
    rctx.arc(256, 256, 120, 0, Math.PI * 2)
    rctx.stroke()

    // 8-pointed astral sun rays
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4
      const x1 = 256 + Math.cos(angle) * 70
      const y1 = 256 + Math.sin(angle) * 70
      const x2 = 256 + Math.cos(angle) * 220
      const y2 = 256 + Math.sin(angle) * 220
      rctx.beginPath()
      rctx.moveTo(x1, y1)
      rctx.lineTo(x2, y2)
      rctx.stroke()
    }

    const runesTex = new THREE.CanvasTexture(runesCanvas)
    const runesGeo = new THREE.PlaneGeometry(12, 12)
    this.runesMat = new THREE.MeshBasicMaterial({
      map: runesTex,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
    this.runesMesh = new THREE.Mesh(runesGeo, this.runesMat)
    this.runesMesh.rotation.x = -Math.PI / 2
    this.runesMesh.position.set(0, 0.02, 0)
    this.scene.add(this.runesMesh)
  }

  createArchitecture() {
    // Ancient Temple Pillars along the back of the arena
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x1f2937,
      roughness: 0.6,
      metalness: 0.2
    })
    const pillarCapMat = new THREE.MeshStandardMaterial({
      color: 0xb45309,
      roughness: 0.4,
      metalness: 0.6
    })

    const pillarXPositions = [-18, -12, -6, 6, 12, 18]
    pillarXPositions.forEach((px) => {
      // Pillar Column
      const colGeo = new THREE.CylinderGeometry(0.55, 0.65, 9, 16)
      const col = new THREE.Mesh(colGeo, pillarMat)
      col.position.set(px, 4.5, -6.5)
      col.castShadow = true
      col.receiveShadow = true
      this.scene.add(col)

      // Base & Cap
      const capGeo = new THREE.BoxGeometry(1.6, 0.5, 1.6)
      const cap = new THREE.Mesh(capGeo, pillarCapMat)
      cap.position.set(px, 9, -6.5)
      cap.castShadow = true
      this.scene.add(cap)

      const base = new THREE.Mesh(capGeo, pillarCapMat)
      base.position.set(px, 0.25, -6.5)
      base.receiveShadow = true
      this.scene.add(base)
    })

    // Torii / Temple Entrance Arch in the background center
    this.createTempleGate()

    // 4 Glowing Stone Lanterns (Toro) with dynamic flickering point lights
    this.createStoneLantern(-14, 0, 5, 0xf59e0b)
    this.createStoneLantern(-14, 0, -5, 0xf59e0b)
    this.createStoneLantern(14, 0, 5, 0xf59e0b)
    this.createStoneLantern(14, 0, -5, 0xf59e0b)
  }

  createTempleGate() {
    const gateGroup = new THREE.Group()
    const redMat = new THREE.MeshStandardMaterial({
      color: 0x7f1d1d,
      roughness: 0.4,
      metalness: 0.2
    })
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.3,
      metalness: 0.7
    })

    // Left & Right Grand Pillars
    const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.8, 12, 16), redMat)
    p1.position.set(-6, 6, 0)
    p1.castShadow = true
    gateGroup.add(p1)

    const p2 = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.8, 12, 16), redMat)
    p2.position.set(6, 6, 0)
    p2.castShadow = true
    gateGroup.add(p2)

    // Top Arch Beams
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(16, 0.9, 1.4), redMat)
    b1.position.set(0, 11, 0)
    b1.castShadow = true
    gateGroup.add(b1)

    // Curved Upper Roof
    const b2 = new THREE.Mesh(new THREE.BoxGeometry(18.5, 0.8, 1.8), goldMat)
    b2.position.set(0, 12.2, 0)
    b2.castShadow = true
    gateGroup.add(b2)

    gateGroup.position.set(0, 0, -10)
    this.scene.add(gateGroup)
  }

  createStoneLantern(x, y, z, flameColor) {
    const lanternGroup = new THREE.Group()
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x374151,
      roughness: 0.7,
      metalness: 0.1
    })

    // Pedestal
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.7, 1.4, 8), stoneMat)
    base.position.y = 0.7
    base.castShadow = true
    lanternGroup.add(base)

    // Light chamber
    const chamber = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), stoneMat)
    chamber.position.y = 1.85
    chamber.castShadow = true
    lanternGroup.add(chamber)

    // Roof
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.65, 4), stoneMat)
    roof.position.y = 2.6
    roof.rotation.y = Math.PI / 4
    roof.castShadow = true
    lanternGroup.add(roof)

    // Glowing Inner Flame Sphere
    const flameMat = new THREE.MeshStandardMaterial({
      color: 0xffedd5,
      emissive: flameColor,
      emissiveIntensity: 1.0,
      roughness: 0.2
    })
    const flameMesh = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), flameMat)
    flameMesh.position.y = 1.85
    lanternGroup.add(flameMesh)

    // Dynamic Point Light
    const light = new THREE.PointLight(flameColor, 1.6, 12, 1.5)
    light.position.y = 1.85
    light.castShadow = false // keep shadow budget optimal for performance
    lanternGroup.add(light)

    this.lanternLights.push({
      light: light,
      flame: flameMesh,
      baseIntensity: 1.6
    })

    lanternGroup.position.set(x, y, z)
    this.scene.add(lanternGroup)
  }

  createAtmosphericParticles() {
    // 160 drifting spiritual embers and firefly motes
    const count = 160
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const scales = new Float32Array(count)

    const c1 = new THREE.Color(0xf59e0b) // golden Surya ember
    const c2 = new THREE.Color(0xa855f7) // violet shadow mote

    for (let i = 0; i < count; i++) {
      // Spread across arena bounds
      positions[i * 3 + 0] = (Math.random() - 0.5) * 44
      positions[i * 3 + 1] = Math.random() * 12 + 0.5
      positions[i * 3 + 2] = (Math.random() - 0.5) * 18

      // Mix colors
      const chosenColor = Math.random() > 0.4 ? c1 : c2
      colors[i * 3 + 0] = chosenColor.r
      colors[i * 3 + 1] = chosenColor.g
      colors[i * 3 + 2] = chosenColor.b

      scales[i] = Math.random() * 0.4 + 0.15
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    // Particle sprite canvas
    const pCanvas = document.createElement('canvas')
    pCanvas.width = 64
    pCanvas.height = 64
    const pctx = pCanvas.getContext('2d')
    const grad = pctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    grad.addColorStop(0, 'rgba(255, 255, 255, 1.0)')
    grad.addColorStop(0.3, 'rgba(254, 240, 138, 0.8)')
    grad.addColorStop(0.7, 'rgba(245, 158, 11, 0.3)')
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
    pctx.fillStyle = grad
    pctx.fillRect(0, 0, 64, 64)

    const pTex = new THREE.CanvasTexture(pCanvas)
    const pMat = new THREE.PointsMaterial({
      size: 0.6,
      map: pTex,
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })

    this.floatingParticles = new THREE.Points(geo, pMat)
    this.scene.add(this.floatingParticles)
  }

  update(deltaTime) {
    this.time += deltaTime

    // 1. Lantern flicker
    for (let i = 0; i < this.lanternLights.length; i++) {
      const item = this.lanternLights[i]
      const flicker = Math.sin(this.time * 8 + i * 2.3) * 0.15 + Math.cos(this.time * 14 + i) * 0.1
      item.light.intensity = item.baseIntensity + flicker
    }

    // 2. Pulse Surya runes
    if (this.runesMat) {
      this.runesMat.opacity = 0.35 + Math.sin(this.time * 2.2) * 0.12
    }
    if (this.runesMesh) {
      this.runesMesh.rotation.z = this.time * 0.05
    }

    // 3. Float atmospheric particles
    if (this.floatingParticles) {
      const pos = this.floatingParticles.geometry.attributes.position.array
      for (let i = 0; i < pos.length; i += 3) {
        // Upward gentle swirl
        pos[i + 1] += deltaTime * 0.5
        pos[i + 0] += Math.sin(this.time + i) * deltaTime * 0.3
        pos[i + 2] += Math.cos(this.time * 0.8 + i) * deltaTime * 0.2

        // Reset if too high
        if (pos[i + 1] > 14) {
          pos[i + 1] = 0.5
          pos[i + 0] = (Math.random() - 0.5) * 44
          pos[i + 2] = (Math.random() - 0.5) * 18
        }
      }
      this.floatingParticles.geometry.attributes.position.needsUpdate = true
    }
  }

  // Update atmosphere theme when facing different Asur Bosses
  setBossTheme(bossData) {
    if (!bossData) return
    // Adapt rim light & fog to boss aura
    const auraHex = bossData.auraHex || 0x7c3aed
    this.rimLight.color.setHex(auraHex)
  }
}

window.ShadowArena = ShadowArena
