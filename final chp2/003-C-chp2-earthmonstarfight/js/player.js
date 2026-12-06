/**
 * js/player.js
 * Player Character (Aariv) for "Awakening of the Stone Soldiers"
 * Stylized procedural 3D fantasy hero warrior, realistic proportions,
 * high-velocity supernatural dash, water aura, and combat animations.
 */

const THREE = window.THREE;

export class Player {
  constructor(scene, camera, audio, ui) {
    this.scene = scene;
    this.camera = camera;
    this.audio = audio;
    this.ui = ui;

    // Stats
    this.maxHealth = 100;
    this.health = 100;
    this.lives = 3;
    this.maxEnergy = 200;
    this.energy = 200;
    this.energyRegenRate = 18; // Per second

    // Movement Physics
    this.position = new THREE.Vector3(0, 0, 9);
    this.velocity = new THREE.Vector3();
    this.moveSpeed = 8.5;
    this.sprintSpeed = 13.0; // Sprint speed with Shift

    // Supercharged Combat Dash
    this.dashSpeed = 46.0; // ~5.4x normal speed for fast supernatural burst
    this.dashDuration = 0.32; // ~14.7 units total travel distance
    this.dashCooldown = 10.0;

    this.rotationY = 0;
    this.targetRotationY = 0;

    // States
    this.isDead = false;
    this.isDashing = false;
    this.dashTimer = 0;
    this.isInvulnerable = false;
    this.invulnerableTimer = 0;
    this.isAttacking = false;
    this.attackTimer = 0;
    this.currentCombo = 0;

    // Ability Cooldowns (Q, E, Dash - 10s timing for all 3 powers)
    this.cooldowns = {
      sword: 0,
      heavy: 0,
      q: 0,
      e: 0,
      dash: 0
    };
    this.maxCooldowns = {
      sword: 0.35,
      heavy: 1.0,
      q: 10.0,
      e: 10.0,
      dash: 10.0
    };

    // Camera Orbit Settings (Third Person Action Adventure)
    this.camDistance = 9.0;
    this.camHeight = 3.6;
    this.camAngleX = 0.28; // Pitch (vertical angle in radians)
    this.camAngleY = 0;    // Yaw (horizontal angle in radians)
    this.mouseSensitivity = 0.0022; // Configurable mouse camera sensitivity
    this.minPitch = -0.12;  // ~ -7 degrees (stops camera before entering ground)
    this.maxPitch = 1.25;   // ~ 72 degrees (prevents flip or disorientation)
    this.isMouseDragging = false;
    this.prevMousePos = { x: 0, y: 0 };

    // Procedural 3D Mesh Hierarchy
    this.mesh = new THREE.Group();
    this.bodyGroup = new THREE.Group();
    this.swordGroup = new THREE.Group();
    this.slashArcMesh = null;
    this.waterAura = null;

    // Active Dash Particle Effects Pool
    this.dashParticles = [];

    // Procedural Rig Nodes for Animation
    this.nodes = {
      torso: null,
      head: null,
      neck: null,
      leftArm: null,
      rightArm: null,
      leftLeg: null,
      rightLeg: null,
      sword: null
    };

    this.animTime = 0;

    this.buildCharacterMesh();
    this.scene.add(this.mesh);
    this.setupCameraInput();
  }

