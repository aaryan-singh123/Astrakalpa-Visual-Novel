import * as THREE from '../vendor/three.module.js';

/**
 * EnemyManager & 3D Procedural Enemies:
 * 
 * 1. DHARTI SOLDIERS (Ancient Indian Temple Stone Warriors):
 *    - Basic Stone Soldier: Melee sword strike, balanced pace.
 *    - Shield Soldier: Tower stone shield with chakra carvings. Blocks frontal attacks! Guard broken by heavy strikes/abilities/flank.
 *    - Heavy Soldier: 1.35x size, massive stone greatclub/mace, ground slam with shockwave.
 *    - Elite Soldier: Twin stone blades, dark basalt with orange energy runes, agile aggressive flurry.
 * 
 * 2. AGNI MONSTERS (Molten Magma Creatures):
 *    - Fire Imp: Fast, agile biped with fiery horns, leaping claw attacks.
 *    - Lava Beast: Bulky quad/biped magma brute, seismic ground pound.
 *    - Ember Shooter: Floating pyromancer that launches arcing fire projectiles.
 *    - Elite Flame Creature: Twin flame blades, fiery dash and eruption.
 *    - VULNERABILITY: Jal Astra (Water) deals 2x damage, quenches molten glow, slows by 50%!
 * 
 * 3. STAGES PROGRESSION:
 *    - STAGE 1: Arena Entry (Dharti Vanguard)
 *    - STAGE 2: Earth Defence (Shield & Heavy Soldiers)
 *    - STAGE 3: Fire Invasion (Fire Imps & Ember Shooters)
 *    - STAGE 4: Elite Encounter (Lava Beasts & Elite Champions)
 *    - STAGE 5: Boss Battle (Earth–Fire Warrior awakens + tactical reinforcement at 65% HP)
 *    - STAGE 6: Final Boss Phase (Unstable Core + tactical reinforcement at 50% HP)
 */

export const EnemyCategory = {
  DHARTI_SOLDIER: 'DHARTI_SOLDIER',
  AGNI_MONSTER: 'AGNI_MONSTER'
};

export const DhartiType = {
  BASIC: 'BASIC',
  SHIELD: 'SHIELD',
  HEAVY: 'HEAVY',
  ELITE: 'ELITE'
};

export const AgniType = {
  IMP: 'IMP',
  LAVA_BEAST: 'LAVA_BEAST',
  EMBER_SHOOTER: 'EMBER_SHOOTER',
  ELITE_FLAME: 'ELITE_FLAME'
};

export const AIState = {
  IDLE: 'IDLE',
  PATROL: 'PATROL',
  DETECT: 'DETECT',
  CHASE: 'CHASE',
  POSITION: 'POSITION',
  TELEGRAPH: 'TELEGRAPH',
  ATTACK: 'ATTACK',
  DEFEND: 'DEFEND',
  SHIELD_BLOCK: 'SHIELD_BLOCK',
  SHIELD_BASH: 'SHIELD_BASH',
  COUNTER_ATTACK: 'COUNTER_ATTACK',
  DOUBLE_STRIKE_1: 'DOUBLE_STRIKE_1',
  DOUBLE_STRIKE_2: 'DOUBLE_STRIKE_2',
  DASH_TELEGRAPH: 'DASH_TELEGRAPH',
  DASH: 'DASH',
  HEAVY_TELEGRAPH: 'HEAVY_TELEGRAPH',
  HEAVY_ATTACK: 'HEAVY_ATTACK',
  SPECIAL_TELEGRAPH: 'SPECIAL_TELEGRAPH',
  SPECIAL_ATTACK: 'SPECIAL_ATTACK',
  DODGE: 'DODGE',
  STAGGER: 'STAGGER',
  RECOVERY: 'RECOVERY',
  DEATH: 'DEATH'
};

// =========================================================================
// DHARTI SOLDIER (3D PROCEDURAL STONE WARRIOR)
// =========================================================================
export class DhartiSoldier {
  constructor(type = DhartiType.BASIC, spawnPos = new THREE.Vector3()) {
    this.category = EnemyCategory.DHARTI_SOLDIER;
    this.type = type;
    this.name = `Dharti ${type.toLowerCase()} soldier`;

    this.root = new THREE.Group();
    this.root.position.copy(spawnPos);

    this.joints = {};
    this.state = AIState.PATROL;
    this.stateTimer = 0;

    // Movement & Combat Stats (Tuned for progressive tactical challenge)
    this.detectionRadius = 22.0;
    this.attackReach = (type === DhartiType.HEAVY) ? 3.8 : 2.5;
    this.moveSpeed = (type === DhartiType.ELITE) ? 6.6 : (type === DhartiType.HEAVY ? 3.8 : 4.8);
    this.damage = (type === DhartiType.HEAVY) ? 28 : (type === DhartiType.ELITE ? 22 : 16);

    // HP based on variant
    if (type === DhartiType.HEAVY) {
      this.maxHealth = 280;
    } else if (type === DhartiType.SHIELD) {
      this.maxHealth = 180;
    } else if (type === DhartiType.ELITE) {
      this.maxHealth = 220;
    } else {
      this.maxHealth = 130;
    }
    this.health = this.maxHealth;

    // Shield defense flags
    this.hasShield = (type === DhartiType.SHIELD);
    this.isBlocking = false;
    this.guardBrokenTimer = 0;

    // Progressive Telegraph and animation timings (Faster, snappy, responsive)
    this.telegraphDuration = (type === DhartiType.HEAVY) ? 0.88 : (type === DhartiType.ELITE ? 0.45 : 0.52);
    this.recoveryDuration = (type === DhartiType.HEAVY) ? 1.1 : (type === DhartiType.ELITE ? 0.55 : 0.68);
    this.staggerDuration = 0.9;

    this.isDead = false;
    this.deathTimer = 1.6;
    this.animTime = Math.random() * 10;

    // Stage manager & squad coordination
    this.stageManager = null;
    this.flankOffset = 0;

    // Enhanced Abilities & Cooldowns
    this.dashCooldown = 2.0 + Math.random() * 3.5;
    this.dashTimer = 0;
    this.dashSpeed = (type === DhartiType.ELITE) ? 14.0 : 12.0;
    this.dashTarget = new THREE.Vector3();

    this.heavyCooldown = (type === DhartiType.HEAVY) ? 2.0 : 6.0;
    this.heavyTimer = 0;
    this.heavyImpactDone = false;

    this.specialCooldown = (type === DhartiType.ELITE) ? 3.5 : 7.0;
    this.specialTimer = 0;
    this.specialHitCount = 0;

    this.dodgeCooldown = (type === DhartiType.ELITE) ? 2.5 : 5.0;
    this.dodgeTimer = 0;
    this.dodgeDir = new THREE.Vector3();
    this.dodgeSpeed = 9.0;

    // Extreme Combat Abilities (Shield Bash, Counter Attack, Double Strike, Armor Reduction)
    this.shieldBashCooldown = 3.5 + Math.random() * 3.0;
    this.counterAttackCooldown = 2.0 + Math.random() * 2.5;
    this.doubleStrikeCooldown = 3.0 + Math.random() * 3.5;
    this.triggerCounterAttack = false;
    this.isMiniBoss = false;
    this.armorReduction = (type === DhartiType.HEAVY) ? 0.25 : 0.0;

    // Patrol waypoints around spawn
    this.patrolCenter = spawnPos.clone();
    this.patrolTarget = spawnPos.clone();
    this.patrolTimer = 0;

    this.buildModel();
  }

