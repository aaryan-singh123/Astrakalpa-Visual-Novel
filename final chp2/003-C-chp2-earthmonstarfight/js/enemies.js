/**
 * js/enemies.js
 * Enemy System & AI for "Awakening of the Stone Soldiers"
 * Manages exactly 50 procedural 3D Stone Soldiers, 4 fair carrier distributions, wave spawning, and flanking AI.
 */

import { STONE_CONFIGS } from './collectibles.js';

const THREE = window.THREE;

export class StoneSoldier {
  constructor(id, isCarrier, carrierIndex, materialVariant, scene) {
    this.id = id;
    this.isCarrier = isCarrier;
    this.carrierIndex = carrierIndex; // 0, 1, 2, or 3 if carrier
    this.variant = materialVariant;
    this.scene = scene;

    // Stats - Regular soldiers vs Special Relic Carrier mini-bosses
    if (this.isCarrier) {
      // Special Ancient Stone Carrier (Elite Guardian / Mini-Boss: Big Size & Much More Powerful)
      this.maxHealth = 400;       // Large health pool for sustained mini-boss fight
      this.health = 400;
      this.attackRange = 4.8;     // Greater reach due to massive stature
      this.damage = 15;           // When bigger bot hits, decrease power by 15
      this.moveSpeed = 5.2;       // Steady, heavy, menacing march
      this.staggerDuration = 0.10; // High poise / shorter stagger so they cannot be easily stun-locked
    } else {
      // Regular Stone Soldiers
      this.maxHealth = 45;
      this.health = 45;
      this.attackRange = 2.8;
      this.damage = 5;            // When normal bot hits, decrease power by 5
      this.moveSpeed = 6.4 + (id % 3) * 0.5; // Agile flanking swarm
      this.staggerDuration = 0.22;
    }

    // AI & Combat Timers
    this.attackCooldown = 0.4 + Math.random() * 0.5; // Responsive initial strike
    this.attackTimer = 0;
    this.isAttacking = false;
    this.staggerTimer = 0;
    this.flankAngleOffset = ((id % 5) - 2) * 0.22; // Natural tactical encirclement

    // Physics
    this.position = new THREE.Vector3(0, 0, 0);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.rotationY = 0;

    // 3D Model Hierarchy
    this.mesh = new THREE.Group();
    this.torso = null;
    this.rightArm = null;
    this.leftArm = null;
    this.leftLeg = null;
    this.rightLeg = null;
    this.weaponGroup = null;
    this.eyeLights = [];
    this.mats = [];

    this.animTime = Math.random() * 10;

    this.buildModel();
  }

