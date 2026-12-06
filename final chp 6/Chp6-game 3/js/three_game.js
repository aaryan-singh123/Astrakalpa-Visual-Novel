// Main Three.js Shadow Fight Game Engine
// Dynamic 3D Camera, 10 Asur Demon Lords + Final Boss Kaaldhar, Elemental Combat Mechanics

const TOURNAMENT_LEVELS = [
  {
    level: 1,
    name: 'Vritra the Shadow Asur',
    title: 'VRITRA (SHADOW ASUR)',
    hp: 200,
    speed: 7.2,
    aggression: 0.50,
    damage: 7,
    colorHex: 0x7c3aed,
    auraHex: 0x7c3aed,
    elementAstra: 'AAKASH_ASTRA',
    powerName: 'AAKASH ASTRA (SKY LIGHTNING)',
    powerDesc: 'Violent purple celestial vortex calling 3 lightning bolts',
    powerCooldown: 5.5
  },
  {
    level: 2,
    name: 'Dhumraksh the Smoke Rakshasa',
    title: 'DHUMRAKSH (SMOKE ASUR)',
    hp: 230,
    speed: 7.6,
    aggression: 0.55,
    damage: 8,
    colorHex: 0xd97706,
    auraHex: 0xd97706,
    elementAstra: 'DHARTI_ASTRA',
    powerName: 'PRITHVI ASTRA (EARTH SPIKES)',
    powerDesc: 'Tectonic fissure erupting sharp jagged stone pillars',
    powerCooldown: 5.2
  },
  {
    level: 3,
    name: 'Kalanemi the Serpent Daitya',
    title: 'KALANEMI (SERPENT ASUR)',
    hp: 260,
    speed: 8.0,
    aggression: 0.60,
    damage: 9,
    colorHex: 0xef4444,
    auraHex: 0xef4444,
    elementAstra: 'AGNI_ASTRA',
    powerName: 'AGNI ASTRA (HELLFIRE METEOR)',
    powerDesc: 'Roaring fireball projectile burning the arena floor',
    powerCooldown: 5.0
  },
  {
    level: 4,
    name: 'Vidyutmal the Lightning Rakshasa',
    title: 'VIDYUTMAL (THUNDER ASUR)',
    hp: 300,
    speed: 8.5,
    aggression: 0.65,
    damage: 10,
    colorHex: 0xa855f7,
    auraHex: 0xa855f7,
    elementAstra: 'AAKASH_ASTRA',
    powerName: 'AAKASH ASTRA (CELESTIAL THUNDER)',
    powerDesc: 'Summons violent thunderbolts crashing down from above',
    powerCooldown: 4.8
  },
  {
    level: 5,
    name: 'Maricha the Illusionist Asur',
    title: 'MARICHA (ILLUSION ASUR)',
    hp: 340,
    speed: 9.0,
    aggression: 0.70,
    damage: 11,
    colorHex: 0xd97706,
    auraHex: 0xd97706,
    elementAstra: 'DHARTI_ASTRA',
    powerName: 'PRITHVI ASTRA (QUAKE CRUMBLE)',
    powerDesc: 'Erupts earth spikes and exploding stone debris',
    powerCooldown: 4.6
  },
  {
    level: 6,
    name: 'Jalandhar the Blaze Asur',
    title: 'JALANDHAR (FIRE ASUR)',
    hp: 390,
    speed: 9.5,
    aggression: 0.75,
    damage: 12,
    colorHex: 0xea580c,
    auraHex: 0xea580c,
    elementAstra: 'AGNI_ASTRA',
    powerName: 'AGNI ASTRA (INFERNO WAVE)',
    powerDesc: 'Launches a roaring hellfire meteor across the arena',
    powerCooldown: 4.4
  },
  {
    level: 7,
    name: 'Himaksh the Stone Daitya',
    title: 'HIMAKSH (EARTH ASUR)',
    hp: 440,
    speed: 10.0,
    aggression: 0.80,
    damage: 13,
    colorHex: 0xb45309,
    auraHex: 0xb45309,
    elementAstra: 'DHARTI_ASTRA',
    powerName: 'PRITHVI ASTRA (EARTH FISSURE)',
    powerDesc: 'Tectonic rupture shooting giant jagged stone pillars',
    powerCooldown: 4.2
  },
  {
    level: 8,
    name: 'Vatapi the Tempest Rakshasa',
    title: 'VATAPI (FIRE & FLAME ASUR)',
    hp: 500,
    speed: 10.5,
    aggression: 0.85,
    damage: 14,
    colorHex: 0xf97316,
    auraHex: 0xf97316,
    elementAstra: 'AGNI_ASTRA',
    powerName: 'AGNI ASTRA (BLAZING METEOR)',
    powerDesc: 'Hurls an incandescent fireball surrounded by flame rings',
    powerCooldown: 4.0
  },
  {
    level: 9,
    name: 'Raktavija the Blood Sovereign Asur',
    title: 'RAKTAVIJA (BLOOD ASUR)',
    hp: 560,
    speed: 11.0,
    aggression: 0.90,
    damage: 15,
    colorHex: 0xc084fc,
    auraHex: 0xc084fc,
    elementAstra: 'AAKASH_ASTRA',
    powerName: 'AAKASH ASTRA (SKY VORTEX)',
    powerDesc: 'Opens celestial cosmic vortex calling 3 lightning bolts',
    powerCooldown: 3.8
  },
  {
    level: 10,
    name: 'Mahasur the Supreme Demon King',
    title: 'MAHASUR (DEMON EMPEROR)',
    hp: 650,
    speed: 11.6,
    aggression: 0.95,
    damage: 17,
    colorHex: 0xf43f5e,
    auraHex: 0xf43f5e,
    elementAstra: 'ALL',
    powerName: 'TRI-ELEMENTAL ASTRA (PRITHVI, AGNI, AAKASH)',
    powerDesc: 'Channels Earth, Fire, and Sky primordial elemental powers',
    powerCooldown: 3.5
  }
]

// FINAL BOSS SPECIFICATION
const KAALDHAR_DATA = {
  isFinalBoss: true,
  name: 'Kaaldhar the Primordial Overlord',
  title: 'KAALDHAR (LORD OF THE THREE REALMS)',
  hp: 850,
  speed: 12.2,
  aggression: 0.98,
  damage: 16,
  colorHex: 0xd97706, // Phase 1 Earth
  auraHex: 0xd97706,
  powerName: 'DHARTI ASTRA (EARTH)',
  powerCooldown: 3.8
}

class ThreeShadowGame {
  constructor() {
    this.currentLevelIndex = 0
    this.isFightingKaaldhar = false
    this.roundOver = false

    // Tactical Battle Timer: Exactly 40 seconds
    this.maxBattleTime = 40
    this.timer = 40
    this.timerId = null

    // Aariv: Strictly ONLY Two Elemental Powers (Water & Wind)
    this.unlockedAstras = ['WATER_ASTRA', 'WIND_ASTRA']
    this.selectedAstraIndex = 0

    // Battle Performance Tracking
    this.battleStats = {
      startTime: 0,
      elapsedSeconds: 0,
      damageDealt: 0,
      damageReceived: 0,
      astrasLanded: 0,
      maxCombo: 0
    }

    // Boss superpower AI & telegraphing
    this.bossPowerCooldown = 4.0
    this.isBossTelegraphing = false
    this.bossTelegraphTimer = 0
    this.aiState = 'spacing'
    this.aiDecisionTimer = 0.5
    this.aiGuardTimer = 0
    this.aiRecoveryTimer = 0 // vulnerability window after attacking

    // Camera modes
    this.cameraModes = ['ACTION_3D', 'CINEMATIC_2D', 'CLOSE_COMBAT']
    this.currentCamModeIndex = 0

    // Screen Shake & Hit Stop
    this.screenShakeTime = 0
    this.screenShakeIntensity = 0
    this.hitStopDuration = 0

    // Key inputs
    this.keys = {
      left: false,
      right: false,
      up: false,
      down: false
    }

    // Combo system
    this.comboCounter = 0
    this.comboTimer = 0

    // Game Start & Pause State
    this.gameStarted = false
    this.isPaused = false

    this.initAudio()
    this.initThree()
    this.initFighters()
    this.initInput()
    this.updateHUD()

    // Animation Loop
    this.lastTime = performance.now()
    this.animate = this.animate.bind(this)
    requestAnimationFrame(this.animate)
  }