  buildModel() {
    const scale = (this.type === DhartiType.HEAVY) ? 1.35 : 1.0;
    this.root.scale.set(scale, scale, scale);

    // Stone Material
    const stoneColor = (this.type === DhartiType.ELITE) ? 0x242028 : 0x483e36;
    const stoneMat = new THREE.MeshStandardMaterial({
      color: stoneColor,
      roughness: 0.88,
      metalness: 0.15
    });

    // Glowing Fissure / Energy Veins Material
    const glowColor = (this.type === DhartiType.ELITE) ? 0xff6600 : 0x38ef7d;
    const fissureMat = new THREE.MeshStandardMaterial({
      color: glowColor,
      emissive: glowColor,
      emissiveIntensity: 1.5,
      roughness: 0.3
    });

    const eyeMat = new THREE.MeshBasicMaterial({ color: glowColor });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc8963e,
      roughness: 0.4,
      metalness: 0.75
    });

    this.materials = { stone: stoneMat, fissure: fissureMat, eyes: eyeMat, brass: brassMat };

    // 1. Pelvis & Root
    const pelvis = new THREE.Group();
    pelvis.position.set(0, 1.0, 0);
    this.root.add(pelvis);
    this.joints.pelvis = pelvis;

    const hipMesh = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.4, 0.45), stoneMat);
    hipMesh.castShadow = true;
    pelvis.add(hipMesh);

    // Stone kilt / dhoti tassets with carvings
    const kiltGeo = new THREE.CylinderGeometry(0.42, 0.52, 0.5, 8);
    const kilt = new THREE.Mesh(kiltGeo, stoneMat);
    kilt.position.y = -0.22;
    pelvis.add(kilt);

    // 2. Torso
    const torso = new THREE.Group();
    torso.position.set(0, 0.25, 0);
    pelvis.add(torso);
    this.joints.torso = torso;

    // Muscular carved stone chest
    const chestMesh = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.8, 0.52), stoneMat);
    chestMesh.position.y = 0.4;
    chestMesh.castShadow = true;
    torso.add(chestMesh);

    // Glowing energy cracks across chest
    const crack1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.6, 0.54), fissureMat);
    crack1.position.set(-0.15, 0.4, 0);
    crack1.rotation.z = -0.3;
    torso.add(crack1);

    const crack2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4, 0.54), fissureMat);
    crack2.position.set(0.18, 0.35, 0);
    crack2.rotation.z = 0.25;
    torso.add(crack2);

    // 3. Head & Helmet (Ancient Indian Mukut temple helmet)
    const head = new THREE.Group();
    head.position.set(0, 0.88, 0);
    torso.add(head);
    this.joints.head = head;

    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.45, 0.42), stoneMat);
    headMesh.castShadow = true;
    head.add(headMesh);

    // Tiered temple crest (mukut)
    const crest = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.45, 6), brassMat);
    crest.position.set(0, 0.38, 0);
    head.add(crest);

    // Glowing eyes
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.08), eyeMat);
    eyeL.position.set(-0.11, 0.04, 0.22);
    head.add(eyeL);

    const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.08), eyeMat);
    eyeR.position.set(0.11, 0.04, 0.22);
    head.add(eyeR);

    // 4. Arms
    // Left Shoulder & Arm
    const shoulderL = new THREE.Group();
    shoulderL.position.set(-0.55, 0.7, 0);
    torso.add(shoulderL);
    this.joints.shoulderL = shoulderL;

    const pauldronL = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), brassMat);
    shoulderL.add(pauldronL);

    const armL = new THREE.Group();
    armL.position.set(0, -0.22, 0);
    shoulderL.add(armL);
    this.joints.armL = armL;

    const armLMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.55, 0.24), stoneMat);
    armLMesh.position.y = -0.22;
    armL.add(armLMesh);

    // Right Shoulder & Arm (Weapon arm)
    const shoulderR = new THREE.Group();
    shoulderR.position.set(0.55, 0.7, 0);
    torso.add(shoulderR);
    this.joints.shoulderR = shoulderR;

    const pauldronR = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), brassMat);
    shoulderR.add(pauldronR);

    const armR = new THREE.Group();
    armR.position.set(0, -0.22, 0);
    shoulderR.add(armR);
    this.joints.armR = armR;

    const armRMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.55, 0.24), stoneMat);
    armRMesh.position.y = -0.22;
    armR.add(armRMesh);

    // 5. Weaponry & Shield
    if (this.type === DhartiType.SHIELD) {
      // Large carved stone tower shield on Left Arm
      const shieldGroup = new THREE.Group();
      shieldGroup.position.set(0, -0.3, 0.22);
      shieldGroup.rotation.y = Math.PI / 2;

      const shieldMesh = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.25, 0.8), stoneMat);
      shieldMesh.castShadow = true;
      shieldGroup.add(shieldMesh);

      // Carved Chakra Emblem on shield
      const chakra = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.04, 6, 16), brassMat);
      chakra.rotation.y = Math.PI / 2;
      chakra.position.x = 0.06;
      shieldGroup.add(chakra);

      armL.add(shieldGroup);
      this.joints.shield = shieldGroup;

      // Stone short sword on Right Arm
      const sword = this.createStoneSword(1.1, stoneMat, fissureMat);
      sword.position.set(0, -0.45, 0.25);
      sword.rotation.x = Math.PI / 3;
      armR.add(sword);
      this.joints.sword = sword;
    } else if (this.type === DhartiType.HEAVY) {
      // Massive stone greatclub / warhammer in Right Arm
      const clubGeo = new THREE.CylinderGeometry(0.26, 0.18, 1.6, 8);
      const club = new THREE.Mesh(clubGeo, stoneMat);
      club.position.set(0, -0.7, 0.4);
      club.rotation.x = Math.PI / 4;
      armR.add(club);
      this.joints.sword = club;
    } else if (this.type === DhartiType.ELITE) {
      // Twin stone talwars
      const swordR = this.createStoneSword(1.3, stoneMat, fissureMat);
      swordR.position.set(0, -0.45, 0.2);
      swordR.rotation.x = Math.PI / 3;
      armR.add(swordR);
      this.joints.sword = swordR;

      const swordL = this.createStoneSword(1.3, stoneMat, fissureMat);
      swordL.position.set(0, -0.45, 0.2);
      swordL.rotation.x = Math.PI / 3;
      armL.add(swordL);
    } else {
      // Basic soldier stone talwar
      const sword = this.createStoneSword(1.35, stoneMat, fissureMat);
      sword.position.set(0, -0.45, 0.2);
      sword.rotation.x = Math.PI / 3;
      armR.add(sword);
      this.joints.sword = sword;
    }

    // 6. Legs
    // Left Leg
    const hipJointL = new THREE.Group();
    hipJointL.position.set(-0.25, -0.15, 0);
    pelvis.add(hipJointL);
    this.joints.legL = hipJointL;

    const legLMesh = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.85, 0.26), stoneMat);
    legLMesh.position.y = -0.42;
    hipJointL.add(legLMesh);

    // Right Leg
    const hipJointR = new THREE.Group();
    hipJointR.position.set(0.25, -0.15, 0);
    pelvis.add(hipJointR);
    this.joints.legR = hipJointR;

    const legRMesh = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.85, 0.26), stoneMat);
    legRMesh.position.y = -0.42;
    hipJointR.add(legRMesh);

    // Telegraph indicator ring on ground
    const teleGeo = new THREE.RingGeometry(this.attackReach * 0.7, this.attackReach, 16);
    teleGeo.rotateX(-Math.PI / 2);
    const teleMat = new THREE.MeshBasicMaterial({
      color: 0xff3b00,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    this.telegraphRing = new THREE.Mesh(teleGeo, teleMat);
    this.telegraphRing.position.y = 0.05;
    this.root.add(this.telegraphRing);

    // Expanding Ground Shockwave Indicator (for heavy slams & tremor specials)
    const shockGeo = new THREE.RingGeometry(0.2, 0.45, 24);
    shockGeo.rotateX(-Math.PI / 2);
    const shockMat = new THREE.MeshBasicMaterial({
      color: (this.type === DhartiType.ELITE) ? 0xff7700 : 0x38ef7d,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    this.shockwaveRing = new THREE.Mesh(shockGeo, shockMat);
    this.shockwaveRing.position.y = 0.08;
    this.root.add(this.shockwaveRing);
  }

  createStoneSword(length, stoneMat, fissureMat) {
    const sword = new THREE.Group();
    // Blade
    const bladeGeo = new THREE.BoxGeometry(0.12, length, 0.04);
    const blade = new THREE.Mesh(bladeGeo, stoneMat);
    blade.position.y = length / 2;
    sword.add(blade);

    // Glowing runic fuller
    const rune = new THREE.Mesh(new THREE.BoxGeometry(0.04, length * 0.75, 0.05), fissureMat);
    rune.position.y = length / 2;
    sword.add(rune);

    // Crossguard
    const guard = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.06, 0.1), this.materials.brass);
    sword.add(guard);
    return sword;
  }

  takeDamage(amount, isHeavy = false, isFlank = false, isElemental = false, uiManager = null) {
    if (this.isDead) return { damaged: false };

    // Shield Soldier blocking logic
    if (this.hasShield && this.isBlocking && !isFlank && !isElemental) {
      if (!isHeavy) {
        // Blocked!
        if (uiManager && typeof uiManager.showFloatingText === 'function') {
          uiManager.showFloatingText(this.root.position, 'BLOCKED!', '#c0c0c0');
        }
        // Small shield clank animation
        if (this.joints.shoulderL) {
          this.joints.shoulderL.position.z -= 0.15;
          setTimeout(() => { if (this.joints.shoulderL) this.joints.shoulderL.position.z += 0.15; }, 150);
        }
        // Counter Attack trigger: immediate riposte after successful block
        if (this.counterAttackCooldown <= 0 && (!this.stageManager || this.stageManager.currentStage !== 3)) {
          this.triggerCounterAttack = true;
        }
        return { damaged: false, blocked: true };
      } else {
        // Heavy attack breaks guard!
        this.guardBrokenTimer = 1.35;
        this.isBlocking = false;
        this.state = AIState.STAGGER;
        this.stateTimer = this.staggerDuration * 1.5;
        if (uiManager && typeof uiManager.showFloatingText === 'function') {
          uiManager.showFloatingText(this.root.position, 'GUARD BROKEN!', '#ffd700');
        }
      }
    }

    let effectiveDamage = amount;
    if (!isHeavy && !isElemental && this.armorReduction > 0) {
      effectiveDamage = Math.round(amount * (1.0 - this.armorReduction));
    }
    const actualDamage = Math.min(this.health, effectiveDamage);
    this.health -= actualDamage;

    if (uiManager && typeof uiManager.showFloatingText === 'function') {
      const color = isHeavy ? '#ff9900' : '#ffffff';
      uiManager.showFloatingText(this.root.position, `-${actualDamage}`, color);
    }

    if (this.health <= 0) {
      if (this.stageManager) {
        this.stageManager.releaseAttackToken(this);
      }
      this.isDead = true;
      this.state = AIState.DEATH;
      this.stateTimer = this.deathTimer;
      return { damaged: true, dead: true, damage: actualDamage };
    }

    // Trigger stagger
    this.state = AIState.STAGGER;
    this.stateTimer = this.staggerDuration;
    return { damaged: true, dead: false, damage: actualDamage };
  }

  update(delta, playerPos, playerController, uiManager, audio) {
    this.animTime += delta * 4;

    if (this.guardBrokenTimer > 0) {
      this.guardBrokenTimer -= delta;
    }

    // Cooldown timers
    if (this.dashCooldown > 0) this.dashCooldown -= delta;
    if (this.heavyCooldown > 0) this.heavyCooldown -= delta;
    if (this.specialCooldown > 0) this.specialCooldown -= delta;
    if (this.dodgeCooldown > 0) this.dodgeCooldown -= delta;
    if (this.shieldBashCooldown > 0) this.shieldBashCooldown -= delta;
    if (this.counterAttackCooldown > 0) this.counterAttackCooldown -= delta;
    if (this.doubleStrikeCooldown > 0) this.doubleStrikeCooldown -= delta;

    // Death state
    if (this.state === AIState.DEATH) {
      this.stateTimer -= delta;
      const progress = 1.0 - (this.stateTimer / this.deathTimer);

      // Crumble into ground & sink
      this.root.position.y -= delta * 0.6;
      this.root.rotation.x = progress * (Math.PI / 3);
      if (this.joints.torso) this.joints.torso.rotation.z = Math.sin(progress * 10) * 0.2;

      // Fade out materials
      if (this.materials.fissure) {
        this.materials.fissure.emissiveIntensity = Math.max(0, 1.5 * (1.0 - progress));
      }
      return;
    }

    const distToPlayer = playerPos ? this.root.position.distanceTo(playerPos) : 999;
    const dx = playerPos ? playerPos.x - this.root.position.x : 0;
    const dz = playerPos ? playerPos.z - this.root.position.z : 0;
    const angleToPlayer = Math.atan2(dx, dz);

    // Avoid overlapping with squad members (soft separation force)
    const em = (this.stageManager && this.stageManager.enemyManager) || this.enemyManager;
    if (em) {
      const enemies = em.activeEnemies;
      const sep = new THREE.Vector3();
      let neighborCount = 0;
      for (let i = 0; i < enemies.length; i++) {
        const other = enemies[i];
        if (other !== this && !other.isDead && other.root) {
          const distSq = this.root.position.distanceToSquared(other.root.position);
          if (distSq < 3.24 && distSq > 0.0001) { // < 1.8m
            const d = Math.sqrt(distSq);
            const push = new THREE.Vector3().subVectors(this.root.position, other.root.position).normalize();
            sep.addScaledVector(push, (1.8 - d) * 4.0);
            neighborCount++;
          }
        }
      }
      if (neighborCount > 0) {
        this.root.position.addScaledVector(sep, delta);
      }
    }

    // Counter Attack Trigger (Riposte immediately after successful block)
    if (this.triggerCounterAttack && this.state !== AIState.STAGGER && this.state !== AIState.DEATH) {
      this.triggerCounterAttack = false;
      this.state = AIState.COUNTER_ATTACK;
      this.stateTimer = 0.35;
      this.counterAttackCooldown = 4.0 + Math.random() * 2.5;
      if (this.joints.shoulderR) {
        this.joints.shoulderR.rotation.x = 0.75;
      }
    }

    // Shield Bash Trigger (Push Aariv back when close to blocking shield)
    if (
      this.hasShield &&
      distToPlayer <= 2.6 &&
      this.shieldBashCooldown <= 0 &&
      this.guardBrokenTimer <= 0 &&
      this.state !== AIState.STAGGER &&
      this.state !== AIState.DEATH &&
      this.state !== AIState.SHIELD_BASH &&
      this.state !== AIState.COUNTER_ATTACK &&
      (!this.stageManager || this.stageManager.currentStage !== 3)
    ) {
      this.state = AIState.SHIELD_BASH;
      this.stateTimer = 0.36;
      this.shieldBashCooldown = 6.0 + Math.random() * 2.5;
      if (this.joints.shoulderL) {
        this.joints.shoulderL.rotation.x = -0.7;
        this.joints.shoulderL.position.z = 0.35;
      }
    }

    // Double Strike Trigger (Fast 1-2 consecutive sword combo)
    if (
      (this.type === DhartiType.BASIC || this.type === DhartiType.ELITE) &&
      distToPlayer <= 2.5 &&
      this.doubleStrikeCooldown <= 0 &&
      this.guardBrokenTimer <= 0 &&
      (this.state === AIState.CHASE || this.state === AIState.POSITION) &&
      (!this.stageManager || this.stageManager.currentStage !== 3)
    ) {
      const canAttack = !this.stageManager || this.stageManager.requestAttackToken(this);
      if (canAttack) {
        this.state = AIState.DOUBLE_STRIKE_1;
        this.stateTimer = 0.28;
        this.doubleStrikeCooldown = 5.5 + Math.random() * 3.0;
        if (this.joints.shoulderR) {
          this.joints.shoulderR.rotation.x = 0.55;
          this.joints.shoulderR.rotation.y = -0.6;
        }
      }
    }

    // Dynamic Shield Blocking stance for Shield Soldiers
    this.isBlocking = this.hasShield && this.guardBrokenTimer <= 0;
    if (this.hasShield && this.joints.shield && this.joints.shoulderL) {
      if (this.isBlocking && (this.state === AIState.CHASE || this.state === AIState.PATROL || this.state === AIState.DETECT)) {
        this.joints.shoulderL.rotation.x = THREE.MathUtils.lerp(this.joints.shoulderL.rotation.x, -0.55, delta * 8);
        this.joints.shoulderL.rotation.y = THREE.MathUtils.lerp(this.joints.shoulderL.rotation.y, 0.35, delta * 8);
        this.joints.shoulderL.position.z = THREE.MathUtils.lerp(this.joints.shoulderL.position.z, 0.12, delta * 8);
      } else if (!this.isBlocking) {
        this.joints.shoulderL.rotation.x = THREE.MathUtils.lerp(this.joints.shoulderL.rotation.x, 0, delta * 6);
        this.joints.shoulderL.position.z = THREE.MathUtils.lerp(this.joints.shoulderL.position.z, 0, delta * 6);
      }
    }

    // 1. TACTICAL DODGE TRIGGER:
    // Elite and Basic soldiers react to Aariv's melee attack when close
    if (
      playerController &&
      playerController.isAttacking &&
      distToPlayer <= 3.4 &&
      this.dodgeCooldown <= 0 &&
      this.guardBrokenTimer <= 0 &&
      this.state !== AIState.DODGE &&
      this.state !== AIState.STAGGER &&
      this.state !== AIState.DEATH &&
      this.state !== AIState.HEAVY_ATTACK &&
      this.state !== AIState.SPECIAL_ATTACK &&
      (!this.stageManager || this.stageManager.currentStage !== 3)
    ) {
      const dodgeChance = (this.type === DhartiType.ELITE) ? 0.45 : (this.type === DhartiType.BASIC ? 0.22 : 0.12);
      if (Math.random() < dodgeChance) {
        this.state = AIState.DODGE;
        this.stateTimer = 0.28;
        const sideSign = (Math.random() < 0.5) ? 1 : -1;
        this.dodgeDir.set(-dz, 0, dx).normalize().multiplyScalar(sideSign);
        this.dodgeCooldown = (this.type === DhartiType.ELITE) ? 4.5 + Math.random() * 2 : 6.5 + Math.random() * 3;
        if (uiManager && typeof uiManager.showFloatingText === 'function') {
          uiManager.showFloatingText(this.root.position, 'EVADED!', '#70d6ff');
        }
      }
    }

    // AI State Machine
    switch (this.state) {
      case AIState.PATROL:
        this.patrolTimer -= delta;
        if (this.patrolTimer <= 0) {
          this.patrolTimer = 3.0 + Math.random() * 3.0;
          const a = Math.random() * Math.PI * 2;
          const r = Math.random() * 6.0;
          this.patrolTarget.set(this.patrolCenter.x + Math.cos(a) * r, 0, this.patrolCenter.z + Math.sin(a) * r);
        }

        // Move toward patrol target
        const pDist = Math.hypot(this.patrolTarget.x - this.root.position.x, this.patrolTarget.z - this.root.position.z);
        if (pDist > 0.5) {
          const pAngle = Math.atan2(this.patrolTarget.x - this.root.position.x, this.patrolTarget.z - this.root.position.z);
          this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, pAngle, delta * 4);
          const fwd = new THREE.Vector3(Math.sin(this.root.rotation.y), 0, Math.cos(this.root.rotation.y));
          this.root.position.addScaledVector(fwd, this.moveSpeed * 0.5 * delta);
          this.animateWalk(delta, 0.5);
        } else {
          this.animateIdle(delta);
        }

        if (distToPlayer <= this.detectionRadius) {
          this.state = AIState.DETECT;
          this.stateTimer = 0.4;
        }
        break;

      case AIState.DETECT:
        this.stateTimer -= delta;
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 8);
        this.animateIdle(delta);
        if (this.stateTimer <= 0) {
          this.state = AIState.CHASE;
        }
        break;

      case AIState.CHASE:
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 6);

        // Guard Formation: Shield soldiers step forward to block Aariv and protect allies
        let targetReach = this.attackReach;
        if (this.hasShield && this.stageManager && this.stageManager.enemyManager) {
          targetReach = Math.min(this.attackReach, 3.0);
        }

        // If another enemy has the attack token, adopt tactical flanking POSITION
        if (
          distToPlayer <= 18.0 &&
          this.stageManager &&
          this.stageManager.attackTokenHolder &&
          this.stageManager.attackTokenHolder !== this
        ) {
          this.state = AIState.POSITION;
          break;
        }

        // 2. DASH ATTACK TRIGGER (Medium range sprint gap-closer)
        if (
          distToPlayer >= 4.5 &&
          distToPlayer <= 10.0 &&
          this.dashCooldown <= 0 &&
          this.guardBrokenTimer <= 0 &&
          (!this.stageManager || this.stageManager.currentStage !== 3)
        ) {
          const canAttack = !this.stageManager || this.stageManager.requestAttackToken(this);
          if (canAttack) {
            this.state = AIState.DASH_TELEGRAPH;
            this.stateTimer = (this.type === DhartiType.ELITE) ? 0.32 : 0.42;
            this.dashTarget.copy(playerPos);
            if (this.joints.pelvis) this.joints.pelvis.position.y = 0.72;
            if (this.joints.torso) this.joints.torso.rotation.x = 0.38;
            if (this.joints.shoulderR) this.joints.shoulderR.rotation.x = 0.4;
            if (this.telegraphRing) {
              this.telegraphRing.material.color.setHex(0xffaa00);
              this.telegraphRing.material.opacity = 0.85;
            }
            break;
          }
        }

        // 3. SPECIAL ATTACK TRIGGER (Elite Dual-blade Chakra Flurry or Heavy Earth Tremor)
        if (
          distToPlayer <= (this.type === DhartiType.HEAVY ? 4.8 : 3.2) &&
          this.specialCooldown <= 0 &&
          this.guardBrokenTimer <= 0 &&
          (this.type === DhartiType.ELITE || this.type === DhartiType.HEAVY) &&
          (!this.stageManager || this.stageManager.currentStage !== 3)
        ) {
          const canAttack = !this.stageManager || this.stageManager.requestAttackToken(this);
          if (canAttack) {
            this.state = AIState.SPECIAL_TELEGRAPH;
            this.stateTimer = (this.type === DhartiType.ELITE) ? 0.55 : 0.90;
            if (this.type === DhartiType.ELITE) {
              if (this.joints.shoulderL) { this.joints.shoulderL.rotation.x = -1.4; this.joints.shoulderL.rotation.z = 0.5; }
              if (this.joints.shoulderR) { this.joints.shoulderR.rotation.x = -1.4; this.joints.shoulderR.rotation.z = -0.5; }
            } else {
              if (this.joints.shoulderR) this.joints.shoulderR.rotation.x = -2.2;
            }
            if (this.telegraphRing) {
              this.telegraphRing.material.color.setHex(this.type === DhartiType.ELITE ? 0xff6600 : 0x38ef7d);
              this.telegraphRing.material.opacity = 0.95;
              this.telegraphRing.scale.set(1.35, 1.35, 1.35);
            }
            if (this.materials.fissure) {
              this.materials.fissure.emissiveIntensity = 3.5;
            }
            break;
          }
        }

        // 4. HEAVY ATTACK TRIGGER (Heavy Greatclub Overhead Slam)
        if (
          this.type === DhartiType.HEAVY &&
          distToPlayer <= this.attackReach &&
          this.heavyCooldown <= 0 &&
          this.guardBrokenTimer <= 0 &&
          (!this.stageManager || this.stageManager.currentStage !== 3)
        ) {
          const canAttack = !this.stageManager || this.stageManager.requestAttackToken(this);
          if (canAttack) {
            this.state = AIState.HEAVY_TELEGRAPH;
            this.stateTimer = 0.95;
            if (this.joints.shoulderR) {
              this.joints.shoulderR.rotation.x = -2.3;
              this.joints.shoulderR.rotation.z = 0.3;
            }
            if (this.joints.shoulderL) {
              this.joints.shoulderL.rotation.x = -1.8;
              this.joints.shoulderL.rotation.z = -0.3;
            }
            if (this.joints.torso) this.joints.torso.rotation.x = -0.32;
            if (this.telegraphRing) {
              this.telegraphRing.material.color.setHex(0xff1100);
              this.telegraphRing.material.opacity = 0.95;
              this.telegraphRing.scale.set(1.4, 1.4, 1.4);
            }
            if (this.materials.fissure) {
              this.materials.fissure.emissiveIntensity = 3.5;
            }
            break;
          }
        }

        // Movement / Flanking / Regular Attack Window
        if (distToPlayer > targetReach) {
          const fwd = new THREE.Vector3(Math.sin(this.root.rotation.y), 0, Math.cos(this.root.rotation.y));
          this.root.position.addScaledVector(fwd, this.moveSpeed * delta);
          this.animateWalk(delta, 1.0);
        } else {
          // Check attack coordination token
          const canAttack = !this.stageManager || this.stageManager.requestAttackToken(this);
          if (canAttack) {
            this.state = AIState.TELEGRAPH;
            this.stateTimer = this.telegraphDuration;
            if (this.telegraphRing) {
              this.telegraphRing.material.color.setHex(0xff3b00);
              this.telegraphRing.material.opacity = 0.65;
              this.telegraphRing.scale.set(1.0, 1.0, 1.0);
            }
          } else {
            // Reposition / circle player to flank while waiting for attack window
            const flankAngle = angleToPlayer + (this.flankOffset || 0.65);
            this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, flankAngle, delta * 5);
            const flankFwd = new THREE.Vector3(Math.sin(flankAngle), 0, Math.cos(flankAngle));
            this.root.position.addScaledVector(flankFwd, this.moveSpeed * 0.5 * delta);
            this.animateWalk(delta, 0.6);
          }
        }
        break;

      case AIState.POSITION:
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 5);
        let desiredFlankAngle = angleToPlayer + (this.flankOffset || 0.85);
        const desiredDistance = this.hasShield ? 2.8 : 4.5;
        const targetX = playerPos.x - Math.sin(desiredFlankAngle) * desiredDistance;
        const targetZ = playerPos.z - Math.cos(desiredFlankAngle) * desiredDistance;
        const pDeltaX = targetX - this.root.position.x;
        const pDeltaZ = targetZ - this.root.position.z;
        if (Math.hypot(pDeltaX, pDeltaZ) > 0.5) {
          const moveAngle = Math.atan2(pDeltaX, pDeltaZ);
          const fwd = new THREE.Vector3(Math.sin(moveAngle), 0, Math.cos(moveAngle));
          this.root.position.addScaledVector(fwd, this.moveSpeed * 0.6 * delta);
          this.animateWalk(delta, 0.7);
        } else {
          this.animateIdle(delta);
        }

        // If attack token becomes available or player moves far away, return to CHASE
        if (!this.stageManager || !this.stageManager.attackTokenHolder || this.stageManager.attackTokenHolder === this || distToPlayer > 18.0) {
          this.state = AIState.CHASE;
        }
        break;

      case AIState.COUNTER_ATTACK:
        this.stateTimer -= delta;
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 6);
        if (this.joints.shoulderR) {
          this.joints.shoulderR.rotation.x = 0.85;
          this.joints.shoulderR.rotation.y = -0.2;
        }
        if (this.stateTimer <= 0.18 && !this.counterImpactDone) {
          this.counterImpactDone = true;
          if (distToPlayer <= this.attackReach + 0.6) {
            if (playerController && !playerController.isInvulnerable && !playerController.isDead) {
              playerController.takeDamage(uiManager, 18);
              if (uiManager && typeof uiManager.showFloatingText === 'function') {
                uiManager.showFloatingText(playerPos, 'RIPOSTE COUNTER!', '#ffd700');
              }
              if (audio && typeof audio.playPlayerHurt === 'function') audio.playPlayerHurt();
            }
          }
        }
        if (this.stateTimer <= 0) {
          this.counterImpactDone = false;
          this.state = AIState.RECOVERY;
          this.stateTimer = 0.55;
        }
        break;

      case AIState.SHIELD_BASH:
        this.stateTimer -= delta;
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 8);
        if (this.joints.shoulderL) {
          this.joints.shoulderL.position.z = 0.35;
          this.joints.shoulderL.rotation.x = -0.7;
        }
        if (this.stateTimer <= 0.18 && !this.bashImpactDone) {
          this.bashImpactDone = true;
          if (distToPlayer <= 3.2 && playerController && !playerController.isDead) {
            if (playerController.velocity) {
              const pushDir = new THREE.Vector3().subVectors(playerController.position, this.root.position).normalize();
              pushDir.y = 0;
              playerController.velocity.addScaledVector(pushDir, 16.0);
            }
            if (!playerController.isInvulnerable) {
              playerController.takeDamage(uiManager, 16);
            }
            if (uiManager && typeof uiManager.showFloatingText === 'function') {
              uiManager.showFloatingText(playerPos, 'SHIELD BASH!', '#e0e0e0');
            }
            if (audio && typeof audio.playRockBarrage === 'function') audio.playRockBarrage();
            if (audio && typeof audio.playPlayerHurt === 'function') audio.playPlayerHurt();
          }
        }
        if (this.stateTimer <= 0) {
          this.bashImpactDone = false;
          this.state = AIState.RECOVERY;
          this.stateTimer = 0.65;
        }
        break;

      case AIState.DOUBLE_STRIKE_1:
        this.stateTimer -= delta;
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 6);
        if (this.joints.shoulderR) {
          this.joints.shoulderR.rotation.x = 0.6;
          this.joints.shoulderR.rotation.y = -0.5;
        }
        if (this.stateTimer >= 0.12 && !this.strike1Done) {
          this.strike1Done = true;
          if (distToPlayer <= this.attackReach + 0.4) {
            if (playerController && !playerController.isInvulnerable && !playerController.isDead) {
              playerController.takeDamage(uiManager, 12);
              if (audio && typeof audio.playPlayerHurt === 'function') audio.playPlayerHurt();
            }
          }
        }
        if (this.stateTimer <= 0) {
          this.strike1Done = false;
          this.state = AIState.DOUBLE_STRIKE_2;
          this.stateTimer = 0.28;
          if (this.joints.shoulderR) {
            this.joints.shoulderR.rotation.x = 0.65;
            this.joints.shoulderR.rotation.y = 0.6;
          }
        }
        break;

      case AIState.DOUBLE_STRIKE_2:
        this.stateTimer -= delta;
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 6);
        if (this.joints.shoulderR) {
          this.joints.shoulderR.rotation.x = 0.65;
          this.joints.shoulderR.rotation.y = 0.6;
        }
        if (this.stateTimer >= 0.12 && !this.strike2Done) {
          this.strike2Done = true;
          if (distToPlayer <= this.attackReach + 0.4) {
            if (playerController && !playerController.isInvulnerable && !playerController.isDead) {
              playerController.takeDamage(uiManager, 14);
              if (uiManager && typeof uiManager.showFloatingText === 'function') {
                uiManager.showFloatingText(playerPos, 'DOUBLE STRIKE!', '#ffaa44');
              }
              if (audio && typeof audio.playPlayerHurt === 'function') audio.playPlayerHurt();
            }
          }
        }
        if (this.stateTimer <= 0) {
          this.strike2Done = false;
          if (this.stageManager) {
            this.stageManager.releaseAttackToken(this);
          }
          this.state = AIState.RECOVERY;
          this.stateTimer = 0.72;
        }
        break;

      case AIState.DEFEND:
        this.stateTimer -= delta;
        this.animateIdle(delta);
        if (this.stateTimer <= 0) {
          this.state = AIState.CHASE;
        }
        break;

      case AIState.DODGE:
        this.stateTimer -= delta;
        this.root.position.addScaledVector(this.dodgeDir, this.dodgeSpeed * delta);
        if (this.joints.torso) {
          this.joints.torso.rotation.z = Math.sin(this.stateTimer * 20) * 0.25;
        }
        if (this.stateTimer <= 0) {
          if (this.joints.torso) this.joints.torso.rotation.z = 0;
          this.state = AIState.RECOVERY;
          this.stateTimer = 0.22;
        }
        break;

      case AIState.DASH_TELEGRAPH:
        this.stateTimer -= delta;
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 10);
        if (this.joints.pelvis) this.joints.pelvis.position.y = 0.72;
        if (this.joints.torso) this.joints.torso.rotation.x = 0.38;
        if (this.joints.shoulderR) this.joints.shoulderR.rotation.x = 0.4;
        if (this.stateTimer <= 0) {
          if (this.telegraphRing) this.telegraphRing.material.opacity = 0;
          this.state = AIState.DASH;
          this.stateTimer = 0.42;
        }
        break;

      case AIState.DASH:
        this.stateTimer -= delta;
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 8);
        const dashFwd = new THREE.Vector3(Math.sin(this.root.rotation.y), 0, Math.cos(this.root.rotation.y));
        this.root.position.addScaledVector(dashFwd, this.dashSpeed * delta);
        this.animateWalk(delta, 2.4);

        if (distToPlayer <= this.attackReach || this.stateTimer <= 0) {
          if (this.joints.shoulderR) this.joints.shoulderR.rotation.x = 0.7;
          if (distToPlayer <= this.attackReach + 0.6) {
            if (playerController && !playerController.isInvulnerable && !playerController.isDead) {
              const dmg = Math.round(this.damage * 1.15);
              playerController.takeDamage(uiManager, dmg);
              if (uiManager && typeof uiManager.showFloatingText === 'function') {
                uiManager.showFloatingText(playerPos, 'DASH STRIKE!', '#ff7700');
              }
              if (audio && typeof audio.playPlayerHurt === 'function') audio.playPlayerHurt();
            }
          }
          this.state = AIState.RECOVERY;
          this.stateTimer = (this.type === DhartiType.ELITE) ? 0.55 : 0.72;
          this.dashCooldown = 6.5 + Math.random() * 3.0;
          if (this.stageManager) this.stageManager.releaseAttackToken(this);
        }
        break;

      case AIState.HEAVY_TELEGRAPH:
        this.stateTimer -= delta;
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 3);
        if (this.joints.shoulderR) {
          this.joints.shoulderR.rotation.x = -2.3;
          this.joints.shoulderR.rotation.z = 0.3;
        }
        if (this.joints.shoulderL) {
          this.joints.shoulderL.rotation.x = -1.8;
          this.joints.shoulderL.rotation.z = -0.3;
        }
        if (this.joints.torso) this.joints.torso.rotation.x = -0.32;
        if (this.stateTimer <= 0) {
          if (this.telegraphRing) {
            this.telegraphRing.material.opacity = 0;
            this.telegraphRing.scale.set(1.0, 1.0, 1.0);
          }
          this.state = AIState.HEAVY_ATTACK;
          this.stateTimer = 0.38;
          this.heavyImpactDone = false;
        }
        break;

      case AIState.HEAVY_ATTACK:
        this.stateTimer -= delta;
        if (this.joints.shoulderR) this.joints.shoulderR.rotation.x = 0.85;
        if (this.joints.shoulderL) this.joints.shoulderL.rotation.x = 0.85;
        if (this.joints.torso) this.joints.torso.rotation.x = 0.45;

        if (this.stateTimer >= 0.16 && !this.heavyImpactDone) {
          this.heavyImpactDone = true;
          if (this.shockwaveRing) {
            this.shockwaveRing.material.opacity = 0.9;
            this.shockwaveRing.scale.set(1.0, 1.0, 1.0);
          }
          if (distToPlayer <= this.attackReach + 1.2) {
            if (playerController && !playerController.isInvulnerable && !playerController.isDead) {
              const dmg = Math.round(this.damage * 1.35);
              playerController.takeDamage(uiManager, dmg);
              if (uiManager && typeof uiManager.showFloatingText === 'function') {
                uiManager.showFloatingText(playerPos, 'EARTH CRUSH!', '#ff2200');
              }
              if (audio && typeof audio.playRockBarrage === 'function') audio.playRockBarrage();
              if (audio && typeof audio.playPlayerHurt === 'function') audio.playPlayerHurt();
            }
          }
        }

        if (this.shockwaveRing && this.shockwaveRing.material.opacity > 0) {
          this.shockwaveRing.scale.addScalar(delta * 9.0);
          this.shockwaveRing.material.opacity -= delta * 2.2;
        }

        if (this.stateTimer <= 0) {
          this.heavyImpactDone = false;
          if (this.materials.fissure) this.materials.fissure.emissiveIntensity = 1.5;
          this.state = AIState.RECOVERY;
          this.stateTimer = 1.15;
          this.heavyCooldown = 8.0 + Math.random() * 2.5;
          if (this.stageManager) this.stageManager.releaseAttackToken(this);
        }
        break;

      case AIState.SPECIAL_TELEGRAPH:
        this.stateTimer -= delta;
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 4);
        if (this.type === DhartiType.ELITE) {
          if (this.joints.shoulderL) { this.joints.shoulderL.rotation.x = -1.4; this.joints.shoulderL.rotation.z = 0.5; }
          if (this.joints.shoulderR) { this.joints.shoulderR.rotation.x = -1.4; this.joints.shoulderR.rotation.z = -0.5; }
        } else {
          if (this.joints.shoulderR) this.joints.shoulderR.rotation.x = -2.2;
        }
        if (this.stateTimer <= 0) {
          if (this.telegraphRing) {
            this.telegraphRing.material.opacity = 0;
            this.telegraphRing.scale.set(1.0, 1.0, 1.0);
          }
          this.state = AIState.SPECIAL_ATTACK;
          this.stateTimer = 0.52;
          this.specialHitCount = 0;
        }
        break;

      case AIState.SPECIAL_ATTACK:
        this.stateTimer -= delta;
        if (this.type === DhartiType.ELITE) {
          // Whirlwind 720 rotation
          this.root.rotation.y += delta * 16.0;
          if (this.joints.shoulderL) { this.joints.shoulderL.rotation.x = 0; this.joints.shoulderL.rotation.z = -1.3; }
          if (this.joints.shoulderR) { this.joints.shoulderR.rotation.x = 0; this.joints.shoulderR.rotation.z = 1.3; }

          if (this.stateTimer <= 0.38 && this.specialHitCount === 0) {
            this.specialHitCount = 1;
            if (distToPlayer <= 3.4 && playerController && !playerController.isInvulnerable && !playerController.isDead) {
              playerController.takeDamage(uiManager, 14);
              if (uiManager && typeof uiManager.showFloatingText === 'function') {
                uiManager.showFloatingText(playerPos, 'CHAKRA FLURRY!', '#ff9900');
              }
              if (audio && typeof audio.playPlayerHurt === 'function') audio.playPlayerHurt();
            }
          }
          if (this.stateTimer <= 0.18 && this.specialHitCount === 1) {
            this.specialHitCount = 2;
            if (distToPlayer <= 3.4 && playerController && !playerController.isInvulnerable && !playerController.isDead) {
              playerController.takeDamage(uiManager, 14);
              if (uiManager && typeof uiManager.showFloatingText === 'function') {
                uiManager.showFloatingText(playerPos, 'CHAKRA FLURRY!', '#ff9900');
              }
              if (audio && typeof audio.playPlayerHurt === 'function') audio.playPlayerHurt();
            }
          }
        } else {
          // Heavy Earth Tremor Shockwave
          if (this.joints.shoulderR) this.joints.shoulderR.rotation.x = 0.9;
          if (this.stateTimer <= 0.30 && this.specialHitCount === 0) {
            this.specialHitCount = 1;
            if (this.shockwaveRing) {
              this.shockwaveRing.material.opacity = 0.9;
              this.shockwaveRing.scale.set(1.0, 1.0, 1.0);
            }
            if (distToPlayer <= 4.8 && playerController && !playerController.isInvulnerable && !playerController.isDead) {
              playerController.takeDamage(uiManager, 30);
              if (uiManager && typeof uiManager.showFloatingText === 'function') {
                uiManager.showFloatingText(playerPos, 'EARTH TREMOR!', '#38ef7d');
              }
              if (audio && typeof audio.playRockBarrage === 'function') audio.playRockBarrage();
              if (audio && typeof audio.playPlayerHurt === 'function') audio.playPlayerHurt();
            }
          }
          if (this.shockwaveRing && this.shockwaveRing.material.opacity > 0) {
            this.shockwaveRing.scale.addScalar(delta * 9.0);
            this.shockwaveRing.material.opacity -= delta * 2.2;
          }
        }

        if (this.stateTimer <= 0) {
          if (this.materials.fissure) this.materials.fissure.emissiveIntensity = 1.5;
          this.state = AIState.RECOVERY;
          this.stateTimer = (this.type === DhartiType.ELITE) ? 0.95 : 1.2;
          this.specialCooldown = (this.type === DhartiType.ELITE) ? 9.0 + Math.random() * 2 : 10.0;
          if (this.stageManager) this.stageManager.releaseAttackToken(this);
        }
        break;

      case AIState.TELEGRAPH:
        this.stateTimer -= delta;
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 4);
        if (this.joints.shoulderR) {
          this.joints.shoulderR.rotation.x = -Math.PI / 2 - 0.4;
          this.joints.shoulderR.rotation.z = 0.3;
        }
        if (this.stateTimer <= 0) {
          this.state = AIState.ATTACK;
          this.stateTimer = 0.35;
          if (this.telegraphRing) {
            this.telegraphRing.material.opacity = 0;
          }
        }
        break;

      case AIState.ATTACK:
        this.stateTimer -= delta;
        if (this.joints.shoulderR) {
          this.joints.shoulderR.rotation.x = 0.6;
        }
        if (this.stateTimer >= 0.15 && distToPlayer <= this.attackReach + 0.5) {
          if (playerController && !playerController.isInvulnerable && !playerController.isDead) {
            playerController.takeDamage(uiManager, this.damage);
            if (audio && typeof audio.playPlayerHurt === 'function') {
              audio.playPlayerHurt();
            }
          }
        }
        if (this.stateTimer <= 0) {
          if (this.stageManager) {
            this.stageManager.releaseAttackToken(this);
          }
          this.state = AIState.RECOVERY;
          this.stateTimer = this.recoveryDuration;
        }
        break;

      case AIState.RECOVERY:
        this.stateTimer -= delta;
        this.animateIdle(delta);
        if (this.joints.shoulderR) {
          this.joints.shoulderR.rotation.x = THREE.MathUtils.lerp(this.joints.shoulderR.rotation.x, 0, delta * 6);
          this.joints.shoulderR.rotation.z = THREE.MathUtils.lerp(this.joints.shoulderR.rotation.z, 0, delta * 6);
        }
        if (this.joints.shoulderL) {
          this.joints.shoulderL.rotation.x = THREE.MathUtils.lerp(this.joints.shoulderL.rotation.x, 0, delta * 6);
          this.joints.shoulderL.rotation.z = THREE.MathUtils.lerp(this.joints.shoulderL.rotation.z, 0, delta * 6);
        }
        if (this.joints.pelvis) {
          this.joints.pelvis.position.y = THREE.MathUtils.lerp(this.joints.pelvis.position.y, 1.0, delta * 6);
        }
        if (this.joints.torso) {
          this.joints.torso.rotation.x = THREE.MathUtils.lerp(this.joints.torso.rotation.x, 0, delta * 6);
          this.joints.torso.rotation.z = THREE.MathUtils.lerp(this.joints.torso.rotation.z, 0, delta * 6);
        }
        if (this.stateTimer <= 0) {
          this.state = (distToPlayer <= this.detectionRadius) ? AIState.CHASE : AIState.PATROL;
        }
        break;

      case AIState.STAGGER:
        this.stateTimer -= delta;
        this.root.position.addScaledVector(
          new THREE.Vector3(Math.sin(this.root.rotation.y), 0, Math.cos(this.root.rotation.y)),
          -delta * 2.5
        );
        if (this.joints.torso) {
          this.joints.torso.rotation.x = -0.35;
        }
        if (this.stateTimer <= 0) {
          if (this.joints.torso) this.joints.torso.rotation.x = 0;
          this.state = AIState.CHASE;
        }
        break;
    }
  }

  animateWalk(delta, speedMult) {
    const t = this.animTime * speedMult;
    if (this.joints.legL) this.joints.legL.rotation.x = Math.sin(t) * 0.55;
    if (this.joints.legR) this.joints.legR.rotation.x = -Math.sin(t) * 0.55;
    if (this.joints.shoulderL && !this.isBlocking) this.joints.shoulderL.rotation.x = -Math.sin(t) * 0.4;
    if (this.joints.pelvis) this.joints.pelvis.position.y = 1.0 + Math.abs(Math.sin(t * 2)) * 0.08;
  }

  animateIdle(delta) {
    const t = this.animTime * 0.5;
    if (this.joints.legL) this.joints.legL.rotation.x = THREE.MathUtils.lerp(this.joints.legL.rotation.x, 0, delta * 8);
    if (this.joints.legR) this.joints.legR.rotation.x = THREE.MathUtils.lerp(this.joints.legR.rotation.x, 0, delta * 8);
    if (this.joints.torso) this.joints.torso.position.y = 0.25 + Math.sin(t) * 0.03;
  }
}