  buildModel() {
    // Determine Material Colors by Variant
    let stoneColor = 0x3d4752; // Basalt default
    let crackGlow = 0x223344;
    let eyeColor = 0xff5533; // Amber/Red glow

    if (this.variant === 1) { // Ancient Sandstone
      stoneColor = 0x6e5d48;
      crackGlow = 0x4a3a2a;
      eyeColor = 0xffaa00;
    } else if (this.variant === 2) { // Weathered Granite
      stoneColor = 0x4c5563;
      crackGlow = 0x2e3642;
      eyeColor = 0xff3b30;
    } else if (this.variant === 3) { // Obsidian Rune Stone
      stoneColor = 0x23272e;
      crackGlow = 0x112233;
      eyeColor = 0x00d4ff; // Cyan magical eyes
    }

    const stoneMat = new THREE.MeshStandardMaterial({
      color: stoneColor,
      roughness: 0.85,
      metalness: 0.25,
      flatShading: true
    });
    this.mats.push(stoneMat);

    const darkStoneMat = new THREE.MeshStandardMaterial({
      color: 0x181c22,
      roughness: 0.9,
      metalness: 0.1
    });
    this.mats.push(darkStoneMat);

    // Torso (Heavy stone block with carved ancient armor plates)
    const torsoGroup = new THREE.Group();
    const chestGeo = new THREE.BoxGeometry(1.0, 1.1, 0.65);
    const chest = new THREE.Mesh(chestGeo, stoneMat);
    chest.position.y = 1.45;
    chest.castShadow = true;
    chest.receiveShadow = true;
    torsoGroup.add(chest);

    // Pauldrons (Heavy shoulder armor)
    const pGeo = new THREE.BoxGeometry(0.42, 0.35, 0.55);
    const leftP = new THREE.Mesh(pGeo, stoneMat);
    leftP.position.set(-0.65, 1.85, 0);
    leftP.castShadow = true;
    torsoGroup.add(leftP);

    const rightP = new THREE.Mesh(pGeo, stoneMat);
    rightP.position.set(0.65, 1.85, 0);
    rightP.castShadow = true;
    torsoGroup.add(rightP);

    // Stone Helmet & Visor
    const headGroup = new THREE.Group();
    const helmGeo = new THREE.BoxGeometry(0.65, 0.68, 0.65);
    const helm = new THREE.Mesh(helmGeo, stoneMat);
    helm.position.y = 2.25;
    helm.castShadow = true;
    headGroup.add(helm);

    // Dark Visor Slit
    const visorGeo = new THREE.BoxGeometry(0.48, 0.1, 0.08);
    const visor = new THREE.Mesh(visorGeo, darkStoneMat);
    visor.position.set(0, 2.24, 0.32);
    headGroup.add(visor);

    // Glowing Eyes inside Visor
    const eyeGeo = new THREE.BoxGeometry(0.1, 0.05, 0.02);
    const eyeMat = new THREE.MeshBasicMaterial({ color: eyeColor });
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.12, 2.24, 0.34);
    headGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.12, 2.24, 0.34);
    headGroup.add(rightEye);
    this.eyeLights.push(leftEye, rightEye);

    torsoGroup.add(headGroup);

    // Arms
    const armGeo = new THREE.BoxGeometry(0.24, 0.85, 0.24);
    const leftArmGroup = new THREE.Group();
    const leftArm = new THREE.Mesh(armGeo, stoneMat);
    leftArm.position.y = -0.42;
    leftArm.castShadow = true;
    leftArmGroup.add(leftArm);
    leftArmGroup.position.set(-0.65, 1.8, 0);
    torsoGroup.add(leftArmGroup);

    const rightArmGroup = new THREE.Group();
    const rightArm = new THREE.Mesh(armGeo, stoneMat);
    rightArm.position.y = -0.42;
    rightArm.castShadow = true;
    rightArmGroup.add(rightArm);

    // Weapon in Right Hand (Ancient Stone Cleaver or Stone Mace)
    this.weaponGroup = new THREE.Group();
    if (this.id % 2 === 0) {
      // Heavy Stone Cleaver
      const bladeGeo = new THREE.BoxGeometry(0.16, 1.3, 0.32);
      const blade = new THREE.Mesh(bladeGeo, darkStoneMat);
      blade.position.y = 0.65;
      blade.castShadow = true;
      this.weaponGroup.add(blade);
    } else {
      // Stone War Mace
      const shaftGeo = new THREE.CylinderGeometry(0.06, 0.06, 1.1, 8);
      const shaft = new THREE.Mesh(shaftGeo, darkStoneMat);
      shaft.position.y = 0.45;
      this.weaponGroup.add(shaft);

      const headMaceGeo = new THREE.BoxGeometry(0.38, 0.42, 0.38);
      const headMace = new THREE.Mesh(headMaceGeo, stoneMat);
      headMace.position.y = 1.0;
      headMace.castShadow = true;
      this.weaponGroup.add(headMace);
    }

    this.weaponGroup.position.set(0, -0.85, 0.2);
    this.weaponGroup.rotation.x = Math.PI / 2.5;
    rightArmGroup.add(this.weaponGroup);
    rightArmGroup.position.set(0.65, 1.8, 0);
    torsoGroup.add(rightArmGroup);

    // Legs
    const legGeo = new THREE.BoxGeometry(0.28, 0.9, 0.28);
    const leftLegGroup = new THREE.Group();
    const leftLeg = new THREE.Mesh(legGeo, stoneMat);
    leftLeg.position.y = -0.45;
    leftLeg.castShadow = true;
    leftLegGroup.add(leftLeg);
    leftLegGroup.position.set(-0.28, 0.9, 0);

    const rightLegGroup = new THREE.Group();
    const rightLeg = new THREE.Mesh(legGeo, stoneMat);
    rightLeg.position.y = -0.45;
    rightLeg.castShadow = true;
    rightLegGroup.add(rightLeg);
    rightLegGroup.position.set(0.28, 0.9, 0);

    this.mesh.add(torsoGroup);
    this.mesh.add(leftLegGroup);
    this.mesh.add(rightLegGroup);

    this.torso = torsoGroup;
    this.leftArm = leftArmGroup;
    this.rightArm = rightArmGroup;
    this.leftLeg = leftLegGroup;
    this.rightLeg = rightLegGroup;

    // Carrier aura hint & distinct mini-boss stature if special carrier
    if (this.isCarrier && this.carrierIndex >= 0) {
      // Scale up 3D model by 2.4x: visibly much larger, towering giant guardian stature
      this.mesh.scale.set(2.4, 2.4, 2.4);

      const stoneCfg = STONE_CONFIGS[this.carrierIndex % STONE_CONFIGS.length];
      const carrierColor = stoneCfg ? stoneCfg.colorHex : 0x00d4ff;

      // Imbue glowing eyes with elemental carrier color
      this.eyeLights.forEach(eye => {
        if (eye && eye.material) {
          eye.material.color.setHex(carrierColor);
        }
      });

      // Larger magical ground rune aura
      const runeAuraGeo = new THREE.RingGeometry(0.7, 1.25, 16);
      const runeAuraMat = new THREE.MeshBasicMaterial({
        color: carrierColor,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide
      });
      const runeAura = new THREE.Mesh(runeAuraGeo, runeAuraMat);
      runeAura.rotation.x = -Math.PI / 2;
      runeAura.position.y = 0.05;
      this.mesh.add(runeAura);

      // Embedded chest relic stone preview (larger crystal)
      const relicGeo = new THREE.OctahedronGeometry(0.26, 0);
      const relicMat = new THREE.MeshStandardMaterial({
        color: carrierColor,
        emissive: carrierColor,
        emissiveIntensity: 1.2,
        roughness: 0.2
      });
      const relic = new THREE.Mesh(relicGeo, relicMat);
      relic.position.set(0, 1.45, 0.38);
      torsoGroup.add(relic);
    }
  }

  spawnAt(x, z) {
    this.position.set(x, 0, z);
    this.mesh.position.copy(this.position);
    this.isDead = false;
    this.health = this.maxHealth;
    this.scene.add(this.mesh);
  }

  takeDamage(amount) {
    if (this.isDead) return false;

    // Carrier mini-boss has hardened ancient stone armor so health depletes gradually
    const effectiveDamage = this.isCarrier ? Math.max(1, Math.round(amount * 0.5)) : amount;
    this.health -= effectiveDamage;
    this.staggerTimer = this.staggerDuration || 0.22;

    // Interrupt active attack windup when struck by player
    if (this.isAttacking) {
      this.isAttacking = false;
      this.attackTimer = 0;
      if (this.rightArm) this.rightArm.rotation.x = 0;
    }

    // Flash white on hit
    this.mats.forEach(m => {
      const orig = m.color.getHex();
      m.color.setHex(0xffffff);
      setTimeout(() => {
        m.color.setHex(orig);
      }, 90);
    });

    if (this.health <= 0) {
      this.die();
      return true; // killed
    }
    return false;
  }

  applyKnockback(dir, force = 5.0) {
    this.velocity.copy(dir).multiplyScalar(force);
  }

  die() {
    this.isDead = true;
    this.scene.remove(this.mesh);
  }

  updateAI(dt, player, env) {
    if (this.isDead) return;

    this.animTime += dt;

    // Cooldown timers
    if (this.attackCooldown > 0) {
      this.attackCooldown -= dt;
    }

    // Stagger recovery
    if (this.staggerTimer > 0) {
      this.staggerTimer -= dt;
      // Stagger backpose
      if (this.torso) this.torso.rotation.x = -0.35;
    } else {
      if (this.torso) this.torso.rotation.x = 0;
    }

    // Decay knockback velocity
    if (this.velocity.lengthSq() > 0.1) {
      this.position.addScaledVector(this.velocity, dt);
      this.velocity.multiplyScalar(0.85);
    }

    // Target position calculation: Aariv's position + flanking offset
    const pPos = player.position;
    const toPlayer = pPos.clone().sub(this.position);
    const distToPlayer = toPlayer.length();

    // Turn toward player
    const targetAngle = Math.atan2(toPlayer.x, toPlayer.z);
    this.rotationY = targetAngle;
    this.mesh.rotation.y = this.rotationY;

    // AI States: Move / Flank / Attack
    if (this.staggerTimer > 0) {
      // Recoil slightly in place when hit so player's attacks and knockback register cleanly
      if (this.leftLeg) this.leftLeg.rotation.x = 0;
      if (this.rightLeg) this.rightLeg.rotation.x = 0;
    } else if (distToPlayer > this.attackRange) {
      // Approach player: charge directly when within combat radius, tactical spread when far
      let moveDir;
      if (distToPlayer < 9.0) {
        moveDir = toPlayer.clone().normalize();
      } else {
        moveDir = new THREE.Vector3(
          Math.sin(targetAngle + this.flankAngleOffset),
          0,
          Math.cos(targetAngle + this.flankAngleOffset)
        ).normalize();
      }

      this.position.addScaledVector(moveDir, this.moveSpeed * dt);

      // Running animation synchronized with increased movement speed
      const swing = Math.sin(this.animTime * (this.moveSpeed * 1.6)) * 0.6;
      if (this.leftLeg) this.leftLeg.rotation.x = swing;
      if (this.rightLeg) this.rightLeg.rotation.x = -swing;
      if (this.leftArm) this.leftArm.rotation.x = -swing * 0.5;
    } else {
      // In Attack Range: Windup & Strike
      if (this.attackCooldown <= 0 && !player.isDead) {
        this.performAttack(player);
      }

      // Idle stance
      if (this.leftLeg) this.leftLeg.rotation.x = 0;
      if (this.rightLeg) this.rightLeg.rotation.x = 0;
    }

    // Handle Attack Animation
    if (this.isAttacking) {
      this.attackTimer -= dt;
      const progress = 1 - (this.attackTimer / 0.38);
      if (this.rightArm) {
        // Raise weapon high then chop down
        const strike = Math.sin(progress * Math.PI) * 1.5;
        this.rightArm.rotation.x = -Math.PI / 2 + strike;
      }
      if (this.attackTimer <= 0) {
        this.isAttacking = false;
        if (this.rightArm) this.rightArm.rotation.x = 0;
      }
    }

    // Environment Collisions
    const colRadius = this.isCarrier ? 1.4 : 0.9;
    env.clampArenaBounds(this.position, colRadius);
    env.checkTableCollision(this.position, colRadius);

    this.mesh.position.copy(this.position);
  }

  performAttack(player) {
    this.isAttacking = true;
    this.attackTimer = 0.38;
    this.attackCooldown = 1.2 + Math.random() * 0.6; // Responsive aggressive interval

    // Check hit midway through swing
    setTimeout(() => {
      if (this.isDead || !this.isAttacking || this.staggerTimer > 0) return;
      const dist = this.position.distanceTo(player.position);
      if (dist <= (this.attackRange + 0.6)) {
        player.takeDamage(this.damage);
      }
    }, 190);
  }
}

