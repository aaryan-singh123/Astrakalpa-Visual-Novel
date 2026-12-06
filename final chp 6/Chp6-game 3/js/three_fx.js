// 3D Visual Effects Engine for Three.js Shadow Fight
// Weapon Trails, 3D Bouncing Hit Sparks, Shockwaves, Water Splashes, Wind Vortices, Earth Debris, Fire Bursts & Dynamic Lighting

class ThreeCombatFX {
  constructor(scene) {
    this.scene = scene
    this.particles = []
    this.shockwaves = []
    this.floatingTexts = []
    this.maxParticles = 400

    // Reusable geometries & materials for performance
    this.sparkGeo = new THREE.SphereGeometry(0.032, 6, 6)
    this.waterDropGeo = new THREE.SphereGeometry(0.05, 6, 6)
    this.leafGeo = new THREE.BoxGeometry(0.12, 0.02, 0.06)
    this.windSliceGeo = new THREE.TorusGeometry(0.45, 0.03, 6, 20, Math.PI * 0.7)
    this.waterRippleGeo = new THREE.RingGeometry(0.18, 0.32, 20)
    this.waterRippleGeo.rotateX(-Math.PI / 2) // flat on floor

    // Helper to generate razor tapered crescent blade geometry
    const createCrescentGeo = (innerR, outerR, startAngle, sweepAngle, segments = 36) => {
      const geo = new THREE.BufferGeometry()
      const positions = []
      const uvs = []
      const indices = []

      for (let i = 0; i <= segments; i++) {
        const t = i / segments
        const angle = startAngle + t * sweepAngle
        const taper = Math.sin(t * Math.PI)
        const rIn = innerR + (outerR - innerR) * (1 - taper) * 0.4
        const rOut = innerR + (outerR - innerR) * (0.25 + taper * 0.75)

        const cos = Math.cos(angle)
        const sin = Math.sin(angle)

        positions.push(cos * rIn, sin * rIn, 0)
        positions.push(cos * rOut, sin * rOut, 0)

        uvs.push(0, t)
        uvs.push(1, t)
      }

      for (let i = 0; i < segments; i++) {
        const idx = i * 2
        indices.push(idx, idx + 1, idx + 2)
        indices.push(idx + 1, idx + 3, idx + 2)
      }

      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
      geo.setIndex(indices)
      geo.computeVertexNormals()
      return geo
    }

    // Refined Balanced Slash Arc & Blade Trail Geometries
    this.slashArcs = []
    this.bladeSparks = []
    this.slashGeo = createCrescentGeo(0.38, 0.88, -Math.PI * 0.40, Math.PI * 0.80, 26)
    this.slashCoreGeo = createCrescentGeo(0.48, 0.80, -Math.PI * 0.36, Math.PI * 0.72, 26)
    this.finisherSlashGeo = createCrescentGeo(0.45, 1.18, -Math.PI * 0.48, Math.PI * 0.98, 30)
    this.finisherCoreGeo = createCrescentGeo(0.58, 1.08, -Math.PI * 0.44, Math.PI * 0.90, 30)
    this.kickGeo = createCrescentGeo(0.28, 0.62, -Math.PI * 0.28, Math.PI * 0.58, 20)

    // Flash light for massive impacts
    this.flashLight = new THREE.PointLight(0xffffff, 0, 18, 2)
    this.flashLight.position.set(0, 3, 2)
    this.scene.add(this.flashLight)
    this.flashIntensity = 0
  }

  // 1. Spawns crisp, subtle 3D hit sparks on weapon impact
  spawnHitSparks(position, colorHex = 0xfbbf24, count = 10) {
    const col = new THREE.Color(colorHex)

    for (let i = 0; i < count; i++) {
      if (this.particles.length >= this.maxParticles) {
        const oldP = this.particles.shift()
        this.scene.remove(oldP.mesh)
        if (oldP.mesh.material) oldP.mesh.material.dispose()
      }

      const mat = new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending
      })
      const mesh = new THREE.Mesh(this.sparkGeo, mat)
      mesh.position.copy(position)
      mesh.position.x += (Math.random() - 0.5) * 0.25
      mesh.position.y += (Math.random() - 0.5) * 0.25