// =========================================================================
// AGNI MONSTER (3D PROCEDURAL FIRE CREATURE)
// =========================================================================
export class AgniMonster {
  constructor(type = AgniType.IMP, spawnPos = new THREE.Vector3()) {
    this.category = EnemyCategory.AGNI_MONSTER;
    this.type = type;
    this.name = `Agni ${type.toLowerCase()}`;

    this.root = new THREE.Group();
    this.root.position.copy(spawnPos);

    this.joints = {};
    this.state = AIState.PATROL;
    this.stateTimer = 0;

    // Movement & Combat Stats (Tuned for agile responsive combat)
    this.detectionRadius = 24.0;
    this.attackReach = (type === AgniType.EMBER_SHOOTER) ? 16.0 : (type === AgniType.LAVA_BEAST ? 3.8 : 2.2);
    this.moveSpeed = (type === AgniType.IMP) ? 7.6 : (type === AgniType.LAVA_BEAST ? 4.0 : 5.4);
    this.damage = (type === AgniType.LAVA_BEAST) ? 26 : (type === AgniType.IMP ? 14 : 18);

    // HP based on variant
    if (type === AgniType.LAVA_BEAST) {
      this.maxHealth = 320;
    } else if (type === AgniType.ELITE_FLAME) {
      this.maxHealth = 240;
    } else if (type === AgniType.EMBER_SHOOTER) {
      this.maxHealth = 110;
    } else {
      this.maxHealth = 90; // Fire Imp
    }
    this.health = this.maxHealth;

    // Water vulnerability states
    this.isCooled = false;
    this.coolTimer = 0;

    this.telegraphDuration = (type === AgniType.LAVA_BEAST) ? 0.95 : (type === AgniType.IMP ? 0.48 : 0.65);
    this.recoveryDuration = (type === AgniType.LAVA_BEAST) ? 1.2 : (type === AgniType.IMP ? 0.62 : 0.75);
    this.staggerDuration = 0.85;

    this.isDead = false;
    this.deathTimer = 1.4;
    this.animTime = Math.random() * 10;

    this.patrolCenter = spawnPos.clone();
    this.patrolTarget = spawnPos.clone();
    this.patrolTimer = 0;

    this.projectiles = []; // For Ember Shooter

    this.buildModel();
  }