  buildCharacterMesh() {
    // Curated Ancient Fantasy Materials
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0x8d5524,
      roughness: 0.65,
      metalness: 0.1
    });

    const bronzeMat = new THREE.MeshStandardMaterial({
      color: 0xb37d2e, // Ancient Sculpted Bronze Cuirass
      roughness: 0.32,
      metalness: 0.8
    });

    const dhotiMat = new THREE.MeshStandardMaterial({
      color: 0x8a1c1c, // Deep Crimson/Saffron warrior dhoti
      roughness: 0.85,
      metalness: 0.12
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf7d560,
      roughness: 0.28,
      metalness: 0.88
    });

    const darkLeatherMat = new THREE.MeshStandardMaterial({
      color: 0x2b1d14,
      roughness: 0.75,
      metalness: 0.2
    });

    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x14100d,
      roughness: 0.95
    });

    // --- TORSO GROUP ---
    const torsoGroup = new THREE.Group();

    // 1. Upper Pectoral Cuirass (V-taper athletic warrior torso)
    const upperChestGeo = new THREE.BoxGeometry(0.82, 0.52, 0.46);
    const upperChest = new THREE.Mesh(upperChestGeo, bronzeMat);
    upperChest.position.y = 1.48;
    upperChest.castShadow = true;
    torsoGroup.add(upperChest);

    // 2. Abdominal Plate (segmented ancient armor)
    const absGeo = new THREE.BoxGeometry(0.72, 0.44, 0.40);
    const absMesh = new THREE.Mesh(absGeo, bronzeMat);
    absMesh.position.y = 1.06;
    absMesh.castShadow = true;
    torsoGroup.add(absMesh);

    // 3. Golden Collar / Gorget
    const gorgetGeo = new THREE.CylinderGeometry(0.20, 0.28, 0.14, 12);
    const gorget = new THREE.Mesh(gorgetGeo, goldMat);
    gorget.position.y = 1.72;
    torsoGroup.add(gorget);

    // 4. Golden Cross-Sash (Angavastram / Warrior sash)
    const sashGeo = new THREE.BoxGeometry(0.86, 0.18, 0.50);
    const sash = new THREE.Mesh(sashGeo, goldMat);
    sash.position.set(0, 1.50, 0);
    sash.rotation.z = -0.42;
    torsoGroup.add(sash);

    // 5. Waist Belt with Royal Turquoise Gem Clasp
    const beltGeo = new THREE.BoxGeometry(0.78, 0.16, 0.44);
    const belt = new THREE.Mesh(beltGeo, goldMat);
    belt.position.y = 0.86;
    torsoGroup.add(belt);

    const claspGeo = new THREE.OctahedronGeometry(0.08, 0);
    const claspMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff });
    const clasp = new THREE.Mesh(claspGeo, claspMat);
    clasp.position.set(0, 0.86, 0.23);
    torsoGroup.add(clasp);

    // 6. Layered Shoulder Pauldrons
    const pauldronGeo = new THREE.BoxGeometry(0.36, 0.22, 0.44);

    const leftP = new THREE.Mesh(pauldronGeo, bronzeMat);
    leftP.position.set(-0.54, 1.74, 0);
    leftP.rotation.z = 0.22;
    torsoGroup.add(leftP);

    const leftPTrap = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.46), goldMat);
    leftPTrap.position.set(-0.54, 1.84, 0);
    leftPTrap.rotation.z = 0.22;
    torsoGroup.add(leftPTrap);

    const rightP = new THREE.Mesh(pauldronGeo, bronzeMat);
    rightP.position.set(0.54, 1.74, 0);
    rightP.rotation.z = -0.22;
    torsoGroup.add(rightP);

    const rightPTrap = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.46), goldMat);
    rightPTrap.position.set(0.54, 1.84, 0);
    rightPTrap.rotation.z = -0.22;
    torsoGroup.add(rightPTrap);

    // --- NECK & HEAD ---
    const neckGeo = new THREE.CylinderGeometry(0.10, 0.12, 0.22, 10);
    const neck = new THREE.Mesh(neckGeo, skinMat);
    neck.position.y = 1.82;
    torsoGroup.add(neck);

    const headGroup = new THREE.Group();
    // Proportional head radius (0.22 instead of oversized 0.28)
    const headGeo = new THREE.SphereGeometry(0.22, 16, 16);
    const head = new THREE.Mesh(headGeo, skinMat);
    head.position.y = 2.02;
    head.castShadow = true;
    headGroup.add(head);

    // Warrior Topknot bun
    const bunGeo = new THREE.SphereGeometry(0.12, 10, 10);
    const bun = new THREE.Mesh(bunGeo, hairMat);
    bun.position.set(0, 2.24, -0.06);
    headGroup.add(bun);

    // Golden Hair-Ring
    const bunRingGeo = new THREE.TorusGeometry(0.11, 0.025, 6, 16);
    const bunRing = new THREE.Mesh(bunRingGeo, goldMat);
    bunRing.rotation.x = Math.PI / 2;
    bunRing.position.set(0, 2.22, -0.06);
    headGroup.add(bunRing);

    // Saffron Headband with Sacred Gem
    const bandGeo = new THREE.CylinderGeometry(0.23, 0.23, 0.06, 16);
    const band = new THREE.Mesh(bandGeo, goldMat);
    band.position.y = 2.06;
    headGroup.add(band);

    const jewelGeo = new THREE.OctahedronGeometry(0.05, 0);
    const jewelMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff });
    const jewel = new THREE.Mesh(jewelGeo, jewelMat);
    jewel.position.set(0, 2.06, 0.23);
    headGroup.add(jewel);

    torsoGroup.add(headGroup);

    // --- ARMS ---
    const armGeo = new THREE.CylinderGeometry(0.10, 0.09, 0.78, 8);
    const vambraceGeo = new THREE.CylinderGeometry(0.12, 0.10, 0.36, 8);

    // Left Arm
    const leftArmGroup = new THREE.Group();
    const leftUpperArm = new THREE.Mesh(armGeo, skinMat);
    leftUpperArm.position.y = -0.38;
    leftUpperArm.castShadow = true;
    leftArmGroup.add(leftUpperArm);

    const leftVambrace = new THREE.Mesh(vambraceGeo, bronzeMat);
    leftVambrace.position.y = -0.48;
    leftArmGroup.add(leftVambrace);

    const leftVambraceGold = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 6, 12), goldMat);
    leftVambraceGold.rotation.x = Math.PI / 2;
    leftVambraceGold.position.y = -0.32;
    leftArmGroup.add(leftVambraceGold);

    leftArmGroup.position.set(-0.52, 1.62, 0);
    torsoGroup.add(leftArmGroup);

    // Right Arm (Sword Arm)
    const rightArmGroup = new THREE.Group();
    const rightUpperArm = new THREE.Mesh(armGeo, skinMat);
    rightUpperArm.position.y = -0.38;
    rightUpperArm.castShadow = true;
    rightArmGroup.add(rightUpperArm);

    const rightVambrace = new THREE.Mesh(vambraceGeo, bronzeMat);
    rightVambrace.position.y = -0.48;
    rightArmGroup.add(rightVambrace);

    const rightVambraceGold = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 6, 12), goldMat);
    rightVambraceGold.rotation.x = Math.PI / 2;
    rightVambraceGold.position.y = -0.32;
    rightArmGroup.add(rightVambraceGold);

    // Hand
    const handGeo = new THREE.SphereGeometry(0.09, 8, 8);
    const rightHand = new THREE.Mesh(handGeo, skinMat);
    rightHand.position.y = -0.78;
    rightArmGroup.add(rightHand);

    // Ancient Guardian Sword
    this.buildAncientSword(rightArmGroup);

    rightArmGroup.position.set(0.52, 1.62, 0);
    torsoGroup.add(rightArmGroup);

    // --- LOWER BODY & DHOTI ---
    // Pleated warrior dhoti skirt
    const dhotiGeo = new THREE.CylinderGeometry(0.42, 0.52, 0.68, 16);
    const dhoti = new THREE.Mesh(dhotiGeo, dhotiMat);
    dhoti.position.y = 0.55;
    dhoti.castShadow = true;
    torsoGroup.add(dhoti);

    // Golden bottom hem border
    const dhotiBorderGeo = new THREE.TorusGeometry(0.51, 0.025, 6, 16);
    const dhotiBorder = new THREE.Mesh(dhotiBorderGeo, goldMat);
    dhotiBorder.rotation.x = Math.PI / 2;
    dhotiBorder.position.y = 0.22;
    torsoGroup.add(dhotiBorder);

    // Hanging pleated central sash panel
    const apronGeo = new THREE.BoxGeometry(0.24, 0.62, 0.06);
    const apron = new THREE.Mesh(apronGeo, dhotiMat);
    apron.position.set(0, 0.52, 0.36);
    torsoGroup.add(apron);

    const apronBorder = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.07), goldMat);
    apronBorder.position.set(0, 0.22, 0.36);
    torsoGroup.add(apronBorder);

    // Left Leg
    const legGeo = new THREE.CylinderGeometry(0.11, 0.09, 0.85, 8);
    const bootGeo = new THREE.BoxGeometry(0.20, 0.34, 0.32);

    const leftLegGroup = new THREE.Group();
    const leftLeg = new THREE.Mesh(legGeo, skinMat);
    leftLeg.position.y = -0.42;
    leftLeg.castShadow = true;
    leftLegGroup.add(leftLeg);

    const leftGreave = new THREE.Mesh(bootGeo, bronzeMat);
    leftGreave.position.set(0, -0.68, 0.05);
    leftLegGroup.add(leftGreave);

    leftLegGroup.position.set(-0.24, 0.80, 0);
    this.bodyGroup.add(leftLegGroup);

    // Right Leg
    const rightLegGroup = new THREE.Group();
    const rightLeg = new THREE.Mesh(legGeo, skinMat);
    rightLeg.position.y = -0.42;
    rightLeg.castShadow = true;
    rightLegGroup.add(rightLeg);

    const rightGreave = new THREE.Mesh(bootGeo, bronzeMat);
    rightGreave.position.set(0, -0.68, 0.05);
    rightLegGroup.add(rightGreave);

    rightLegGroup.position.set(0.24, 0.80, 0);
    this.bodyGroup.add(rightLegGroup);

    this.bodyGroup.add(torsoGroup);
    this.mesh.add(this.bodyGroup);

    // Animation Nodes
    this.nodes = {
      torso: torsoGroup,
      head: headGroup,
      neck: neck,
      leftArm: leftArmGroup,
      rightArm: rightArmGroup,
      leftLeg: leftLegGroup,
      rightLeg: rightLegGroup,
      sword: this.swordGroup
    };

    // Sword Slash Arc Effect
    this.buildSlashArc();

    // Water Aura Particles around Aariv
    this.buildWaterAura();

    // Initial position
    this.mesh.position.copy(this.position);
  }

  buildAncientSword(parentArm) {
    this.swordGroup = new THREE.Group();

    // 1. Grip / Hilt wrapped in leather
    const hiltGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.38, 8);
    const hiltMat = new THREE.MeshStandardMaterial({ color: 0x3d2817, roughness: 0.8 });
    const hilt = new THREE.Mesh(hiltGeo, hiltMat);
    hilt.position.y = -0.16;
    this.swordGroup.add(hilt);

    // 2. Lotus Crossguard
    const guardGeo = new THREE.BoxGeometry(0.42, 0.07, 0.14);
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xf7d560, roughness: 0.28, metalness: 0.9 });
    const guard = new THREE.Mesh(guardGeo, goldMat);
    guard.position.y = 0.04;
    this.swordGroup.add(guard);

    // Side curved quillon finials
    const qGeo = new THREE.ConeGeometry(0.05, 0.12, 4);
    const leftQ = new THREE.Mesh(qGeo, goldMat);
    leftQ.rotation.z = Math.PI / 2;
    leftQ.position.set(-0.24, 0.04, 0);
    this.swordGroup.add(leftQ);

    const rightQ = new THREE.Mesh(qGeo, goldMat);
    rightQ.rotation.z = -Math.PI / 2;
    rightQ.position.set(0.24, 0.04, 0);
    this.swordGroup.add(rightQ);

    // 3. Double-edged blade with tapering fuller
    const bladeGeo = new THREE.BoxGeometry(0.13, 1.45, 0.04);
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0xe0eefc,
      roughness: 0.2,
      metalness: 0.92
    });
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    blade.position.y = 0.78;
    blade.castShadow = true;
    this.swordGroup.add(blade);

    // 4. Glowing Central Water Rune Groove
    const runeGeo = new THREE.BoxGeometry(0.035, 1.25, 0.048);
    const runeMat = new THREE.MeshBasicMaterial({ color: 0x00ffff });
    const rune = new THREE.Mesh(runeGeo, runeMat);
    rune.position.y = 0.78;
    this.swordGroup.add(rune);

    // 5. Blade Tip
    const tipGeo = new THREE.ConeGeometry(0.065, 0.28, 4);
    const tip = new THREE.Mesh(tipGeo, bladeMat);
    tip.position.y = 1.62;
    tip.rotation.y = Math.PI / 4;
    this.swordGroup.add(tip);

    // 6. Lotus Pommel with Aqua Relic Jewel
    const pommelGeo = new THREE.SphereGeometry(0.06, 8, 8);
    const pommel = new THREE.Mesh(pommelGeo, goldMat);
    pommel.position.y = -0.36;
    this.swordGroup.add(pommel);

    const pommelJewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.04, 0), new THREE.MeshBasicMaterial({ color: 0x00d4ff }));
    pommelJewel.position.y = -0.36;
    this.swordGroup.add(pommelJewel);

    // Attach sword to hand position
    this.swordGroup.position.set(0, -0.78, 0.24);
    this.swordGroup.rotation.x = Math.PI / 2.2;
    parentArm.add(this.swordGroup);
  }

  buildSlashArc() {
    const arcGeo = new THREE.RingGeometry(1.6, 2.6, 20, 1, 0, Math.PI * 0.85);
    const arcMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.0
    });
    this.slashArcMesh = new THREE.Mesh(arcGeo, arcMat);
    this.slashArcMesh.rotation.x = Math.PI / 2;
    this.slashArcMesh.position.set(0, 1.3, 0.6);
    this.mesh.add(this.slashArcMesh);
  }

  buildWaterAura() {
    const pCount = 36;
    const pGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(pCount * 3);

    for (let i = 0; i < pCount * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 1.5;
      pos[i + 1] = Math.random() * 2.2;
      pos[i + 2] = (Math.random() - 0.5) * 1.5;
    }

    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    const pMat = new THREE.PointsMaterial({
      color: 0x00ffff,
      size: 0.14,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending
    });

    this.waterAura = new THREE.Points(pGeo, pMat);
    this.mesh.add(this.waterAura);
  }

  setupCameraInput() {
    window.addEventListener('mousedown', (e) => {
      if (e.target && e.target.closest && e.target.closest('button, .ancient-modal, .ability-card')) {
        return;
      }
      if (e.button === 2 || (!document.pointerLockElement && e.button === 0)) {
        this.isMouseDragging = true;
        this.prevMousePos = { x: e.clientX, y: e.clientY };
      }
    });

    window.addEventListener('mouseup', () => {
      this.isMouseDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (document.pointerLockElement) {
        const dx = e.movementX !== undefined ? e.movementX : 0;
        const dy = e.movementY !== undefined ? e.movementY : 0;
        this.onMouseMove(dx, dy);
      } else if (this.isMouseDragging) {
        const dx = e.clientX - this.prevMousePos.x;
        const dy = e.clientY - this.prevMousePos.y;
        this.onMouseMove(dx, dy);
        this.prevMousePos = { x: e.clientX, y: e.clientY };
      }
    });

    window.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });
  }

  onMouseMove(deltaX, deltaY) {
    if (this.isDead) return;
    this.camAngleY -= deltaX * this.mouseSensitivity;
    this.camAngleX += deltaY * this.mouseSensitivity;
    this.camAngleX = Math.max(this.minPitch, Math.min(this.maxPitch, this.camAngleX));
  }

  getCameraForwardXZ() {
    return new THREE.Vector3(
      -Math.sin(this.camAngleY),
      0,
      -Math.cos(this.camAngleY)
    ).normalize();
  }

  getCameraRightXZ() {
    return new THREE.Vector3(
      Math.cos(this.camAngleY),
      0,
      -Math.sin(this.camAngleY)
    ).normalize();
  }

  getCameraAimDirection() {
    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    return dir;
  }

  faceDirection(dir) {
    if (!dir || dir.lengthSq() < 0.0001) return;
    this.targetRotationY = Math.atan2(dir.x, dir.z);
    this.rotationY = this.targetRotationY;
    if (this.mesh) {
      this.mesh.rotation.y = this.rotationY;
    }
  }

  // --- ACTIONS & COMBAT ---

  // Central ability availability check
  canUseAbility(ability) {
    if (this.isDead || this.isDashing) return false;
    const costs = { q: 15, e: 30, dash: 0, sword: 0, heavy: 0 };
    if (this.cooldowns[ability] > 0) return false;
    if (this.energy < (costs[ability] || 0)) return false;
    return true;
  }

  performSwordAttack() {
    if (this.isDead || this.cooldowns.sword > 0 || this.isDashing) return false;

    this.isAttacking = true;
    this.attackTimer = 0.28;
    this.cooldowns.sword = this.maxCooldowns.sword;
    this.currentCombo = (this.currentCombo + 1) % 2;

    this.audio.playSwordSwing();

    if (this.slashArcMesh) {
      this.slashArcMesh.material.color.setHex(0x00d4ff);
      this.slashArcMesh.material.opacity = 0.85;
      this.slashArcMesh.rotation.z = this.currentCombo === 0 ? 0.3 : -0.5;
    }

    return true;
  }

  performHeavyAttack() {
    if (this.isDead || this.cooldowns.heavy > 0 || this.isDashing) return false;

    this.isAttacking = true;
    this.attackTimer = 0.55;
    this.cooldowns.heavy = this.maxCooldowns.heavy;

    this.audio.playHeavySlash();

    if (this.slashArcMesh) {
      this.slashArcMesh.material.color.setHex(0xf7d560);
      this.slashArcMesh.material.opacity = 1.0;
      this.slashArcMesh.scale.set(1.4, 1.4, 1.4);
    }

    return true;
  }

  // High-Speed Supernatural Combat Dash
  performDash(inputVector) {
    if (!this.canUseAbility('dash')) return false;

    this.isDashing = true;
    this.dashTimer = this.dashDuration;
    this.cooldowns.dash = this.maxCooldowns.dash;
    this.isInvulnerable = true;
    this.invulnerableTimer = this.dashDuration + 0.15;

    this.audio.playDodge();
    this.ui.setWaterShield(true);

    // Initial burst ring at starting position
    this.spawnDashBurst(this.position.clone(), 0.9);

    // Determine dash direction: intelligent camera-relative input or facing direction
    if (inputVector && inputVector.lengthSq() > 0.01) {
      const dir = inputVector.clone().normalize();
      this.velocity.copy(dir).multiplyScalar(this.dashSpeed);
      this.targetRotationY = Math.atan2(dir.x, dir.z);
      this.rotationY = this.targetRotationY;
    } else {
      const facing = new THREE.Vector3(Math.sin(this.rotationY), 0, Math.cos(this.rotationY)).normalize();
      this.velocity.copy(facing).multiplyScalar(this.dashSpeed);
    }

    return true;
  }

  spawnDashBurst(pos, scale = 1.0) {
    const geo = new THREE.RingGeometry(0.3, 1.6 * scale, 24);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(pos.x, 0.15, pos.z);
    this.scene.add(mesh);

    this.dashParticles.push({
      mesh,
      lifetime: 0.35,
      maxLife: 0.35
    });
  }

  spawnDashTrail(pos) {
    // Water streak trail particle
    const geo = new THREE.SphereGeometry(0.18, 6, 6);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.75
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos).add(new THREE.Vector3(
      (Math.random() - 0.5) * 0.4,
      Math.random() * 0.9 + 0.3,
      (Math.random() - 0.5) * 0.4
    ));
    this.scene.add(mesh);

    this.dashParticles.push({
      mesh,
      lifetime: 0.28,
      maxLife: 0.28
    });
  }

  // Water Abilities
  canCastQ() { return this.canUseAbility('q'); }
  consumeQ() { this.energy -= 15; this.cooldowns.q = this.maxCooldowns.q; }

  canCastE() { return this.canUseAbility('e'); }
  consumeE() { this.energy -= 30; this.cooldowns.e = this.maxCooldowns.e; }

  canCastR() { return this.canUseAbility('r'); }
  consumeR() { this.energy -= 50; this.cooldowns.r = this.maxCooldowns.r; }

  takeDamage(amount) {
    if (this.isDead || this.isInvulnerable) return false;

    this.health = Math.max(0, this.health - amount);
    this.isInvulnerable = true;
    this.invulnerableTimer = 0.75;

    this.ui.updateHealth(this.health, this.maxHealth);
    this.ui.flashDamage();
    this.audio.playPlayerHurt();

    if (this.nodes.torso) {
      this.nodes.torso.rotation.x = -0.3;
    }

    if (this.health <= 0) {
      this.handleDeath();
    }

    return true;
  }

  handleDeath() {
    this.isDead = true;
    this.audio.playPlayerDeath();
    if (this.nodes.torso) {
      this.nodes.torso.position.y = 0.5;
      this.nodes.torso.rotation.x = -Math.PI / 2.5;
    }
  }

  respawn() {
    this.isDead = false;
    this.health = this.maxHealth;
    this.position.set(0, 0, 8.5);
    this.velocity.set(0, 0, 0);
    this.rotationY = Math.PI;

    this.isInvulnerable = true;
    this.invulnerableTimer = 2.2;
    this.ui.setWaterShield(true);

    this.clearDashParticles();
    this.ui.updateHealth(this.health, this.maxHealth);
    this.audio.playRespawn();

    if (this.nodes.torso) {
      this.nodes.torso.position.y = 0;
      this.nodes.torso.rotation.set(0, 0, 0);
    }
  }

  resetFull() {
    this.health = this.maxHealth;
    this.lives = 3;
    this.energy = this.maxEnergy;
    this.isDead = false;
    this.isDashing = false;
    this.isInvulnerable = false;
    this.invulnerableTimer = 0;
    this.cooldowns = { sword: 0, heavy: 0, q: 0, e: 0, dash: 0 };
    this.position.set(0, 0, 9);
    this.velocity.set(0, 0, 0);
    this.rotationY = 0;
    this.clearDashParticles();

    this.ui.updateHealth(this.health, this.maxHealth);
    this.ui.updateLives(this.lives);
    this.ui.updateEnergy(this.energy, this.maxEnergy);
    this.ui.setWaterShield(false);

    if (this.nodes.torso) {
      this.nodes.torso.position.y = 0;
      this.nodes.torso.rotation.set(0, 0, 0);
    }
  }

  clearDashParticles() {
    for (let i = 0; i < this.dashParticles.length; i++) {
      const p = this.dashParticles[i];
      if (p && p.mesh) {
        this.scene.remove(p.mesh);
        if (p.mesh.geometry) p.mesh.geometry.dispose();
        if (p.mesh.material) p.mesh.material.dispose();
      }
    }
    this.dashParticles = [];
  }

  // --- UPDATE LOOP ---

  update(dt, inputState, env) {
    if (this.isDead) return;

    this.animTime += dt;

    // 1. Water Energy Regeneration
    if (this.energy < this.maxEnergy) {
      this.energy = Math.min(this.maxEnergy, this.energy + this.energyRegenRate * dt);
      this.ui.updateEnergy(this.energy, this.maxEnergy);
    }

    // 2. Cooldown Tick
    for (const key in this.cooldowns) {
      if (this.cooldowns[key] > 0) {
        this.cooldowns[key] = Math.max(0, this.cooldowns[key] - dt);
      }
    }
    this.ui.updateCooldown('q', this.cooldowns.q, this.maxCooldowns.q);
    this.ui.updateCooldown('e', this.cooldowns.e, this.maxCooldowns.e);
    this.ui.updateCooldown('space', this.cooldowns.dash, this.maxCooldowns.dash);

    // 3. Invulnerability Timer
    if (this.isInvulnerable) {
      this.invulnerableTimer -= dt;
      this.mesh.visible = Math.floor(this.invulnerableTimer * 15) % 2 === 0;
      if (this.invulnerableTimer <= 0) {
        this.isInvulnerable = false;
        this.mesh.visible = true;
        this.ui.setWaterShield(false);
      }
    } else {
      this.mesh.visible = true;
    }

    // 4. Attack State
    if (this.isAttacking) {
      this.attackTimer -= dt;
      if (this.attackTimer <= 0) {
        this.isAttacking = false;
      }
    }

    // Fade slash arc
    if (this.slashArcMesh && this.slashArcMesh.material.opacity > 0) {
      this.slashArcMesh.material.opacity = Math.max(0, this.slashArcMesh.material.opacity - dt * 4.5);
    }

    // 5. Movement & Supernatural Dash Handling
    const fwdInput = (inputState.forward ? 1 : 0) - (inputState.backward ? 1 : 0);
    const rightInput = (inputState.right ? 1 : 0) - (inputState.left ? 1 : 0);
    const hasMoveInput = (fwdInput !== 0 || rightInput !== 0);

    if (this.isDashing) {
      this.dashTimer -= dt;
      this.position.addScaledVector(this.velocity, dt);

      // Spawn water trail
      this.spawnDashTrail(this.position.clone());

      if (this.dashTimer <= 0) {
        this.isDashing = false;
        this.velocity.set(0, 0, 0); // Decisive quick stop
        this.spawnDashBurst(this.position.clone(), 0.75); // Ending impact splash
      }
    } else {
      if (hasMoveInput) {
        const fwdVector = this.getCameraForwardXZ();
        const rightVector = this.getCameraRightXZ();

        const moveDir = new THREE.Vector3()
          .addScaledVector(fwdVector, fwdInput)
          .addScaledVector(rightVector, rightInput)
          .normalize();

        const isSprinting = Boolean(inputState.sprint);
        let speed = isSprinting ? this.sprintSpeed : this.moveSpeed;
        if (this.isAttacking) {
          speed *= 0.65;
        }

        this.velocity.copy(moveDir).multiplyScalar(speed);
        this.position.addScaledVector(this.velocity, dt);

        this.targetRotationY = Math.atan2(moveDir.x, moveDir.z);
      } else {
        this.velocity.set(0, 0, 0);
      }

      const diff = (this.targetRotationY - this.rotationY + Math.PI * 3) % (Math.PI * 2) - Math.PI;
      this.rotationY += diff * Math.min(1.0, dt * 15);
    }

    // Update Dash Particles
    for (let i = this.dashParticles.length - 1; i >= 0; i--) {
      const p = this.dashParticles[i];
      p.lifetime -= dt;
      if (p.mesh.material && p.mesh.material.opacity !== undefined) {
        p.mesh.material.opacity = Math.max(0, p.lifetime / p.maxLife);
      }
      if (p.lifetime <= 0) {
        this.scene.remove(p.mesh);
        if (p.mesh.geometry) p.mesh.geometry.dispose();
        if (p.mesh.material) p.mesh.material.dispose();
        this.dashParticles.splice(i, 1);
      }
    }

    // Keep Aariv grounded on arena terrain
    this.position.y = 0;

    // Arena boundary & altar collision
    env.clampArenaBounds(this.position, 0.85);
    env.checkTableCollision(this.position, 0.85);

    // Apply to mesh
    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = this.rotationY;

    // 6. Procedural Character Animation
    this.animateCharacter(dt, hasMoveInput, Boolean(inputState.sprint));

    // 7. Update Follow Camera
    this.updateCamera(dt);
  }

  animateCharacter(dt, isMoving, isSprinting = false) {
    if (!this.nodes.torso) return;

    if (this.isDashing) {
      // Forward combat dash dive posture
      this.nodes.torso.rotation.x = 0.45;
      if (this.nodes.rightArm) {
        this.nodes.rightArm.rotation.x = -Math.PI / 2.2;
        this.nodes.rightArm.rotation.y = -0.3;
      }
      if (this.nodes.leftArm) {
        this.nodes.leftArm.rotation.x = 0.5;
      }
      if (this.nodes.leftLeg) this.nodes.leftLeg.rotation.x = -0.6;
      if (this.nodes.rightLeg) this.nodes.rightLeg.rotation.x = 0.8;
    } else if (this.isAttacking) {
      // Dynamic sword slash swing pose
      const swingProgress = 1 - (this.attackTimer / 0.28);
      const angle = (swingProgress - 0.5) * Math.PI * 1.4;
      if (this.nodes.rightArm) {
        this.nodes.rightArm.rotation.x = -Math.PI / 3 + Math.sin(angle) * 1.25;
        this.nodes.rightArm.rotation.y = Math.cos(angle) * 1.05;
      }
      if (this.nodes.torso) {
        this.nodes.torso.rotation.y = Math.sin(angle) * 0.45;
      }
    } else if (isMoving) {
      // Running limb swing
      const cadence = isSprinting ? 14 : 10;
      const cycle = this.animTime * cadence;
      const swing = Math.sin(cycle) * 0.65;

      if (this.nodes.leftLeg) this.nodes.leftLeg.rotation.x = swing;
      if (this.nodes.rightLeg) this.nodes.rightLeg.rotation.x = -swing;
      if (this.nodes.leftArm) this.nodes.leftArm.rotation.x = -swing * 0.7;
      if (this.nodes.rightArm) this.nodes.rightArm.rotation.x = swing * 0.5;

      this.nodes.torso.position.y = Math.abs(Math.sin(cycle * 2)) * 0.08;
      this.nodes.torso.rotation.x = isSprinting ? 0.22 : 0.12;
      this.nodes.torso.rotation.y = 0;
    } else {
      // Idle breathing
      const breath = Math.sin(this.animTime * 2.5);
      this.nodes.torso.position.y = breath * 0.03;
      this.nodes.torso.rotation.x = 0;
      this.nodes.torso.rotation.y = 0;

      if (this.nodes.leftLeg) this.nodes.leftLeg.rotation.x = 0;
      if (this.nodes.rightLeg) this.nodes.rightLeg.rotation.x = 0;
      if (this.nodes.leftArm) this.nodes.leftArm.rotation.x = breath * 0.05;
      if (this.nodes.rightArm) {
        this.nodes.rightArm.rotation.x = -0.2 + breath * 0.04;
        this.nodes.rightArm.rotation.y = 0;
      }
    }

    // Animate water aura particles
    if (this.waterAura) {
      this.waterAura.rotation.y += dt * 1.2;
    }
  }

  updateCamera(dt) {
    const target = this.position.clone().add(new THREE.Vector3(0, 1.7, 0));

    const cosPitch = Math.cos(this.camAngleX);
    const offsetX = Math.sin(this.camAngleY) * cosPitch * this.camDistance;
    const offsetZ = Math.cos(this.camAngleY) * cosPitch * this.camDistance;
    const offsetY = Math.sin(this.camAngleX) * this.camDistance + this.camHeight;

    const desiredPos = target.clone().add(new THREE.Vector3(offsetX, offsetY, offsetZ));

    if (desiredPos.y < 0.85) {
      desiredPos.y = 0.85;
    }

    this.camera.position.lerp(desiredPos, Math.min(1.0, dt * 12));
    this.camera.lookAt(target);
  }

  getForwardVector() {
    return new THREE.Vector3(Math.sin(this.rotationY), 0, Math.cos(this.rotationY));
  }
}
