// Stylized 3D Shadow Fighter - Hierarchical Humanoid Rig & Martial Arts Animation Engine
// Features Aariv (Water & Wind Astra Champion), 10 Asur Demon Lords, and Kaaldhar Final Boss

class ThreeFighter {
  constructor({
    scene,
    isPlayer = false,
    isKaaldhar = false,
    position = new THREE.Vector3(0, 0, 0),
    facingDirection = 'right',
    color = 0x111827,
    accentColor = 0xf59e0b,
    weaponType = 'katana',
    maxHp = 100,
    speed = 10,
    name = 'Warrior',
    title = 'WARRIOR'
  }) {
    this.scene = scene
    this.isPlayer = isPlayer
    this.isKaaldhar = isKaaldhar
    this.facingDirection = facingDirection
    this.targetRotationY = facingDirection === 'right' ? Math.PI / 2 : -Math.PI / 2
    this.currentRotationY = this.targetRotationY

    this.maxHp = maxHp
    this.hp = maxHp
    this.speed = speed
    this.name = name
    this.title = title
    this.accentColor = accentColor
    this.weaponType = weaponType

    // Combat & Physics state
    this.velocity = new THREE.Vector3(0, 0, 0)
    this.isGrounded = true
    this.isAttacking = false
    this.attackType = null
    this.attackProgress = 0
    this.attackDuration = 0.35
    this.attackHitboxActive = false
    this.hasHitCurrentAttack = false
    this.isBlocking = false
    this.isDashing = false
    this.dashTimer = 0
    this.invulnerableTimer = 0
    this.dead = false
    this.isMovingInput = false

    // Aariv: Strictly ONLY Two Elemental Powers (Water & Wind)
    this.unlockedAstras = ['WATER_ASTRA', 'WIND_ASTRA']
    this.selectedAstra = 'WATER_ASTRA'
    this.selectedAstraIndex = 0
    this.waterCooldownTimer = 0
    this.windCooldownTimer = 0
    this.astraMeter = isPlayer ? 50 : 0
    this.waterShieldHp = 0
    this.waterShieldTimer = 0

    // Kaaldhar Boss Phase State (1 = Dharti/Earth, 2 = Agni/Fire, 3 = Aakash/Sky)
    this.bossPhase = 1

    // Animation state machine
    this.state = 'idle'
    this.animTime = 0
    this.comboStep = 1
    this.comboResetTimer = 0

    // Hurtbox dimensions (scaled for Kaaldhar if boss)
    const boxScale = isKaaldhar ? 1.35 : 1.0
    this.hurtbox = {
      center: new THREE.Vector3(),
      size: new THREE.Vector3(1.2 * boxScale, 2.5 * boxScale, 1.2 * boxScale)
    }

    // Dynamic Attackbox
    this.attackbox = {
      center: new THREE.Vector3(),
      size: new THREE.Vector3(2.6 * boxScale, 1.5 * boxScale, 1.6 * boxScale),
      active: false
    }

    // Build 3D Rigged Model
    this.initRig(color, accentColor)
    this.mesh.position.copy(position)
    if (isKaaldhar) {
      this.mesh.scale.set(1.28, 1.28, 1.28)
    }
    this.scene.add(this.mesh)
  }

  initRig(bodyColorHex, accentColorHex) {
    this.mesh = new THREE.Group()

    if (this.isPlayer) {
      this.initAarivRig()
    } else if (this.isKaaldhar) {
      this.initKaaldharRig()
    } else {
      this.initAsurRig(accentColorHex)
    }
  }