  buildModel() {
    const scale = (this.type === AgniType.LAVA_BEAST) ? 1.4 : (this.type === AgniType.IMP ? 0.75 : 1.0);
    this.root.scale.set(scale, scale, scale);

    // Dark Basalt Crust Material
    const basaltMat = new THREE.MeshStandardMaterial({
      color: 0x1f1915,
      roughness: 0.92,
      metalness: 0.2
    });

    // Radiant Magma / Molten Veins Material
    const magmaMat = new THREE.MeshStandardMaterial({
      color: 0xff3b00,
      emissive: 0xff4500,
      emissiveIntensity: 2.2,
      roughness: 0.2
    });

    // Fiery Flame / Claws Material
    const flameMat = new THREE.MeshBasicMaterial({
      color: 0xff9900,
      transparent: true,
      opacity: 0.9
    });

    this.materials = { basalt: basaltMat, magma: magmaMat, flame: flameMat };

    // 1. Pelvis / Core
    const pelvis = new THREE.Group();
    pelvis.position.set(0, 0.85, 0);
    this.root.add(pelvis);
    this.joints.pelvis = pelvis;

    const coreMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.5, 1), basaltMat);
    coreMesh.castShadow = true;
    pelvis.add(coreMesh);

    // Glowing magma belly
    const magmaBelly = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), magmaMat);
    magmaBelly.position.z = 0.15;
    pelvis.add(magmaBelly);

    // 2. Torso & Spines
    const torso = new THREE.Group();
    torso.position.set(0, 0.35, 0);
    pelvis.add(torso);
    this.joints.torso = torso;

    const chestMesh = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.65, 0.55), basaltMat);
    chestMesh.position.y = 0.3;
    torso.add(chestMesh);

    // Fiery back spines / volcanic vents
    for (let i = 0; i < 3; i++) {
      const spine = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.45, 5), magmaMat);
      spine.position.set(0, 0.2 + i * 0.2, -0.32);
      spine.rotation.x = -Math.PI / 4;
      torso.add(spine);
    }

    // 3. Head & Fiery Horns
    const head = new THREE.Group();
    head.position.set(0, 0.72, 0.15);
    torso.add(head);
    this.joints.head = head;

    const headMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.35, 0), basaltMat);
    head.add(headMesh);

    // Glowing Eyes
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffff00 });
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.08), eyeMat);
    eyeL.position.set(-0.12, 0.05, 0.25);
    head.add(eyeL);

    const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.08), eyeMat);
    eyeR.position.set(0.12, 0.05, 0.25);
    head.add(eyeR);

    // Horns
    const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.4, 4), magmaMat);
    hornL.position.set(-0.18, 0.25, -0.05);
    hornL.rotation.set(-0.2, 0, -0.35);
    head.add(hornL);

    const hornR = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.4, 4), magmaMat);
    hornR.position.set(0.18, 0.25, -0.05);
    hornR.rotation.set(-0.2, 0, 0.35);
    head.add(hornR);

    // 4. Arms & Claws
    const armL = new THREE.Group();
    armL.position.set(-0.48, 0.45, 0);
    torso.add(armL);
    this.joints.armL = armL;

    const armLMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.6, 0.2), basaltMat);
    armLMesh.position.y = -0.25;
    armL.add(armLMesh);

    const clawL = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.35, 4), magmaMat);
    clawL.position.set(0, -0.6, 0.05);
    clawL.rotation.x = Math.PI / 4;
    armL.add(clawL);

    const armR = new THREE.Group();
    armR.position.set(0.48, 0.45, 0);
    torso.add(armR);
    this.joints.armR = armR;

    const armRMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.6, 0.2), basaltMat);
    armRMesh.position.y = -0.25;
    armR.add(armRMesh);

    const clawR = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.35, 4), magmaMat);
    clawR.position.set(0, -0.6, 0.05);
    clawR.rotation.x = Math.PI / 4;
    armR.add(clawR);

    // 5. Legs
    const legL = new THREE.Group();
    legL.position.set(-0.26, -0.15, 0);
    pelvis.add(legL);
    this.joints.legL = legL;

    const legLMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.7, 0.22), basaltMat);
    legLMesh.position.y = -0.35;
    legL.add(legLMesh);

    const legR = new THREE.Group();
    legR.position.set(0.26, -0.15, 0);
    pelvis.add(legR);
    this.joints.legR = legR;

    const legRMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.7, 0.22), basaltMat);
    legRMesh.position.y = -0.35;
    legR.add(legRMesh);

    // Telegraph circle
    const teleGeo = new THREE.CircleGeometry(this.attackReach * 0.9, 16);
    teleGeo.rotateX(-Math.PI / 2);
    const teleMat = new THREE.MeshBasicMaterial({
      color: 0xff2200,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    this.telegraphCircle = new THREE.Mesh(teleGeo, teleMat);
    this.telegraphCircle.position.y = 0.05;
    this.root.add(this.telegraphCircle);
  }

  takeDamage(amount, isHeavy = false, isFlank = false, isWater = false, uiManager = null, audio = null) {
    if (this.isDead) return { damaged: false };

    let effectiveDamage = amount;

    // JAL ASTRA VULNERABILITY (Water quenches and deals 2x damage!)
    if (isWater) {
      effectiveDamage = Math.round(amount * 2.0);
      this.isCooled = true;
      this.coolTimer = 4.0;

      // Dim magma glow & turn dark cooled stone
      if (this.materials.magma) {
        this.materials.magma.emissiveIntensity = 0.3;
        this.materials.magma.color.setHex(0x554444);
      }

      if (audio && typeof audio.playSteamHiss === 'function') {
        audio.playSteamHiss();
      }

      if (uiManager && typeof uiManager.showFloatingText === 'function') {
        uiManager.showFloatingText(this.root.position, `VAPORIZED! -${effectiveDamage}`, '#00e5ff');
      }
    } else {
      if (uiManager && typeof uiManager.showFloatingText === 'function') {
        const color = isHeavy ? '#ff9900' : '#ffffff';
        uiManager.showFloatingText(this.root.position, `-${effectiveDamage}`, color);
      }
    }

    const actualDamage = Math.min(this.health, effectiveDamage);
    this.health -= actualDamage;

    if (this.health <= 0) {
      if (this.stageManager) {
        this.stageManager.releaseAttackToken(this);
      }
      this.isDead = true;
      this.state = AIState.DEATH;
      this.stateTimer = this.deathTimer;
      return { damaged: true, dead: true, damage: actualDamage };
    }

    this.state = AIState.STAGGER;
    this.stateTimer = this.staggerDuration;
    return { damaged: true, dead: false, damage: actualDamage };
  }

  update(delta, playerPos, playerController, uiManager, audio, scene) {
    this.animTime += delta * 5;

    // Cooled recovery
    if (this.isCooled) {
      this.coolTimer -= delta;
      if (this.coolTimer <= 0) {
        this.isCooled = false;
        if (this.materials.magma) {
          this.materials.magma.emissiveIntensity = 2.2;
          this.materials.magma.color.setHex(0xff3b00);
        }
      }
    }

    // Death state
    if (this.state === AIState.DEATH) {
      this.stateTimer -= delta;
      const progress = 1.0 - (this.stateTimer / this.deathTimer);

      this.root.position.y -= delta * 0.7;
      this.root.scale.multiplyScalar(Math.max(0.01, 1.0 - delta * 0.8));

      if (this.materials.magma) {
        this.materials.magma.emissiveIntensity = Math.max(0, 2.2 * (1.0 - progress));
      }
      return;
    }

    // Update active projectiles (Ember Shooter)
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.mesh.position.addScaledVector(p.velocity, delta);
      p.life -= delta;

      // Hit check against player
      if (playerPos && p.mesh.position.distanceTo(playerPos) <= 1.2) {
        if (playerController && !playerController.isInvulnerable && !playerController.isDead) {
          playerController.takeDamage(uiManager, 18);
        }
        if (p.mesh.parent) p.mesh.parent.remove(p.mesh);
        this.projectiles.splice(i, 1);
        continue;
      }

      if (p.life <= 0) {
        if (p.mesh.parent) p.mesh.parent.remove(p.mesh);
        this.projectiles.splice(i, 1);
      }
    }

    const distToPlayer = playerPos ? this.root.position.distanceTo(playerPos) : 999;
    const dx = playerPos ? playerPos.x - this.root.position.x : 0;
    const dz = playerPos ? playerPos.z - this.root.position.z : 0;
    const angleToPlayer = Math.atan2(dx, dz);

    const speedMod = this.isCooled ? 0.5 : 1.0;

    switch (this.state) {
      case AIState.PATROL:
        this.patrolTimer -= delta;
        if (this.patrolTimer <= 0) {
          this.patrolTimer = 2.5 + Math.random() * 2.5;
          const a = Math.random() * Math.PI * 2;
          const r = Math.random() * 7.0;
          this.patrolTarget.set(this.patrolCenter.x + Math.cos(a) * r, 0, this.patrolCenter.z + Math.sin(a) * r);
        }

        const pDist = Math.hypot(this.patrolTarget.x - this.root.position.x, this.patrolTarget.z - this.root.position.z);
        if (pDist > 0.5) {
          const pAngle = Math.atan2(this.patrolTarget.x - this.root.position.x, this.patrolTarget.z - this.root.position.z);
          this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, pAngle, delta * 5);
          const fwd = new THREE.Vector3(Math.sin(this.root.rotation.y), 0, Math.cos(this.root.rotation.y));
          this.root.position.addScaledVector(fwd, this.moveSpeed * 0.5 * speedMod * delta);
          this.animateWalk(delta, 0.6);
        } else {
          this.animateIdle(delta);
        }

        if (distToPlayer <= this.detectionRadius) {
          this.state = AIState.DETECT;
          this.stateTimer = 0.35;
        }
        break;

      case AIState.DETECT:
        this.stateTimer -= delta;
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 8);
        this.animateIdle(delta);
        if (this.stateTimer <= 0) {
          this.state = AIState.CHASE;
        }
        break;

      case AIState.CHASE:
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 7);

        if (distToPlayer > this.attackReach) {
          const fwd = new THREE.Vector3(Math.sin(this.root.rotation.y), 0, Math.cos(this.root.rotation.y));
          this.root.position.addScaledVector(fwd, this.moveSpeed * speedMod * delta);
          this.animateWalk(delta, 1.2);
        } else {
          this.state = AIState.TELEGRAPH;
          this.stateTimer = this.telegraphDuration;
          if (this.telegraphCircle) {
            this.telegraphCircle.material.opacity = 0.6;
          }
        }
        break;

      case AIState.TELEGRAPH:
        this.stateTimer -= delta;
        this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, angleToPlayer, delta * 5);

        // Claws back or charging
        if (this.joints.armL && this.joints.armR) {
          this.joints.armL.rotation.x = -Math.PI / 2;
          this.joints.armR.rotation.x = -Math.PI / 2;
        }

        if (this.stateTimer <= 0) {
          this.state = AIState.ATTACK;
          this.stateTimer = 0.4;
          if (this.telegraphCircle) {
            this.telegraphCircle.material.opacity = 0;
          }

          // Ember Shooter projectile spawn with lead trajectory prediction
          if (this.type === AgniType.EMBER_SHOOTER && scene) {
            let aimDir;
            if (playerController && playerController.velocity && playerController.velocity.lengthSq() > 0.05) {
              const predictedTarget = playerPos.clone().addScaledVector(playerController.velocity, 0.32);
              aimDir = new THREE.Vector3().subVectors(predictedTarget, this.root.position);
              aimDir.y = 0;
              aimDir.normalize();
            } else {
              aimDir = new THREE.Vector3(Math.sin(this.root.rotation.y), 0, Math.cos(this.root.rotation.y));
            }
            const projGeo = new THREE.SphereGeometry(0.35, 8, 8);
            const projMat = new THREE.MeshBasicMaterial({ color: 0xff4500 });
            const projMesh = new THREE.Mesh(projGeo, projMat);
            projMesh.position.copy(this.root.position).add(new THREE.Vector3(0, 1.2, 0)).addScaledVector(aimDir, 0.6);
            scene.add(projMesh);

            this.projectiles.push({
              mesh: projMesh,
              velocity: aimDir.clone().multiplyScalar(22.0),
              life: 2.8
            });
          }
        }
        break;

      case AIState.ATTACK:
        this.stateTimer -= delta;

        // Claw strike down
        if (this.joints.armL && this.joints.armR) {
          this.joints.armL.rotation.x = 0.7;
          this.joints.armR.rotation.x = 0.7;
        }

        // Damage check for melee variants
        if (this.type !== AgniType.EMBER_SHOOTER && this.stateTimer >= 0.15 && distToPlayer <= this.attackReach + 0.6) {
          if (playerController && !playerController.isInvulnerable && !playerController.isDead) {
            playerController.takeDamage(uiManager, this.damage);
            if (audio && typeof audio.playPlayerHurt === 'function') {
              audio.playPlayerHurt();
            }
          }
        }

        if (this.stateTimer <= 0) {
          if (this.stageManager) {
            this.stageManager.releaseAttackToken(this);
          }
          this.state = AIState.RECOVERY;
          this.stateTimer = this.recoveryDuration;
        }
        break;

      case AIState.RECOVERY:
        this.stateTimer -= delta;
        this.animateIdle(delta);
        if (this.joints.armL) this.joints.armL.rotation.x = THREE.MathUtils.lerp(this.joints.armL.rotation.x, 0, delta * 6);
        if (this.joints.armR) this.joints.armR.rotation.x = THREE.MathUtils.lerp(this.joints.armR.rotation.x, 0, delta * 6);
        if (this.stateTimer <= 0) {
          this.state = (distToPlayer <= this.detectionRadius) ? AIState.CHASE : AIState.PATROL;
        }
        break;

      case AIState.STAGGER:
        this.stateTimer -= delta;
        this.root.position.addScaledVector(
          new THREE.Vector3(Math.sin(this.root.rotation.y), 0, Math.cos(this.root.rotation.y)),
          -delta * 3.0
        );
        if (this.stateTimer <= 0) {
          this.state = AIState.CHASE;
        }
        break;
    }
  }

  animateWalk(delta, speedMult) {
    const t = this.animTime * speedMult;
    if (this.joints.legL) this.joints.legL.rotation.x = Math.sin(t) * 0.6;
    if (this.joints.legR) this.joints.legR.rotation.x = -Math.sin(t) * 0.6;
    if (this.joints.pelvis) this.joints.pelvis.position.y = 0.85 + Math.abs(Math.sin(t * 2)) * 0.09;
  }

  animateIdle(delta) {
    const t = this.animTime * 0.5;
    if (this.joints.legL) this.joints.legL.rotation.x = THREE.MathUtils.lerp(this.joints.legL.rotation.x, 0, delta * 8);
    if (this.joints.legR) this.joints.legR.rotation.x = THREE.MathUtils.lerp(this.joints.legR.rotation.x, 0, delta * 8);
    if (this.joints.pelvis) this.joints.pelvis.position.y = 0.85 + Math.sin(t) * 0.04;
  }
}

