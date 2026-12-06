// 3D Superpower Projectiles & Elemental Astra System for Three.js Shadow Fight
// Aariv: ONLY Water Astra & Wind Astra
// Kaaldhar: Dharti Astra (Earth), Agni Astra (Fire), Aakash Astra (Sky)
// 10 Asurs: Specialized demonic boss powers

const ASTRA_METADATA = {
  // --- AARIV'S ONLY TWO ELEMENTAL POWERS ---
  WATER_ASTRA: {
    id: 'WATER_ASTRA',
    name: 'Jal Astra (Water)',
    shortName: 'JAL ASTRA',
    icon: '🌊',
    colorHex: 0x38bdf8,
    cost: 28,
    cooldown: 3.5,
    damage: 18,
    desc: 'Swirling oceanic tidal wave with water vortex, sea foam crest and splash'
  },
  WIND_ASTRA: {
    id: 'WIND_ASTRA',
    name: 'Vayu Astra (Wind)',
    shortName: 'VAYU ASTRA',
    icon: '🌪️',
    colorHex: 0x06b6d4,
    cost: 24,
    cooldown: 2.8,
    damage: 16,
    desc: 'Rotating white-silver cyclone twister with flying leaves and aerial lift'
  },

  // --- KAALDHAR'S THREE ELEMENTAL POWERS ---
  DHARTI_ASTRA: {
    id: 'DHARTI_ASTRA',
    name: 'Dharti Astra (Earth)',
    shortName: 'DHARTI ASTRA',
    icon: '🪨',
    colorHex: 0xd97706,
    cost: 40,
    damage: 20,
    desc: 'Tectonic fissure, rising stone pillars and falling boulders'
  },
  AGNI_ASTRA: {
    id: 'AGNI_ASTRA',
    name: 'Agni Astra (Fire)',
    shortName: 'AGNI ASTRA',
    icon: '🔥',
    colorHex: 0xea580c,
    cost: 40,
    damage: 23,
    desc: 'Roaring inferno meteor barrage leaving scorching ground flames'
  },
  AAKASH_ASTRA: {
    id: 'AAKASH_ASTRA',
    name: 'Aakash Astra (Sky)',
    shortName: 'AAKASH ASTRA',
    icon: '⚡',
    colorHex: 0xa855f7,
    cost: 45,
    damage: 26,
    desc: 'Cascading celestial violet thunderbolts and astral cosmic vortex'
  },

  // --- ASUR DEMON BOSS POWERS (REBALANCED) ---
  'SHADOW ASURA DASH': {
    id: 'SHADOW ASURA DASH',
    name: 'Shadow Asura Dash',
    icon: '🟣',
    colorHex: 0x7c3aed,
    damage: 11
  },
  'ASUR QUAKE SMASH': {
    id: 'ASUR QUAKE SMASH',
    name: 'Asur Quake Smash',
    icon: '🪨',
    colorHex: 0x64748b,
    damage: 12
  },
  'VIPER VENOM ASTRA': {
    id: 'VIPER VENOM ASTRA',
    name: 'Viper Venom Astra',
    icon: '🟢',
    colorHex: 0x10b981,
    damage: 13
  },
  'VAJRA LIGHTNING SURGE': {
    id: 'VAJRA LIGHTNING SURGE',
    name: 'Vajra Lightning Surge',
    icon: '⚡',
    colorHex: 0xf59e0b,
    damage: 14
  },
  'MAYA TELEPORT STRIKE': {
    id: 'MAYA TELEPORT STRIKE',
    name: 'Maya Teleport Strike',
    icon: '🔮',
    colorHex: 0xa855f7,
    damage: 15
  },
  'AGNI BLAZE ASTRA': {
    id: 'AGNI BLAZE ASTRA',
    name: 'Agni Blaze Astra',
    icon: '🔥',
    colorHex: 0xea580c,
    damage: 16
  },
  'GLACIAL FROST SPIKE': {
    id: 'GLACIAL FROST SPIKE',
    name: 'Glacial Frost Spike',
    icon: '❄️',
    colorHex: 0x0284c7,
    damage: 18
  },
  'VAYU CYCLONE TEMPEST': {
    id: 'VAYU CYCLONE TEMPEST',
    name: 'Vayu Cyclone Tempest',
    icon: '🌪️',
    colorHex: 0x06b6d4,
    damage: 19
  },
  'BLOOD ASTRA LIFE DRAIN': {
    id: 'BLOOD ASTRA LIFE DRAIN',
    name: 'Blood Astra Life Drain',
    icon: '🩸',
    colorHex: 0xe11d48,
    damage: 21
  },
  'BRAHMASTRA CATACLYSM': {
    id: 'BRAHMASTRA CATACLYSM',
    name: 'Brahmastra Cataclysm',
    icon: '☄️',
    colorHex: 0xf43f5e,
    damage: 24
  }
}

