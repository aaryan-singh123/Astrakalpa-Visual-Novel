import * as THREE from '../vendor/three.module.js';

/**
 * PlayerController: Third-person movement, camera orbit, combat, 6 Astra abilities, and 3-life system.
 * 
 * Features & Fixes:
 * - Reliable combat hit detection pipeline with attack volume and active animation frame validation.
 * - Multi-tiered vulnerability damage (Exposed Core: 100% Critical, Recovery/Stagger: 40% Fractured Armor).
 * - Smooth, reliable third-person camera free-look with pointer-lock + seamless mouse tracking and ground guard.
 * - K-key smooth camera lock-on to the active golem's upper chest / core with mouse-move cancel.
 */
export class PlayerController {
  constructor(camera, domElement, aarivMesh, soundManager, arenaRadius = 30) {
    this.camera = camera;
    this.domElement = domElement;
    this.aariv = aarivMesh;
    this.audio = soundManager;
    this.arenaRadius = arenaRadius;

    // Player Stats & Lives (Prompt: Exactly 3 lives)
    this.maxLives = 3;
    this.lives = 3;
    this.maxHealth = 100;
    this.health = 100;

    this.isInvulnerable = false;
    this.invulnerableTimer = 0;
    this.invulnerableDuration = 1.2; // Fair player i-frame window

    // Movement
    this.position = new THREE.Vector3(0, 0, 10);
    this.velocity = new THREE.Vector3();
    this.moveSpeed = 8.8;
    this.dodgeSpeed = 16.5;

    // Abilities Cooldowns (in seconds)
    this.jalCooldown = 5.0;
    this.jalTimer = 0;

    this.waterBurstCooldown = 7.0;
    this.waterBurstTimer = 0;

    this.waterTrapCooldown = 10.0;
    this.waterTrapTimer = 0;

    this.vayuCooldown = 5.0;
    this.vayuTimer = 0;

    this.vayuGustCooldown = 6.0;
    this.vayuGustTimer = 0;

    this.vayuCycloneCooldown = 12.0;
    this.vayuCycloneTimer = 0;

    this.dodgeCooldown = 1.1;
    this.dodgeTimer = 0;

    this.attackCooldown = 0.42;
    this.attackTimer = 0;

    this.heavyAttackCooldown = 0.8;
    this.heavyAttackTimer = 0;
    this.comboIndex = 0;

    // Active Attack State for frame-accurate hit registration
    this.activeAttack = null;

    // Camera Configuration
    this.cameraDistance = 6.2;
    this.cameraHeight = 2.4;
    this.cameraYaw = 0;
    this.cameraPitch = 0.22;

    // Sensitivity & Pitch bounds
    this.cameraSensitivity = 0.0012;
    this.minPitch = -0.45; // Upward view towards giant colossus
    this.maxPitch = 1.30;  // Deep downward view towards arena floor (~75°)

    this.isPointerLocked = false;
    this.isDragging = false;
    this.prevMouseX = 0;
    this.prevMouseY = 0;

    // Camera Lock-on (K key)
    this.isLockingOn = false;
    this.lockOnProgress = 0;
    this.lockOnDuration = 0.35;
    this.startYaw = 0;
    this.targetYaw = 0;
    this.startPitch = 0;
    this.targetPitch = 0;

    // Input Tracking
    this.keys = {
      forward: false,
      backward: false,
      left: false,
      right: false,
      dodge: false,
      attack: false,
      heavyAttack: false,
      castJal: false,
      castWaterBurst: false,
      castWaterTrap: false,
      castVayu: false,
      castVayuGust: false,
      castVayuCyclone: false,
      interact: false,
      lockBoss: false
    };

    // Active Spells / Entities
    this.activeJalProjectiles = [];
    this.activeWaterBursts = [];
    this.activeWaterTraps = [];
    this.activeVayuCyclones = [];

    // State
    this.isDead = false;
    this.isPaused = false;
    this.enemyManager = null;

    this.initInput();
  }

  setEnemyManager(enemyManager) {
    this.enemyManager = enemyManager;
  }

  initInput() {
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.onKeyUp(e));

    // Prevent context menu on right click
    this.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

    // Pointer Lock & Drag Fallback
    this.domElement.addEventListener('click', () => {
      if (!this.isPaused && !this.isDead && !this.isPointerLocked) {
        try {
          const p = this.domElement.requestPointerLock();
          if (p && typeof p.catch === 'function') {
            p.catch(() => {});
          }
        } catch (err) {}
      }
    });

    document.addEventListener('pointerlockchange', () => {
      this.isPointerLocked = document.pointerLockElement === this.domElement;
    });

    document.addEventListener('mousemove', (e) => this.onMouseMove(e));

    this.domElement.addEventListener('mousedown', (e) => {
      this.isDragging = true;
      this.prevMouseX = e.clientX;
      this.prevMouseY = e.clientY;

      if (e.button === 0) {
        this.keys.attack = true;
      } else if (e.button === 2) {
        this.keys.heavyAttack = true;
      }
    });