// =========================================================================
// ENEMY MANAGER (ORCHESTRATOR & WAVE CONTROLLER)
// =========================================================================
export class EnemyManager {
  constructor(scene, arenaRadius = 30) {
    this.scene = scene;
    this.arenaRadius = arenaRadius;

    this.activeEnemies = [];
    this.currentStage = 1; // 1 to 6
    this.stageCleared = false;
    this.stageTransitionTimer = 0;
    this.stageManager = null;

    // Tactical Boss Reinforcement Flags
    this.bossReinforcementPhase2Spawned = false;
    this.bossReinforcementRound2Spawned = false;

    // Floating text items
    this.floatingTexts = [];
  }

  /**
   * Initialize and spawn Stage 1 (Arena Entry)
   */
  startStage1(uiManager) {
    this.currentStage = 1;
    this.stageCleared = false;
    this.clearAll();

    // Spawn 3 Basic Stone Soldiers in the southern/central arena
    this.spawnDhartiSoldier(DhartiType.BASIC, new THREE.Vector3(-6, 0, 4));
    this.spawnDhartiSoldier(DhartiType.BASIC, new THREE.Vector3(0, 0, 2));
    this.spawnDhartiSoldier(DhartiType.BASIC, new THREE.Vector3(6, 0, 4));

    if (uiManager) {
      uiManager.showStageAnnouncement('STAGE 1: ARENA ENTRY', 'Defeat the Dharti vanguard! Learn combat and evasive dodges.');
    }
  }