  // ================= 1. AARIV (WATER & WIND ASTRA WARRIOR) 3D RIG =================
  initAarivRig() {
    this.skinMat = new THREE.MeshStandardMaterial({
      color: 0xbe7e54,
      roughness: 0.65,
      metalness: 0.1
    })
    this.tunicMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8, // Royal Blue
      roughness: 0.5,
      metalness: 0.15
    })
    this.cowlMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a8a, // Deep Royal Blue Cowl
      roughness: 0.6
    })
    this.goldPauldronMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b, // Ornate Surya Gold
      roughness: 0.22,
      metalness: 0.88,
      emissive: 0x78350f,
      emissiveIntensity: 0.35
    })
    this.leatherMat = new THREE.MeshStandardMaterial({
      color: 0x451a03,
      roughness: 0.5,
      metalness: 0.2
    })
    this.dhotiMat = new THREE.MeshStandardMaterial({
      color: 0x181829,
      roughness: 0.65
    })
    this.hairMat = new THREE.MeshStandardMaterial({
      color: 0x141014,
      roughness: 0.8
    })

    // Elemental Glowing Hands (Shifts between Water Blue and Wind Cyan)
    this.elementalGlowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 1.8,
      roughness: 0.1
    })

    // 1. Hips / Pelvis
    this.hips = new THREE.Group()
    this.hips.position.y = 1.35
    this.mesh.add(this.hips)

    const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.4, 0.48), this.dhotiMat)
    pelvis.castShadow = true
    this.hips.add(pelvis)

    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.14, 0.52), this.leatherMat)
    belt.position.y = 0.14
    this.hips.add(belt)

    const buckle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 16), this.goldPauldronMat)
    buckle.position.set(0, 0.14, 0.27)
    buckle.rotation.x = Math.PI / 2
    this.hips.add(buckle)

    const sideSash = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.65, 0.08), this.tunicMat)
    sideSash.position.set(-0.25, -0.22, 0.22)
    sideSash.rotation.z = -0.15
    sideSash.castShadow = true
    this.hips.add(sideSash)

    // 2. Torso & Tunic
    this.torso = new THREE.Group()
    this.torso.position.y = 0.28
    this.hips.add(this.torso)

    const chestTunic = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.76, 0.52), this.tunicMat)
    chestTunic.position.y = 0.38
    chestTunic.castShadow = true
    this.torso.add(chestTunic)

    const cowlFront = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.16, 8, 16), this.cowlMat)
    cowlFront.position.set(0, 0.78, 0.05)
    cowlFront.rotation.x = Math.PI / 2.3
    cowlFront.castShadow = true
    this.torso.add(cowlFront)

    // 3. Head & Hair
    this.head = new THREE.Group()
    this.head.position.y = 0.85
    this.torso.add(this.head)

    const face = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.48, 0.44), this.skinMat)
    face.position.y = 0.24
    face.castShadow = true
    this.head.add(face)

    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1c1917 })
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.05), eyeMat)
    eyeL.position.set(-0.11, 0.26, 0.23)
    this.head.add(eyeL)

    const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.05), eyeMat)
    eyeR.position.set(0.11, 0.26, 0.23)
    this.head.add(eyeR)

    const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.26, 0.54), this.hairMat)
    hairTop.position.set(0, 0.48, -0.02)
    this.head.add(hairTop)

    // 4. Flowing Sash
    this.sashNodes = []
    let prevNode = this.torso
    for (let i = 0; i < 4; i++) {
      const sashSegment = new THREE.Group()
      sashSegment.position.set(-0.15, i === 0 ? 0.65 : -0.24, -0.28)
      const sMesh = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.04), this.cowlMat)
      sMesh.position.y = -0.12
      sMesh.castShadow = true
      sashSegment.add(sMesh)
      prevNode.add(sashSegment)
      this.sashNodes.push(sashSegment)
      prevNode = sashSegment
    }

    // 5. Left Arm
    this.leftShoulder = new THREE.Group()
    this.leftShoulder.position.set(-0.54, 0.68, 0)
    this.torso.add(this.leftShoulder)

    const lSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), this.tunicMat)
    lSleeve.position.y = -0.1
    this.leftShoulder.add(lSleeve)

    const lBicep = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.3, 0.22), this.skinMat)
    lBicep.position.y = -0.3
    this.leftShoulder.add(lBicep)

    this.leftForearm = new THREE.Group()
    this.leftForearm.position.y = -0.45
    this.leftShoulder.add(this.leftForearm)

    const lVambrace = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.24), this.leatherMat)
    lVambrace.position.y = -0.21
    lVambrace.castShadow = true
    this.leftForearm.add(lVambrace)

    // 6. Right Arm (Pauldron & Elemental Weapon)
    this.rightShoulder = new THREE.Group()
    this.rightShoulder.position.set(0.54, 0.68, 0)
    this.torso.add(this.rightShoulder)

    const pauldron = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 12, 12, 0, Math.PI * 2, 0, Math.PI * 0.65),
      this.goldPauldronMat
    )
    pauldron.position.set(0.06, 0.08, 0)
    pauldron.rotation.z = -Math.PI / 4
    pauldron.castShadow = true
    this.rightShoulder.add(pauldron)

    const rBicep = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.24), this.skinMat)
    rBicep.position.y = -0.3
    this.rightShoulder.add(rBicep)

    this.rightForearm = new THREE.Group()
    this.rightForearm.position.y = -0.45
    this.rightShoulder.add(this.rightForearm)

    const rVambrace = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.24), this.leatherMat)
    rVambrace.position.y = -0.15
    this.rightForearm.add(rVambrace)

    // Aariv's Right Hand (clean, standard material)
    const rHand = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.24), this.skinMat)
    rHand.position.y = -0.36
    this.rightForearm.add(rHand)

    // Weapon Socket
    this.weaponSocket = new THREE.Group()
    this.weaponSocket.position.set(0, -0.42, 0.1)
    this.rightForearm.add(this.weaponSocket)
    this.buildWeapon('katana', 0x38bdf8)

    // 7. Legs
    this.leftThigh = new THREE.Group()
    this.leftThigh.position.set(-0.25, -0.15, 0)
    this.hips.add(this.leftThigh)

    const lDhotiThigh = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.55, 0.34), this.dhotiMat)
    lDhotiThigh.position.y = -0.27
    lDhotiThigh.castShadow = true
    this.leftThigh.add(lDhotiThigh)

    this.leftShin = new THREE.Group()
    this.leftShin.position.y = -0.55
    this.leftThigh.add(this.leftShin)

    const lBoot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.55, 0.28), this.leatherMat)
    lBoot.position.y = -0.27
    lBoot.castShadow = true
    this.leftShin.add(lBoot)

    const lFoot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.44), this.leatherMat)
    lFoot.position.set(0, -0.55, 0.08)
    lFoot.castShadow = true
    this.leftShin.add(lFoot)

    this.rightThigh = new THREE.Group()
    this.rightThigh.position.set(0.25, -0.15, 0)
    this.hips.add(this.rightThigh)

    const rDhotiThigh = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.55, 0.34), this.dhotiMat)
    rDhotiThigh.position.y = -0.27
    rDhotiThigh.castShadow = true
    this.rightThigh.add(rDhotiThigh)

    this.rightShin = new THREE.Group()
    this.rightShin.position.y = -0.55
    this.rightThigh.add(this.rightShin)

    const rBoot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.55, 0.28), this.leatherMat)
    rBoot.position.y = -0.27
    rBoot.castShadow = true
    this.rightShin.add(rBoot)

    const rFoot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.44), this.leatherMat)
    rFoot.position.set(0, -0.55, 0.08)
    rFoot.castShadow = true
    this.rightShin.add(rFoot)

    // 8. Dedicated Astra Elemental Charging Visual (Water & Wind)
    this.astraChargeGroup = new THREE.Group()
    this.astraChargeGroup.position.set(0, 0.35, 0.35)
    this.astraChargeGroup.visible = false
    this.torso.add(this.astraChargeGroup)

    // A. Water Charge Visual: Glowing azure water core, swirling fluid rings & orbiting droplets
    this.waterChargeMesh = new THREE.Group()
    const wCoreMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    })
    const wCore = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 12), wCoreMat)
    this.waterChargeMesh.add(wCore)

    const wRingMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
    const wRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.09, 8, 24), wRingMat)
    const wRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.07, 8, 20), wCoreMat)
    wRing1.rotation.x = Math.PI / 3
    wRing2.rotation.y = Math.PI / 4
    this.waterChargeMesh.add(wRing1)
    this.waterChargeMesh.add(wRing2)

    this.waterChargeDrops = []
    const wDropMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending
    })
    for (let d = 0; d < 6; d++) {
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), wDropMat)
      const a = (d / 6) * Math.PI * 2
      drop.position.set(Math.cos(a) * 0.48, Math.sin(a) * 0.48, (Math.random() - 0.5) * 0.2)
      drop.userData = { angle: a, radius: 0.48 + (d % 2) * 0.1, speed: 10 + d * 2 }
      this.waterChargeMesh.add(drop)
      this.waterChargeDrops.push(drop)
    }
    this.astraChargeGroup.add(this.waterChargeMesh)

    // B. Wind Charge Visual: Swirling silver-cyan vortex rings, air slashes & orbiting green leaves
    this.windChargeMesh = new THREE.Group()
    const windAirMat = new THREE.MeshBasicMaterial({
      color: 0xa5f3fc,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
    const windSilverMat = new THREE.MeshBasicMaterial({
      color: 0xf8fafc,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
    const wCrescent = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.09, 6, 24, Math.PI * 0.8), windSilverMat)
    const wTorus1 = new THREE.Mesh(new THREE.TorusGeometry(0.60, 0.07, 6, 20), windAirMat)
    const wTorus2 = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 6, 18), windAirMat)
    wTorus1.rotation.x = Math.PI / 2.5
    wTorus2.rotation.y = Math.PI / 3
    this.windChargeMesh.add(wCrescent)
    this.windChargeMesh.add(wTorus1)
    this.windChargeMesh.add(wTorus2)

    this.windChargeLeaves = []
    const leafCols = [0x22c55e, 0x15803d, 0x4ade80]
    for (let l = 0; l < 5; l++) {
      const lMat = new THREE.MeshBasicMaterial({
        color: leafCols[l % leafCols.length],
        side: THREE.DoubleSide
      })
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.09), lMat)
      const a = (l / 5) * Math.PI * 2
      leaf.position.set(Math.cos(a) * 0.52, (Math.random() - 0.5) * 0.35, Math.sin(a) * 0.52)
      leaf.userData = { angle: a, radius: 0.52 + (l % 2) * 0.15, speed: 14 + l * 2 }
      this.windChargeMesh.add(leaf)
      this.windChargeLeaves.push(leaf)
    }
    this.astraChargeGroup.add(this.windChargeMesh)

    // Dynamic charging point light
    this.chargeLight = new THREE.PointLight(0x38bdf8, 0, 5, 2)
    this.astraChargeGroup.add(this.chargeLight)
  }

  // ================= 2. FINAL BOSS KAALDHAR 3D RIG =================
  initKaaldharRig() {
    this.obsidianArmorMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.3,
      metalness: 0.85
    })
    this.kaaldharGoldMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.25,
      metalness: 0.9,
      emissive: 0x78350f,
      emissiveIntensity: 0.5
    })
    this.kaaldharMantleMat = new THREE.MeshStandardMaterial({
      color: 0x450a0a,
      roughness: 0.6
    })
    this.kaaldharEyeMat = new THREE.MeshBasicMaterial({
      color: 0xd97706 // starts amber for Earth phase
    })

    // 1. Hips
    this.hips = new THREE.Group()
    this.hips.position.y = 1.45
    this.mesh.add(this.hips)

    const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.48, 0.6), this.obsidianArmorMat)
    pelvis.castShadow = true
    this.hips.add(pelvis)

    const belt = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.2, 0.65), this.kaaldharGoldMat)
    belt.position.y = 0.16
    this.hips.add(belt)

    // 2. Heavy Obsidian Torso with Gold Inlay
    this.torso = new THREE.Group()
    this.torso.position.y = 0.32
    this.hips.add(this.torso)

    const chest = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 0.7), this.obsidianArmorMat)
    chest.position.y = 0.48
    chest.castShadow = true
    this.torso.add(chest)

    // Royal Gold Breastplate Crest
    const crest = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.74), this.kaaldharGoldMat)
    crest.position.set(0, 0.5, 0)
    this.torso.add(crest)

    // 3. Head & Royal 4-Spire Crown
    this.head = new THREE.Group()
    this.head.position.y = 1.05
    this.torso.add(this.head)

    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.58, 0.58), this.obsidianArmorMat)
    headMesh.position.y = 0.3
    headMesh.castShadow = true
    this.head.add(headMesh)

    // Glowing Elemental Eyes
    this.eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.06), this.kaaldharEyeMat)
    this.eyeL.position.set(-0.16, 0.32, 0.3)
    this.head.add(this.eyeL)

    this.eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.06), this.kaaldharEyeMat)
    this.eyeR.position.set(0.16, 0.32, 0.3)
    this.head.add(this.eyeR)

    // 4-Spire Spiked Crown
    const crownBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.2, 0.68), this.kaaldharGoldMat)
    crownBase.position.y = 0.58
    this.head.add(crownBase)

    for (let c = 0; c < 4; c++) {
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.55, 4), this.kaaldharGoldMat)
      const a = (c * Math.PI) / 2 + Math.PI / 4
      spire.position.set(Math.cos(a) * 0.3, 0.85, Math.sin(a) * 0.3)
      this.head.add(spire)
    }

    // Heavy Curved Demon Horns
    const hornGeo = new THREE.ConeGeometry(0.14, 0.85, 6)
    hornGeo.rotateX(-Math.PI / 4)
    const hornL = new THREE.Mesh(hornGeo, this.obsidianArmorMat)
    hornL.position.set(-0.35, 0.8, 0.05)
    hornL.rotation.z = 0.4
    this.head.add(hornL)

    const hornR = new THREE.Mesh(hornGeo, this.obsidianArmorMat)
    hornR.position.set(0.35, 0.8, 0.05)
    hornR.rotation.z = -0.4
    this.head.add(hornR)

    // Flowing Crimson Royal Mantle
    this.sashNodes = []
    let prevNode = this.torso
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Group()
      seg.position.set(0, i === 0 ? 0.75 : -0.3, -0.38)
      const sMesh = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.35, 0.06), this.kaaldharMantleMat)
      sMesh.position.y = -0.16
      sMesh.castShadow = true
      seg.add(sMesh)
      prevNode.add(seg)
      this.sashNodes.push(seg)
      prevNode = seg
    }

    // 4. Arms
    this.leftShoulder = new THREE.Group()
    this.leftShoulder.position.set(-0.75, 0.85, 0)
    this.torso.add(this.leftShoulder)

    const lPauldron = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), this.kaaldharGoldMat)
    lPauldron.position.y = 0.08
    this.leftShoulder.add(lPauldron)

    const lBicep = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.5, 0.32), this.obsidianArmorMat)
    lBicep.position.y = -0.25
    this.leftShoulder.add(lBicep)

    this.leftForearm = new THREE.Group()
    this.leftForearm.position.y = -0.52
    this.leftShoulder.add(this.leftForearm)

    const lForearmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.48, 0.3), this.obsidianArmorMat)
    lForearmMesh.position.y = -0.24
    this.leftForearm.add(lForearmMesh)

    this.rightShoulder = new THREE.Group()
    this.rightShoulder.position.set(0.75, 0.85, 0)
    this.torso.add(this.rightShoulder)

    const rPauldron = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), this.kaaldharGoldMat)
    rPauldron.position.y = 0.08
    this.rightShoulder.add(rPauldron)

    const rBicep = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.5, 0.32), this.obsidianArmorMat)
    rBicep.position.y = -0.25
    this.rightShoulder.add(rBicep)

    this.rightForearm = new THREE.Group()
    this.rightForearm.position.y = -0.52
    this.rightShoulder.add(this.rightForearm)

    const rForearmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.48, 0.3), this.obsidianArmorMat)
    rForearmMesh.position.y = -0.24
    this.rightForearm.add(rForearmMesh)

    // Weapon Socket: Kaaldhar's Great Cleaver
    this.weaponSocket = new THREE.Group()
    this.weaponSocket.position.set(0, -0.48, 0.12)
    this.rightForearm.add(this.weaponSocket)
    this.buildWeapon('kaaldhar_cleaver', 0xd97706)

    // 5. Heavy Armored Legs
    this.leftThigh = new THREE.Group()
    this.leftThigh.position.set(-0.34, -0.18, 0)
    this.hips.add(this.leftThigh)

    const lThigh = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.65, 0.4), this.obsidianArmorMat)
    lThigh.position.y = -0.32
    lThigh.castShadow = true
    this.leftThigh.add(lThigh)

    this.leftShin = new THREE.Group()
    this.leftShin.position.y = -0.65
    this.leftThigh.add(this.leftShin)

    const lShin = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.62, 0.34), this.obsidianArmorMat)
    lShin.position.y = -0.3
    lShin.castShadow = true
    this.leftShin.add(lShin)

    const lFoot = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.52), this.kaaldharGoldMat)
    lFoot.position.set(0, -0.62, 0.1)
    lFoot.castShadow = true
    this.leftShin.add(lFoot)

    this.rightThigh = new THREE.Group()
    this.rightThigh.position.set(0.34, -0.18, 0)
    this.hips.add(this.rightThigh)

    const rThigh = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.65, 0.4), this.obsidianArmorMat)
    rThigh.position.y = -0.32
    rThigh.castShadow = true
    this.rightThigh.add(rThigh)

    this.rightShin = new THREE.Group()
    this.rightShin.position.y = -0.65
    this.rightThigh.add(this.rightShin)

    const rShin = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.62, 0.34), this.obsidianArmorMat)
    rShin.position.y = -0.3
    rShin.castShadow = true
    this.rightShin.add(rShin)

    const rFoot = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.18, 0.52), this.kaaldharGoldMat)
    rFoot.position.set(0, -0.62, 0.1)
    rFoot.castShadow = true
    this.rightShin.add(rFoot)

    // Boss Aura Light
    this.bossAuraLight = new THREE.PointLight(0xd97706, 2.2, 7, 2)
    this.bossAuraLight.position.set(0, 1.4, 0.5)
    this.mesh.add(this.bossAuraLight)

    // Dedicated Boss/Enemy Astra Elemental Charging Visual (Earth, Fire, Sky)
    this.initEnemyElementalChargeRig()
  }

  // Common Enemy Elemental Charging Visuals (Earth, Fire, Sky)
  initEnemyElementalChargeRig() {
    this.kaaldharChargeGroup = new THREE.Group()
    this.kaaldharChargeGroup.position.set(0, 0.45, 0.45)
    this.kaaldharChargeGroup.visible = false
    this.torso.add(this.kaaldharChargeGroup)

    // A. Earth Charge: Amber/brown tectonic rings and orbiting rock fragments (proper compact size)
    this.earthChargeMesh = new THREE.Group()
    const eRingMat = new THREE.MeshBasicMaterial({
      color: 0xd97706,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
    const eRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.05, 8, 20), eRingMat)
    eRing.rotation.x = Math.PI / 3
    this.earthChargeMesh.add(eRing)
    this.earthRockShards = []
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.9 })
    for (let r = 0; r < 5; r++) {
      const shard = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 0.10), rockMat)
      const a = (r / 5) * Math.PI * 2
      shard.position.set(Math.cos(a) * 0.38, (Math.random() - 0.5) * 0.15, Math.sin(a) * 0.38)
      shard.userData = { angle: a, radius: 0.38, speed: 8 + r * 2 }
      this.earthChargeMesh.add(shard)
      this.earthRockShards.push(shard)
    }
    this.kaaldharChargeGroup.add(this.earthChargeMesh)

    // B. Fire Charge: Roaring golden-orange fireball and flame rings (proper compact size)
    this.fireChargeMesh = new THREE.Group()
    const fCoreMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending
    })
    const fCore = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), fCoreMat)
    this.fireChargeMesh.add(fCore)
    const fRingMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
    const fRing = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.04, 8, 18), fRingMat)
    fRing.rotation.x = Math.PI / 2.5
    this.fireChargeMesh.add(fRing)
    this.kaaldharChargeGroup.add(this.fireChargeMesh)

    // C. Sky Charge: Cosmic purple plasma and electric blue lightning rings (proper compact size)
    this.skyChargeMesh = new THREE.Group()
    const sCoreMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending
    })
    const sCore = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 10), sCoreMat)
    this.skyChargeMesh.add(sCore)
    const sRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    })
    const sRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 20), sRingMat)
    sRing.rotation.y = Math.PI / 4
    this.skyChargeMesh.add(sRing)
    this.kaaldharChargeGroup.add(this.skyChargeMesh)

    // Dynamic charge light for boss
    this.kaaldharChargeLight = new THREE.PointLight(0xd97706, 0, 5, 2)
    this.kaaldharChargeGroup.add(this.kaaldharChargeLight)
  }

  // ================= 3. ASUR DEMON LORDS 3D RIG =================
  initAsurRig(auraColorHex) {
    this.demonSkinMat = new THREE.MeshStandardMaterial({
      color: 0x3f3f46,
      roughness: 0.65,
      metalness: 0.2
    })
    this.demonDhotiMat = new THREE.MeshStandardMaterial({
      color: 0x991b1b,
      roughness: 0.6
    })
    this.demonGoldMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.3,
      metalness: 0.8
    })
    this.demonHornMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.4
    })
    this.demonEyeMat = new THREE.MeshBasicMaterial({
      color: auraColorHex
    })

    this.hips = new THREE.Group()
    this.hips.position.y = 1.35
    this.mesh.add(this.hips)

    const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.42, 0.52), this.demonDhotiMat)
    pelvis.castShadow = true
    this.hips.add(pelvis)

    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.16, 0.56), this.demonGoldMat)
    belt.position.y = 0.14
    this.hips.add(belt)

    this.torso = new THREE.Group()
    this.torso.position.y = 0.28
    this.hips.add(this.torso)

    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.82, 0.58), this.demonSkinMat)
    chest.position.y = 0.41
    chest.castShadow = true
    this.torso.add(chest)

    const harness = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.35, 0.62), this.demonGoldMat)
    harness.position.set(0, 0.45, 0)
    this.torso.add(harness)

    this.head = new THREE.Group()
    this.head.position.y = 0.88
    this.torso.add(this.head)

    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.52, 0.52), this.demonSkinMat)
    headMesh.position.y = 0.26
    headMesh.castShadow = true
    this.head.add(headMesh)

    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.06), this.demonEyeMat)
    eyeL.position.set(-0.14, 0.28, 0.27)
    this.head.add(eyeL)

    const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.06), this.demonEyeMat)
    eyeR.position.set(0.14, 0.28, 0.27)
    this.head.add(eyeR)

    const crown = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.16, 0.58), this.demonGoldMat)
    crown.position.y = 0.48
    this.head.add(crown)

    const hornGeo = new THREE.ConeGeometry(0.12, 0.65, 6)
    hornGeo.rotateX(-Math.PI / 5)

    const hornL = new THREE.Mesh(hornGeo, this.demonHornMat)
    hornL.position.set(-0.28, 0.68, 0.08)
    hornL.rotation.z = 0.35
    this.head.add(hornL)

    const hornR = new THREE.Mesh(hornGeo, this.demonHornMat)
    hornR.position.set(0.28, 0.68, 0.08)
    hornR.rotation.z = -0.35
    this.head.add(hornR)

    this.sashNodes = []
    let prevNode = this.torso
    for (let i = 0; i < 4; i++) {
      const sashSegment = new THREE.Group()
      sashSegment.position.set(0, i === 0 ? 0.6 : -0.25, -0.32)
      const sMesh = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.28, 0.05), this.demonDhotiMat)
      sMesh.position.y = -0.14
      sMesh.castShadow = true
      sashSegment.add(sMesh)
      prevNode.add(sashSegment)
      this.sashNodes.push(sashSegment)
      prevNode = sashSegment
    }

    this.leftShoulder = new THREE.Group()
    this.leftShoulder.position.set(-0.62, 0.72, 0)
    this.torso.add(this.leftShoulder)

    const lPauldron = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), this.demonGoldMat)
    lPauldron.position.y = 0.06
    this.leftShoulder.add(lPauldron)

    const lArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.46, 0.28), this.demonSkinMat)
    lArmMesh.position.y = -0.23
    this.leftShoulder.add(lArmMesh)

    this.leftForearm = new THREE.Group()
    this.leftForearm.position.y = -0.46
    this.leftShoulder.add(this.leftForearm)

    const lForearmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.42, 0.26), this.demonSkinMat)
    lForearmMesh.position.y = -0.21
    this.leftForearm.add(lForearmMesh)

    this.rightShoulder = new THREE.Group()
    this.rightShoulder.position.set(0.62, 0.72, 0)
    this.torso.add(this.rightShoulder)

    const rPauldron = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), this.demonGoldMat)
    rPauldron.position.y = 0.06
    this.rightShoulder.add(rPauldron)

    const rArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.46, 0.28), this.demonSkinMat)
    rArmMesh.position.y = -0.23
    this.rightShoulder.add(rArmMesh)

    this.rightForearm = new THREE.Group()
    this.rightForearm.position.y = -0.46
    this.rightShoulder.add(this.rightForearm)

    const rForearmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.42, 0.26), this.demonSkinMat)
    rForearmMesh.position.y = -0.21
    this.rightForearm.add(rForearmMesh)

    this.weaponSocket = new THREE.Group()
    this.weaponSocket.position.set(0, -0.42, 0.1)
    this.rightForearm.add(this.weaponSocket)
    this.buildWeapon('demon_cleaver', auraColorHex)

    this.leftThigh = new THREE.Group()
    this.leftThigh.position.set(-0.28, -0.15, 0)
    this.hips.add(this.leftThigh)

    const lThigh = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.58, 0.35), this.demonDhotiMat)
    lThigh.position.y = -0.29
    lThigh.castShadow = true
    this.leftThigh.add(lThigh)

    this.leftShin = new THREE.Group()
    this.leftShin.position.y = -0.58
    this.leftThigh.add(this.leftShin)

    const lShin = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.55, 0.29), this.demonSkinMat)
    lShin.position.y = -0.27
    lShin.castShadow = true
    this.leftShin.add(lShin)

    const lFoot = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.46), this.demonSkinMat)
    lFoot.position.set(0, -0.55, 0.08)
    lFoot.castShadow = true
    this.leftShin.add(lFoot)

    this.rightThigh = new THREE.Group()
    this.rightThigh.position.set(0.28, -0.15, 0)
    this.hips.add(this.rightThigh)

    const rThigh = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.58, 0.35), this.demonDhotiMat)
    rThigh.position.y = -0.29
    rThigh.castShadow = true
    this.rightThigh.add(rThigh)

    this.rightShin = new THREE.Group()
    this.rightShin.position.y = -0.58
    this.rightThigh.add(this.rightShin)

    const rShin = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.55, 0.29), this.demonSkinMat)
    rShin.position.y = -0.27
    rShin.castShadow = true
    this.rightShin.add(rShin)

    const rFoot = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.46), this.demonSkinMat)
    rFoot.position.set(0, -0.55, 0.08)
    rFoot.castShadow = true
    this.rightShin.add(rFoot)

    this.auraLight = new THREE.PointLight(auraColorHex, 1.4, 5, 2)
    this.auraLight.position.set(0, 1.2, 0.5)
    this.mesh.add(this.auraLight)

    // Dedicated Elemental Charging Rig for Asurs (Prithvi, Agni, Aakash)
    this.initEnemyElementalChargeRig()
  }

  // Weapon Construction
  buildWeapon(type, accentColorHex) {
    while (this.weaponSocket.children.length > 0) {
      this.weaponSocket.remove(this.weaponSocket.children[0])
    }

    const weaponGroup = new THREE.Group()
    const darkHiltMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.4 })

    if (this.isPlayer) {
      // Aariv: Elemental Katana
      const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 })
      const antiqueGoldMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.25 })
      this.bladeAuraMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 1.2,
        metalness: 0.8
      })

      const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.46, 8), darkHiltMat)
      hilt.rotation.x = Math.PI / 2
      weaponGroup.add(hilt)

      const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), antiqueGoldMat)
      pommel.position.z = -0.24
      weaponGroup.add(pommel)

      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.08, 0.09), antiqueGoldMat)
      guard.position.z = 0.24
      weaponGroup.add(guard)

      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 1.48), steelMat)
      blade.position.set(0, 0, 1.0)
      blade.castShadow = true
      weaponGroup.add(blade)

      // Katana fuller
    const runeFuller = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.04, 1.15), steelMat)
      runeFuller.position.set(0, 0, 0.9)
      weaponGroup.add(runeFuller)

      const tipGeo = new THREE.ConeGeometry(0.08, 0.24, 4)
      tipGeo.rotateX(Math.PI / 2)
      const tip = new THREE.Mesh(tipGeo, steelMat)
      tip.position.set(0, 0, 1.84)
      weaponGroup.add(tip)

      // Dynamic glowing blade edge for Aariv
      this.katanaEdgeMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.054, 0.04, 1.48),
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending
        })
      )
      this.katanaEdgeMesh.position.set(0, 0.06, 1.0)
      weaponGroup.add(this.katanaEdgeMesh)
    } else if (this.isKaaldhar) {
      // Kaaldhar: Giant Colossal Obsidian Greatsword
      const bladeMat = new THREE.MeshStandardMaterial({ color: 0x111115, metalness: 0.85, roughness: 0.25 })
      this.kaaldharBladeRuneMat = new THREE.MeshStandardMaterial({
        color: 0xd97706,
        emissive: 0xd97706,
        emissiveIntensity: 1.5
      })

      const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.75, 8), darkHiltMat)
      hilt.rotation.x = Math.PI / 2
      weaponGroup.add(hilt)

      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.38, 2.1), bladeMat)
      blade.position.set(0, 0, 1.35)
      blade.castShadow = true
      weaponGroup.add(blade)

      const runeLine = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 1.8), this.kaaldharBladeRuneMat)
      runeLine.position.set(0, 0.15, 1.35)
      weaponGroup.add(runeLine)
    } else {
      // 10 Asurs' Cleaver
      const demonWeaponMat = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.8, roughness: 0.3 })
      const demonEdgeMat = new THREE.MeshStandardMaterial({
        color: accentColorHex,
        emissive: accentColorHex,
        emissiveIntensity: 1.2
      })

      const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 8), darkHiltMat)
      hilt.rotation.x = Math.PI / 2
      weaponGroup.add(hilt)

      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.28, 1.65), demonWeaponMat)
      blade.position.set(0, 0, 1.1)
      blade.castShadow = true
      weaponGroup.add(blade)

      const edge = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 1.65), demonEdgeMat)
      edge.position.set(0, 0.14, 1.1)
      weaponGroup.add(edge)
    }

    this.weaponSocket.add(weaponGroup)
  }

  setAarivElement(elementName) {
    this.selectedAstra = elementName
    const isWater = elementName === 'WATER_ASTRA'
    const colHex = isWater ? 0x38bdf8 : 0xecfeff
    if (this.bladeAuraMat) {
      this.bladeAuraMat.color.setHex(colHex)
      this.bladeAuraMat.emissive.setHex(isWater ? 0x0284c7 : 0x06b6d4)
    }
    if (this.katanaEdgeMesh && this.katanaEdgeMesh.material) {
      this.katanaEdgeMesh.material.color.setHex(colHex)
    }
  }

  // Water Shield on Aariv
  activateWaterShield(hp = 25, duration = 4.0) {
    this.waterShieldHp = hp
    this.waterShieldTimer = duration
  }

  // Switch Kaaldhar Boss Phase (1 = Earth, 2 = Fire, 3 = Sky)
  setKaaldharPhase(phaseNumber) {
    this.bossPhase = phaseNumber
    let colHex = 0xd97706
    if (phaseNumber === 2) colHex = 0xea580c // Fire
    if (phaseNumber === 3) colHex = 0xa855f7 // Sky

    if (this.kaaldharEyeMat) {
      this.kaaldharEyeMat.color.setHex(colHex)
    }
    if (this.kaaldharBladeRuneMat) {
      this.kaaldharBladeRuneMat.color.setHex(colHex)
      this.kaaldharBladeRuneMat.emissive.setHex(colHex)
    }
    if (this.bossAuraLight) {
      this.bossAuraLight.color.setHex(colHex)
      this.bossAuraLight.intensity = phaseNumber === 3 ? 3.5 : 2.4
    }
  }

  setFacing(direction) {
    if (this.facingDirection === direction) return
    this.facingDirection = direction
    this.targetRotationY = direction === 'right' ? Math.PI / 2 : -Math.PI / 2
  }

  attackLight() {
    if (this.isAttacking) {
      if (this.attackProgress > 0.40 && this.attackProgress < 0.98) {
        this.bufferedAttack = 'light'
      }
      return false
    }
    if (this.dead || this.isBlocking || this.isDashing) return false

    this.isAttacking = true
    this.hasHitCurrentAttack = false
    this.attackProgress = 0
    this.attackType = `light_${this.comboStep}`
    this.attackDuration = this.isPlayer
      ? (this.comboStep === 3 ? 0.30 : 0.22)
      : (this.comboStep === 3 ? 0.38 : 0.28)
    this.state = 'attack'
    this.bufferedAttack = null

    const fwd = this.facingDirection === 'right' ? 1 : -1
    const lunge = this.comboStep === 3 ? 6.8 : (this.comboStep === 2 ? 5.2 : 4.0)
    this.velocity.x = fwd * lunge

    const currentCombo = this.comboStep
    this.comboResetTimer = 0.85
    this.comboStep = (this.comboStep % 3) + 1

    if (this.isPlayer && window.gameInstance) {
      window.gameInstance.notifyAarivAttack(`light_${currentCombo}`)
    }
    return true
  }

  attackKick() {
    if (this.isAttacking) {
      if (this.attackProgress > 0.40 && this.attackProgress < 0.98) {
        this.bufferedAttack = 'kick'
      }
      return false
    }
    if (this.dead || this.isBlocking || this.isDashing) return false

    this.isAttacking = true
    this.hasHitCurrentAttack = false
    this.attackProgress = 0
    this.attackType = 'heavy_kick'
    this.attackDuration = this.isPlayer ? 0.32 : 0.42
    this.state = 'attack'
    this.bufferedAttack = null

    const fwd = this.facingDirection === 'right' ? 1 : -1
    this.velocity.x = fwd * 5.8

    if (this.isPlayer && window.gameInstance) {
      window.gameInstance.notifyAarivAttack('kick')
    }
    return true
  }

  // Cast Astra (Water or Wind for Aariv; Earth/Fire/Sky for Kaaldhar)
  attackAstra(astraId) {
    if (this.isAttacking || this.dead || this.isBlocking || this.isDashing) return false

    this.isAttacking = true
    this.hasHitCurrentAttack = false
    this.attackProgress = 0
    this.attackType = 'astra'
    this.currentAstraId = astraId
    this.attackDuration = 0.65
    this.astraReleased = false
    this.attackHitboxActive = false
    this.state = 'attack'
    return true
  }

  dash(customDir = null) {
    if (this.isAttacking || this.dead || this.isDashing) return
    this.isDashing = true
    this.dashTimer = 0.26
    this.invulnerableTimer = 0.34
    this.state = 'dash'

    let dir = customDir
    if (dir === null || dir === undefined) {
      dir = this.facingDirection === 'right' ? 1 : -1
    }
    this.velocity.x = dir * 22

    if (this.isPlayer && window.gameInstance) {
      window.gameInstance.notifyAarivAttack('dash')
    }
  }

  setBlock(isBlocking) {
    if (this.isAttacking || this.dead || this.isDashing) return
    this.isBlocking = isBlocking
    if (isBlocking && this.isGrounded) {
      this.state = 'block'
      this.velocity.x = 0
      if (this.isPlayer && window.gameInstance) {
        window.gameInstance.notifyAarivAttack('block')
      }
    } else if (!isBlocking && this.isPlayer && window.gameInstance) {
      window.gameInstance.notifyAarivIdle()
    }
  }

  jump(dir = 0) {
    if (!this.isGrounded || this.dead || this.isAttacking) return
    this.velocity.y = 16.0
    if (dir !== 0) {
      this.velocity.x = dir * (this.speed * 0.88)
    }
    this.isGrounded = false
    this.state = 'jump'

    if (window.audioManager) {
      audioManager.play('jump')
    }
  }

  takeDamage(amount, knockbackDir = 1, isAirborne = false) {
    if (this.dead || this.invulnerableTimer > 0) return 0

    let incoming = amount

    // Water Shield mitigation for Aariv
    if (this.isPlayer && this.waterShieldHp > 0) {
      const absorbed = Math.min(incoming, this.waterShieldHp)
      this.waterShieldHp -= absorbed
      incoming -= absorbed
      if (this.waterShieldHp <= 0) {
        this.waterShieldTimer = 0
      }
    }

    let actualDamage = incoming
    if (this.isBlocking) {
      actualDamage = Math.round(incoming * 0.2) // 80% block mitigation
      this.velocity.x = knockbackDir * 3.5
      if (window.audioManager) audioManager.play('block')
    } else {
      const isHeavy = amount >= 18
      this.velocity.x = knockbackDir * (isHeavy ? 9.5 : 5.8)
      if (isAirborne || isHeavy) {
        this.velocity.y = isAirborne ? 5.5 : 2.5
      } else {
        this.velocity.y = 0
      }
      if (this.attackType === 'astra' && !this.astraReleased) {
        // Hyper-armor poise during Astra casting: Aariv still takes damage but cast is not cancelled!
        this.state = 'attack'
        this.invulnerableTimer = 0.16
      } else {
        this.state = 'hit'
        this.isAttacking = false
        this.invulnerableTimer = 0.16
        if (this.astraChargeGroup) this.astraChargeGroup.visible = false
        if (this.chargeLight) this.chargeLight.intensity = 0
        if (this.kaaldharChargeGroup) this.kaaldharChargeGroup.visible = false
        if (this.kaaldharChargeLight) this.kaaldharChargeLight.intensity = 0
      }
    }

    this.hp = Math.max(0, this.hp - actualDamage)

    // Build Astra energy on receiving hits
    if (this.isPlayer) {
      this.astraMeter = Math.min(100, this.astraMeter + actualDamage * 0.5)
    }

    if (this.hp <= 0) {
      this.die()
    }

    return actualDamage
  }

  die() {
    this.dead = true
    this.hp = 0
    this.state = 'dead'
    this.isAttacking = false
    this.velocity.set(0, 0, 0)
  }

  update(deltaTime) {
    this.animTime += deltaTime

    // Cooldown timers
    if (this.waterCooldownTimer > 0) {
      this.waterCooldownTimer = Math.max(0, this.waterCooldownTimer - deltaTime)
    }
    if (this.windCooldownTimer > 0) {
      this.windCooldownTimer = Math.max(0, this.windCooldownTimer - deltaTime)
    }

    // Water Shield decay
    if (this.waterShieldTimer > 0) {
      this.waterShieldTimer -= deltaTime
      if (this.waterShieldTimer <= 0) {
        this.waterShieldHp = 0
      }
    }

    // Passive Astra energy regen for player
    if (this.isPlayer && !this.dead && this.astraMeter < 100) {
      this.astraMeter = Math.min(100, this.astraMeter + 4.0 * deltaTime)
    }

    // Combo reset timer
    if (this.comboResetTimer > 0) {
      this.comboResetTimer -= deltaTime
      if (this.comboResetTimer <= 0) {
        this.comboStep = 1
      }
    }

    // Invulnerability cooldown
    if (this.invulnerableTimer > 0) {
      this.invulnerableTimer -= deltaTime
      this.mesh.visible = Math.sin(this.animTime * 40) > -0.2
    } else {
      this.mesh.visible = true
    }

    // Dash timer
    if (this.isDashing) {
      this.dashTimer -= deltaTime
      if (this.dashTimer <= 0) {
        this.isDashing = false
      }
    }

    // Smooth rotational slerp for facing direction
    const rotDiff = this.targetRotationY - this.currentRotationY
    this.currentRotationY += rotDiff * Math.min(1.0, deltaTime * 18)
    this.mesh.rotation.y = this.currentRotationY

    // Gravity & Physics
    if (!this.isGrounded) {
      this.velocity.y -= 38 * deltaTime
    }

    this.mesh.position.x += this.velocity.x * deltaTime
    this.mesh.position.y += this.velocity.y * deltaTime

    // Friction
    if (this.isGrounded) {
      if (!this.isMovingInput && !this.isDashing && !this.isAttacking) {
        this.velocity.x *= Math.max(0, 1.0 - deltaTime * 9.5)
        if (Math.abs(this.velocity.x) < 0.15) this.velocity.x = 0
      }
    } else {
      this.velocity.x *= Math.max(0, 1.0 - deltaTime * 1.5)
    }

    // Floor clamp
    if (this.mesh.position.y <= 0) {
      this.mesh.position.y = 0
      this.velocity.y = 0
      this.isGrounded = true
    } else {
      this.isGrounded = false
    }

    // Arena Horizontal clamp (-18 to 18)
    this.mesh.position.x = Math.max(-18, Math.min(18, this.mesh.position.x))
    this.mesh.position.z = 0

    this.updateAnimation(deltaTime)
    this.updateHitboxes()
  }

  updateAnimation(deltaTime) {
    this.hips.position.y = this.isKaaldhar ? 1.45 : 1.35
    this.hips.rotation.set(0, 0, 0)
    this.torso.rotation.set(0, 0, 0)
    this.head.rotation.set(0, 0, 0)
    this.leftShoulder.rotation.set(0, 0, 0)
    this.rightShoulder.rotation.set(0, 0, 0)
    this.leftForearm.rotation.set(0, 0, 0)
    this.rightForearm.rotation.set(0, 0, 0)
    this.leftThigh.rotation.set(0, 0, 0)
    this.rightThigh.rotation.set(0, 0, 0)
    this.leftShin.rotation.set(0, 0, 0)
    this.rightShin.rotation.set(0, 0, 0)

    const velX = this.velocity.x
    for (let i = 0; i < this.sashNodes.length; i++) {
      const node = this.sashNodes[i]
      const wave = Math.sin(this.animTime * 10 - i * 0.8) * 0.25
      const trail = -velX * 0.04
      node.rotation.x = wave + 0.35 + Math.abs(trail)
      node.rotation.z = trail * 0.5
    }

    if (this.state === 'dead') {
      this.hips.position.y = 0.3
      this.hips.rotation.x = -Math.PI / 2.2
      this.torso.rotation.x = 0.2
      this.rightShoulder.rotation.z = 1.2
      this.leftShoulder.rotation.z = -1.2
      return
    }

    if (this.state === 'hit') {
      if (this.invulnerableTimer <= 0.01) {
        this.state = this.isGrounded ? 'idle' : 'jump'
        return
      }
      const p = Math.max(0, this.invulnerableTimer / 0.16)
      const recoil = Math.sin(p * Math.PI)
      this.torso.rotation.x = -0.32 * recoil
      this.head.rotation.x = -0.25 * recoil
      this.rightShoulder.rotation.x = 0.45 * recoil
      this.leftShoulder.rotation.x = 0.45 * recoil
      this.hips.position.y = (this.isKaaldhar ? 1.45 : 1.35) - 0.06 * recoil
      return
    }

    // Attacks & Casting
    if (this.isAttacking) {
      if (!this.attackDuration || isNaN(this.attackDuration) || this.attackDuration <= 0) {
        this.attackDuration = 0.3
      }
      this.attackProgress += deltaTime / this.attackDuration
      const p = Math.min(1.0, this.attackProgress)

      if (this.attackType === 'light_1') {
        const snap = p < 0.32 ? (p / 0.32) * 0.2 : 0.2 + ((p - 0.32) / 0.68) * 0.8
        const swing = Math.sin(snap * Math.PI)
        this.torso.rotation.y = -swing * 0.82
        this.torso.rotation.x = -swing * 0.22
        this.rightShoulder.rotation.set(swing * 1.6, swing * 0.45, -swing * 1.1)
        this.rightForearm.rotation.x = swing * 0.9
        this.leftShoulder.rotation.x = -swing * 0.5
        this.attackHitboxActive = p >= 0.20 && p <= 0.65
      } else if (this.attackType === 'light_2') {
        const snap = p < 0.28 ? (p / 0.28) * 0.2 : 0.2 + ((p - 0.28) / 0.72) * 0.8
        const swing = Math.sin(snap * Math.PI)
        this.hips.rotation.y = swing * 0.65
        this.torso.rotation.y = swing * 1.05
        this.rightShoulder.rotation.set(-swing * 1.3, -swing * 0.75, swing * 1.45)
        this.rightForearm.rotation.y = swing * 1.2
        this.attackHitboxActive = p >= 0.20 && p <= 0.68
      } else if (this.attackType === 'light_3') {
        const snap = p < 0.35 ? (p / 0.35) * 0.25 : 0.25 + ((p - 0.35) / 0.65) * 0.75
        const swing = Math.sin(snap * Math.PI)
        this.torso.rotation.x = -swing * 0.42
        this.torso.rotation.y = -swing * 0.3
        this.rightShoulder.rotation.set(swing * 2.7, 0, -swing * 0.4)
        this.rightForearm.rotation.x = swing * 1.1
        this.attackHitboxActive = p >= 0.24 && p <= 0.75
      } else if (this.attackType === 'heavy_kick') {
        const swing = Math.sin(p * Math.PI)
        this.hips.rotation.y = swing * 1.55
        this.leftThigh.rotation.x = swing * 0.35
        this.rightThigh.rotation.set(-swing * 1.65, 0, swing * 0.45)
        this.rightShin.rotation.x = p < 0.5 ? 0.8 * (1 - p * 2) : swing * 0.6
        this.torso.rotation.x = -swing * 0.35
        this.torso.rotation.z = -swing * 0.3
        this.attackHitboxActive = p >= 0.22 && p <= 0.68
      } else if (this.attackType === 'astra') {
        const swing = Math.sin(p * Math.PI)
        const id = this.currentAstraId

        if (id === 'WATER_ASTRA') {
          this.attackHitboxActive = false // Strictly no melee sword damage during Astra cast

          if (p < 0.42) {
            // Channeling: draw arms back in fluid pose, gather water energy
            const charge = p / 0.42
            this.torso.rotation.x = -0.35 * charge
            this.torso.rotation.y = -0.25 * charge
            this.rightShoulder.rotation.set(-0.8 * charge, -0.4 * charge, 0.6 * charge)
            this.leftShoulder.rotation.set(-0.6 * charge, 0.4 * charge, -0.6 * charge)
            this.rightForearm.rotation.x = 1.2 * charge
            this.leftForearm.rotation.x = 1.0 * charge

            // Visual: bright swirling water vortex expands around hands/chest
            if (this.astraChargeGroup) {
              this.astraChargeGroup.visible = true
              if (this.waterChargeMesh) {
                this.waterChargeMesh.visible = true
                this.waterChargeMesh.scale.setScalar(0.28 + 0.35 * charge)
                this.waterChargeMesh.rotation.y += 14 * deltaTime
                this.waterChargeMesh.rotation.z += 10 * deltaTime
                if (this.waterChargeDrops) {
                  this.waterChargeDrops.forEach(d => {
                    d.userData.angle += d.userData.speed * deltaTime
                    d.position.x = Math.cos(d.userData.angle) * d.userData.radius
                    d.position.y = Math.sin(d.userData.angle) * d.userData.radius
                  })
                }
              }
              if (this.windChargeMesh) this.windChargeMesh.visible = false
              if (this.chargeLight) {
                this.chargeLight.color.setHex(0x38bdf8)
                this.chargeLight.intensity = 3.2 * charge
              }
            }
          } else {
            // Release: thrust both arms forward
            const releaseP = (p - 0.42) / 0.58
            const release = Math.sin(releaseP * Math.PI)
            this.torso.rotation.x = 0.38 * release
            this.torso.rotation.y = 0.25 * release
            this.rightShoulder.rotation.set(1.8 * release, 0.3 * release, -0.2)
            this.leftShoulder.rotation.set(1.6 * release, -0.3 * release, 0.2)
            this.rightForearm.rotation.x = 0.5 * release
            this.leftForearm.rotation.x = 0.5 * release
            this.hips.position.y = 1.35 + 0.1 * release

            // Hide charging aura on release (energy bursts out into projectile!)
            if (this.astraChargeGroup) this.astraChargeGroup.visible = false
            if (this.chargeLight) this.chargeLight.intensity = 0

            // TRIGGER PROJECTILE RELEASE ONCE AT RELEASE FRAME
            if (!this.astraReleased) {
              this.astraReleased = true
              if (this.onAstraRelease) {
                this.onAstraRelease('WATER_ASTRA')
              }
            }
          }
        } else if (id === 'WIND_ASTRA') {
          this.attackHitboxActive = false // Strictly no melee sword damage during Astra cast

          if (p < 0.38) {
            // Windup: crouch and pull hands to hip, gathering cyclonic air
            const charge = p / 0.38
            this.torso.rotation.y = -0.75 * charge
            this.torso.rotation.x = 0.25 * charge
            this.rightShoulder.rotation.set(0.6 * charge, -0.8 * charge, -0.4 * charge)
            this.leftShoulder.rotation.set(0.4 * charge, 0.4 * charge, 0.2 * charge)
            this.hips.position.y = 1.35 - 0.15 * charge

            // Visual: bright swirling wind spirals & leaves expand around Aariv
            if (this.astraChargeGroup) {
              this.astraChargeGroup.visible = true
              if (this.windChargeMesh) {
                this.windChargeMesh.visible = true
                this.windChargeMesh.scale.setScalar(0.28 + 0.35 * charge)
                this.windChargeMesh.rotation.y += 22 * deltaTime
                this.windChargeMesh.rotation.x += 12 * deltaTime
                if (this.windChargeLeaves) {
                  this.windChargeLeaves.forEach(l => {
                    l.userData.angle += l.userData.speed * deltaTime
                    l.position.x = Math.cos(l.userData.angle) * l.userData.radius
                    l.position.z = Math.sin(l.userData.angle) * l.userData.radius
                    l.rotation.x += 8 * deltaTime
                    l.rotation.y += 12 * deltaTime
                  })
                }
              }
              if (this.waterChargeMesh) this.waterChargeMesh.visible = false
              if (this.chargeLight) {
                this.chargeLight.color.setHex(0x06b6d4)
                this.chargeLight.intensity = 3.2 * charge
              }
            }
          } else {
            // Release: 360 spin slice
            const releaseP = (p - 0.38) / 0.62
            const spin = releaseP * Math.PI * 2.0
            this.torso.rotation.y = -0.75 + spin
            this.rightShoulder.rotation.set(1.4, 0, 1.2)
            this.leftShoulder.rotation.set(1.0, 0, -1.2)
            this.rightForearm.rotation.x = 0.4
            this.hips.position.y = 1.35 + Math.sin(releaseP * Math.PI) * 0.2

            // Hide charging aura on release
            if (this.astraChargeGroup) this.astraChargeGroup.visible = false
            if (this.chargeLight) this.chargeLight.intensity = 0

            // TRIGGER PROJECTILE RELEASE ONCE AT RELEASE FRAME
            if (!this.astraReleased) {
              this.astraReleased = true
              if (this.onAstraRelease) {
                this.onAstraRelease('WIND_ASTRA')
              }
            }
          }
        } else if (id === 'DHARTI_ASTRA') {
          // Kaaldhar Earth: Heavy ground hammer slam with rock spikes
          this.attackHitboxActive = false
          if (p < 0.42) {
            const charge = p / 0.42
            this.torso.rotation.x = -0.4 * charge
            this.rightShoulder.rotation.set(2.8 * charge, 0, 0.3)
            this.leftShoulder.rotation.set(2.8 * charge, 0, -0.3)

            if (this.kaaldharChargeGroup) {
              this.kaaldharChargeGroup.visible = true
              if (this.earthChargeMesh) {
                this.earthChargeMesh.visible = true
                this.earthChargeMesh.rotation.y += 12 * deltaTime
                if (this.earthRockShards) {
                  this.earthRockShards.forEach(s => {
                    s.userData.angle += s.userData.speed * deltaTime
                    s.position.x = Math.cos(s.userData.angle) * s.userData.radius
                    s.position.z = Math.sin(s.userData.angle) * s.userData.radius
                    s.rotation.x += 6 * deltaTime
                    s.rotation.y += 8 * deltaTime
                  })
                }
              }
              if (this.fireChargeMesh) this.fireChargeMesh.visible = false
              if (this.skyChargeMesh) this.skyChargeMesh.visible = false
              if (this.kaaldharChargeLight) {
                this.kaaldharChargeLight.color.setHex(0xd97706)
                this.kaaldharChargeLight.intensity = 3.6 * charge
              }
            }
          } else {
            // Slam Great Cleaver violently into the stone floor!
            const releaseP = (p - 0.42) / 0.58
            this.torso.rotation.x = 0.9 * Math.sin(releaseP * Math.PI * 0.5)
            this.rightShoulder.rotation.set(0.3, 0, 0)
            this.leftShoulder.rotation.set(0.3, 0, 0)

            if (this.kaaldharChargeGroup) this.kaaldharChargeGroup.visible = false
            if (this.kaaldharChargeLight) this.kaaldharChargeLight.intensity = 0

            if (!this.astraReleased) {
              this.astraReleased = true
              if (this.onAstraRelease) this.onAstraRelease('DHARTI_ASTRA')
            }
          }
        } else if (id === 'AGNI_ASTRA') {
          // Kaaldhar Fire: Two-handed roaring forward blast
          this.attackHitboxActive = false
          if (p < 0.40) {
            const charge = p / 0.40
            this.torso.rotation.x = -0.35 * charge
            this.torso.rotation.y = -0.3 * charge
            this.rightShoulder.rotation.set(1.4 * charge, -0.3 * charge, -0.2)
            this.leftShoulder.rotation.set(1.4 * charge, 0.3 * charge, 0.2)

            if (this.kaaldharChargeGroup) {
              this.kaaldharChargeGroup.visible = true
              if (this.fireChargeMesh) {
                this.fireChargeMesh.visible = true
                this.fireChargeMesh.scale.setScalar(0.5 + 0.8 * charge)
                this.fireChargeMesh.rotation.y += 18 * deltaTime
                this.fireChargeMesh.rotation.x += 10 * deltaTime
              }
              if (this.earthChargeMesh) this.earthChargeMesh.visible = false
              if (this.skyChargeMesh) this.skyChargeMesh.visible = false
              if (this.kaaldharChargeLight) {
                this.kaaldharChargeLight.color.setHex(0xea580c)
                this.kaaldharChargeLight.intensity = 3.8 * charge
              }
            }
          } else {
            // Forward roaring thrust
            const releaseP = (p - 0.40) / 0.60
            this.torso.rotation.x = 0.4 * Math.sin(releaseP * Math.PI)
            this.rightShoulder.rotation.set(1.8, 0, -0.1)
            this.leftShoulder.rotation.set(1.8, 0, 0.1)

            if (this.kaaldharChargeGroup) this.kaaldharChargeGroup.visible = false
            if (this.kaaldharChargeLight) this.kaaldharChargeLight.intensity = 0

            if (!this.astraReleased) {
              this.astraReleased = true
              if (this.onAstraRelease) this.onAstraRelease('AGNI_ASTRA')
            }
          }
        } else if (id === 'AAKASH_ASTRA') {
          // Kaaldhar Sky: Raising Greatsword high calling heavens
          this.attackHitboxActive = false
          if (p < 0.45) {
            const charge = p / 0.45
            this.torso.rotation.x = -0.45 * charge
            this.head.rotation.x = -0.6 * charge
            this.rightShoulder.rotation.set(3.14 * charge, 0, 0.15)
            this.leftShoulder.rotation.set(1.4 * charge, 0, -0.6)

            if (this.kaaldharChargeGroup) {
              this.kaaldharChargeGroup.visible = true
              if (this.skyChargeMesh) {
                this.skyChargeMesh.visible = true
                this.skyChargeMesh.scale.setScalar(0.28 + 0.35 * charge)
                this.skyChargeMesh.rotation.y += 24 * deltaTime
                this.skyChargeMesh.rotation.z += 16 * deltaTime
              }
              if (this.earthChargeMesh) this.earthChargeMesh.visible = false
              if (this.fireChargeMesh) this.fireChargeMesh.visible = false
              if (this.kaaldharChargeLight) {
                this.kaaldharChargeLight.color.setHex(0xa855f7)
                this.kaaldharChargeLight.intensity = 4.2 * charge
              }
            }
          } else {
            // Lightning strikes down
            if (this.kaaldharChargeGroup) this.kaaldharChargeGroup.visible = false
            if (this.kaaldharChargeLight) this.kaaldharChargeLight.intensity = 0

            if (!this.astraReleased) {
              this.astraReleased = true
              if (this.onAstraRelease) this.onAstraRelease('AAKASH_ASTRA')
            }
          }
        } else {
          // Generic Boss Astra swing
          if (p < 0.42) {
            this.torso.rotation.x = -swing * 0.4
            this.rightShoulder.rotation.set(swing * 2.4, 0, 0)
          } else {
            if (!this.astraReleased) {
              this.astraReleased = true
              if (this.onAstraRelease) this.onAstraRelease()
            }
          }
          this.attackHitboxActive = p >= 0.25 && p <= 0.85
        }
      }

      if (this.attackProgress >= 1.0) {
        this.isAttacking = false
        this.attackHitboxActive = false
        this.state = 'idle'
        if (this.astraChargeGroup) this.astraChargeGroup.visible = false
        if (this.chargeLight) this.chargeLight.intensity = 0
        if (this.kaaldharChargeGroup) this.kaaldharChargeGroup.visible = false
        if (this.kaaldharChargeLight) this.kaaldharChargeLight.intensity = 0

        if (this.bufferedAttack === 'light') {
          this.bufferedAttack = null
          this.attackLight()
        } else if (this.bufferedAttack === 'kick') {
          this.bufferedAttack = null
          this.attackKick()
        } else if (this.isPlayer && window.gameInstance) {
          window.gameInstance.notifyAarivIdle()
        }
      }
      return
    }

    if (this.isDashing) {
      this.hips.position.y = 0.8
      this.torso.rotation.x = 0.8
      this.head.rotation.x = 0.5
      this.leftThigh.rotation.x = -0.8
      this.rightThigh.rotation.x = 0.8
      return
    }

    if (this.isBlocking) {
      this.torso.rotation.x = 0.15
      this.rightShoulder.rotation.set(1.2, -0.4, -0.6)
      this.leftShoulder.rotation.set(1.2, 0.4, 0.6)
      this.rightForearm.rotation.x = 1.0
      this.leftForearm.rotation.x = 1.0
      return
    }

    if (!this.isGrounded) {
      if (this.velocity.y > 0) {
        this.hips.position.y = (this.isKaaldhar ? 1.55 : 1.45)
        this.leftThigh.rotation.x = -0.9
        this.rightThigh.rotation.x = -0.6
        this.leftShin.rotation.x = 1.2
        this.rightShin.rotation.x = 0.9
      } else {
        this.leftThigh.rotation.x = -0.3
        this.rightThigh.rotation.x = -0.3
      }
      return
    }

    if (Math.abs(this.velocity.x) > 0.4) {
      this.state = 'walk'
      const cycle = this.animTime * (this.speed * 0.85)
      const stride = Math.sin(cycle) * 0.68

      this.leftThigh.rotation.x = stride
      this.rightThigh.rotation.x = -stride
      this.leftShin.rotation.x = Math.max(0, -stride * 1.15)
      this.rightShin.rotation.x = Math.max(0, stride * 1.15)
      this.torso.rotation.x = 0.20
      this.torso.rotation.y = Math.sin(cycle) * 0.12
      this.leftShoulder.rotation.x = -stride * 0.75
      this.rightShoulder.rotation.x = stride * 0.75
      return
    }

    // Idle
    this.state = 'idle'
    const breath = Math.sin(this.animTime * 3.2)
    const weightShift = Math.sin(this.animTime * 1.6)

    this.hips.position.y = (this.isKaaldhar ? 1.45 : 1.35) + breath * 0.035
    this.hips.rotation.y = weightShift * 0.08
    this.torso.rotation.x = breath * 0.03
    this.torso.rotation.y = -weightShift * 0.05

    this.rightShoulder.rotation.set(0.45 + breath * 0.04, -0.15, -0.28)
    this.leftShoulder.rotation.set(0.55 - breath * 0.04, 0.15, 0.28)
    this.rightForearm.rotation.x = 0.6
    this.leftForearm.rotation.x = 0.7
  }

  updateHitboxes() {
    this.hurtbox.center.set(
      this.mesh.position.x,
      this.mesh.position.y + 1.2,
      this.mesh.position.z
    )

    const fwd = this.facingDirection === 'right' ? 1 : -1
    this.attackbox.center.set(
      this.mesh.position.x + fwd * (this.isKaaldhar ? 1.6 : 1.35),
      this.mesh.position.y + 1.2,
      this.mesh.position.z
    )
    this.attackbox.active = this.attackHitboxActive
  }

  checkHit(target) {
    if (!this.attackbox.active || this.hasHitCurrentAttack || target.dead) return false

    const aMinX = this.attackbox.center.x - this.attackbox.size.x / 2
    const aMaxX = this.attackbox.center.x + this.attackbox.size.x / 2
    const aMinY = this.attackbox.center.y - this.attackbox.size.y / 2
    const aMaxY = this.attackbox.center.y + this.attackbox.size.y / 2

    const hMinX = target.hurtbox.center.x - target.hurtbox.size.x / 2
    const hMaxX = target.hurtbox.center.x + target.hurtbox.size.x / 2
    const hMinY = target.hurtbox.center.y - target.hurtbox.size.y / 2
    const hMaxY = target.hurtbox.center.y + target.hurtbox.size.y / 2

    const isColliding =
      aMaxX >= hMinX &&
      aMinX <= hMaxX &&
      aMaxY >= hMinY &&
      aMinY <= hMaxY

    if (isColliding) {
      this.hasHitCurrentAttack = true
      return true
    }

    return false
  }
}

window.ThreeFighter = ThreeFighter