      const speed = Math.random() * 6 + 3
      const angle = Math.random() * Math.PI * 2
      const elevation = (Math.random() - 0.2) * Math.PI

      const velocity = new THREE.Vector3(
        Math.cos(angle) * Math.cos(elevation) * speed,
        Math.sin(elevation) * speed + 1.5,
        Math.sin(angle) * Math.cos(elevation) * speed * 0.4
      )

      this.scene.add(mesh)
      this.particles.push({
        mesh,
        velocity,
        gravity: -16,
        life: 0.18 + Math.random() * 0.12,
        maxLife: 0.18 + Math.random() * 0.12,
        bounce: 0,
        type: 'spark'
      })
    }
  }

  // 2. High-Impact Water Splash Burst (for Jal Astra)
  spawnWaterSplash(position, count = 22) {
    const waterColors = [0x38bdf8, 0x0284c7, 0x0ea5e9, 0xffffff]

    for (let i = 0; i < count; i++) {
      if (this.particles.length >= this.maxParticles) {
        const oldP = this.particles.shift()
        this.scene.remove(oldP.mesh)
        if (oldP.mesh.material) oldP.mesh.material.dispose()
      }

      const col = waterColors[Math.floor(Math.random() * waterColors.length)]
      const mat = new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending
      })
      const isBig = i < 8
      const geo = isBig ? new THREE.SphereGeometry(0.14, 6, 6) : this.waterDropGeo
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.copy(position)
      mesh.position.x += (Math.random() - 0.5) * 0.6
      mesh.position.y += (Math.random() - 0.5) * 0.6

      const speed = Math.random() * 8 + 4.5
      const angle = Math.random() * Math.PI * 2
      const elevation = Math.random() * Math.PI * 0.45 + 0.2

      const velocity = new THREE.Vector3(
        Math.cos(angle) * speed,
        Math.sin(elevation) * speed + 3.5,
        Math.sin(angle) * speed * 0.4
      )

      this.scene.add(mesh)
      this.particles.push({
        mesh,
        velocity,
        gravity: -16,
        life: 0.65 + Math.random() * 0.25,
        maxLife: 0.65 + Math.random() * 0.25,
        bounce: 0.2,
        type: 'water'
      })
    }

    // Expanding flat water ripple on floor
    this.spawnWaterFloorRipple(position, 0x38bdf8, 3.2, 0.45)
    this.triggerHitFlash(position, 0x38bdf8, 3.5)
  }

  // Clean flat floor water ripple
  spawnWaterFloorRipple(position, colorHex = 0x38bdf8, maxRadius = 2.4, duration = 0.4) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex),
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
    const mesh = new THREE.Mesh(this.waterRippleGeo, mat)
    mesh.position.set(position.x, 0.04, position.z)
    mesh.scale.set(0.2, 0.2, 0.2)
    this.scene.add(mesh)

    this.shockwaves.push({
      mesh,
      maxRadius,
      duration,
      elapsed: 0
    })
  }

  // 3. Swirling Wind Vortex & Air Debris (for Vayu Astra)
  spawnWindBurst(position, count = 26) {
    const windColors = [0xf8fafc, 0xa5f3fc, 0x06b6d4, 0xe2e8f0]
    const leafColors = [0x22c55e, 0x15803d, 0x4ade80]

    for (let i = 0; i < count; i++) {
      if (this.particles.length >= this.maxParticles) {
        const oldP = this.particles.shift()
        this.scene.remove(oldP.mesh)
        if (oldP.mesh.material) oldP.mesh.material.dispose()
      }

      const isLeaf = i < 10 // flying green leaves in cyclone
      const mat = new THREE.MeshBasicMaterial({
        color: isLeaf ? leafColors[Math.floor(Math.random() * leafColors.length)] : windColors[Math.floor(Math.random() * windColors.length)],
        transparent: true,
        opacity: isLeaf ? 0.95 : 0.88,
        blending: isLeaf ? THREE.NormalBlending : THREE.AdditiveBlending,
        side: THREE.DoubleSide
      })
      const mesh = new THREE.Mesh(isLeaf ? this.leafGeo : this.sparkGeo, mat)
      mesh.position.copy(position)
      mesh.position.x += (Math.random() - 0.5) * 0.8
      mesh.position.y += (Math.random() - 0.5) * 0.8

      const speed = Math.random() * 8 + 5
      const angle = Math.random() * Math.PI * 2

      const velocity = new THREE.Vector3(
        Math.cos(angle) * speed,
        Math.random() * 6 + 4.5,
        Math.sin(angle) * speed * 0.4
      )

      this.scene.add(mesh)
      this.particles.push({
        mesh,
        velocity,
        rotSpeed: (Math.random() - 0.5) * 22,
        gravity: isLeaf ? -2.5 : -5,
        life: 0.6 + Math.random() * 0.35,
        maxLife: 0.6 + Math.random() * 0.35,
        bounce: 0,
        type: isLeaf ? 'leaf' : 'wind'
      })
    }
    this.triggerHitFlash(position, 0x06b6d4, 3.0)
  }

  // 4. Expanding 3D Shockwave Ring (kept subtle and strictly on ground)
  spawnShockwave(position, colorHex = 0xfef08a, maxRadius = 3.5, duration = 0.35) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex),
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
    const mesh = new THREE.Mesh(this.waterRippleGeo, mat)
    mesh.position.set(position.x, 0.05, position.z)
    mesh.scale.set(0.1, 0.1, 0.1)
    this.scene.add(mesh)

    this.shockwaves.push({
      mesh,
      maxRadius,
      duration,
      elapsed: 0
    })
  }

  // 5. Footstep / Landing / Dash Dust Puff
  spawnDustPuff(position, count = 8) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0x475569,
        transparent: true,
        opacity: 0.45,
        depthWrite: false
      })
      const mesh = new THREE.Mesh(this.sparkGeo, mat)
      mesh.scale.setScalar(Math.random() * 1.6 + 1.0)
      mesh.position.copy(position)
      mesh.position.y = 0.12
      mesh.position.x += (Math.random() - 0.5) * 0.6
      mesh.position.z += (Math.random() - 0.5) * 0.6

      this.scene.add(mesh)
      this.particles.push({
        mesh,
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 2.2,
          Math.random() * 1.6 + 0.5,
          (Math.random() - 0.5) * 2.2
        ),
        gravity: 0,
        life: 0.45,
        maxLife: 0.45,
        bounce: 0,
        type: 'dust'
      })
    }
  }

  // 6. Earth Spikes & Debris Crumble (for Kaaldhar Dharti Astra)
  spawnEarthDebris(position, count = 16) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: Math.random() > 0.5 ? 0x78716c : 0x57534e,
        roughness: 0.9
      })
      const sz = Math.random() * 0.25 + 0.12
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(sz, sz, sz), mat)
      mesh.position.copy(position)
      mesh.position.x += (Math.random() - 0.5) * 0.8
      mesh.position.y += Math.random() * 0.5

      const speed = Math.random() * 5 + 3
      const angle = Math.random() * Math.PI * 2
      const velocity = new THREE.Vector3(
        Math.cos(angle) * speed,
        Math.random() * 6 + 4,
        Math.sin(angle) * speed * 0.3
      )

      this.scene.add(mesh)
      this.particles.push({
        mesh,
        velocity,
        gravity: -24,
        life: 0.8 + Math.random() * 0.4,
        maxLife: 0.8 + Math.random() * 0.4,
        bounce: 0.35,
        type: 'earth'
      })
    }
    this.spawnShockwave(position, 0xd97706, 4.5, 0.4)
  }

  // 7. Fire Sparks & Scorching Flame Burst (for Kaaldhar Agni Astra)
  spawnFireBurst(position, count = 30) {
    const fireCols = [0xef4444, 0xf97316, 0xfbbf24, 0xffffff]
    for (let i = 0; i < count; i++) {
      const col = fireCols[Math.floor(Math.random() * fireCols.length)]
      const mat = new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending
      })
      const mesh = new THREE.Mesh(this.sparkGeo, mat)
      mesh.position.copy(position)
      mesh.position.x += (Math.random() - 0.5) * 0.6
      mesh.position.y += (Math.random() - 0.5) * 0.6

      const speed = Math.random() * 8 + 4
      const angle = Math.random() * Math.PI * 2
      const velocity = new THREE.Vector3(
        Math.cos(angle) * speed,
        Math.random() * 7 + 3,
        Math.sin(angle) * speed * 0.4
      )

      this.scene.add(mesh)
      this.particles.push({
        mesh,
        velocity,
        gravity: -10,
        life: 0.6 + Math.random() * 0.4,
        maxLife: 0.6 + Math.random() * 0.4,
        bounce: 0.2,
        type: 'fire'
      })
    }
    this.spawnShockwave(position, 0xf97316, 4.8, 0.4)
    this.triggerHitFlash(position, 0xf97316, 3.5)
  }

  // 8. Lightning Arcs & Electric Sparks (for Kaaldhar Aakash Astra)
  spawnLightningBurst(position, count = 28) {
    const lightCols = [0xa855f7, 0x38bdf8, 0xfef08a, 0xffffff]
    for (let i = 0; i < count; i++) {
      const col = lightCols[Math.floor(Math.random() * lightCols.length)]
      const mat = new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 1.0,
        blending: THREE.AdditiveBlending
      })
      const mesh = new THREE.Mesh(this.sparkGeo, mat)
      mesh.position.copy(position)
      mesh.position.x += (Math.random() - 0.5) * 0.5
      mesh.position.y += (Math.random() - 0.5) * 0.5

      const speed = Math.random() * 12 + 6
      const angle = Math.random() * Math.PI * 2
      const velocity = new THREE.Vector3(
        Math.cos(angle) * speed,
        (Math.random() - 0.5) * speed,
        Math.sin(angle) * speed * 0.4
      )

      this.scene.add(mesh)
      this.particles.push({
        mesh,
        velocity,
        gravity: -4,
        life: 0.4 + Math.random() * 0.3,
        maxLife: 0.4 + Math.random() * 0.3,
        bounce: 0,
        type: 'lightning'
      })
    }
    this.spawnShockwave(position, 0x38bdf8, 5.0, 0.35)
    this.triggerHitFlash(position, 0x38bdf8, 4.0)
  }

  // 9. Floating Combat Damage Text in 2D UI Overlay
  spawnDamageText(position, damage, type = 'normal', camera = null) {
    const container = document.getElementById('gameWrapper')
    if (!container) return

    const el = document.createElement('div')
    el.className = 'damage-pop'
    let text = `${Math.round(damage)}`
    let color = '#fef08a'
    let scale = '1'

    if (type === 'critical') {
      text = `CRIT! ${Math.round(damage)}`
      color = '#ef4444'
      scale = '1.3'
    } else if (type === 'blocked') {
      text = `BLOCKED ${Math.round(damage)}`
      color = '#94a3b8'
      scale = '0.85'
    } else if (type === 'water') {
      text = `🌊 ${Math.round(damage)}`
      color = '#38bdf8'
      scale = '1.15'
    } else if (type === 'wind') {
      text = `🌪️ ${Math.round(damage)}`
      color = '#67e8f9'
      scale = '1.15'
    } else if (type === 'earth') {
      text = `🪨 ${Math.round(damage)}`
      color = '#fbbf24'
      scale = '1.2'
    } else if (type === 'fire') {
      text = `🔥 ${Math.round(damage)}`
      color = '#f97316'
      scale = '1.2'
    } else if (type === 'sky') {
      text = `⚡ ${Math.round(damage)}`
      color = '#c084fc'
      scale = '1.25'
    }

    el.style.position = 'absolute'
    el.style.color = color
    el.style.fontSize = '13px'
    el.style.fontWeight = '900'
    el.style.letterSpacing = '1px'
    el.style.textShadow = '0 0 6px rgba(0,0,0,0.9), 2px 2px 0 #000'
    el.style.pointerEvents = 'none'
    el.style.zIndex = '40'
    el.style.transition = 'all 0.65s cubic-bezier(0.16, 1, 0.3, 1)'
    el.innerText = text

    // Project 3D coordinate to 2D screen coordinate if camera provided
    let leftPct = 50
    let topPct = 40
    if (camera) {
      const v = position.clone().project(camera)
      leftPct = (v.x * 0.5 + 0.5) * 100
      topPct = (-(v.y * 0.5) + 0.5) * 100
    }

    el.style.left = `${leftPct}%`
    el.style.top = `${topPct}%`
    el.style.transform = `translate(-50%, -50%) scale(${scale})`
    el.style.opacity = '1'

    container.appendChild(el)

    requestAnimationFrame(() => {
      el.style.transform = `translate(-50%, -120%) scale(${parseFloat(scale) * 1.1})`
      el.style.opacity = '0'
    })

    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el)
    }, 700)
  }

  // 10. Attack Callout Banner floating above Aariv in 3D-space (disabled for clean view)
  spawnAttackCallout(position, text, color = '#38bdf8', icon = '⚔️', camera = null) {
    return
  }

  // 11. Refined Balanced Blade Slash Arc in 3D (Crisp, visible, perfectly proportioned)
  spawnSlashArc(origin, direction = 1, comboStep = 1, colorHex = 0x38bdf8) {
    const isFinisher = comboStep === 3
    const group = new THREE.Group()

    // A. Outer luminous blade slash crescent
    const outerMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: isFinisher ? 0.95 : 0.88,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
    const outerMesh = new THREE.Mesh(isFinisher ? this.finisherSlashGeo : this.slashGeo, outerMat)
    group.add(outerMesh)

    // B. Inner white razor sharp core
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
    const coreMesh = new THREE.Mesh(isFinisher ? this.finisherCoreGeo : this.slashCoreGeo, coreMat)
    coreMesh.position.z = 0.015
    group.add(coreMesh)

    // Positioned along the swing trajectory
    const forwardOffset = direction * (isFinisher ? 0.92 : 0.78)
    group.position.set(origin.x + forwardOffset, origin.y + (isFinisher ? 1.30 : 1.25), origin.z)

    if (direction < 0) {
      group.rotation.y = Math.PI
    }

    if (comboStep === 1) {
      group.rotation.z = direction > 0 ? -0.40 : 0.40
      group.rotation.x = 0.24
    } else if (comboStep === 2) {
      group.rotation.z = direction > 0 ? 0.45 : -0.45
      group.rotation.x = -0.28
    } else {
      group.rotation.z = direction > 0 ? -0.1 : 0.1
      group.rotation.x = 0.30
    }

    this.scene.add(group)

    // Clean directional blade sparks
    const sparkCount = isFinisher ? 5 : 3
    for (let s = 0; s < sparkCount; s++) {
      const angle = (Math.random() - 0.5) * 0.9
      const spd = 4.2 + Math.random() * 4.5
      const pMat = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.4 ? colorHex : 0xffffff,
        transparent: true,
        opacity: 0.90,
        blending: THREE.AdditiveBlending
      })
      const spk = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.11), pMat)
      spk.position.set(group.position.x + (Math.random() - 0.5) * 0.2, group.position.y + (Math.random() - 0.5) * 0.2, group.position.z)
      spk.rotation.z = angle
      spk.userData = {
        vx: direction * Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        life: 0.13 + Math.random() * 0.05
      }
      this.scene.add(spk)
      this.bladeSparks.push(spk)
    }

    this.slashArcs.push({
      mesh: group,
      outerMat,
      coreMat,
      duration: isFinisher ? 0.17 : 0.13,
      elapsed: 0,
      direction,
      growthRate: isFinisher ? 0.85 : 0.55
    })
  }

  // 12. Heavy Kick Shock Arc in 3D
  spawnKickArc(origin, direction = 1) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })

    const mesh = new THREE.Mesh(this.kickGeo, mat)
    mesh.position.set(origin.x + direction * 0.72, origin.y + 0.55, origin.z)

    if (direction < 0) {
      mesh.rotation.y = Math.PI
    }
    mesh.rotation.z = direction > 0 ? -0.15 : 0.15

    this.scene.add(mesh)
    this.slashArcs.push({
      mesh,
      outerMat: mat,
      coreMat: null,
      duration: 0.14,
      elapsed: 0,
      direction,
      growthRate: 0.55
    })
  }

  // 13. Water Astra Charging Particle (disabled for clean visuals)
  spawnWaterGatherParticle(position) {
    return
  }

  // 14. Wind Astra Charging Particle (disabled for clean visuals)
  spawnWindGatherParticle(position) {
    return
  }

  // 15. In-Flight Water Projectile Wake Trail
  spawnWaterTrailParticle(position) {
    if (this.particles.length >= this.maxParticles) {
      const oldP = this.particles.shift()
      this.scene.remove(oldP.mesh)
      if (oldP.mesh.material) oldP.mesh.material.dispose()
    }
    const mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    })
    const mesh = new THREE.Mesh(this.waterDropGeo, mat)
    mesh.position.copy(position)
    mesh.position.x += (Math.random() - 0.5) * 0.3
    mesh.position.y += (Math.random() - 0.5) * 0.3
    mesh.position.z += (Math.random() - 0.5) * 0.3

    const velocity = new THREE.Vector3(
      (Math.random() - 0.5) * 1.5,
      Math.random() * 1.8,
      (Math.random() - 0.5) * 1.5
    )
    this.scene.add(mesh)
    this.particles.push({
      mesh,
      velocity,
      gravity: -6,
      life: 0.28,
      maxLife: 0.28,
      type: 'water'
    })
  }

  // 16. In-Flight Wind Projectile Wake Trail
  spawnWindTrailParticle(position) {
    if (this.particles.length >= this.maxParticles) {
      const oldP = this.particles.shift()
      this.scene.remove(oldP.mesh)
      if (oldP.mesh.material) oldP.mesh.material.dispose()
    }
    const mat = new THREE.MeshBasicMaterial({
      color: 0xa5f3fc,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending
    })
    const mesh = new THREE.Mesh(this.sparkGeo, mat)
    mesh.position.copy(position)
    mesh.position.x += (Math.random() - 0.5) * 0.4
    mesh.position.y += (Math.random() - 0.5) * 0.4
    mesh.position.z += (Math.random() - 0.5) * 0.4

    const velocity = new THREE.Vector3(
      (Math.random() - 0.5) * 2.0,
      (Math.random() - 0.5) * 2.0,
      (Math.random() - 0.5) * 2.0
    )
    this.scene.add(mesh)
    this.particles.push({
      mesh,
      velocity,
      gravity: 0,
      life: 0.22,
      maxLife: 0.22,
      type: 'wind'
    })
  }

  // 17. In-Flight Fire Meteor Trail
  spawnFireTrailParticle(position) {
    if (this.particles.length >= this.maxParticles) {
      const oldP = this.particles.shift()
      this.scene.remove(oldP.mesh)
      if (oldP.mesh.material) oldP.mesh.material.dispose()
    }
    const mat = new THREE.MeshBasicMaterial({
      color: Math.random() > 0.4 ? 0xf97316 : 0xef4444,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    })
    const mesh = new THREE.Mesh(this.sparkGeo, mat)
    mesh.position.copy(position)
    mesh.position.x += (Math.random() - 0.5) * 0.5
    mesh.position.y += (Math.random() - 0.5) * 0.5
    mesh.position.z += (Math.random() - 0.5) * 0.5

    const velocity = new THREE.Vector3(
      (Math.random() - 0.5) * 1.8,
      Math.random() * 2.5 + 1.0,
      (Math.random() - 0.5) * 1.8
    )
    this.scene.add(mesh)
    this.particles.push({
      mesh,
      velocity,
      gravity: -6,
      life: 0.35,
      maxLife: 0.35,
      type: 'fire'
    })
  }

  // Point light flash at impact location
  triggerHitFlash(position, colorHex, intensity = 2.5) {
    if (!this.flashLight) return
    this.flashLight.color.setHex(colorHex)
    this.flashLight.position.set(position.x, position.y + 0.5, (position.z || 0) + 1.2)
    this.flashIntensity = intensity
    this.flashLight.intensity = intensity
  }

  update(deltaTime) {
    // 1. Update particles (sparks, water drops, wind slices, dust, earth, fire)
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i]
      p.life -= deltaTime

      if (p.life <= 0) {
        this.scene.remove(p.mesh)
        if (p.mesh.material) p.mesh.material.dispose()
        this.particles.splice(i, 1)
        continue
      }

      // Physics
      p.velocity.y += p.gravity * deltaTime
      p.mesh.position.addScaledVector(p.velocity, deltaTime)

      if (p.rotSpeed) {
        p.mesh.rotation.z += p.rotSpeed * deltaTime
      }

      // Floor bounce (arena ground y = 0)
      if (p.mesh.position.y <= 0.08 && p.bounce > 0) {
        p.mesh.position.y = 0.08
        p.velocity.y = -p.velocity.y * p.bounce
        p.velocity.x *= 0.8
        p.velocity.z *= 0.8
      }

      // Fade out
      const progress = p.life / p.maxLife
      if (p.mesh.material.opacity !== undefined) {
        p.mesh.material.opacity = progress
      }
      p.mesh.scale.setScalar(progress)
    }

    // 2. Update shockwaves
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const s = this.shockwaves[i]
      s.elapsed += deltaTime
      const progress = s.elapsed / s.duration

      if (progress >= 1.0) {
        this.scene.remove(s.mesh)
        if (s.mesh.material) s.mesh.material.dispose()
        this.shockwaves.splice(i, 1)
        continue
      }

      const currentScale = progress * s.maxRadius
      s.mesh.scale.set(currentScale, currentScale, currentScale)
      s.mesh.material.opacity = (1.0 - progress) * 0.85
    }

    // 3. Update blade slash arcs & kick arcs
    for (let i = this.slashArcs.length - 1; i >= 0; i--) {
      const a = this.slashArcs[i]
      a.elapsed += deltaTime
      const progress = a.elapsed / a.duration

      if (progress >= 1.0) {
        this.scene.remove(a.mesh)
        if (a.outerMat) a.outerMat.dispose()
        if (a.coreMat) a.coreMat.dispose()
        if (a.mesh.material) a.mesh.material.dispose()
        this.slashArcs.splice(i, 1)
        continue
      }

      // Sweep forward and grow
      const scaleMult = 1.0 + progress * a.growthRate
      a.mesh.scale.set(scaleMult, scaleMult, scaleMult)
      a.mesh.position.x += a.direction * deltaTime * 3.4
      const alpha = Math.max(0, (1.0 - progress))
      if (a.outerMat) a.outerMat.opacity = alpha * 0.95
      if (a.coreMat) a.coreMat.opacity = alpha * 0.92
      if (a.mesh.material && a.mesh.material.opacity !== undefined) {
        a.mesh.material.opacity = alpha * 0.95
      }
    }

    // 4. Update flying blade sparks
    for (let i = this.bladeSparks.length - 1; i >= 0; i--) {
      const spk = this.bladeSparks[i]
      spk.userData.life -= deltaTime
      if (spk.userData.life <= 0) {
        this.scene.remove(spk)
        if (spk.geometry) spk.geometry.dispose()
        if (spk.material) spk.material.dispose()
        this.bladeSparks.splice(i, 1)
        continue
      }
      spk.position.x += spk.userData.vx * deltaTime
      spk.position.y += spk.userData.vy * deltaTime
      if (spk.material) {
        spk.material.opacity = Math.max(0, spk.userData.life / 0.25)
      }
    }

    // 5. Fade flash light
    if (this.flashIntensity > 0) {
      this.flashIntensity = Math.max(0, this.flashIntensity - deltaTime * 12)
      this.flashLight.intensity = this.flashIntensity
    }
  }

  clear() {
    this.particles.forEach((p) => {
      this.scene.remove(p.mesh)
      if (p.mesh.material) p.mesh.material.dispose()
    })
    this.particles = []
    this.shockwaves.forEach((s) => {
      this.scene.remove(s.mesh)
      if (s.mesh.material) s.mesh.material.dispose()
    })
    this.shockwaves = []
    this.bladeSparks.forEach((spk) => {
      this.scene.remove(spk)
      if (spk.geometry) spk.geometry.dispose()
      if (spk.material) spk.material.dispose()
    })
    this.bladeSparks = []
    this.slashArcs.forEach((a) => {
      this.scene.remove(a.mesh)
      if (a.outerMat) a.outerMat.dispose()
      if (a.coreMat) a.coreMat.dispose()
      if (a.mesh.material) a.mesh.material.dispose()
    })
    this.slashArcs = []
    this.flashIntensity = 0
    this.flashLight.intensity = 0
  }
}

window.ThreeCombatFX = ThreeCombatFX