  startStage2(uiManager) {
    this.currentStage = 2;
    this.stageCleared = false;

    // Introduce Coordinated Shield Soldiers & Heavy Stone Soldier
    this.spawnDhartiSoldier(DhartiType.SHIELD, new THREE.Vector3(-8, 0, 3));
    this.spawnDhartiSoldier(DhartiType.SHIELD, new THREE.Vector3(8, 0, 3));
    this.spawnDhartiSoldier(DhartiType.HEAVY, new THREE.Vector3(0, 0, -2));
    this.spawnDhartiSoldier(DhartiType.BASIC, new THREE.Vector3(0, 0, 5));

    if (uiManager) {
      uiManager.showStageAnnouncement('STAGE 2: EARTH DEFENCE', 'Shield Soldiers block frontal attacks! Flank or break guard with Heavy Strike.');
    }
  }

  startStage3(uiManager, hazardManager) {
    this.currentStage = 3;
    this.stageCleared = false;

    // Introduce Agni Monsters: Agile Fire Imps and Ranged Ember Shooters
    this.spawnAgniMonster(AgniType.IMP, new THREE.Vector3(-9, 0, -3));
    this.spawnAgniMonster(AgniType.IMP, new THREE.Vector3(9, 0, -3));
    this.spawnAgniMonster(AgniType.EMBER_SHOOTER, new THREE.Vector3(-14, 0, 7));
    this.spawnAgniMonster(AgniType.EMBER_SHOOTER, new THREE.Vector3(14, 0, 7));

    if (hazardManager) {
      hazardManager.start();
    }

    if (uiManager) {
      uiManager.showStageAnnouncement('STAGE 3: FIRE INVASION', 'Agni Monsters surge forth! Cast Jal Astra (Q) to vaporize and extinguish them.');
    }
  }