  // Built-in Dynamic Web Audio Synthesizer
  initAudio() {
    let audioCtx = null
    const getAudio = () => {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)()
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume()
      }
      return audioCtx
    }

    window.audioManager = {
      play(name) {
        try {
          const ctx = getAudio()
          if (!ctx) return

          const now = ctx.currentTime

          if (name === 'hit') {
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()
            osc.type = 'triangle'
            osc.frequency.setValueAtTime(140, now)
            osc.frequency.exponentialRampToValueAtTime(35, now + 0.12)
            gain.gain.setValueAtTime(0.4, now)
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12)
            osc.connect(gain)
            gain.connect(ctx.destination)
            osc.start(now)
            osc.stop(now + 0.12)
          } else if (name === 'block') {
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()
            osc.type = 'sine'
            osc.frequency.setValueAtTime(420, now)
            osc.frequency.exponentialRampToValueAtTime(180, now + 0.1)
            gain.gain.setValueAtTime(0.3, now)
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1)
            osc.connect(gain)
            gain.connect(ctx.destination)
            osc.start(now)
            osc.stop(now + 0.1)
          } else if (name === 'jump') {
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()
            osc.type = 'sine'
            osc.frequency.setValueAtTime(160, now)
            osc.frequency.exponentialRampToValueAtTime(320, now + 0.15)
            gain.gain.setValueAtTime(0.2, now)
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15)
            osc.connect(gain)
            gain.connect(ctx.destination)
            osc.start(now)
            osc.stop(now + 0.15)
          } else if (name === 'water') {
            // Flowing fluid whoosh noise
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()
            osc.type = 'sine'
            osc.frequency.setValueAtTime(260, now)
            osc.frequency.linearRampToValueAtTime(450, now + 0.1)
            osc.frequency.exponentialRampToValueAtTime(90, now + 0.35)
            gain.gain.setValueAtTime(0.45, now)
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35)
            osc.connect(gain)
            gain.connect(ctx.destination)
            osc.start(now)
            osc.stop(now + 0.35)
          } else if (name === 'wind') {
            // Slicing high air noise
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()
            osc.type = 'sawtooth'
            osc.frequency.setValueAtTime(580, now)
            osc.frequency.exponentialRampToValueAtTime(140, now + 0.22)
            gain.gain.setValueAtTime(0.3, now)
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22)
            osc.connect(gain)
            gain.connect(ctx.destination)
            osc.start(now)
            osc.stop(now + 0.22)
          } else if (name === 'thunder') {
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()
            osc.type = 'square'
            osc.frequency.setValueAtTime(90, now)
            osc.frequency.exponentialRampToValueAtTime(25, now + 0.5)
            gain.gain.setValueAtTime(0.5, now)
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5)
            osc.connect(gain)
            gain.connect(ctx.destination)
            osc.start(now)
            osc.stop(now + 0.5)
          } else if (name === 'fire') {
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()
            osc.type = 'sawtooth'
            osc.frequency.setValueAtTime(180, now)
            osc.frequency.exponentialRampToValueAtTime(50, now + 0.4)
            gain.gain.setValueAtTime(0.4, now)
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4)
            osc.connect(gain)
            gain.connect(ctx.destination)
            osc.start(now)
            osc.stop(now + 0.4)
          }
        } catch (e) { }
      }
    }
  }

  initThree() {
    const container = document.getElementById('gameWrapper')
    const canvas = document.querySelector('canvas')

    this.scene = new THREE.Scene()

    this.renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: false,
      powerPreference: 'default',
      precision: 'mediump',
      failIfMajorPerformanceCaveat: false
    })
    this.renderer.setSize(container.clientWidth, container.clientHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.outputEncoding = THREE.sRGBEncoding

    this.camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      150
    )
    this.camera.position.set(0, 3.2, 16)
    this.cameraTarget = new THREE.Vector3(0, 2.0, 0)

    this.arena = new ShadowArena(this.scene)
    this.fx = new ThreeCombatFX(this.scene)
    this.projectiles = new ThreeProjectiles(this.scene, this.fx)

    window.addEventListener('resize', () => {
      const w = container.clientWidth
      const h = container.clientHeight
      this.renderer.setSize(w, h)
      this.camera.aspect = w / h
      this.camera.updateProjectionMatrix()
    })
  }

  initFighters() {
    const currentEnemyData = this.isFightingKaaldhar
      ? KAALDHAR_DATA
      : TOURNAMENT_LEVELS[this.currentLevelIndex]

    // Player: Aariv - ONLY Water & Wind Astras
    const playerSpeed = 13.5 + (this.currentLevelIndex * 0.25)
    this.player = new ThreeFighter({
      scene: this.scene,
      isPlayer: true,
      isKaaldhar: false,
      position: new THREE.Vector3(-4.5, 0, 0),
      facingDirection: 'right',
      color: 0x0f172a,
      accentColor: 0x38bdf8,
      weaponType: 'katana',
      maxHp: 220,
      speed: playerSpeed,
      name: 'Aariv',
      title: 'AARIV (DUAL ELEMENTAL WARRIOR)'
    })
    this.player.setAarivElement('WATER_ASTRA')

    // Enemy: Asur Demon Lord OR Kaaldhar Final Boss
    this.enemy = new ThreeFighter({
      scene: this.scene,
      isPlayer: false,
      isKaaldhar: this.isFightingKaaldhar,
      position: new THREE.Vector3(4.5, 0, 0),
      facingDirection: 'left',
      color: this.isFightingKaaldhar ? 0x09090b : 0x18181b,
      accentColor: currentEnemyData.colorHex,
      weaponType: this.isFightingKaaldhar ? 'kaaldhar_cleaver' : 'demon_cleaver',
      maxHp: currentEnemyData.hp,
      speed: currentEnemyData.speed,
      name: currentEnemyData.name,
      title: currentEnemyData.title
    })

    this.arena.setBossTheme(currentEnemyData)
    this.bossPowerCooldown = currentEnemyData.powerCooldown || 4.2
    this.isBossTelegraphing = false
    this.bossTelegraphTimer = 0
    this.aiState = 'spacing'
    this.aiDecisionTimer = 0.5
    this.aiGuardTimer = 0
    this.aiRecoveryTimer = 0
    this.roundOver = false

    // Reset Match Stats
    this.battleStats = {
      startTime: Date.now(),
      elapsedSeconds: 0,
      damageDealt: 0,
      damageReceived: 0,
      astrasLanded: 0,
      maxCombo: 0
    }

    this.updateHUD()
  }

  initInput() {
    window.addEventListener('keydown', (e) => {
      // Toggle How to Play Modal with [H]
      if (e.code === 'KeyH') {
        this.toggleHowToPlay()
        return
      }

      if (!this.gameStarted || this.isPaused) {
        if (e.code === 'Enter' || e.code === 'Space') {
          this.startGame()
          return
        }
        return
      }

      if (this.roundOver) return

      // Move Left
      if (e.code === 'KeyA' || e.code === 'ArrowLeft') {
        this.keys.left = true
      }
      // Move Right
      if (e.code === 'KeyD' || e.code === 'ArrowRight') {
        this.keys.right = true
      }
      // Jump
      if (e.code === 'KeyW' || e.code === 'ArrowUp') {
        let jumpDir = 0
        if (this.keys.left && !this.keys.right) jumpDir = -1
        else if (this.keys.right && !this.keys.left) jumpDir = 1
        this.player.jump(jumpDir)
        this.fx.spawnDustPuff(this.player.mesh.position, 6)
      }
      // Block
      if (e.code === 'KeyS' || e.code === 'ArrowDown') {
        this.keys.down = true
        this.player.setBlock(true)
      }
      // Light Attack
      if (e.code === 'KeyJ' || e.code === 'KeyZ' || e.code === 'Space') {
        this.player.attackLight()
      }
      // Heavy Kick
      if (e.code === 'KeyK' || e.code === 'KeyX') {
        this.player.attackKick()
      }

      // --- POWER CONTROLS: 1 = Water Astra, 2 = Wind Astra, Q/E = Switch, L/C = Cast ---
      if (e.code === 'Digit1') {
        if (this.player && this.player.selectedAstra === 'WATER_ASTRA') {
          this.castSelectedAstra()
        } else {
          this.selectAstra('WATER_ASTRA')
        }
      }
      if (e.code === 'Digit2') {
        if (this.player && this.player.selectedAstra === 'WIND_ASTRA') {
          this.castSelectedAstra()
        } else {
          this.selectAstra('WIND_ASTRA')
        }
      }
      if (e.code === 'KeyQ' || e.code === 'KeyE') {
        this.toggleAstraPower()
      }
      if (e.code === 'KeyL' || e.code === 'KeyC') {
        this.castSelectedAstra()
      }

      // Dodge Roll
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        let dashDir = null
        if (this.keys.left && !this.keys.right) dashDir = -1
        else if (this.keys.right && !this.keys.left) dashDir = 1
        this.player.dash(dashDir)
        this.fx.spawnDustPuff(this.player.mesh.position, 10)
      }

      // Camera switch
      if (e.code === 'KeyV') {
        this.switchCameraMode()
      }
    })

    window.addEventListener('keyup', (e) => {
      if (e.code === 'KeyA' || e.code === 'ArrowLeft') {
        this.keys.left = false
      }
      if (e.code === 'KeyD' || e.code === 'ArrowRight') {
        this.keys.right = false
      }
      if (e.code === 'KeyS' || e.code === 'ArrowDown') {
        this.keys.down = false
        this.player.setBlock(false)
      }
    })
  }

  switchCameraMode() {
    this.currentCamModeIndex = (this.currentCamModeIndex + 1) % this.cameraModes.length
    const mode = this.cameraModes[this.currentCamModeIndex]
    const badge = document.querySelector('#camModeBadge')
    if (badge) badge.innerText = `[V] CAM: ${mode.replace('_', ' ')}`
  }

  selectAstra(elementOrIndex) {
    let power = 'WATER_ASTRA'
    if (typeof elementOrIndex === 'number') {
      this.selectedAstraIndex = Math.max(0, Math.min(this.unlockedAstras.length - 1, elementOrIndex))
      power = this.unlockedAstras[this.selectedAstraIndex]
    } else if (typeof elementOrIndex === 'string') {
      power = elementOrIndex === 'WIND_ASTRA' ? 'WIND_ASTRA' : 'WATER_ASTRA'
      this.selectedAstraIndex = this.unlockedAstras.indexOf(power)
      if (this.selectedAstraIndex < 0) this.selectedAstraIndex = 0
    }
    this.player.setAarivElement(power)
    this.updateHUD()
  }

  toggleAstraPower() {
    this.cycleAstra(1)
  }

  cycleAstra(direction = 1) {
    this.selectedAstraIndex = (this.selectedAstraIndex + direction + this.unlockedAstras.length) % this.unlockedAstras.length
    const nextPower = this.unlockedAstras[this.selectedAstraIndex]
    this.selectAstra(nextPower)
  }

  triggerAstraSlot(index) {
    this.selectAstra(index)
    this.castSelectedAstra()
  }

  // Visual Notification & Effects for every Aariv Attack & Action
  notifyAarivAttack(type) {
    if (!this.player) return
    const dir = this.player.facingDirection === 'right' ? 1 : -1
    const pos = this.player.mesh.position
    const element = this.player.selectedAstra || 'WATER_ASTRA'
    const isWater = element === 'WATER_ASTRA'
    const elemColorHex = isWater ? 0x38bdf8 : 0x06b6d4
    const elemColorStr = isWater ? '#38bdf8' : '#67e8f9'

    let icon = '⚔️'
    let name = 'SWORD SLASH I'
    let color = elemColorStr
    let colorHex = elemColorHex

    if (type === 'light_1') {
      name = 'SWORD SLASH'
      if (this.fx) this.fx.spawnSlashArc(pos, dir, 1, colorHex)
      if (window.audioManager) audioManager.play('sword')
    } else if (type === 'light_2') {
      name = 'CROSS SLICE'
      if (this.fx) this.fx.spawnSlashArc(pos, dir, 2, colorHex)
      if (window.audioManager) audioManager.play('sword')
    } else if (type === 'light_3') {
      name = 'COMBO FINISHER'
      color = '#facc15'
      colorHex = 0xfacc15
      if (this.fx) this.fx.spawnSlashArc(pos, dir, 3, colorHex)
      if (window.audioManager) audioManager.play('sword')
    } else if (type === 'kick') {
      icon = '🦶'
      name = 'HEAVY KICK'
      color = '#fb923c'
      colorHex = 0xf97316
      if (this.fx) this.fx.spawnKickArc(pos, dir)
      if (window.audioManager) audioManager.play('hit')
    } else if (type === 'water_astra') {
      icon = '🌊'
      name = 'WATER ASTRA'
      color = '#38bdf8'
      colorHex = 0x38bdf8
    } else if (type === 'wind_astra') {
      icon = '🌪️'
      name = 'WIND ASTRA'
      color = '#67e8f9'
      colorHex = 0x06b6d4
    } else if (type === 'dash') {
      icon = '💨'
      name = 'DODGE ROLL'
      color = '#e2e8f0'
    } else if (type === 'block') {
      icon = '🛡️'
      name = 'GUARD BLOCK'
      color = '#94a3b8'
    }

    // Update HUD Move Badge quietly without screen clutter
    const badge = document.querySelector('#aarivActionBadge')
    if (badge) {
      badge.innerHTML = `<span style="margin-right: 4px;">${icon}</span><span style="color: ${color};">${name}</span>`
    }
  }

  notifyAarivIdle() {
    clearTimeout(this._idleResetTimeout)
    this._idleResetTimeout = setTimeout(() => {
      if (this.player && !this.player.isAttacking && !this.player.isBlocking && !this.player.isDashing) {
        const badge = document.querySelector('#aarivActionBadge')
        if (badge) {
          badge.innerHTML = `<span style="color: #94a3b8; font-size: 10px;">⚔️ READY (IDLE)</span>`
          badge.style.textShadow = 'none'
        }
      }
    }, 380)
  }

  castSelectedAstra() {
    if (this.player.dead || this.roundOver || !this.gameStarted || this.isPaused) return

    // If currently performing basic attacks, cancel cleanly into high-priority Astra cast
    if (this.player.isAttacking) {
      if (this.player.attackType === 'astra') {
        return // Already casting an Astra, do not double-cast
      }
      this.player.isAttacking = false
      this.player.attackHitboxActive = false
    }
    if (this.player.isBlocking) {
      this.player.setBlock(false)
    }
    if (this.player.isDashing) return

    const power = this.unlockedAstras[this.selectedAstraIndex] || this.player.selectedAstra || 'WATER_ASTRA'
    const meta = ASTRA_METADATA[power]
    if (!meta) return

    // 1. Check Cooldown
    const cooldownActive = power === 'WATER_ASTRA' ? this.player.waterCooldownTimer > 0 : this.player.windCooldownTimer > 0
    if (cooldownActive) {
      this.showToastAlert('⚠️ POWER RECHARGING!')
      return
    }

    // 2. Check Energy
    if (this.player.astraMeter < meta.cost) {
      this.showToastAlert('⚠️ INSUFFICIENT ASTRA ENERGY!')
      return
    }

    // 3. Deduct Energy & Apply Cooldown exactly once on successful cast initiation
    this.player.astraMeter = Math.max(0, this.player.astraMeter - meta.cost)
    if (power === 'WATER_ASTRA') {
      this.player.waterCooldownTimer = meta.cooldown
    } else {
      this.player.windCooldownTimer = meta.cooldown
    }

    // 4. Hook up one-time release callback: projectile spawns at the exact release frame in animation
    this.player.onAstraRelease = (astraId) => {
      this.handlePlayerAstraRelease(astraId)
    }

    // 5. Start casting animation (Charging visual begins around hands!)
    this.player.attackAstra(power)
    this.notifyAarivAttack(power === 'WATER_ASTRA' ? 'water_astra' : 'wind_astra')
    this.showToastAlert(`${meta.icon} CAST: ${meta.shortName}!`)
    this.updateHUD()
  }

  handlePlayerAstraRelease(astraId) {
    if (this.player.dead || this.roundOver) return

    if (astraId === 'WATER_ASTRA') {
      this.projectiles.spawnWaterAstra(this.player, this.enemy)
      if (window.audioManager) audioManager.play('water')
    } else if (astraId === 'WIND_ASTRA') {
      this.projectiles.spawnWindAstra(this.player, this.enemy)
      if (window.audioManager) audioManager.play('wind')
    }
    this.battleStats.astrasLanded++
  }

  startGame() {
    this.gameStarted = true
    this.isPaused = false
    const modal = document.querySelector('#howToPlayModal')
    if (modal) {
      modal.style.opacity = '0'
      modal.style.pointerEvents = 'none'
      setTimeout(() => { modal.style.display = 'none' }, 250)
    }

    const introModal = document.querySelector('#kaaldharIntroModal')
    if (introModal) {
      introModal.style.opacity = '0'
      introModal.style.pointerEvents = 'none'
      setTimeout(() => { introModal.style.display = 'none' }, 250)
    }

    if (!this.timerId) {
      this.startTimer()
    }
    this.showToastAlert(this.isFightingKaaldhar ? '⚔️ FINAL BATTLE: DESTROY KAALDHAR! ⚔️' : `⚔️ STAGE ${this.currentLevelIndex + 1}: FIGHT! ⚔️`)
    this.triggerScreenShake(0.25, 0.45)
  }

  toggleHowToPlay(forceOpen = null) {
    const modal = document.querySelector('#howToPlayModal')
    if (!modal) return
    const isCurrentlyOpen = modal.style.display !== 'none' && modal.style.opacity !== '0'
    const shouldOpen = forceOpen !== null ? forceOpen : !isCurrentlyOpen
    const startBtn = document.querySelector('#startGameBtn')

    if (shouldOpen) {
      this.isPaused = true
      modal.style.display = 'flex'
      modal.style.opacity = '1'
      modal.style.pointerEvents = 'auto'
      if (startBtn) {
        startBtn.innerText = this.gameStarted ? '⚔️ RESUME FIGHT [ENTER] ⚔️' : '⚔️ PLAY NOW [ENTER] ⚔️'
      }
    } else {
      this.startGame()
    }
  }

  // Boss AI with Footsies, Reaction Defense, Attack Recovery, and Special Attack Warnings
  updateBossAI(deltaTime) {
    if (this.enemy.dead || this.roundOver) return

    const px = this.player.mesh.position.x
    const bx = this.enemy.mesh.position.x
    const dist = Math.abs(px - bx)
    const dir = px > bx ? 1 : -1

    this.enemy.setFacing(dir === 1 ? 'right' : 'left')

    // Attack Recovery Window (Enemy Whiff/Recovery Punish opening for Aariv)
    if (this.aiRecoveryTimer > 0) {
      this.aiRecoveryTimer -= deltaTime
      this.enemy.velocity.x *= 0.65
      return // brief recovery window
    }

    // Telegraphing Superpower Charge
    if (this.isBossTelegraphing) {
      this.bossTelegraphTimer -= deltaTime
      // Glow and charge shockwave
      if (Math.random() < 0.3) {
        this.fx.spawnHitSparks(this.enemy.mesh.position, this.isFightingKaaldhar ? this.getKaaldharPhaseColor() : this.enemy.accentColor, 2)
      }
      if (this.bossTelegraphTimer <= 0) {
        this.isBossTelegraphing = false
        this.executeBossSuperpower()
      }
      return
    }

    // Check Special Attack Cooldown
    this.bossPowerCooldown -= deltaTime
    if (this.bossPowerCooldown <= 0 && dist > 1.8) {
      // Start telegraphed charge (gives player warning to block or dodge!)
      this.isBossTelegraphing = true
      this.bossTelegraphTimer = 0.55
      const powerName = this.isFightingKaaldhar ? this.getKaaldharCurrentPowerName() : (TOURNAMENT_LEVELS[this.currentLevelIndex].powerName || 'PRITHVI / AGNI / AAKASH ASTRA')
      this.showBossWarning(`⚠️ WARNING: ${powerName} CHARGING!`)
      this.fx.spawnShockwave(this.enemy.mesh.position, this.enemy.accentColor, 3.0, 0.4)
      return
    }

    // AI Martial Arts State Machine
    this.aiDecisionTimer -= deltaTime
    if (this.aiDecisionTimer <= 0) {
      this.aiDecisionTimer = 0.35 + Math.random() * 0.4

      if (dist > 4.2) {
        this.aiState = 'approach'
      } else if (dist > 2.0) {
        const r = Math.random()
        if (r < 0.45) this.aiState = 'footsies'
        else if (r < 0.75) this.aiState = 'approach'
        else this.aiState = 'retreat'
      } else {
        if (this.player.isAttacking && Math.random() < (this.isFightingKaaldhar ? 0.75 : 0.55)) {
          this.aiState = 'defend'
        } else if (Math.random() < 0.65) {
          this.aiState = 'attack'
        } else {
          this.aiState = 'footsies'
        }
      }
    }

    // Defensive Guard
    if (this.player.isAttacking && dist < 2.5 && !this.enemy.isAttacking && Math.random() < (this.isFightingKaaldhar ? 0.08 : 0.04)) {
      this.aiState = 'defend'
      this.aiGuardTimer = 0.35 + Math.random() * 0.3
    }

    let targetVx = 0
    const accel = 26.0

    if (this.aiState === 'defend') {
      this.aiGuardTimer -= deltaTime
      if (!this.enemy.isBlocking) this.enemy.setBlock(true)
      targetVx = -dir * 1.2
      if (this.aiGuardTimer <= 0 || !this.player.isAttacking) {
        this.enemy.setBlock(false)
        this.aiState = 'footsies'
        this.aiDecisionTimer = 0.2
      }
    } else {
      if (this.enemy.isBlocking) this.enemy.setBlock(false)

      if (this.aiState === 'approach') {
        targetVx = dir * this.enemy.speed
        if (dist <= 2.2) {
          this.aiState = 'attack'
          this.aiDecisionTimer = 0.15
        }
      } else if (this.aiState === 'footsies') {
        if (dist < 1.7) targetVx = -dir * (this.enemy.speed * 0.65)
        else if (dist > 2.8) targetVx = dir * (this.enemy.speed * 0.7)
        else targetVx = Math.sin(Date.now() * 0.005) * 1.6

        // Counterattack opening
        if (this.player.isAttacking && Math.random() < 0.1) {
          this.aiState = 'attack'
        }
      } else if (this.aiState === 'retreat') {
        targetVx = -dir * (this.enemy.speed * 0.8)
        if (dist > 3.2 || Math.random() < 0.03) this.aiState = 'footsies'
      } else if (this.aiState === 'attack') {
        targetVx = 0
        if (!this.enemy.isAttacking && dist <= 2.5) {
          const useKick = Math.random() < 0.4
          const edir = this.enemy.facingDirection === 'right' ? 1 : -1
          const epos = this.enemy.mesh.position
          const ecol = this.isFightingKaaldhar ? this.getKaaldharPhaseColor() : this.enemy.accentColor
          if (useKick) {
            this.enemy.attackKick()
            if (this.fx) this.fx.spawnKickArc(epos, edir)
            if (window.audioManager) audioManager.play('hit')
          } else {
            this.enemy.attackLight()
            const combo = Math.floor(Math.random() * 2) + 1
            if (this.fx) this.fx.spawnSlashArc(epos, edir, combo, ecol)
            if (window.audioManager) audioManager.play('sword')
          }

          // Set snappy recovery window after attack (no freezing)
          this.aiRecoveryTimer = this.isFightingKaaldhar ? 0.12 : 0.16
          this.aiState = 'footsies'
          this.aiDecisionTimer = 0.35
        } else if (dist > 2.5) {
          this.aiState = 'approach'
        }
      }
    }

    this.enemy.velocity.x += (targetVx - this.enemy.velocity.x) * Math.min(1.0, deltaTime * accel)
  }

  // Execute Boss Power
  executeBossSuperpower() {
    if (this.isFightingKaaldhar) {
      const powerId = this.getKaaldharCurrentPowerId()
      this.bossPowerCooldown = 4.2 + Math.random() * 1.5
      this.showToastAlert(`⚡ KAALDHAR CASTS: ${powerId.replace('_', ' ')}!`)

      // Hook up one-time release callback: power unleashes at exact animation release frame
      this.enemy.onAstraRelease = (castPowerId) => {
        this.projectiles.spawnKaaldharPower(castPowerId || powerId, this.enemy, this.player)
        this.triggerScreenShake(0.35, 0.65)
      }
      this.enemy.attackAstra(powerId)
      this.aiRecoveryTimer = 0.16
    } else {
      // Tournament enemies cast Prithvi (Earth), Agni (Fire), and Aakash (Sky) Powers!
      const levelData = TOURNAMENT_LEVELS[this.currentLevelIndex]
      let powerId = levelData.elementAstra
      if (!powerId || powerId === 'ALL') {
        const powers = ['DHARTI_ASTRA', 'AGNI_ASTRA', 'AAKASH_ASTRA']
        powerId = powers[Math.floor(Math.random() * powers.length)]
      }
      this.bossPowerCooldown = (levelData.powerCooldown || 4.6) + Math.random() * 1.2
      const powerNames = {
        'DHARTI_ASTRA': 'PRITHVI ASTRA (EARTH SPIKES)',
        'AGNI_ASTRA': 'AGNI ASTRA (HELLFIRE METEOR)',
        'AAKASH_ASTRA': 'AAKASH ASTRA (SKY LIGHTNING)'
      }
      const powerName = powerNames[powerId] || levelData.powerName
      this.showToastAlert(`⚡ ${levelData.name.toUpperCase()} CASTS: ${powerName}!`)

      this.enemy.onAstraRelease = (castPowerId) => {
        this.projectiles.spawnKaaldharPower(castPowerId || powerId, this.enemy, this.player)
        this.triggerScreenShake(0.30, 0.55)
      }
      this.enemy.attackAstra(powerId)
      this.aiRecoveryTimer = 0.16
    }
  }

  getKaaldharCurrentPowerId() {
    const hpRatio = this.enemy.hp / this.enemy.maxHp
    if (hpRatio > 0.66) return 'DHARTI_ASTRA' // Phase 1: Earth
    if (hpRatio > 0.33) return 'AGNI_ASTRA'   // Phase 2: Fire
    return 'AAKASH_ASTRA'                    // Phase 3: Sky
  }

  getKaaldharCurrentPowerName() {
    const id = this.getKaaldharCurrentPowerId()
    return ASTRA_METADATA[id] ? ASTRA_METADATA[id].name : id
  }

  getKaaldharPhaseColor() {
    const id = this.getKaaldharCurrentPowerId()
    return ASTRA_METADATA[id] ? ASTRA_METADATA[id].colorHex : 0xd97706
  }

  // Check Kaaldhar Phase Transitions
  checkKaaldharPhaseTransition() {
    if (!this.isFightingKaaldhar || this.enemy.dead) return

    const hpRatio = this.enemy.hp / this.enemy.maxHp
    let targetPhase = 1
    if (hpRatio <= 0.33) targetPhase = 3
    else if (hpRatio <= 0.66) targetPhase = 2

    if (this.enemy.bossPhase !== targetPhase) {
      this.enemy.setKaaldharPhase(targetPhase)
      if (targetPhase === 2) {
        this.showToastAlert('🔥 KAALDHAR ENTERS PHASE 2: AGNI ASTRA (FIRE)! 🔥')
        this.fx.spawnFireBurst(this.enemy.mesh.position, 40)
        this.triggerScreenShake(0.4, 0.7)
        if (window.audioManager) audioManager.play('fire')
      } else if (targetPhase === 3) {
        this.showToastAlert('⚡ KAALDHAR ENTERS FINAL PHASE: AAKASH ASTRA (SKY)! ⚡')
        this.fx.spawnLightningBurst(this.enemy.mesh.position, 45)
        this.triggerScreenShake(0.5, 0.85)
        if (window.audioManager) audioManager.play('thunder')
      }
    }
  }

  // Combat collision & damage checks
  checkCombatCollisions() {
    // 1. Player strikes Enemy
    if (this.player.checkHit(this.enemy)) {
      const dir = this.player.facingDirection === 'right' ? 1 : -1
      const isKick = this.player.attackType === 'heavy_kick'
      let dmg = isKick ? 15 : (this.comboCounter >= 2 ? 12 : 8)

      // Kaaldhar Phase 1 Earth armor mitigation
      if (this.isFightingKaaldhar && this.enemy.bossPhase === 1) {
        dmg = Math.round(dmg * 0.85)
      }

      // Controlled Combo bonus scaling
      const comboMult = 1.0 + Math.min(0.35, (this.comboCounter * 0.04))
      dmg = Math.round(dmg * comboMult)

      const actualDmg = this.enemy.takeDamage(dmg, dir, !this.enemy.isGrounded)
      const hitPos = this.player.attackbox.center

      this.fx.spawnDamageText(hitPos, actualDmg, isKick ? 'critical' : 'normal', this.camera)
      if (this.fx && this.fx.spawnHitSparks) {
        this.fx.spawnHitSparks(hitPos, 0x38bdf8, 8)
      }
      this.triggerHitStop(0.02)
      this.triggerScreenShake(0.18, isKick ? 0.45 : 0.25)
      if (window.audioManager) audioManager.play('hit')

      this.battleStats.damageDealt += actualDmg
      this.comboCounter++
      this.comboTimer = 1.6
      if (this.comboCounter > this.battleStats.maxCombo) {
        this.battleStats.maxCombo = this.comboCounter
      }
      this.showComboToast(this.comboCounter)

      // Check Kaaldhar phase update
      this.checkKaaldharPhaseTransition()

      // Check KO
      if (this.enemy.dead) {
        this.handleMatchEnd('player')
      }
    }

    // 2. Enemy strikes Player
    if (this.enemy.checkHit(this.player)) {
      const currentData = this.isFightingKaaldhar ? KAALDHAR_DATA : TOURNAMENT_LEVELS[this.currentLevelIndex]
      const dir = this.enemy.facingDirection === 'right' ? 1 : -1
      const isKick = this.enemy.attackType === 'heavy_kick'
      const dmg = isKick ? currentData.damage * 1.3 : currentData.damage

      const actualDmg = this.player.takeDamage(dmg, dir, !this.player.isGrounded)
      const hitPos = this.enemy.attackbox.center

      this.fx.spawnDamageText(hitPos, actualDmg, this.player.isBlocking ? 'blocked' : 'normal', this.camera)
      if (this.fx && this.fx.spawnHitSparks) {
        const sparkCol = this.player.isBlocking ? 0x94a3b8 : (this.isFightingKaaldhar ? this.getKaaldharPhaseColor() : this.enemy.accentColor)
        this.fx.spawnHitSparks(hitPos, sparkCol, this.player.isBlocking ? 6 : 10)
      }
      this.triggerHitStop(0.02)
      this.triggerScreenShake(0.18, 0.32)
      if (window.audioManager) {
        audioManager.play(this.player.isBlocking ? 'block' : 'hit')
      }

      this.battleStats.damageReceived += actualDmg
      this.comboCounter = 0

      // Check KO
      if (this.player.dead) {
        this.handleMatchEnd('enemy')
      }
    }
  }

  triggerScreenShake(duration, intensity) {
    this.screenShakeTime = duration
    this.screenShakeIntensity = intensity
  }

  triggerHitStop(duration) {
    this.hitStopDuration = duration
  }

  showComboToast(combo) {
    if (combo < 2) return
    const toast = document.querySelector('#comboToast')
    if (!toast) return
    toast.innerHTML = `<span style="font-size: 16px; color: #facc15;">${combo}x COMBO!</span>`
    toast.style.opacity = '1'
    toast.style.transform = 'scale(1.1)'
    setTimeout(() => {
      toast.style.transform = 'scale(1.0)'
    }, 120)
  }

  showToastAlert(msg) {
    const toast = document.querySelector('#bossToast')
    if (!toast) return
    toast.innerHTML = msg
    toast.style.opacity = '1'
    toast.style.transform = 'translateX(-50%) translateY(0px)'
    if (this.toastTimeout) clearTimeout(this.toastTimeout)
    this.toastTimeout = setTimeout(() => {
      toast.style.opacity = '0'
      toast.style.transform = 'translateX(-50%) translateY(-20px)'
    }, 2000)
  }

  showBossWarning(msg) {
    const toast = document.querySelector('#bossToast')
    if (!toast) return
    toast.innerHTML = `<span style="color:#ef4444; font-weight:bold;">${msg}</span>`
    toast.style.borderColor = '#ef4444'
    toast.style.boxShadow = '0 0 25px rgba(239, 68, 68, 0.9)'
    toast.style.opacity = '1'
    toast.style.transform = 'translateX(-50%) translateY(0px)'
    setTimeout(() => {
      toast.style.borderColor = '#fb7185'
      toast.style.boxShadow = '0 0 25px rgba(225, 29, 72, 0.8)'
    }, 1200)
  }

  updateCamera(deltaTime) {
    const px = this.player.mesh.position.x
    const bx = this.enemy.mesh.position.x
    const midX = (px + bx) / 2
    const dist = Math.abs(px - bx)
    const midY = (this.player.mesh.position.y + this.enemy.mesh.position.y) / 2 + 1.8

    const mode = this.cameraModes[this.currentCamModeIndex]
    let targetCamX = midX
    let targetCamY = 2.8 + midY * 0.4
    let targetCamZ = 13 + dist * 0.45

    if (mode === 'ACTION_3D') {
      targetCamX = midX + 3.0
      targetCamY = 3.6 + midY * 0.5
      targetCamZ = 12 + dist * 0.4
    } else if (mode === 'CLOSE_COMBAT') {
      targetCamY = 1.8 + midY * 0.4
      targetCamZ = 8 + dist * 0.3
    }

    if (this.screenShakeTime > 0) {
      this.screenShakeTime -= deltaTime
      targetCamX += (Math.random() - 0.5) * this.screenShakeIntensity
      targetCamY += (Math.random() - 0.5) * this.screenShakeIntensity
    }

    this.camera.position.x += (targetCamX - this.camera.position.x) * deltaTime * 6
    this.camera.position.y += (targetCamY - this.camera.position.y) * deltaTime * 6
    this.camera.position.z += (targetCamZ - this.camera.position.z) * deltaTime * 6

    this.cameraTarget.x += (midX - this.cameraTarget.x) * deltaTime * 8
    this.cameraTarget.y += (midY - this.cameraTarget.y) * deltaTime * 8
    this.camera.lookAt(this.cameraTarget)
  }

  animate(currentTime) {
    requestAnimationFrame(this.animate)

    const deltaTime = Math.min((currentTime - this.lastTime) / 1000, 0.1)
    this.lastTime = currentTime

    if (this.hitStopDuration > 0) {
      this.hitStopDuration -= deltaTime
      this.renderer.render(this.scene, this.camera)
      return
    }

    if (!this.gameStarted || this.isPaused) {
      this.player.updateAnimation(deltaTime)
      this.enemy.updateAnimation(deltaTime)
      this.fx.update(deltaTime)
      this.updateCamera(deltaTime)
      this.renderer.render(this.scene, this.camera)
      return
    }

    if (this.comboTimer > 0) {
      this.comboTimer -= deltaTime
      if (this.comboTimer <= 0) {
        this.comboCounter = 0
        const toast = document.querySelector('#comboToast')
        if (toast) toast.style.opacity = '0'
      }
    }

    // Player inputs
    if (!this.player.dead && !this.roundOver) {
      const moveSpeed = this.player.speed
      const accel = this.player.isGrounded ? 48.0 : 22.0
      let isMoving = false
      if (this.keys.left && !this.player.isBlocking && !this.player.isDashing) {
        isMoving = true
        this.player.velocity.x += (-moveSpeed - this.player.velocity.x) * Math.min(1.0, deltaTime * accel)
      } else if (this.keys.right && !this.player.isBlocking && !this.player.isDashing) {
        isMoving = true
        this.player.velocity.x += (moveSpeed - this.player.velocity.x) * Math.min(1.0, deltaTime * accel)
      }
      this.player.isMovingInput = isMoving
    }

    this.updateBossAI(deltaTime)
    this.player.update(deltaTime)
    this.enemy.update(deltaTime)

    // Body pushbox separation
    const pPos = this.player.mesh.position
    const ePos = this.enemy.mesh.position
    const dx = ePos.x - pPos.x
    const dist = Math.abs(dx)
    const minSeparation = this.isFightingKaaldhar ? 1.6 : 1.35

    if (dist < minSeparation && !this.player.isDashing && !this.enemy.isDashing) {
      const overlap = minSeparation - dist
      const sign = dx >= 0 ? 1 : -1
      const push = (overlap * 0.5) * Math.min(1.0, deltaTime * 24)
      pPos.x -= push * sign
      ePos.x += push * sign
    }

    if (!this.player.isAttacking && !this.player.isDashing && !this.player.dead) {
      this.player.setFacing(ePos.x >= pPos.x ? 'right' : 'left')
    }

    this.checkCombatCollisions()
    this.projectiles.update(deltaTime, this.player, this.enemy, this.camera)
    this.fx.update(deltaTime)
    this.arena.update(deltaTime)

    if (!this.roundOver) {
      if (this.player.dead) {
        this.handleMatchEnd('enemy')
      } else if (this.enemy.dead) {
        this.handleMatchEnd('player')
      }
    }

    this.updateCamera(deltaTime)
    this.updateHUD()
    this.renderer.render(this.scene, this.camera)
  }

  // Match End Logic (Victory Screen with Stats & Defeat Screen with Retry)
  handleMatchEnd(winner) {
    if (this.roundOver) return
    this.roundOver = true
    clearInterval(this.timerId)

    this.battleStats.elapsedSeconds = Math.max(1, Math.round((Date.now() - this.battleStats.startTime) / 1000))
    const minutes = Math.floor(this.battleStats.elapsedSeconds / 60)
    const seconds = this.battleStats.elapsedSeconds % 60
    const timeFormatted = `${minutes}:${seconds.toString().padStart(2, '0')}`

    const currentEnemyData = this.isFightingKaaldhar ? KAALDHAR_DATA : TOURNAMENT_LEVELS[this.currentLevelIndex]

    if (winner === 'player') {
      if (this.isFightingKaaldhar) {
        // --- FINAL CONQUEST: KAALDHAR DESTROYED! ---
        this.showFinalConquestModal(timeFormatted)
      } else if (this.currentLevelIndex === 9) {
        // --- MAHASUR DEFEATED: UNLOCK KAALDHAR! ---
        this.showStageVictoryModal(currentEnemyData, timeFormatted, true)
      } else {
        // --- STAGE 1-9 DEFEATED: SHOW VICTORY SCREEN ---
        this.showStageVictoryModal(currentEnemyData, timeFormatted, false)
      }
    } else if (winner === 'timeout') {
      // --- TIMEOUT DEFEAT: FAILED TO DEFEAT ENEMY WITHIN 60 SECONDS ---
      this.showDefeatModal(currentEnemyData, timeFormatted, true)
    } else {
      // --- PLAYER DEFEATED: HEALTH REACHED ZERO ---
      this.showDefeatModal(currentEnemyData, timeFormatted, false)
    }
  }

  showStageVictoryModal(enemyData, timeFormatted, isMahasurDefeated) {
    const modal = document.querySelector('#victoryModal')
    if (!modal) return

    document.querySelector('#victoryTitle').innerText = isMahasurDefeated
      ? '🏆 MAHASUR VANQUISHED! 🏆'
      : `⚔️ VICTORY: STAGE ${this.currentLevelIndex + 1} CLEARED! ⚔️`

    document.querySelector('#defeatedEnemyName').innerText = enemyData.name.toUpperCase()
    document.querySelector('#statDuration').innerText = timeFormatted
    document.querySelector('#statDamageDealt').innerText = `${Math.round(this.battleStats.damageDealt)}`
    document.querySelector('#statDamageTaken').innerText = `${Math.round(this.battleStats.damageReceived)}`
    document.querySelector('#statAstrasUsed').innerText = `${this.battleStats.astrasLanded}`
    document.querySelector('#statMaxCombo').innerText = `${this.battleStats.maxCombo}x`

    const continueBtn = document.querySelector('#victoryContinueBtn')
    if (continueBtn) {
      if (isMahasurDefeated) {
        continueBtn.innerText = '⚡ PROCEED TO FINAL BATTLE: KAALDHAR ⚡'
        continueBtn.onclick = () => {
          this.closeVictoryModal()
          this.showKaaldharIntroModal()
        }
      } else {
        continueBtn.innerText = `CONTINUE TO STAGE ${this.currentLevelIndex + 2} >`
        continueBtn.onclick = () => {
          this.closeVictoryModal()
          this.advanceNextLevel()
        }
      }
    }

    modal.style.display = 'flex'
    modal.style.opacity = '1'
    modal.style.pointerEvents = 'auto'
  }

  closeVictoryModal() {
    const modal = document.querySelector('#victoryModal')
    if (modal) {
      modal.style.opacity = '0'
      modal.style.pointerEvents = 'none'
      setTimeout(() => { modal.style.display = 'none' }, 200)
    }
  }

  showKaaldharIntroModal() {
    const modal = document.querySelector('#kaaldharIntroModal')
    if (!modal) return
    this.isPaused = true
    modal.style.display = 'flex'
    modal.style.opacity = '1'
    modal.style.pointerEvents = 'auto'
  }

  startKaaldharBattle() {
    const modal = document.querySelector('#kaaldharIntroModal')
    if (modal) {
      modal.style.opacity = '0'
      modal.style.pointerEvents = 'none'
      setTimeout(() => { modal.style.display = 'none' }, 200)
    }
    this.isFightingKaaldhar = true
    this.restartCurrentStage()
  }

  showFinalConquestModal(timeFormatted) {
    if (typeof window.markGameCompleted === 'function') window.markGameCompleted('chp6-g3');
    const modal = document.querySelector('#finalVictoryModal')
    if (!modal) return

    document.querySelector('#finalDuration').innerText = timeFormatted
    document.querySelector('#finalDamageDealt').innerText = `${Math.round(this.battleStats.damageDealt)}`
    document.querySelector('#finalDamageTaken').innerText = `${Math.round(this.battleStats.damageReceived)}`
    document.querySelector('#finalAstras').innerText = `${this.battleStats.astrasLanded}`

    modal.style.display = 'flex'
    modal.style.opacity = '1'
    modal.style.pointerEvents = 'auto'
  }

  showDefeatModal(enemyData, timeFormatted, isTimeout = false) {
    const modal = document.querySelector('#defeatModal')
    if (!modal) return

    const titleEl = document.querySelector('#defeatTitle')
    if (titleEl) {
      titleEl.innerText = isTimeout ? '⏰ TIME UP — AARIV DEFEATED ⏰' : '💀 AARIV HAS BEEN DEFEATED 💀'
    }

    document.querySelector('#defeatEnemyName').innerText = isTimeout
      ? `Time expired! Failed to defeat ${enemyData.name} within 40s.`
      : `Defeated by: ${enemyData.name}`
    document.querySelector('#defeatDuration').innerText = timeFormatted
    document.querySelector('#defeatDamageDealt').innerText = `${Math.round(this.battleStats.damageDealt)}`
    document.querySelector('#defeatDamageTaken').innerText = `${Math.round(this.battleStats.damageReceived)}`

    modal.style.display = 'flex'
    modal.style.opacity = '1'
    modal.style.pointerEvents = 'auto'
  }

  closeDefeatModal() {
    const modal = document.querySelector('#defeatModal')
    if (modal) {
      modal.style.opacity = '0'
      modal.style.pointerEvents = 'none'
      setTimeout(() => { modal.style.display = 'none' }, 200)
    }
  }

  advanceNextLevel() {
    this.closeVictoryModal()
    this.currentLevelIndex++
    this.restartCurrentStage()
  }

  restartCurrentStage() {
    this.closeDefeatModal()
    this.closeVictoryModal()

    if (this.timerId) {
      clearInterval(this.timerId)
      this.timerId = null
    }

    if (this.player && this.player.mesh) this.scene.remove(this.player.mesh)
    if (this.enemy && this.enemy.mesh) this.scene.remove(this.enemy.mesh)
    this.fx.clear()
    this.projectiles.clear()

    this.hitStopDuration = 0
    this.screenShakeTime = 0
    this.screenShakeIntensity = 0
    this.keys.left = false
    this.keys.right = false
    this.keys.down = false
    this.comboCounter = 0
    this.comboTimer = 0

    // Reset round timer (exactly 40s)
    this.timer = 40
    const t = document.querySelector('#timer')
    if (t) {
      t.innerText = 40
      t.style.color = '#fbbf24'
    }

    this.startTimer()
    this.initFighters()
  }

  startTimer() {
    if (this.timerId) {
      clearInterval(this.timerId)
      this.timerId = null
    }
    this.timer = 40
    const t = document.querySelector('#timer')
    if (t) {
      t.innerText = 40
      t.style.color = '#fbbf24'
    }

    this.timerId = setInterval(() => {
      if (this.timer > 0 && !this.roundOver && this.gameStarted && !this.isPaused) {
        this.timer--
        const el = document.querySelector('#timer')
        if (el) {
          el.innerText = this.timer
          if (this.timer <= 10) {
            el.style.color = '#ef4444' // Urgent red in final 10s
          } else {
            el.style.color = '#fbbf24'
          }
        }
      }
      if (this.timer <= 0 && !this.roundOver) {
        // TIMEOUT CONDITION: If timer reaches zero and enemy is still alive, Aariv loses that round!
        if (this.timerId) {
          clearInterval(this.timerId)
          this.timerId = null
        }
        this.handleMatchEnd('timeout')
      }
    }, 1000)
  }

  updateHUD() {
    // 1. Aariv Health Bar & Numeric Value
    const pHpPct = Math.max(0, (this.player.hp / this.player.maxHp) * 100)
    const pBar = document.querySelector('#playerHealth')
    if (pBar) pBar.style.width = `${pHpPct}%`
    const pHpVal = document.querySelector('#playerHealthVal')
    if (pHpVal) pHpVal.innerText = `${Math.ceil(this.player.hp)} / ${this.player.maxHp} HP (${Math.round(pHpPct)}%)`

    // Water Shield Badge
    const shieldBadge = document.querySelector('#waterShieldBadge')
    if (shieldBadge) {
      if (this.player.waterShieldHp > 0) {
        shieldBadge.style.display = 'inline-block'
        shieldBadge.innerText = `🛡️ WATER BARRIER (${Math.ceil(this.player.waterShieldHp)} HP)`
      } else {
        shieldBadge.style.display = 'none'
      }
    }

    // 2. Aariv Astra Energy Bar & Value
    const astraBar = document.querySelector('#playerAstraBar')
    if (astraBar) {
      astraBar.style.width = `${this.player.astraMeter}%`
    }
    const astraVal = document.querySelector('#playerAstraVal')
    if (astraVal) astraVal.innerText = `${Math.round(this.player.astraMeter)} / 100⚡`

    // 3. Enemy Health Bar & Numeric Value
    const eHpPct = Math.max(0, (this.enemy.hp / this.enemy.maxHp) * 100)
    const eBar = document.querySelector('#enemyHealth')
    if (eBar) eBar.style.width = `${eHpPct}%`
    const eHpVal = document.querySelector('#enemyHealthVal')
    if (eHpVal) eHpVal.innerText = `${Math.ceil(this.enemy.hp)} / ${this.enemy.maxHp} HP (${Math.round(eHpPct)}%)`

    // 4. Enemy Titles & Badges
    const eTitle = document.querySelector('#enemyTitle')
    const bPower = document.querySelector('#bossPowerBadge')
    const lvlBadge = document.querySelector('#levelBadge')

    if (this.isFightingKaaldhar) {
      if (lvlBadge) lvlBadge.innerText = '⚡ FINAL BOSS: KAALDHAR ⚡'
      if (eTitle) eTitle.innerText = `KAALDHAR - PHASE ${this.enemy.bossPhase}`
      if (bPower) bPower.innerText = `ACTIVE ASTRA: ${this.getKaaldharCurrentPowerName()}`
    } else {
      const lvl = TOURNAMENT_LEVELS[this.currentLevelIndex]
      if (lvlBadge) lvlBadge.innerText = `STAGE ${lvl.level} / 10`
      if (eTitle) eTitle.innerText = lvl.title
      if (bPower) bPower.innerText = `POWER: ${lvl.powerName}`
    }

    // 5. Active Astra Power Slots Highlighting (Water & Wind)
    const isWater = this.player.selectedAstra === 'WATER_ASTRA'
    const waterSlot = document.querySelector('#slotWater')
    const windSlot = document.querySelector('#slotWind')

    if (waterSlot) {
      if (isWater) waterSlot.classList.add('selected')
      else waterSlot.classList.remove('selected')

      const cdOverlay = waterSlot.querySelector('.cooldown-overlay')
      if (cdOverlay) {
        if (this.player.waterCooldownTimer > 0) {
          cdOverlay.style.display = 'flex'
          cdOverlay.innerText = `${this.player.waterCooldownTimer.toFixed(1)}s`
        } else {
          cdOverlay.style.display = 'none'
        }
      }
    }

    if (windSlot) {
      if (!isWater) windSlot.classList.add('selected')
      else windSlot.classList.remove('selected')

      const cdOverlay = windSlot.querySelector('.cooldown-overlay')
      if (cdOverlay) {
        if (this.player.windCooldownTimer > 0) {
          cdOverlay.style.display = 'flex'
          cdOverlay.innerText = `${this.player.windCooldownTimer.toFixed(1)}s`
        } else {
          cdOverlay.style.display = 'none'
        }
      }
    }
  }
}

// Global hooks
window.advanceNextLevel = function () {
  if (window.gameInstance) window.gameInstance.advanceNextLevel()
}

window.restartCurrentStage = function () {
  if (window.gameInstance) window.gameInstance.restartCurrentStage()
}

window.startKaaldharBattle = function () {
  if (window.gameInstance) window.gameInstance.startKaaldharBattle()
}

window.addEventListener('DOMContentLoaded', () => {
  window.gameInstance = new ThreeShadowGame()
})