// --- ENEMY MANAGER (EXACTLY 50 SOLDIERS & FAIR CARRIER DISTRIBUTION) ---

export class EnemyManager {
  constructor(scene, combat, collectibles, ui) {
    this.scene = scene;
    this.combat = combat;
    this.collectibles = collectibles;
    this.ui = ui;

    this.totalSoldiers = 100;
    this.spawnedCount = 0;
    this.defeatedCount = 0;
    this.maxActiveSimultaneous = 8; // Optimal performance for browser 3D

    this.activeEnemies = [];
    this.carrierIndices = new Set();
    this.spawnTimer = 0;

    // Six spawn portal locations around the perimeter
    this.spawnPortals = [
      new THREE.Vector3(0, 0, -42),     // North
      new THREE.Vector3(42, 0, 0),      // East
      new THREE.Vector3(0, 0, 42),      // South
      new THREE.Vector3(-42, 0, 0),     // West
      new THREE.Vector3(30, 0, -30),    // North-East
      new THREE.Vector3(-30, 0, 30)     // South-West
    ];

    this.selectCarrierSoldiers();
  }

  // Fair selection algorithm: 4 unique carriers spread throughout 100 soldiers with wide gaps
  selectCarrierSoldiers() {
    this.carrierIndices.clear();

    // Section 1: Soldiers 18 to 24 (giving player a good initial ramp-up)
    const c1 = 18 + Math.floor(Math.random() * 7);
    // Section 2: Soldiers 42 to 48 (large ~25 soldier gap)
    const c2 = 42 + Math.floor(Math.random() * 7);
    // Section 3: Soldiers 68 to 74 (large ~25 soldier gap)
    const c3 = 68 + Math.floor(Math.random() * 7);
    // Section 4: Soldiers 92 to 96 (keeps fighting up to 100)
    const c4 = 92 + Math.floor(Math.random() * 5);

    this.carrierIndices.add(c1);
    this.carrierIndices.add(c2);
    this.carrierIndices.add(c3);
    this.carrierIndices.add(c4);

    console.log("Ancient Special Stone Carriers selected for this game (out of 100):", Array.from(this.carrierIndices));
  }