class ThreeProjectiles {
  constructor(scene, fx) {
    this.scene = scene
    this.fx = fx
    this.projectiles = []
    this.groundHazards = []

    // Geometries
    this.waterWaveGeo = new THREE.TorusGeometry(0.9, 0.18, 12, 28, Math.PI * 0.9)
    this.windCrescentGeo = new THREE.TorusGeometry(0.85, 0.08, 8, 24, Math.PI * 0.75)
    this.orbGeo = new THREE.SphereGeometry(0.5, 16, 16)
  }

  // ================= 0. AARIV: DUAL POWER DISPATCHER =================
  // Strictly dispatches Water or Wind Astra. Fallback is ALWAYS Water or Wind (NEVER Surya Astra)
  spawnPlayerPower(powerName, player, enemy) {
    if (powerName === 'WIND_ASTRA') {
      return this.spawnWindAstra(player, enemy)
    }
    // Default and fallback is strictly WATER_ASTRA
    return this.spawnWaterAstra(player, enemy)
  }

  // ================= 1. AARIV: JAL ASTRA (WATER) =================
  spawnWaterAstra(player, enemy) {
    const dir = player.facingDirection === 'right' ? 1 : -1
    const originX = player.mesh.position.x + dir * 0.65
    const originY = player.mesh.position.y + 1.25

    const group = new THREE.Group()

    // 1. Tidal Wave Barrel (Primary Body): Flowing deep ocean blue with luminous additive sheen
    const waveMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
    const waveMesh = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.12, 12, 24, Math.PI * 0.95), waveMat)
    waveMesh.rotation.z = dir === 1 ? -Math.PI / 2 : Math.PI / 2
    waveMesh.rotation.y = dir === 1 ? 0 : Math.PI
    group.add(waveMesh)

    // 2. Swirling Water Vortex Core (luminous inner water core)
    const streamMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending
    })
    const vortexStream = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.08, 10, 20, Math.PI * 0.95), streamMat)
    vortexStream.rotation.x = Math.PI / 2.5
    vortexStream.rotation.z = dir === 1 ? -Math.PI / 3 : Math.PI / 3
    group.add(vortexStream)

    // 3. Inner glowing watery orb
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    })
    const coreMesh = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), coreMat)
    group.add(coreMesh)

    // 4. White Sea-Foam Crest along the forward breaker
    const foamMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
    const foamMesh = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.06, 8, 20, Math.PI * 0.85), foamMat)
    foamMesh.rotation.copy(waveMesh.rotation)
    group.add(foamMesh)

    // 5. Orbiting hydrodynamic water droplets (proper compact size)
    const dropMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending
    })
    const drops = []
    for (let d = 0; d < 8; d++) {
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), dropMat)
      const a = (d / 8) * Math.PI * 2
      const radius = 0.32 + (d % 2) * 0.12
      drop.position.set(-dir * (0.12 + d * 0.07), Math.sin(a) * radius, Math.cos(a) * radius)
      drop.userData = { angle: a, radius: radius, speed: 8 + d * 0.5 }
      group.add(drop)
      drops.push(drop)
    }

    // Dynamic blue point light illuminating the environment as it flies
    const waterLight = new THREE.PointLight(0x38bdf8, 2.4, 6, 2)
    group.add(waterLight)

    // Launch floor ripple at Aariv's feet
    if (this.fx && this.fx.spawnWaterFloorRipple) {
      this.fx.spawnWaterFloorRipple(new THREE.Vector3(originX, 0.05, 0), 0x38bdf8, 1.2, 0.25)
    }

    group.position.set(originX, originY, 0)
    this.scene.add(group)

    this.projectiles.push({
      group,
      waveMesh,
      vortexStream,
      foamMesh,
      drops,
      vx: dir * 11.5,
      damage: ASTRA_METADATA.WATER_ASTRA.damage,
      owner: 'player',
      type: 'water',
      colorHex: 0x38bdf8,
      life: 2.5,
      radius: 1.1,
      powerName: 'WATER_ASTRA',
      hasHit: false,
      elapsed: 0
    })
  }

  // ================= 2. AARIV: VAYU ASTRA (WIND) =================
  spawnWindAstra(player, enemy) {
    const dir = player.facingDirection === 'right' ? 1 : -1
    const originX = player.mesh.position.x + dir * 0.65
    const originY = player.mesh.position.y + 1.25

    const group = new THREE.Group()

    // 1. Sharp cutting aerodynamic crescent at the front
    const crescentMat = new THREE.MeshBasicMaterial({
      color: 0xf8fafc,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
    const crescent = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.06, 6, 24, Math.PI * 0.82), crescentMat)
    crescent.rotation.z = dir === 1 ? -Math.PI / 2 : Math.PI / 2
    crescent.rotation.y = dir === 1 ? 0 : Math.PI
    group.add(crescent)

    // 2. Conical 3-tier air cyclone funnel (rings tapering from front to tail)
    const windMat = new THREE.MeshBasicMaterial({
      color: 0xa5f3fc,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 6, 20), windMat)
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.038, 6, 18), windMat)
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.030, 6, 16), windMat)
    ring1.position.set(0, 0, 0)
    ring2.position.set(-dir * 0.22, 0, 0)
    ring3.position.set(-dir * 0.44, 0, 0)
    ring1.rotation.x = Math.PI / 2.3
    ring2.rotation.x = Math.PI / 1.7
    ring3.rotation.x = Math.PI / 2.1
    group.add(ring1)
    group.add(ring2)
    group.add(ring3)

    // 3. Central horizontal air cyclone wireframe funnel
    const funnelGeo = new THREE.CylinderGeometry(0.10, 0.40, 0.65, 10, 2, true)
    funnelGeo.rotateZ(dir === 1 ? -Math.PI / 2 : Math.PI / 2)
    const funnelMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    })
    const funnelMesh = new THREE.Mesh(funnelGeo, funnelMat)
    funnelMesh.position.x = -dir * 0.20
    group.add(funnelMesh)

    // 4. Flying green leaves & environmental debris caught inside the twister funnel
    const leafCols = [0x22c55e, 0x15803d, 0x4ade80]
    const leaves = []
    for (let l = 0; l < 8; l++) {
      const lMat = new THREE.MeshBasicMaterial({
        color: leafCols[l % leafCols.length],
        side: THREE.DoubleSide
      })
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.015, 0.05), lMat)
      const a = (l / 8) * Math.PI * 2
      const r = 0.26 + (l % 3) * 0.10
      leaf.position.set(-dir * (0.08 + l * 0.06), Math.sin(a) * r, Math.cos(a) * r)
      leaf.userData = { angle: a, radius: r, rotSpeed: 16 + l * 2 }
      group.add(leaf)
      leaves.push(leaf)
    }

    // Dynamic cyan point light illuminating the environment
    const windLight = new THREE.PointLight(0x06b6d4, 2.4, 6, 2)
    group.add(windLight)

    // Slipstream push on Aariv on cast
    player.velocity.x += dir * 3.5

    group.position.set(originX, originY, 0)
    this.scene.add(group)

    this.projectiles.push({
      group,
      crescent,
      ring1,
      ring2,
      ring3,
      funnelMesh,
      leaves,
      vx: dir * 13.5,
      damage: ASTRA_METADATA.WIND_ASTRA.damage,
      owner: 'player',
      type: 'wind',
      colorHex: 0x06b6d4,
      life: 2.5,
      radius: 1.05,
      powerName: 'WIND_ASTRA',
      hasHit: false,
      elapsed: 0
    })
  }

  // ================= 3. FINAL BOSS KAALDHAR: 3 ELEMENTAL POWERS =================
  spawnKaaldharPower(powerId, boss, player) {
    const bx = boss.mesh.position.x
    const px = player.mesh.position.x
    const dir = px >= bx ? 1 : -1

    if (powerId === 'DHARTI_ASTRA') {
      // --- DHARTI (EARTH): Rising stone spikes underneath Aariv + falling boulders ---
      const targetX = px + (player.velocity.x * 0.15) // slight lead
      this.spawnEarthSpikes(targetX, boss, player, dir)
    } else if (powerId === 'AGNI_ASTRA') {
      // --- AGNI (FIRE): Massive hellfire meteor wave leaving burning ground ---
      this.spawnAgniHellfire(bx, dir, boss, player)
    } else if (powerId === 'AAKASH_ASTRA') {
      // --- AAKASH (SKY): Twin celestial thunderbolts and wide astral energy shockwave ---
      this.spawnAakashLightning(px, boss, player, dir)
    }
  }

  // Kaaldhar: Dharti Astra (Earth) — Tectonic Fissure, Rising Stone Pillars & Rock Crumble
  spawnEarthSpikes(targetX, boss, player, dir) {
    const spikeGroup = new THREE.Group()

    // 1. Glowing Tectonic Fissure on Arena Ground
    const fissureMat = new THREE.MeshBasicMaterial({
      color: 0xd97706,
      transparent: true,
      opacity: 0.85
    })
    const fissure = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.28), fissureMat)
    fissure.rotation.x = -Math.PI / 2
    fissure.position.set(0, 0.04, 0)
    spikeGroup.add(fissure)

    // 2. 5 Sharp Angular Stone Spikes erupting from the ground (proper compact height)
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x57534e,
      roughness: 0.88,
      metalness: 0.15
    })
    const oreMat = new THREE.MeshStandardMaterial({
      color: 0xb45309,
      emissive: 0x78350f,
      emissiveIntensity: 0.6,
      roughness: 0.7
    })

    const spikes = []
    for (let i = 0; i < 5; i++) {
      const h = 1.1 + Math.random() * 0.45
      const r = 0.15 + Math.random() * 0.06
      const spike = new THREE.Mesh(new THREE.CylinderGeometry(0.04, r, h, 5), Math.random() > 0.4 ? rockMat : oreMat)
      spike.position.set((i - 2) * 0.38, -h * 0.5, 0)
      spike.rotation.z = (Math.random() - 0.5) * 0.25
      spike.rotation.y = Math.random() * Math.PI
      spike.castShadow = true
      spikeGroup.add(spike)
      spikes.push({ mesh: spike, maxH: h, baseH: -h * 0.5 })
    }

    // 3. Falling/Exploding Rock Chunks (proper compact size)
    const debrisChunks = []
    for (let b = 0; b < 5; b++) {
      const sz = 0.08 + Math.random() * 0.06
      const chunk = new THREE.Mesh(new THREE.BoxGeometry(sz, sz, sz), rockMat)
      chunk.position.set((Math.random() - 0.5) * 1.2, 0.2, (Math.random() - 0.5) * 0.3)
      chunk.userData = {
        vy: Math.random() * 4 + 3,
        vx: (Math.random() - 0.5) * 2.5,
        rotSpeed: (Math.random() - 0.5) * 10
      }
      spikeGroup.add(chunk)
      debrisChunks.push(chunk)
    }

    const light = new THREE.PointLight(0xd97706, 2.5, 6, 2)
    light.position.y = 1.0
    spikeGroup.add(light)

    spikeGroup.position.set(targetX, 0, 0)
    this.scene.add(spikeGroup)

    this.fx.spawnDustPuff(new THREE.Vector3(targetX, 0, 0), 18)

    // Animate spikes rising violently then crumbling
    let elapsed = 0
    const duration = 1.4
    let hitApplied = false

    const animateSpike = () => {
      elapsed += 0.02

      // Animate debris chunks
      debrisChunks.forEach((c) => {
        c.userData.vy -= 22 * 0.02
        c.position.y += c.userData.vy * 0.02
        c.position.x += c.userData.vx * 0.02
        c.rotation.z += c.userData.rotSpeed * 0.02
        if (c.position.y < 0.1) {
          c.position.y = 0.1
          c.userData.vy *= -0.3
        }
      })

      if (elapsed < 0.25) {
        // Shooting up fast
        const p = elapsed / 0.25
        spikes.forEach((s) => {
          s.mesh.position.y = s.baseH + (s.maxH * 0.75) * p
        })

        // Hit player if in zone
        if (!hitApplied && Math.abs(player.mesh.position.x - targetX) < 2.0 && player.mesh.position.y < 2.5) {
          hitApplied = true
          const dmg = player.takeDamage(ASTRA_METADATA.DHARTI_ASTRA.damage, dir, true)
          this.fx.spawnEarthDebris(player.mesh.position, 20)
          this.fx.spawnDamageText(player.mesh.position, dmg, 'earth')
          if (window.audioManager) audioManager.play('hit')
        }
      } else if (elapsed > 0.85) {
        // Crumbling down
        spikes.forEach((s) => {
          s.mesh.position.y -= 0.14
        })
        fissure.material.opacity = Math.max(0, fissure.material.opacity - 0.04)
      }

      if (elapsed < duration) {
        requestAnimationFrame(animateSpike)
      } else {
        this.scene.remove(spikeGroup)
        spikes.forEach((s) => {
          s.mesh.geometry.dispose()
        })
      }
    }
    requestAnimationFrame(animateSpike)
  }

  // Kaaldhar: Agni Astra (Fire) — Roaring Inferno Fireball & Burning Ember Storm
  spawnAgniHellfire(startX, dir, boss, player) {
    const group = new THREE.Group()

    // 1. White-Hot Incandescent Core (proper compact size)
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 14, 14),
      new THREE.MeshBasicMaterial({ color: 0xffffff, blending: THREE.AdditiveBlending })
    )
    group.add(core)

    // 2. Middle Roaring Golden-Orange Flame Ball
    const flameBall = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 14, 14),
      new THREE.MeshBasicMaterial({
        color: 0xf97316,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending
      })
    )
    group.add(flameBall)

    // 3. Outer Crimson Inferno Sheath
    const outerFlame = new THREE.Mesh(
      new THREE.SphereGeometry(0.52, 14, 14),
      new THREE.MeshBasicMaterial({
        color: 0xef4444,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending
      })
    )
    group.add(outerFlame)

    // 4. Swirling Flame Tendrils
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.54, 0.05, 8, 18),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, blending: THREE.AdditiveBlending })
    )
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.045, 8, 18),
      new THREE.MeshBasicMaterial({ color: 0xdc2626, blending: THREE.AdditiveBlending })
    )
    ring2.rotation.x = Math.PI / 2.5
    group.add(ring1)
    group.add(ring2)

    const light = new THREE.PointLight(0xea580c, 2.8, 8, 2)
    group.add(light)

    group.position.set(startX + dir * 1.5, 1.4, 0)
    this.scene.add(group)

    this.projectiles.push({
      group,
      ring1,
      ring2,
      light,
      vx: dir * 15.5,
      damage: ASTRA_METADATA.AGNI_ASTRA.damage,
      owner: 'boss',
      type: 'agni_meteor',
      colorHex: 0xea580c,
      life: 2.8,
      radius: 1.35,
      powerName: 'AGNI_ASTRA',
      hasHit: false
    })
  }

  // Kaaldhar: Aakash Astra (Sky) — Celestial Cosmic Vortex & Violet Thunderbolts
  spawnAakashLightning(targetX, boss, player, dir) {
    const boltGroup = new THREE.Group()

    // 1. Swirling Cosmic Vortex Disc Overhead (proper compact radius)
    const vortexGeo = new THREE.RingGeometry(0.70, 1.8, 24)
    vortexGeo.rotateX(Math.PI / 2) // flat on sky ceiling
    const vortexMat = new THREE.MeshBasicMaterial({
      color: 0x6b21a8,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
    const celestialVortex = new THREE.Mesh(vortexGeo, vortexMat)
    celestialVortex.position.set(targetX, 11, 0)
    boltGroup.add(celestialVortex)

    // 2. 3 Violent Celestial Purple & Electric-Blue Lightning Columns crashing down
    const boltColors = [0xc084fc, 0xa855f7, 0x38bdf8]
    for (let c = 0; c < 3; c++) {
      const colX = targetX + (c - 1) * 0.42
      const bolt = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.22, 22, 6),
        new THREE.MeshBasicMaterial({
          color: boltColors[c],
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending
        })
      )
      bolt.position.set(colX, 11, 0)
      bolt.rotation.z = (Math.random() - 0.5) * 0.12
      boltGroup.add(bolt)
    }

    const light = new THREE.PointLight(0xa855f7, 3.5, 12, 2)
    light.position.set(targetX, 2, 0)
    boltGroup.add(light)

    this.scene.add(boltGroup)

    this.fx.spawnLightningBurst(new THREE.Vector3(targetX, 1.2, 0), 28)

    if (window.audioManager) {
      audioManager.play('thunder')
    }

    // Damage player if in strike radius
    if (Math.abs(player.mesh.position.x - targetX) < 2.5) {
      const dmg = player.takeDamage(ASTRA_METADATA.AAKASH_ASTRA.damage, dir, true)
      this.fx.spawnDamageText(player.mesh.position, dmg, 'sky')
    }

    let elapsed = 0
    const animateLightning = () => {
      elapsed += 0.02
      celestialVortex.rotation.y += 0.15
      if (elapsed < 0.45) {
        requestAnimationFrame(animateLightning)
      } else {
        this.scene.remove(boltGroup)
        boltGroup.children.forEach((ch) => {
          if (ch.geometry) ch.geometry.dispose()
        })
      }
    }
    requestAnimationFrame(animateLightning)
  }

  // ================= 4. ASUR BOSS POWERS =================
  spawnBossPower(bossLevelData, boss, player) {
    const powerName = bossLevelData.powerName
    const bx = boss.mesh.position.x
    const px = player.mesh.position.x
    const dir = px >= bx ? 1 : -1

    if (powerName === 'SHADOW ASURA DASH') {
      this.fx.spawnDustPuff(boss.mesh.position, 18)
      this.fx.spawnHitSparks(boss.mesh.position, 0x7c3aed, 24)
      boss.mesh.position.x = px + (dir === 1 ? -2.2 : 2.2)
      boss.setFacing(dir === 1 ? 'right' : 'left')
      this.fx.spawnDustPuff(boss.mesh.position, 18)
      this.fx.spawnHitSparks(boss.mesh.position, 0x7c3aed, 24)
      boss.attackLight()
    } else if (powerName === 'ASUR QUAKE SMASH') {
      const group = new THREE.Group()
      const rock = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.85, 0.85),
        new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 })
      )
      rock.position.y = 0.42
      rock.castShadow = true
      group.add(rock)

      const light = new THREE.PointLight(0x94a3b8, 2.5, 7, 2)
      group.add(light)

      group.position.set(bx + dir * 1.2, 0, 0)
      this.scene.add(group)

      this.projectiles.push({
        group,
        light,
        vx: dir * 13,
        damage: bossLevelData.damage * 1.3,
        owner: 'boss',
        type: 'quake',
        colorHex: 0x64748b,
        life: 2.2,
        radius: 0.85,
        powerName
      })
    } else if (powerName === 'VAJRA LIGHTNING SURGE') {
      const boltGroup = new THREE.Group()
      const bolt = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.4, 22, 8),
        new THREE.MeshBasicMaterial({
          color: 0xfef08a,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending
        })
      )
      bolt.position.y = 11
      boltGroup.add(bolt)

      const light = new THREE.PointLight(0xfacc15, 4.5, 16, 2)
      light.position.y = 2
      boltGroup.add(light)

      const targetX = px
      boltGroup.position.set(targetX, 0, 0)
      this.scene.add(boltGroup)

      if (window.audioManager) {
        audioManager.play('thunder')
      }

      this.fx.spawnShockwave(new THREE.Vector3(targetX, 0.1, 0), 0xfacc15, 4.5, 0.4)
      this.fx.spawnHitSparks(new THREE.Vector3(targetX, 1, 0), 0xfacc15, 30)

      if (Math.abs(player.mesh.position.x - targetX) < 2.0) {
        const dmg = player.takeDamage(bossLevelData.damage * 1.4, dir, true)
        this.fx.spawnDamageText(player.mesh.position, dmg, 'normal')
      }

      setTimeout(() => {
        this.scene.remove(boltGroup)
      }, 350)
    } else if (powerName === 'MAYA TELEPORT STRIKE') {
      this.fx.spawnHitSparks(boss.mesh.position, 0xa855f7, 24)
      boss.mesh.position.set(px, 6.2, 0)
      boss.velocity.y = -8.5
      boss.attackKick()
      this.fx.spawnHitSparks(boss.mesh.position, 0xa855f7, 24)
    } else {
      const colHex = bossLevelData.colorHex || 0xe11d48
      const projData = this.createGenericBossMesh(powerName, colHex, dir)
      const group = projData.group

      const light = new THREE.PointLight(colHex, 3.0, 8, 2)
      group.add(light)

      group.position.set(bx + dir * 1.4, 1.4, 0)
      this.scene.add(group)

      this.projectiles.push({
        group,
        light,
        ring1: projData.ring1,
        ring2: projData.ring2,
        shell: projData.shell,
        vx: dir * (powerName === 'BRAHMASTRA CATACLYSM' ? 12 : 15),
        damage: bossLevelData.damage * 1.35,
        owner: 'boss',
        type: projData.type,
        colorHex: colHex,
        life: 2.8,
        radius: projData.radius,
        powerName
      })
    }
  }

  createGenericBossMesh(powerName, colHex, dir) {
    const group = new THREE.Group()

    if (powerName === 'AGNI BLAZE ASTRA') {
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xffffff, blending: THREE.AdditiveBlending })
      )
      const flameBall = new THREE.Mesh(
        new THREE.SphereGeometry(0.75, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xea580c, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending })
      )
      const ring1 = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.09, 8, 20),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b, blending: THREE.AdditiveBlending })
      )
      group.add(core)
      group.add(flameBall)
      group.add(ring1)
      return { group, ring1, type: 'meteor', radius: 1.05 }
    }

    if (powerName === 'GLACIAL FROST SPIKE') {
      const spearMat = new THREE.MeshBasicMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending
      })
      const mainCone = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.8, 6), spearMat)
      mainCone.rotation.z = dir === 1 ? -Math.PI / 2 : Math.PI / 2
      group.add(mainCone)
      return { group, type: 'frost_spike', radius: 0.95 }
    }

    if (powerName === 'VAYU CYCLONE TEMPEST') {
      const windMat = new THREE.MeshBasicMaterial({
        color: 0xa5f3fc,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending
      })
      const rA = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.08, 6, 18), windMat)
      const rB = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.09, 6, 18), windMat)
      rA.rotation.x = Math.PI / 2
      rB.rotation.x = Math.PI / 2
      rB.position.y = 0.5
      group.add(rA)
      group.add(rB)
      return { group, type: 'cyclone', radius: 1.1 }
    }

    if (powerName === 'VIPER VENOM ASTRA') {
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.52, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending })
      )
      group.add(core)
      return { group, type: 'viper', radius: 0.85 }
    }

    if (powerName === 'BLOOD ASTRA LIFE DRAIN') {
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.5, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xe11d48, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending })
      )
      const shell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.75, 1),
        new THREE.MeshBasicMaterial({ color: 0xf43f5e, wireframe: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending })
      )
      group.add(core)
      group.add(shell)
      return { group, shell, type: 'blood', radius: 0.8 }
    }

    if (powerName === 'BRAHMASTRA CATACLYSM') {
      const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), new THREE.MeshBasicMaterial({ color: 0xfef08a, blending: THREE.AdditiveBlending }))
      const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), new THREE.MeshBasicMaterial({ color: 0xf43f5e, blending: THREE.AdditiveBlending }))
      s1.position.set(0.65, 0, 0)
      s2.position.set(-0.65, 0, 0)
      group.add(s1)
      group.add(s2)
      return { group, type: 'brahmastra', radius: 1.3 }
    }

    const sphere = new THREE.Mesh(
      this.orbGeo,
      new THREE.MeshBasicMaterial({ color: colHex, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
    )
    group.add(sphere)
    return { group, type: 'sphere', radius: 0.75 }
  }

  // Update all projectiles in flight
  update(deltaTime, player, enemy, camera = null) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const proj = this.projectiles[i]
      proj.life -= deltaTime

      if (proj.life <= 0) {
        this.scene.remove(proj.group)
        this.projectiles.splice(i, 1)
        continue
      }

      // Fly forward
      proj.group.position.x += proj.vx * deltaTime

      // Visual animations per projectile type
      if (proj.type === 'water') {
        if (proj.waveMesh) proj.waveMesh.rotation.x += 12 * deltaTime
        if (proj.vortexStream) proj.vortexStream.rotation.x -= 16 * deltaTime
        if (proj.foamMesh) proj.foamMesh.rotation.x += 12 * deltaTime
        if (proj.drops) {
          proj.drops.forEach((d) => {
            if (d.userData && d.userData.speed) {
              d.userData.angle += d.userData.speed * deltaTime
              d.position.y = Math.sin(d.userData.angle) * d.userData.radius
              d.position.z = Math.cos(d.userData.angle) * d.userData.radius
            }
          })
        }
        // In-flight water wake spray
        if (this.fx && this.fx.spawnWaterTrailParticle) {
          proj.trailTimer = (proj.trailTimer || 0) + deltaTime
          if (proj.trailTimer >= 0.04) {
            proj.trailTimer = 0
            this.fx.spawnWaterTrailParticle(proj.group.position)
          }
        }
      } else if (proj.type === 'wind') {
        if (proj.ring1) proj.ring1.rotation.z += 22 * deltaTime
        if (proj.ring2) proj.ring2.rotation.z -= 26 * deltaTime
        if (proj.ring3) proj.ring3.rotation.z += 30 * deltaTime
        if (proj.crescent) proj.crescent.rotation.z += 18 * deltaTime
        if (proj.funnelMesh) proj.funnelMesh.rotation.x += 16 * deltaTime
        if (proj.leaves) {
          proj.leaves.forEach((l) => {
            if (l.userData && l.userData.rotSpeed) {
              l.userData.angle += l.userData.rotSpeed * deltaTime
              l.position.y = Math.sin(l.userData.angle) * l.userData.radius
              l.position.z = Math.cos(l.userData.angle) * l.userData.radius
              l.rotation.x += 8 * deltaTime
              l.rotation.y += 10 * deltaTime
            }
          })
        }
        // In-flight wind slipstream trail
        if (this.fx && this.fx.spawnWindTrailParticle) {
          proj.trailTimer = (proj.trailTimer || 0) + deltaTime
          if (proj.trailTimer >= 0.04) {
            proj.trailTimer = 0
            this.fx.spawnWindTrailParticle(proj.group.position)
          }
        }
      } else if (proj.type === 'agni_meteor') {
        if (proj.ring1) proj.ring1.rotation.x += 14 * deltaTime
        if (proj.ring2) proj.ring2.rotation.y += 12 * deltaTime
        if (this.fx && this.fx.spawnFireTrailParticle) {
          proj.trailTimer = (proj.trailTimer || 0) + deltaTime
          if (proj.trailTimer >= 0.04) {
            proj.trailTimer = 0
            this.fx.spawnFireTrailParticle(proj.group.position)
          }
        }
      } else if (proj.type === 'meteor') {
        if (proj.ring1) proj.ring1.rotation.x += 12 * deltaTime
      } else if (proj.type === 'frost_spike') {
        proj.group.rotation.x += 14 * deltaTime
      } else if (proj.type === 'cyclone') {
        proj.group.rotation.y += 24 * deltaTime
      } else if (proj.type === 'blood') {
        if (proj.shell) proj.shell.rotation.y += 8 * deltaTime
      } else if (proj.type === 'brahmastra') {
        proj.group.rotation.z += 8 * deltaTime
      }

      // Check collision
      const target = proj.owner === 'player' ? enemy : player
      if (!target.dead && !proj.hasHit) {
        proj.elapsed = (proj.elapsed || 0) + deltaTime
        const dx = Math.abs(proj.group.position.x - target.mesh.position.x)
        const dy = Math.abs(proj.group.position.y - (target.mesh.position.y + 1.2))

        // Ensure projectile has a brief travel window before collision unless direct center point-blank
        const canCollide = proj.owner !== 'player' || proj.elapsed >= 0.07 || dx < 0.35
        const hitRadius = proj.owner === 'player' ? proj.radius * 0.72 : proj.radius + 0.65

        if (canCollide && dx < hitRadius && dy < 1.6) {
          proj.hasHit = true
          // Impact!
          const knockback = proj.vx > 0 ? 1 : -1
          const isWater = proj.type === 'water'
          const isWind = proj.type === 'wind'

          const dmg = target.takeDamage(proj.damage, knockback, isWind)

          if (isWater) {
            this.fx.spawnDamageText(proj.group.position, dmg, 'water', camera)
            if (this.fx && this.fx.spawnWaterSplash) {
              this.fx.spawnWaterSplash(proj.group.position, 28)
            }
            target.velocity.x += knockback * 4.5
            if (window.audioManager) audioManager.play('water')
          } else if (isWind) {
            this.fx.spawnDamageText(proj.group.position, dmg, 'wind', camera)
            if (this.fx && this.fx.spawnWindBurst) {
              this.fx.spawnWindBurst(proj.group.position, 26)
            }
            target.velocity.y = 7.5
            target.velocity.x += knockback * 3.2
            target.isGrounded = false
            if (window.audioManager) audioManager.play('wind')
          } else if (proj.powerName === 'AGNI_ASTRA') {
            if (this.fx && this.fx.spawnFireBurst) {
              this.fx.spawnFireBurst(proj.group.position, 28)
            }
            this.fx.spawnDamageText(proj.group.position, dmg, 'fire', camera)
            if (window.audioManager) audioManager.play('fire')
          } else {
            this.fx.spawnDamageText(proj.group.position, dmg, 'normal', camera)
            if (window.audioManager) audioManager.play('hit')
          }

          // Blood life siphon for Raktavija
          if (proj.powerName === 'BLOOD ASTRA LIFE DRAIN') {
            const attacker = proj.owner === 'player' ? player : enemy
            if (attacker.hp < attacker.maxHp) {
              attacker.hp = Math.min(attacker.maxHp, attacker.hp + dmg * 0.75)
            }
          }

          this.scene.remove(proj.group)
          this.projectiles.splice(i, 1)
          continue
        }
      }
    }
  }

  clear() {
    this.projectiles.forEach((p) => {
      this.scene.remove(p.group)
    })
    this.projectiles = []
  }
}

window.ASTRA_METADATA = ASTRA_METADATA
window.ThreeProjectiles = ThreeProjectiles