  startStage4(uiManager) {
    this.currentStage = 4;
    this.stageCleared = false;

    // Introduce Lava Beast, Elite Champion & Ranged pressure
    this.spawnAgniMonster(AgniType.LAVA_BEAST, new THREE.Vector3(0, 0, -4));
    this.spawnDhartiSoldier(DhartiType.ELITE, new THREE.Vector3(-8, 0, 2));
    this.spawnDhartiSoldier(DhartiType.SHIELD, new THREE.Vector3(8, 0, 2));
    this.spawnAgniMonster(AgniType.EMBER_SHOOTER, new THREE.Vector3(0, 0, 9));

    if (uiManager) {
      uiManager.showStageAnnouncement('STAGE 4: ELITE ENCOUNTER', 'Defeat the ancient champions! Synergize Jal and Vayu Astras.');
    }
  }

  startStage5(uiManager, boss) {
    this.currentStage = 5;
    this.stageCleared = false;
    this.bossReinforcementPhase2Spawned = false;

    // Awaken Earth-Fire Warrior!
    if (boss) {
      boss.root.position.set(0, 0, -12);
      boss.state = 'IDLE';
    }

    if (uiManager) {
      uiManager.showStageAnnouncement('STAGE 5: BOSS BATTLE', 'Earth–Fire Warrior awakens! Solve the elemental seals to shatter its core.');
    }
  }