  reset() {
    this.activeEnemies.forEach(e => {
      this.scene.remove(e.mesh);
    });
    this.activeEnemies = [];
    this.spawnedCount = 0;
    this.defeatedCount = 0;
    this.spawnTimer = 0;
    this.selectCarrierSoldiers();
    this.ui.updateSoldiers(this.defeatedCount, this.totalSoldiers);
  }

  update(dt, player, env) {
    // 1. Spawning Logic: keep active enemies up to maxActiveSimultaneous until all 50 spawned
    if (this.spawnedCount < this.totalSoldiers && this.activeEnemies.length < this.maxActiveSimultaneous) {
      this.spawnTimer += dt;
      if (this.spawnTimer > 0.8 || this.activeEnemies.length < 3) {
        this.spawnNextSoldier();
        this.spawnTimer = 0;
      }
    }

    // 2. Update Active Enemies AI & check death/drops
    for (let i = this.activeEnemies.length - 1; i >= 0; i--) {
      const enemy = this.activeEnemies[i];

      if (enemy.isDead) {
        this.defeatedCount++;
        this.ui.updateSoldiers(this.defeatedCount, this.totalSoldiers);

        // Check if this defeated soldier drops a Special Stone!
        if (enemy.isCarrier) {
          this.collectibles.spawnDroppedStone(enemy.carrierIndex, enemy.position.clone());
        }

        this.activeEnemies.splice(i, 1);
        continue;
      }

      enemy.updateAI(dt, player, env);
    }
  }

  spawnNextSoldier() {
    if (this.spawnedCount >= this.totalSoldiers) return;

    const id = this.spawnedCount;
    const isCarrier = this.carrierIndices.has(id);

    // Prevent multiple carrier monsters from appearing at the same time (huge spacing guarantee)
    if (isCarrier && this.activeEnemies.some(e => e.isCarrier && !e.isDead)) {
      return;
    }

    let carrierIdx = -1;
    if (isCarrier) {
      const arr = Array.from(this.carrierIndices);
      carrierIdx = arr.indexOf(id);
    }

    const variant = id % 4;
    const soldier = new StoneSoldier(id, isCarrier, carrierIdx, variant, this.scene);

    // Pick spawn portal with slight random jitter
    const portal = this.spawnPortals[id % this.spawnPortals.length];
    const jitterX = (Math.random() - 0.5) * 6;
    const jitterZ = (Math.random() - 0.5) * 6;
    soldier.spawnAt(portal.x + jitterX, portal.z + jitterZ);

    this.activeEnemies.push(soldier);
    this.spawnedCount++;
  }
}