    this.domElement.addEventListener('mouseup', (e) => {
      this.isDragging = false;
      if (e.button === 0) {
        this.keys.attack = false;
      } else if (e.button === 2) {
        this.keys.heavyAttack = false;
      }
    });

    window.addEventListener('blur', () => {
      this.isDragging = false;
      this.resetKeys();
    });

    // Astra Ability Buttons Click Handlers (Safe stopPropagation)
    const abilityMap = {
      'btn-ability-jal': 'castJal',
      'btn-ability-water-burst': 'castWaterBurst',
      'btn-ability-water-trap': 'castWaterTrap',
      'btn-ability-vayu': 'castVayu',
      'btn-ability-vayu-gust': 'castVayuGust',
      'btn-ability-vayu-cyclone': 'castVayuCyclone'
    };
    for (const [btnId, keyProp] of Object.entries(abilityMap)) {
      const btn = document.getElementById(btnId);
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          e.preventDefault();
          if (!this.isDead && !this.isPaused) {
            this.keys[keyProp] = true;
          }
        });
        btn.addEventListener('mousedown', (e) => {
          e.stopPropagation();
        });
      }
    }
  }

  onKeyDown(e) {
    if (this.isDead || this.isPaused) return;

    switch (e.code) {
      case 'KeyW':
      case 'ArrowUp':
        this.keys.forward = true;
        break;
      case 'KeyS':
      case 'ArrowDown':
        this.keys.backward = true;
        break;
      case 'KeyA':
      case 'ArrowLeft':
        this.keys.left = true;
        break;
      case 'KeyD':
      case 'ArrowRight':
        this.keys.right = true;
        break;
      case 'Space':
        e.preventDefault();
        this.triggerDodge();
        break;
      case 'KeyQ':
        this.keys.castJal = true;
        break;
      case 'KeyR':
        this.keys.castWaterBurst = true;
        break;
      case 'KeyT':
        this.keys.castWaterTrap = true;
        break;
      case 'KeyE':
        this.keys.castVayu = true;
        break;
      case 'KeyZ':
        this.keys.castVayuGust = true;
        break;
      case 'KeyX':
        this.keys.castVayuCyclone = true;
        break;
      case 'KeyF':
        this.keys.interact = true;
        break;
      case 'KeyK':
        this.keys.lockBoss = true;
        break;
    }
  }

  onKeyUp(e) {
    switch (e.code) {
      case 'KeyW':
      case 'ArrowUp':
        this.keys.forward = false;
        break;
      case 'KeyS':
      case 'ArrowDown':
        this.keys.backward = false;
        break;
      case 'KeyA':
      case 'ArrowLeft':
        this.keys.left = false;
        break;
      case 'KeyD':
      case 'ArrowRight':
        this.keys.right = false;
        break;
      case 'KeyQ':
        this.keys.castJal = false;
        break;
      case 'KeyR':
        this.keys.castWaterBurst = false;
        break;
      case 'KeyT':
        this.keys.castWaterTrap = false;
        break;
      case 'KeyE':
        this.keys.castVayu = false;
        break;
      case 'KeyZ':
        this.keys.castVayuGust = false;
        break;
      case 'KeyX':
        this.keys.castVayuCyclone = false;
        break;
      case 'KeyF':
        this.keys.interact = false;
        break;
      case 'KeyK':
        this.keys.lockBoss = false;
        break;
    }
  }

  resetKeys() {
    for (const k in this.keys) {
      this.keys[k] = false;
    }
  }

  onMouseMove(e) {
    if (this.isPaused || this.isDead) return;

    let deltaX = 0;
    let deltaY = 0;

    if (this.isPointerLocked || (e.movementX !== undefined && e.movementX !== 0) || (e.movementY !== undefined && e.movementY !== 0)) {
      deltaX = e.movementX || 0;
      deltaY = e.movementY || 0;
    } else if (e.clientX !== undefined && e.clientY !== undefined) {
      // Smooth free-look fallback when mouse moves over window/canvas with client coordinates
      if (this.prevMouseX !== 0 || this.prevMouseY !== 0) {
        deltaX = e.clientX - this.prevMouseX;
        deltaY = e.clientY - this.prevMouseY;
      }
      this.prevMouseX = e.clientX;
      this.prevMouseY = e.clientY;
    }

    // Cancel lock-on if player intentionally moves mouse
    if (this.isLockingOn && (Math.abs(deltaX) > 1 || Math.abs(deltaY) > 1)) {
      this.isLockingOn = false;
    }

    this.cameraYaw -= deltaX * this.cameraSensitivity;
    this.cameraPitch -= deltaY * this.cameraSensitivity;
    this.cameraPitch = Math.max(this.minPitch, Math.min(this.maxPitch, this.cameraPitch));
  }

  faceBoss(boss, uiManager) {
    let targetPos = null;
    let targetName = 'EARTH–FIRE WARRIOR';

    if (this.enemyManager && this.enemyManager.activeEnemies.length > 0 && (!boss || boss.state === 'DEFEATED' || this.enemyManager.currentStage < 5)) {
      const closestEnemy = this.enemyManager.getClosestEnemy(this.position);
      if (closestEnemy) {
        targetPos = closestEnemy.root.position.clone().add(new THREE.Vector3(0, 1.2, 0));
        targetName = closestEnemy.name.toUpperCase();
      }
    }

    if (!targetPos) {
      if (!boss || boss.state === 'DEFEATED') return;
      targetPos = (boss.getCoreWorldPosition) ? boss.getCoreWorldPosition() : boss.root.position.clone().add(new THREE.Vector3(0, 2.5, 0));
    }

    const dx = targetPos.x - this.position.x;
    const dz = targetPos.z - this.position.z;
    const dy = targetPos.y - (this.position.y + this.cameraHeight);

    let desiredYaw = Math.atan2(dx, dz);
    let desiredPitch = Math.atan2(-dy, Math.hypot(dx, dz)) * 0.7;
    desiredPitch = Math.max(this.minPitch, Math.min(this.maxPitch, desiredPitch));

    let yawDiff = (desiredYaw - this.cameraYaw) % (Math.PI * 2);
    if (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
    if (yawDiff < -Math.PI) yawDiff += Math.PI * 2;

    this.startYaw = this.cameraYaw;
    this.targetYaw = this.cameraYaw + yawDiff;
    this.startPitch = this.cameraPitch;
    this.targetPitch = desiredPitch;

    this.isLockingOn = true;
    this.lockOnProgress = 0;

    if (uiManager) {
      uiManager.showNotification(`TARGET LOCKED — FACING ${targetName}`);
    }
  }

  /**
   * Basic Astral Sword Strike
   * Activates sword attack animation and schedules attack volume check during active swing frames.
   */
  triggerAttack(boss, puzzleManager, uiManager) {
    if (this.attackTimer > 0 || this.isDead || this.isPaused) return;

    this.attackTimer = this.attackCooldown;
    this.comboIndex = (this.comboIndex + 1) % 2;
    this.aariv.triggerAttack(this.comboIndex);
    this.audio.playSwordSlash();

    // Register active attack volume for frame-accurate hit detection
    this.activeAttack = {
      type: 'basic',
      damage: 140, // Balanced damage target
      activeStart: 0.18,
      activeEnd: 0.70,
      hasHit: false
    };
  }

  /**
   * Heavy Astral Strike (Right Click)
   * Heavier swing with higher damage (260 HP) and distinct recovery.
   */
  triggerHeavyAttack(boss, puzzleManager, uiManager) {
    if (this.heavyAttackTimer > 0 || this.isDead || this.isPaused) return;

    this.heavyAttackTimer = this.heavyAttackCooldown;
    this.aariv.triggerAttack(1);
    this.audio.playHeavyAttack();

    this.activeAttack = {
      type: 'heavy',
      damage: 260,
      activeStart: 0.22,
      activeEnd: 0.75,
      hasHit: false
    };
  }

  /**
   * Process Melee Attack Volume during active attack frames
   */
  processMeleeHitDetection(boss, puzzleManager, uiManager) {
    if (!this.activeAttack || !this.aariv.isAttacking || this.activeAttack.hasHit) return;

    const p = this.aariv.attackProgress;
    if (p < this.activeAttack.activeStart || p > this.activeAttack.activeEnd) return;

    // Calculate attack volume in world space positioned in front of Aariv
    const forward = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.aariv.root.rotation.y);
    const attackReach = this.activeAttack.type === 'heavy' ? 8.8 : 8.5;

    // Check hit on active non-boss enemies first
    if (this.enemyManager && this.enemyManager.activeEnemies.length > 0) {
      const hitEnemy = this.enemyManager.checkMeleeHit(
        this.position,
        forward,
        this.activeAttack.type,
        this.activeAttack.damage,
        uiManager,
        this.audio
      );
      if (hitEnemy) {
        this.activeAttack.hasHit = true;
      }
    }

    if (!boss || boss.state === 'DEFEATED' || !boss.root.visible) return;

    const dx = boss.root.position.x - this.position.x;
    const dz = boss.root.position.z - this.position.z;
    const horizontalDist = Math.hypot(dx, dz);

    // Check reach: generous 8.5m horizontal reach to accommodate 3.2m colossus radius
    if (horizontalDist <= 6.8 || horizontalDist <= attackReach) {
      // Facing check: ensure target is in front of Aariv (within 130° forward arc)
      const toBoss = new THREE.Vector3(dx, 0, dz).normalize();
      const dot = forward.dot(toBoss);

      if (dot >= 0.15 || horizontalDist <= 3.8) {
        this.activeAttack.hasHit = true;

        // Auto-align Aariv to face boss on confirmed strike
        const angleToBoss = Math.atan2(dx, dz);
        this.aariv.root.rotation.y = THREE.MathUtils.lerp(this.aariv.root.rotation.y, angleToBoss, 0.4);

        // Authoritative Boss Damage Call
        const result = (this.activeAttack.type === 'heavy')
          ? boss.takeDamage(260, boss.isCoreExposed, 'Heavy Astral Strike')
          : boss.takeDamage(140, boss.isCoreExposed);

        if (result.damaged) {
          if (result.reason === 'CORE_DAMAGED') {
            this.audio.playCoreHit();
            uiManager.showNotification(`CORE DAMAGED — HIT REGISTERED! Critical: -${result.actualDamage} HP`);
          } else {
            this.audio.playRockBarrage();
            uiManager.showNotification(`ARMOR FRACTURED — HIT REGISTERED! Counter: -${result.actualDamage} HP`);
          }

          uiManager.updateBossHealth(boss.health, boss.maxHealth, boss.phase, boss.isCoreExposed, boss.round);

          if (result.reason === 'ROUND_1_COMPLETE') {
            uiManager.showNotification('ROUND 1 CORE SHATTERED! Awakened Elemental Fury emerging...');
          } else if (result.reason === 'FATAL') {
            puzzleManager.closeCoreExposure();
            uiManager.showNotification('COLOSSUS SHATTERED! Final Victory!');
          }
        } else {
          this.audio.playRockBarrage();
          uiManager.showNotification('ARMOR PROTECTED — Strike exposed core or counter during recovery!');
        }
      }
    }
  }

  triggerDodge() {
    if (this.dodgeTimer > 0 || this.aariv.isDodging || this.isDead || this.isPaused) return;
    this.dodgeTimer = this.dodgeCooldown;
    this.aariv.triggerDodge();
    this.audio.playVayuAstra();

    this.isInvulnerable = true;
    this.invulnerableTimer = 0.55;
  }

  // --- JAL ASTRA (WATER POWERS) ---

  triggerCastJal(uiManager) {
    if (this.jalTimer > 0 || this.isDead || this.isPaused) return;
    this.jalTimer = this.jalCooldown;
    this.aariv.triggerCastJal();
    this.audio.playJalAstra();
    if (uiManager) uiManager.showNotification('JAL ASTRA: WATER PROJECTILE FIRED!');

    const forward = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.aariv.root.rotation.y);
    const startPos = this.position.clone().add(new THREE.Vector3(0, 1.4, 0)).addScaledVector(forward, 0.8);

    const projGeo = new THREE.SphereGeometry(0.42, 14, 14);
    const projMat = new THREE.MeshBasicMaterial({
      color: 0x00d2ff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending
    });
    const projMesh = new THREE.Mesh(projGeo, projMat);
    projMesh.position.copy(startPos);
    this.aariv.root.parent.add(projMesh);

    this.activeJalProjectiles.push({
      mesh: projMesh,
      velocity: forward.clone().multiplyScalar(24.0),
      lifetime: 2.2
    });
  }

  triggerWaterBurst(boss, puzzleManager, uiManager) {
    if (this.waterBurstTimer > 0 || this.isDead || this.isPaused) return;
    this.waterBurstTimer = this.waterBurstCooldown;
    this.aariv.triggerCastJal();
    this.audio.playWaterBurst();
    if (uiManager) uiManager.showNotification('JAL ASTRA: WATER BURST ACTIVATED!');

    const ringGeo = new THREE.RingGeometry(0.5, 2.0, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.copy(this.position);
    ringMesh.position.y = 0.2;
    this.aariv.root.parent.add(ringMesh);

    this.activeWaterBursts.push({
      mesh: ringMesh,
      radius: 2.0,
      maxRadius: 8.5,
      speed: 18.0
    });

    if (this.enemyManager) {
      this.enemyManager.checkAoeHit(this.position, 8.5, 90, 'WATER', 4.0, uiManager, this.audio);
    }

    if (puzzleManager && puzzleManager.world.agniSeal) {
      const agniPos = puzzleManager.world.agniSeal.position;
      const d = Math.hypot(this.position.x - agniPos.x, this.position.z - agniPos.z);
      if (d <= 9.0) {
        puzzleManager.coolFireSealFromDistance();
      }
    }

    if (boss && boss.state !== 'DEFEATED') {
      boss.disruptFromWaterBurst(this.position, 8.5, this.aariv.root.parent);

      const d = this.position.distanceTo(boss.root.position);
      if (d <= 8.5) {
        const result = boss.takeDamage(80, boss.isCoreExposed, 'Water Burst');
        if (result.damaged) {
          this.audio.playCoreHit();
          if (uiManager) {
            uiManager.showNotification(`WATER BURST HIT REGISTERED! -${result.actualDamage} HP`);
            uiManager.updateBossHealth(boss.health, boss.maxHealth, boss.phase, boss.isCoreExposed, boss.round);
          }
        }
      }
    }
  }

  triggerWaterTrap(boss, uiManager) {
    if (this.waterTrapTimer > 0 || this.isDead || this.isPaused) return;
    this.waterTrapTimer = this.waterTrapCooldown;
    this.aariv.triggerCastJal();
    this.audio.playWaterTrap();
    if (uiManager) uiManager.showNotification('JAL ASTRA: WATER TRAP PLACED!');

    const forward = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.aariv.root.rotation.y);
    const trapPos = this.position.clone().addScaledVector(forward, 4.5);
    trapPos.y = 0.05;

    const trapGeo = new THREE.CircleGeometry(2.8, 24);
    trapGeo.rotateX(-Math.PI / 2);
    const trapMat = new THREE.MeshBasicMaterial({
      color: 0x00b4d8,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide
    });
    const trapMesh = new THREE.Mesh(trapGeo, trapMat);
    trapMesh.position.copy(trapPos);
    this.aariv.root.parent.add(trapMesh);

    this.activeWaterTraps.push({
      mesh: trapMesh,
      position: trapPos,
      radius: 2.8,
      duration: 8.0
    });
  }

  // --- VAYU ASTRA (WIND POWERS) ---

  triggerCastVayu(uiManager) {
    if (this.vayuTimer > 0 || this.isDead || this.isPaused) return;
    this.vayuTimer = this.vayuCooldown;
    this.aariv.triggerCastVayu();
    this.audio.playVayuAstra();
    if (uiManager) uiManager.showNotification('VAYU ASTRA: WIND DASH!');

    const forward = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.aariv.root.rotation.y);
    this.velocity.addScaledVector(forward, 20.0);

    this.isInvulnerable = true;
    this.invulnerableTimer = 0.55;
  }

  triggerVayuGust(boss, uiManager) {
    if (this.vayuGustTimer > 0 || this.isDead || this.isPaused) return;
    this.vayuGustTimer = this.vayuGustCooldown;
    this.aariv.triggerCastVayu();
    this.audio.playVayuGust();
    if (uiManager) uiManager.showNotification('VAYU ASTRA: VAYU GUST BLAST!');

    if (this.enemyManager) {
      this.enemyManager.checkAoeHit(this.position, 11.5, 65, 'WIND', 5.5, uiManager, this.audio);
    }

    if (boss && boss.state !== 'DEFEATED') {
      const d = this.position.distanceTo(boss.root.position);
      if (d <= 11.5) {
        const dx = boss.root.position.x - this.position.x;
        const dz = boss.root.position.z - this.position.z;
        const angleToBoss = Math.atan2(dx, dz);
        let angleDiff = Math.abs(angleToBoss - this.aariv.root.rotation.y) % (Math.PI * 2);
        if (angleDiff > Math.PI) angleDiff = Math.PI * 2 - angleDiff;

        if (angleDiff <= 1.4) {
          const result = boss.takeDamage(60, boss.isCoreExposed, 'Vayu Gust');
          if (result.damaged) {
            this.audio.playCoreHit();
            if (uiManager) {
              uiManager.showNotification(`VAYU GUST HIT REGISTERED! -${result.actualDamage} HP`);
              uiManager.updateBossHealth(boss.health, boss.maxHealth, boss.phase, boss.isCoreExposed, boss.round);
            }
          }
        }
      }
    }
  }

  triggerVayuCyclone(boss, uiManager) {
    if (this.vayuCycloneTimer > 0 || this.isDead || this.isPaused) return;
    this.vayuCycloneTimer = this.vayuCycloneCooldown;
    this.aariv.triggerCastVayu();
    this.audio.playVayuCyclone();
    if (uiManager) uiManager.showNotification('VAYU ASTRA: CYCLONE SUMMONED!');

    const forward = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.aariv.root.rotation.y);
    const startPos = this.position.clone().add(new THREE.Vector3(0, 1.0, 0)).addScaledVector(forward, 1.5);

    const cycloneGroup = new THREE.Group();
    cycloneGroup.position.copy(startPos);

    for (let i = 0; i < 4; i++) {
      const ringGeo = new THREE.TorusGeometry(0.5 + i * 0.35, 0.08, 6, 16);
      ringGeo.rotateX(Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x2ec4b6,
        transparent: true,
        opacity: 0.85
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = i * 0.6;
      cycloneGroup.add(ring);
    }

    this.aariv.root.parent.add(cycloneGroup);

    this.activeVayuCyclones.push({
      group: cycloneGroup,
      velocity: forward.clone().multiplyScalar(9.0),
      duration: 4.5,
      tickTimer: 0
    });
  }

  takeDamage(uiManager, damageAmount = null) {
    if (this.isInvulnerable || this.isDead || this.isPaused) return;

    if (damageAmount === null || damageAmount === undefined) {
      // Direct whole-life loss (preserves single-argument test contract for integration suites)
      this.lives = Math.max(0, this.lives - 1);
      this.health = this.lives > 0 ? 100 : 0;
    } else {
      // Balanced combat damage: depletes current life HP before consuming crystals
      this.health = Math.max(0, this.health - damageAmount);
      if (this.health <= 0) {
        this.lives = Math.max(0, this.lives - 1);
        if (this.lives > 0) {
          this.health = 100;
          this.isInvulnerable = true;
          this.invulnerableTimer = 2.0; // 2-second recovery window when a life crystal breaks
          if (uiManager && typeof uiManager.showAttackWarning === 'function') {
            uiManager.showAttackWarning(`LIFE LOST! ${this.lives} LIFE ${this.lives === 1 ? 'CRYSTAL' : 'CRYSTALS'} REMAINING!`);
          }
        } else {
          this.health = 0;
        }
      }
    }

    this.isInvulnerable = true;
    this.invulnerableTimer = Math.max(this.invulnerableTimer, this.invulnerableDuration);
    this.aariv.triggerHit();
    this.audio.playPlayerHurt();

    if (uiManager) {
      uiManager.updatePlayerStats(this.lives, this.health);
      uiManager.triggerDamageVignette();
    }

    if (this.lives <= 0) {
      this.isDead = true;
      this.aariv.isDead = true;
      this.audio.playGameOver();
      // Game Over modal transition is authoritatively managed by game.js GameState machine
    }
  }

  update(delta, boss, puzzleManager, uiManager, enemyManager = null) {
    if (this.isPaused) return;
    if (enemyManager) {
      this.enemyManager = enemyManager;
    }

    // Cooldown timers
    if (this.attackTimer > 0) this.attackTimer -= delta;
    if (this.heavyAttackTimer > 0) this.heavyAttackTimer -= delta;
    if (this.dodgeTimer > 0) this.dodgeTimer -= delta;
    if (this.jalTimer > 0) this.jalTimer -= delta;
    if (this.waterBurstTimer > 0) this.waterBurstTimer -= delta;
    if (this.waterTrapTimer > 0) this.waterTrapTimer -= delta;
    if (this.vayuTimer > 0) this.vayuTimer -= delta;
    if (this.vayuGustTimer > 0) this.vayuGustTimer -= delta;
    if (this.vayuCycloneTimer > 0) this.vayuCycloneTimer -= delta;

    if (this.isInvulnerable) {
      this.invulnerableTimer -= delta;
      if (this.invulnerableTimer <= 0) {
        this.isInvulnerable = false;
      }
    }

    if (this.isDead) {
      this.aariv.update(delta, false, 0);
      return;
    }

    // Trigger abilities from keys
    if (this.keys.castJal) {
      this.keys.castJal = false;
      this.triggerCastJal(uiManager);
    }
    if (this.keys.castWaterBurst) {
      this.keys.castWaterBurst = false;
      this.triggerWaterBurst(boss, puzzleManager, uiManager);
    }
    if (this.keys.castWaterTrap) {
      this.keys.castWaterTrap = false;
      this.triggerWaterTrap(boss, uiManager);
    }
    if (this.keys.castVayu) {
      this.keys.castVayu = false;
      this.triggerCastVayu(uiManager);
    }
    if (this.keys.castVayuGust) {
      this.keys.castVayuGust = false;
      this.triggerVayuGust(boss, uiManager);
    }
    if (this.keys.castVayuCyclone) {
      this.keys.castVayuCyclone = false;
      this.triggerVayuCyclone(boss, uiManager);
    }

    // Handle K key to face boss
    if (this.keys.lockBoss) {
      this.keys.lockBoss = false;
      this.faceBoss(boss, uiManager);
    }

    // Smooth lock-on interpolation
    if (this.isLockingOn) {
      this.lockOnProgress += delta / this.lockOnDuration;
      const t = Math.min(1, this.lockOnProgress);
      const ease = 1 - Math.pow(1 - t, 3);
      this.cameraYaw = THREE.MathUtils.lerp(this.startYaw, this.targetYaw, ease);
      this.cameraPitch = THREE.MathUtils.lerp(this.startPitch, this.targetPitch, ease);

      if (this.lockOnProgress >= 1) {
        this.isLockingOn = false;
      }
    }

    // Basic & Heavy attack triggers
    if (this.keys.attack) {
      this.triggerAttack(boss, puzzleManager, uiManager);
    }
    if (this.keys.heavyAttack) {
      this.triggerHeavyAttack(boss, puzzleManager, uiManager);
    }

    // Camera-relative movement
    const moveDir = new THREE.Vector3();
    if (this.keys.forward) moveDir.z += 1;
    if (this.keys.backward) moveDir.z -= 1;
    if (this.keys.left) moveDir.x += 1;
    if (this.keys.right) moveDir.x -= 1;

    const isMoving = moveDir.lengthSq() > 0.001;
    if (isMoving) {
      moveDir.normalize();

      const camYaw = this.cameraYaw;
      const worldDir = new THREE.Vector3(
        moveDir.x * Math.cos(camYaw) + moveDir.z * Math.sin(camYaw),
        0,
        -moveDir.x * Math.sin(camYaw) + moveDir.z * Math.cos(camYaw)
      ).normalize();

      const speed = this.aariv.isDodging ? this.dodgeSpeed : this.moveSpeed;
      this.position.addScaledVector(worldDir, speed * delta);

      const targetRot = Math.atan2(worldDir.x, worldDir.z);
      this.aariv.root.rotation.y = THREE.MathUtils.lerp(this.aariv.root.rotation.y, targetRot, delta * 12);
    }

    // Dampen inertia
    if (this.velocity.lengthSq() > 0.01) {
      this.position.addScaledVector(this.velocity, delta);
      this.velocity.multiplyScalar(Math.max(0, 1 - delta * 6));
    }

    // Arena boundary collision constraint
    const distFromCenter = Math.hypot(this.position.x, this.position.z);
    if (distFromCenter > this.arenaRadius - 1.5) {
      const factor = (this.arenaRadius - 1.5) / distFromCenter;
      this.position.x *= factor;
      this.position.z *= factor;
    }

    // Sync 3D mesh position
    this.aariv.root.position.copy(this.position);
    this.aariv.update(delta, isMoving, 1.0);

    // Frame-accurate melee hit detection
    this.processMeleeHitDetection(boss, puzzleManager, uiManager);

    // Update active spells & projectiles
    this.updateSpells(delta, boss, puzzleManager, uiManager);

    // Update Camera
    this.updateCamera(delta);
  }

  updateSpells(delta, boss, puzzleManager, uiManager) {
    // 1. Water Projectiles
    for (let i = this.activeJalProjectiles.length - 1; i >= 0; i--) {
      const p = this.activeJalProjectiles[i];
      p.lifetime -= delta;
      p.mesh.position.addScaledVector(p.velocity, delta);

      // Check collision with Fire Seal
      if (puzzleManager && puzzleManager.world.agniSeal) {
        const agniPos = puzzleManager.world.agniSeal.position;
        const d = Math.hypot(p.mesh.position.x - agniPos.x, p.mesh.position.z - agniPos.z);
        if (d < 4.0) {
          puzzleManager.coolFireSealFromDistance();
          this.removeProjectile(i);
          continue;
        }
      }

      // Check collision with non-boss enemies
      if (this.enemyManager && this.enemyManager.activeEnemies.length > 0) {
        const hitEnemy = this.enemyManager.checkProjectileHit(p.mesh.position, 0.45, 100, 'WATER', uiManager, this.audio);
        if (hitEnemy) {
          this.removeProjectile(i);
          continue;
        }
      }

      // Check collision with Boss (Generous 4.8m colossus collision radius)
      if (boss && boss.state !== 'DEFEATED' && boss.root.visible) {
        const dist = Math.hypot(p.mesh.position.x - boss.root.position.x, p.mesh.position.z - boss.root.position.z);
        if (dist < 4.8) {
          const result = boss.takeDamage(100, boss.isCoreExposed, 'Jal Projectile');
          if (result.damaged) {
            this.audio.playCoreHit();
            uiManager.showNotification(`JAL PROJECTILE HIT REGISTERED! -${result.actualDamage} HP`);
            uiManager.updateBossHealth(boss.health, boss.maxHealth, boss.phase, boss.isCoreExposed, boss.round);
          } else {
            this.audio.playSteamHiss();
            uiManager.showNotification('ARMOR PROTECTED — Jal Astra hissed harmlessly against stone armor.');
          }
          this.removeProjectile(i);
          continue;
        }
      }

      if (p.lifetime <= 0) {
        this.removeProjectile(i);
      }
    }

    // 2. Water Bursts
    for (let i = this.activeWaterBursts.length - 1; i >= 0; i--) {
      const wb = this.activeWaterBursts[i];
      wb.radius += wb.speed * delta;
      wb.mesh.scale.set(wb.radius, wb.radius, 1);
      wb.mesh.material.opacity = Math.max(0, 1 - wb.radius / wb.maxRadius);

      if (wb.radius >= wb.maxRadius) {
        if (wb.mesh.parent) wb.mesh.parent.remove(wb.mesh);
        wb.mesh.geometry.dispose();
        wb.mesh.material.dispose();
        this.activeWaterBursts.splice(i, 1);
      }
    }

    // 3. Water Traps
    for (let i = this.activeWaterTraps.length - 1; i >= 0; i--) {
      const wt = this.activeWaterTraps[i];
      wt.duration -= delta;
      wt.mesh.material.opacity = 0.55 + Math.sin(Date.now() * 0.005) * 0.2;

      if (this.enemyManager) {
        this.enemyManager.checkAoeHit(wt.position, wt.radius, 15, 'WATER', 0.2, uiManager, this.audio);
      }

      if (boss && boss.state !== 'DEFEATED' && boss.root.visible) {
        const dist = Math.hypot(boss.root.position.x - wt.position.x, boss.root.position.z - wt.position.z);
        if (dist <= wt.radius + 1.5) {
          boss.applyWaterTrapSlow(4.0);
          this.audio.playWaterTrap();
          uiManager.showNotification('GOLEM CAUGHT IN WATER TRAP! Speed slowed by 50%!');

          if (wt.mesh.parent) wt.mesh.parent.remove(wt.mesh);
          wt.mesh.geometry.dispose();
          wt.mesh.material.dispose();
          this.activeWaterTraps.splice(i, 1);
          continue;
        }
      }

      if (wt.duration <= 0) {
        if (wt.mesh.parent) wt.mesh.parent.remove(wt.mesh);
        wt.mesh.geometry.dispose();
        wt.mesh.material.dispose();
        this.activeWaterTraps.splice(i, 1);
      }
    }

    // 4. Vayu Cyclones
    for (let i = this.activeVayuCyclones.length - 1; i >= 0; i--) {
      const vc = this.activeVayuCyclones[i];
      vc.duration -= delta;
      vc.tickTimer += delta;
      vc.group.position.addScaledVector(vc.velocity, delta);
      vc.group.rotation.y += delta * 12;

      if (this.enemyManager) {
        this.enemyManager.checkAoeHit(vc.group.position, 3.5, 25, 'WIND', 1.0, uiManager, this.audio);
      }

      if (boss && boss.state !== 'DEFEATED' && boss.root.visible) {
        const dist = Math.hypot(boss.root.position.x - vc.group.position.x, boss.root.position.z - vc.group.position.z);
        if (dist <= 4.5 && vc.tickTimer >= 0.5) {
          vc.tickTimer = 0;
          const result = boss.takeDamage(35, boss.isCoreExposed, 'Vayu Cyclone');
          if (result.damaged) {
            this.audio.playCoreHit();
            uiManager.showNotification(`CYCLONE TEARING AT GOLEM! -${result.actualDamage} HP`);
            uiManager.updateBossHealth(boss.health, boss.maxHealth, boss.phase, boss.isCoreExposed, boss.round);
          }
        }
      }

      if (vc.duration <= 0) {
        if (vc.group.parent) vc.group.parent.remove(vc.group);
        this.activeVayuCyclones.splice(i, 1);
      }
    }
  }

  removeProjectile(index) {
    const p = this.activeJalProjectiles[index];
    if (p.mesh.parent) {
      p.mesh.parent.remove(p.mesh);
    }
    p.mesh.geometry.dispose();
    p.mesh.material.dispose();
    this.activeJalProjectiles.splice(index, 1);
  }

  updateCamera(delta) {
    const cosPitch = Math.cos(this.cameraPitch);
    const sinPitch = Math.sin(this.cameraPitch);

    const offsetX = Math.sin(this.cameraYaw) * cosPitch * this.cameraDistance;
    const offsetY = sinPitch * this.cameraDistance + this.cameraHeight;
    const offsetZ = Math.cos(this.cameraYaw) * cosPitch * this.cameraDistance;

    const targetCamPos = new THREE.Vector3(
      this.position.x - offsetX,
      this.position.y + offsetY,
      this.position.z - offsetZ
    );

    // Safe ground height threshold so camera never clips into or beneath the arena floor
    targetCamPos.y = Math.max(0.65, targetCamPos.y);
    this.camera.position.lerp(targetCamPos, delta * 15);

    const lookTarget = new THREE.Vector3(
      this.position.x,
      this.position.y + 1.45,
      this.position.z
    );
    this.camera.lookAt(lookTarget);
  }

  reset() {
    this.lives = this.maxLives;
    this.health = 100;
    this.isDead = false;
    this.isInvulnerable = false;
    this.invulnerableTimer = 0;
    this.position.set(0, 0, 10);
    this.velocity.set(0, 0, 0);
    this.jalTimer = 0;
    this.waterBurstTimer = 0;
    this.waterTrapTimer = 0;
    this.vayuTimer = 0;
    this.vayuGustTimer = 0;
    this.vayuCycloneTimer = 0;
    this.dodgeTimer = 0;
    this.attackTimer = 0;
    this.heavyAttackTimer = 0;
    this.comboIndex = 0;
    this.activeAttack = null;
    this.aariv.isDead = false;
    this.aariv.isVictory = false;
    this.isLockingOn = false;

    for (let i = this.activeJalProjectiles.length - 1; i >= 0; i--) {
      this.removeProjectile(i);
    }
    for (let i = this.activeWaterBursts.length - 1; i >= 0; i--) {
      const wb = this.activeWaterBursts[i];
      if (wb.mesh.parent) wb.mesh.parent.remove(wb.mesh);
    }
    this.activeWaterBursts = [];
    for (let i = this.activeWaterTraps.length - 1; i >= 0; i--) {
      const wt = this.activeWaterTraps[i];
      if (wt.mesh.parent) wt.mesh.parent.remove(wt.mesh);
    }
    this.activeWaterTraps = [];
    for (let i = this.activeVayuCyclones.length - 1; i >= 0; i--) {
      const vc = this.activeVayuCyclones[i];
      if (vc.group.parent) vc.group.parent.remove(vc.group);
    }
    this.activeVayuCyclones = [];
  }
}