  startStage6(uiManager) {
    this.currentStage = 6;
    this.stageCleared = false;
    this.bossReinforcementRound2Spawned = false;

    if (uiManager) {
      uiManager.showStageAnnouncement('STAGE 6: UNSTABLE FURY', 'Final Phase! The warrior revives with awakened dual-elemental rage.');
    }
  }

  spawnDhartiSoldier(type, position) {
    const soldier = new DhartiSoldier(type, position);
    soldier.enemyManager = this;
    this.scene.add(soldier.root);
    this.activeEnemies.push(soldier);
    return soldier;
  }

  spawnAgniMonster(type, position) {
    const monster = new AgniMonster(type, position);
    monster.enemyManager = this;
    this.scene.add(monster.root);
    this.activeEnemies.push(monster);
    return monster;
  }

  /**
   * Check melee hits against active enemies (LMB basic / RMB heavy)
   */
  checkMeleeHit(aarivPos, forwardDir, attackType, damage, uiManager, audio) {
    const reach = (attackType === 'heavy') ? 3.8 : 3.2;
    let hitAny = false;

    for (let i = 0; i < this.activeEnemies.length; i++) {
      const e = this.activeEnemies[i];
      if (e.isDead) continue;

      const d = aarivPos.distanceTo(e.root.position);
      if (d <= reach) {
        // Forward arc dot product check (must be roughly in front of Aariv)
        const toEnemy = new THREE.Vector3().subVectors(e.root.position, aarivPos).normalize();
        const dot = forwardDir.dot(toEnemy);

        if (dot >= 0.2 || d <= 1.5) {
          // Check if attacking from flank / rear
          const enemyFwd = new THREE.Vector3(Math.sin(e.root.rotation.y), 0, Math.cos(e.root.rotation.y));
          const facingDot = forwardDir.dot(enemyFwd);
          const isFlank = facingDot > 0.3; // Aariv and enemy facing roughly same dir = back attack

          const res = e.takeDamage(damage, attackType === 'heavy', isFlank, false, uiManager);
          if (res.damaged) {
            hitAny = true;
            if (audio && typeof audio.playSwordSlash === 'function') {
              audio.playSwordSlash();
            }
          } else if (res.blocked) {
            if (audio && typeof audio.playRockBarrage === 'function') {
              audio.playRockBarrage();
            }
          }
        }
      }
    }
    return hitAny;
  }

  /**
   * Check projectile hits (e.g. Jal Astra Water Projectile)
   */
  checkProjectileHit(pos, radius, damage, element = 'WATER', uiManager = null, audio = null) {
    for (let i = 0; i < this.activeEnemies.length; i++) {
      const e = this.activeEnemies[i];
      if (e.isDead) continue;

      const d = pos.distanceTo(e.root.position);
      if (d <= radius + 0.8) {
        const isWater = (element === 'WATER');
        e.takeDamage(damage, false, true, isWater, uiManager, audio);
        return true;
      }
    }
    return false;
  }

  /**
   * Check AoE blast hits (Water Burst, Water Trap, Vayu Gust, Cyclone)
   */
  checkAoeHit(centerPos, radius, damage, element = 'WIND', pushback = 3.0, uiManager = null, audio = null) {
    let hitCount = 0;
    for (let i = 0; i < this.activeEnemies.length; i++) {
      const e = this.activeEnemies[i];
      if (e.isDead) continue;

      const d = centerPos.distanceTo(e.root.position);
      if (d <= radius) {
        const isWater = (element === 'WATER');
        e.takeDamage(damage, true, true, isWater, uiManager, audio);

        // Pushback
        const pushDir = new THREE.Vector3().subVectors(e.root.position, centerPos).normalize();
        pushDir.y = 0;
        e.root.position.addScaledVector(pushDir, pushback);

        hitCount++;
      }
    }
    return hitCount;
  }

  /**
   * Find closest living enemy for target lock-on (K key)
   */
  getClosestEnemy(playerPos) {
    let closest = null;
    let minDist = 999;
    for (let i = 0; i < this.activeEnemies.length; i++) {
      const e = this.activeEnemies[i];
      if (e.isDead) continue;
      const d = playerPos.distanceTo(e.root.position);
      if (d < minDist) {
        minDist = d;
        closest = e;
      }
    }
    return closest;
  }

  update(delta, player, audio, ui, boss, hazardManager) {
    const playerPos = player ? player.position : null;

    // Update active enemies
    let livingCount = 0;
    for (let i = this.activeEnemies.length - 1; i >= 0; i--) {
      const e = this.activeEnemies[i];
      e.update(delta, playerPos, player, ui, audio, this.scene);

      if (e.isDead && e.stateTimer <= 0) {
        // Safe cleanup
        if (e.root && e.root.parent) {
          e.root.parent.remove(e.root);
        }
        this.activeEnemies.splice(i, 1);
      } else if (!e.isDead) {
        livingCount++;
      }
    }

    // If StageManager is driving the 3-stage progression, skip automatic 6-stage transitions & boss reinforcements
    if (this.stageManager) {
      return;
    }

    // Stage progression logic (Stages 1 through 4 fallback)
    if (this.currentStage < 5 && livingCount === 0 && !this.stageCleared) {
      this.stageCleared = true;
      this.stageTransitionTimer = 2.0;
    }

    if (this.stageCleared) {
      this.stageTransitionTimer -= delta;
      if (this.stageTransitionTimer <= 0) {
        if (this.currentStage === 1) {
          this.startStage2(ui);
        } else if (this.currentStage === 2) {
          this.startStage3(ui, hazardManager);
        } else if (this.currentStage === 3) {
          this.startStage4(ui);
        } else if (this.currentStage === 4) {
          this.startStage5(ui, boss);
        }
      }
    }

    // Tactical Boss Reinforcements during Stage 5 (Boss Phase 2)
    if (this.currentStage === 5 && boss) {
      if (boss.health <= boss.maxHealth * 0.65 && !this.bossReinforcementPhase2Spawned) {
        this.bossReinforcementPhase2Spawned = true;
        this.spawnAgniMonster(AgniType.IMP, new THREE.Vector3(-12, 0, -6));
        this.spawnAgniMonster(AgniType.IMP, new THREE.Vector3(12, 0, -6));
        if (ui && typeof ui.showNotification === 'function') {
          ui.showNotification('TACTICAL WARNING: Agni Imps reinforce the warrior!');
        }
      }
    }

    // Tactical Boss Reinforcements during Stage 6 (Round 2 at 50% HP)
    if (this.currentStage === 6 && boss) {
      if (boss.round === 2 && boss.health <= boss.maxHealth * 0.5 && !this.bossReinforcementRound2Spawned) {
        this.bossReinforcementRound2Spawned = true;
        this.spawnDhartiSoldier(DhartiType.SHIELD, new THREE.Vector3(-10, 0, 4));
        this.spawnAgniMonster(AgniType.IMP, new THREE.Vector3(10, 0, 4));
        if (ui && typeof ui.showNotification === 'function') {
          ui.showNotification('TACTICAL WARNING: Champions protect the Dais!');
        }
      }
    }
  }

  clearAll() {
    for (let i = this.activeEnemies.length - 1; i >= 0; i--) {
      const e = this.activeEnemies[i];
      if (e.root && e.root.parent) {
        e.root.parent.remove(e.root);
      }
    }
    this.activeEnemies = [];
    this.bossReinforcementPhase2Spawned = false;
    this.bossReinforcementRound2Spawned = false;
  }

  reset(uiManager) {
    this.clearAll();
    this.startStage1(uiManager);
  }
}
