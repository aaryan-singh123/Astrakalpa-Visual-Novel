import * as THREE from '../vendor/three.module.js';

/**
 * EarthFireBoss: The Earth–Fire Warrior (Agni aur Dharti ka Yoddha)
 * Towering, terrifying humanoid stone colossus combining Dharti Astra and Agni Astra.
 * Broad massive V-tapered stone chest, heavy tiered boulder pauldrons, thick muscular arms,
 * oversized rocky fists, sturdy legs, glowing magma fissures, and embedded chest core.
 *
 * Standardized Boss Protection States:
 * - PROTECTED
 * - PUZZLE_IN_PROGRESS
 * - CORE_EXPOSED
 * - STAGGERED
 * - DEFEATED
 */
export const BossProtectionState = {
  PROTECTED: 'PROTECTED',
  PUZZLE_IN_PROGRESS: 'PUZZLE_IN_PROGRESS',
  CORE_EXPOSED: 'CORE_EXPOSED',
  STAGGERED: 'STAGGERED',
  DEFEATED: 'DEFEATED'
};

export const BossState = {
  IDLE: 'IDLE',
  TELEGRAPH: 'TELEGRAPH',
  ATTACK: 'ATTACK',
  RECOVERY: 'RECOVERY',
  TELEPORT: 'TELEPORT',
  STAGGERED: 'STAGGERED',
  CORE_EXPOSED: 'CORE_EXPOSED',
  PUZZLE_VULNERABLE: 'CORE_EXPOSED', // Backward compatible alias
  PHASE_TRANSITION: 'PHASE_TRANSITION',
  DEFEATED: 'DEFEATED'
};

export const BossAttackType = {
  SLAM: 'SLAM',
  FIRE_WAVE: 'FIRE_WAVE',
  ROCK_BARRAGE: 'ROCK_BARRAGE',
  TELEPORT_AMBUSH: 'TELEPORT_AMBUSH',
  DUAL_BARRAGE: 'DUAL_BARRAGE'
};

export class EarthFireBoss {
  constructor(arenaRadius = 30) {
    this.arenaRadius = arenaRadius;
    this.root = new THREE.Group();
    this.root.name = 'EarthFire_Boss_Root';

    // Physical collision radius of stone colossus (meters)
    this.colossusRadius = 3.2;

    // Round System (Round 1: 800 HP, Round 2: 1000 HP — Fair, punchy, consistent)
    this.round = 1;
    this.maxHealth = 800;
    this.health = 800;
    this.phase = 1; // 1: Stone Defense, 2: Fire Overload, 3: Unstable Core

    this.protectionState = BossProtectionState.PROTECTED;
    this.state = BossState.IDLE;

    this.stateTimer = 0;
    this.currentAttack = null;
    this.lastAttack = null;

    // Balanced Telegraph & Action Timers (Tuned for challenging, dynamic combat)
    this.telegraphDuration = 1.10;
    this.activeAttackDuration = 0.65;
    this.recoveryDuration = 1.5;

    // Hit Registration
    this.currentAttackId = 0;
    this.hasDamagedPlayerThisAttack = false;

    // Core Vulnerability
    this.isCoreExposed = false;
    this.vulnerableTimer = 0;
    this.vulnerableDuration = 16.0;

    // Stagger & Status Effects
    this.staggerTimer = 0;
    this.isStaggered = false;
    this.isSlowed = false;
    this.slowTimer = 0;

    // Attack Hazards & Decals
    this.activeShockwaves = [];
    this.activeFireWaves = [];
    this.activeRocks = [];
    this.rockWarningDecals = [];

    // Teleportation
    this.teleportTargetPos = new THREE.Vector3();
    this.teleportWarningCircle = null;
    this.teleportSubPhase = 0;

    this.materials = this.createMaterials();
    this.joints = {};
    this.buildBossModel();
    this.initAmbientParticles();
  }

  createMaterials() {
    // Procedural weathered basalt stone texture
    const stoneCanvas = document.createElement('canvas');
    stoneCanvas.width = 256;
    stoneCanvas.height = 256;
    const sCtx = stoneCanvas.getContext('2d');
    sCtx.fillStyle = '#26201c';
    sCtx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2800; i++) {
      sCtx.fillStyle = Math.random() > 0.5 ? '#151210' : '#3e3630';
      sCtx.fillRect(Math.random() * 256, Math.random() * 256, 3, 3);
    }
    const stoneTex = new THREE.CanvasTexture(stoneCanvas);

    // Glowing incandescent magma texture
    const magmaCanvas = document.createElement('canvas');
    magmaCanvas.width = 256;
    magmaCanvas.height = 256;
    const mCtx = magmaCanvas.getContext('2d');
    mCtx.fillStyle = '#ff2600';
    mCtx.fillRect(0, 0, 256, 256);
    mCtx.fillStyle = '#ffb700';
    for (let i = 0; i < 70; i++) {
      mCtx.beginPath();
      mCtx.arc(Math.random() * 256, Math.random() * 256, Math.random() * 20 + 4, 0, Math.PI * 2);
      mCtx.fill();
    }
    const magmaTex = new THREE.CanvasTexture(magmaCanvas);

    return {
      stone: new THREE.MeshStandardMaterial({
        map: stoneTex,
        color: 0x4f433a,
        roughness: 0.88,
        metalness: 0.15
      }),
      darkGranite: new THREE.MeshStandardMaterial({
        color: 0x1c1815,
        roughness: 0.82,
        metalness: 0.28
      }),
      magmaVein: new THREE.MeshStandardMaterial({
        map: magmaTex,
        color: 0xff4500,
        emissive: 0xff3b00,
        emissiveIntensity: 1.8,
        roughness: 0.35
      }),
      elementalCoreProtected: new THREE.MeshStandardMaterial({
        color: 0xff2800,
        emissive: 0xcc1a00,
        emissiveIntensity: 0.9,
        roughness: 0.2
      }),
      elementalCoreExposed: new THREE.MeshStandardMaterial({
        color: 0x00ffff,
        emissive: 0x00e5ff,
        emissiveIntensity: 2.6,
        roughness: 0.1,
        metalness: 0.7
      }),
      fireEyes: new THREE.MeshBasicMaterial({
        color: 0xffdd00
      }),
      telegraphDecal: new THREE.MeshBasicMaterial({
        color: 0xff3300,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4
      }),
      telegraphBorder: new THREE.MeshBasicMaterial({
        color: 0xffdd00,
        transparent: true,
        opacity: 0.96,
        side: THREE.DoubleSide,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -6,
        polygonOffsetUnits: -6
      }),
      telegraphFill: new THREE.MeshBasicMaterial({
        color: 0xff1800,
        transparent: true,
        opacity: 0.38,
        side: THREE.DoubleSide,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -3
      }),
      rockWarningDecal: new THREE.MeshBasicMaterial({
        color: 0xff1a00,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4
      }),
      fireLaneDecal: new THREE.MeshBasicMaterial({
        color: 0xff3b00,
        transparent: true,
        opacity: 0.52,
        side: THREE.DoubleSide,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4
      }),
      fireLaneBorder: new THREE.MeshBasicMaterial({
        color: 0xffe600,
        transparent: true,
        opacity: 0.95,
        side: THREE.DoubleSide,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -6,
        polygonOffsetUnits: -6
      })
    };
  }

  /**
   * Towering Humanoid Stone Colossus (Earth–Fire Warrior)
   * Stance: Hunched but upright formidable stone warrior (~4.6m tall).
   * Broad V-tapered torso, tiered irregular boulder pauldrons, massive muscular arms,
   * oversized stone fists, heavy armored legs, wide basalt feet, warrior crown crest,
   * deep glowing orange magma fissures, and prominent chest core.
   */
  buildBossModel() {
    const m = this.materials;
    const j = this.joints;

    // 1. Pelvis / Hip Base (Elevated for tall humanoid legs)
    const pelvis = new THREE.Group();
    pelvis.position.set(0, 2.2, 0);
    this.root.add(pelvis);
    j.pelvis = pelvis;

    // Broad humanoid stone hip girdle
    const hipGeo = new THREE.DodecahedronGeometry(1.05, 1);
    hipGeo.scale(2.2, 0.85, 1.4);
    const hipMesh = new THREE.Mesh(hipGeo, m.darkGranite);
    hipMesh.castShadow = true;
    pelvis.add(hipMesh);

    // Glowing magma belt conduit
    const beltGeo = new THREE.TorusGeometry(1.1, 0.10, 6, 20);
    beltGeo.rotateX(Math.PI / 2);
    const beltMagma = new THREE.Mesh(beltGeo, m.magmaVein);
    pelvis.add(beltMagma);

    // Hanging stone tasset plates protecting thighs
    [-0.72, 0, 0.72].forEach((x) => {
      const tasset = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.9, 0.22), m.stone);
      tasset.position.set(x, -0.42, 0.65);
      tasset.rotation.x = -0.15;
      pelvis.add(tasset);
    });

    // 2. Torso: Imposing Humanoid Upper Body (slight aggressive forward lean)
    const torso = new THREE.Group();
    torso.position.set(0, 0.55, 0);
    torso.rotation.x = 0.08; // Upright, formidable warrior stance
    pelvis.add(torso);
    j.torso = torso;

    // Massive V-Tapered Humanoid Stone Chest Block (Overlapping craggy boulders)
    const chestGeo = new THREE.DodecahedronGeometry(1.45, 1);
    chestGeo.scale(1.85, 1.3, 1.35);
    const chestBlock = new THREE.Mesh(chestGeo, m.darkGranite);
    chestBlock.position.set(0, 0.95, 0);
    chestBlock.castShadow = true;
    torso.add(chestBlock);

    // Sculpted Pectoral Armor Plates
    const pecGeoL = new THREE.BoxGeometry(0.92, 0.85, 0.38);
    const pecL = new THREE.Mesh(pecGeoL, m.stone);
    pecL.position.set(-0.6, 1.15, 0.72);
    pecL.rotation.set(0.1, 0.14, -0.05);
    torso.add(pecL);

    const pecGeoR = new THREE.BoxGeometry(0.92, 0.85, 0.38);
    const pecR = new THREE.Mesh(pecGeoR, m.stone);
    pecR.position.set(0.6, 1.15, 0.72);
    pecR.rotation.set(0.1, -0.14, 0.05);
    torso.add(pecR);

    // Glowing Magma Fissures across Pectorals
    const chestMagmaL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.0, 0.2), m.magmaVein);
    chestMagmaL.position.set(-0.8, 0.9, 0.76);
    chestMagmaL.rotation.z = -0.32;
    torso.add(chestMagmaL);

    const chestMagmaR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.0, 0.2), m.magmaVein);
    chestMagmaR.position.set(0.8, 0.9, 0.76);
    chestMagmaR.rotation.z = 0.32;
    torso.add(chestMagmaR);

    // Central Embedded Elemental Crystal Core
    const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 1), m.elementalCoreProtected);
    coreMesh.position.set(0, 0.98, 0.72);
    torso.add(coreMesh);
    j.core = coreMesh;

    // Glowing Core Aura Rings
    const coreAura = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.78, 24),
      new THREE.MeshBasicMaterial({ color: 0xff5500, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    coreAura.position.set(0, 0.98, 0.75);
    torso.add(coreAura);
    j.coreAura = coreAura;

    // Sliding Heavy Stone Chest Armor Plates (Cover core, slide wide open when vulnerable)
    const plateGeoL = new THREE.DodecahedronGeometry(0.62, 1);
    plateGeoL.scale(0.85, 1.5, 0.45);
    const chestPlateL = new THREE.Mesh(plateGeoL, m.stone);
    chestPlateL.position.set(-0.36, 0.98, 0.88);
    torso.add(chestPlateL);
    j.chestPlateL = chestPlateL;

    const plateGeoR = new THREE.DodecahedronGeometry(0.62, 1);
    plateGeoR.scale(0.85, 1.5, 0.45);
    const chestPlateR = new THREE.Mesh(plateGeoR, m.stone);
    chestPlateR.position.set(0.36, 0.98, 0.88);
    torso.add(chestPlateR);
    j.chestPlateR = chestPlateR;

    // Heavy Stone Warrior Spine & Back Mantle (Craggy stone ridge — NOT beetle wings)
    const mantleGeo = new THREE.DodecahedronGeometry(1.0, 1);
    mantleGeo.scale(1.9, 1.45, 0.8);
    const mantle = new THREE.Mesh(mantleGeo, m.darkGranite);
    mantle.position.set(0, 1.15, -0.72);
    torso.add(mantle);

    // Jagged dorsal volcanic stone ridges running down spine
    [-0.45, 0, 0.45].forEach((x, idx) => {
      const h = idx === 1 ? 0.75 : 0.55;
      const ridge = new THREE.Mesh(new THREE.ConeGeometry(0.22, h, 5), m.darkGranite);
      ridge.position.set(x, 1.4 + (1 - Math.abs(x)) * 0.2, -0.85);
      ridge.rotation.x = -0.4;
      torso.add(ridge);
    });

    // 3. Head & Menacing Visage
    const head = new THREE.Group();
    head.position.set(0, 1.95, 0.15);
    torso.add(head);
    j.head = head;

    // Robust Stone Neck
    const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.52, 0.52, 8), m.darkGranite);
    neckMesh.position.y = -0.15;
    head.add(neckMesh);

    // Angular craggy stone warrior skull
    const headGeo = new THREE.DodecahedronGeometry(0.58, 1);
    headGeo.scale(1.1, 1.18, 1.1);
    const headStone = new THREE.Mesh(headGeo, m.stone);
    headStone.position.y = 0.28;
    head.add(headStone);

    // Heavy stone brow crest
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.16, 0.35), m.darkGranite);
    brow.position.set(0, 0.42, 0.48);
    head.add(brow);

    // Fierce glowing eyes
    const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.1), m.fireEyes);
    eyeL.position.set(-0.24, 0.35, 0.54);
    head.add(eyeL);

    const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.1), m.fireEyes);
    eyeR.position.set(0.24, 0.35, 0.54);
    head.add(eyeR);

    // Volcanic War-Crest Crown (Stone crown of jagged basalt spires)
    [-0.38, 0, 0.38].forEach((x, i) => {
      const h = i === 1 ? 0.72 : 0.52;
      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.2, h, 5), m.darkGranite);
      crest.position.set(x, 0.74 + h * 0.38, 0.05);
      crest.rotation.x = -0.15;
      head.add(crest);
    });

    // 4. Arms & Massive Fists
    // Left Arm (Heavy Granite Striker)
    const lShoulder = new THREE.Group();
    lShoulder.position.set(-1.85, 1.55, 0);
    torso.add(lShoulder);
    j.leftShoulder = lShoulder;

    // Massive Tiered Boulder Pauldron
    const lPauldronGeo = new THREE.DodecahedronGeometry(0.95, 1);
    lPauldronGeo.scale(1.35, 1.15, 1.3);
    const lPauldron = new THREE.Mesh(lPauldronGeo, m.stone);
    lPauldron.position.set(-0.28, 0.22, 0);
    lShoulder.add(lPauldron);

    // Jagged stone spikes erupting from shoulder
    const lSpike = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.65, 5), m.darkGranite);
    lSpike.position.set(-0.4, 0.85, 0);
    lSpike.rotation.z = 0.25;
    lShoulder.add(lSpike);

    const lUpperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.38, 1.1, 8), m.darkGranite);
    lUpperArm.position.y = -0.58;
    lShoulder.add(lUpperArm);

    const lElbow = new THREE.Group();
    lElbow.position.set(0, -1.1, 0);
    lShoulder.add(lElbow);
    j.leftElbow = lElbow;

    const lForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.56, 1.1, 8), m.stone);
    lForearm.position.y = -0.55;
    lElbow.add(lForearm);

    // Massive Clenched Stone Fist
    const lFistGeo = new THREE.DodecahedronGeometry(0.72, 1);
    lFistGeo.scale(1.2, 1.4, 1.2);
    const lFist = new THREE.Mesh(lFistGeo, m.darkGranite);
    lFist.position.y = -1.15;
    lElbow.add(lFist);
    j.leftFist = lFist;

    // Right Arm (Molten Agni Striker with glowing magma fissures)
    const rShoulder = new THREE.Group();
    rShoulder.position.set(1.85, 1.55, 0);
    torso.add(rShoulder);
    j.rightShoulder = rShoulder;

    const rPauldronGeo = new THREE.DodecahedronGeometry(0.95, 1);
    rPauldronGeo.scale(1.35, 1.15, 1.3);
    const rPauldron = new THREE.Mesh(rPauldronGeo, m.stone);
    rPauldron.position.set(0.28, 0.22, 0);
    rShoulder.add(rPauldron);

    // Glowing magma conduit ring across right shoulder
    const rMagmaRing = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.12, 6, 16), m.magmaVein);
    rMagmaRing.rotation.x = Math.PI / 2;
    rShoulder.add(rMagmaRing);

    const rSpike = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.65, 5), m.darkGranite);
    rSpike.position.set(0.4, 0.85, 0);
    rSpike.rotation.z = -0.25;
    rShoulder.add(rSpike);

    const rUpperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.38, 1.1, 8), m.darkGranite);
    rUpperArm.position.y = -0.58;
    rShoulder.add(rUpperArm);

    const rElbow = new THREE.Group();
    rElbow.position.set(0, -1.1, 0);
    rShoulder.add(rElbow);
    j.rightElbow = rElbow;

    const rForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.56, 1.1, 8), m.stone);
    rForearm.position.y = -0.55;
    rElbow.add(rForearm);

    // Blazing Magma Fist with Rocky Knuckles
    const rFistGeo = new THREE.DodecahedronGeometry(0.72, 1);
    rFistGeo.scale(1.2, 1.4, 1.2);
    const rFist = new THREE.Mesh(rFistGeo, m.magmaVein);
    rFist.position.y = -1.15;
    rElbow.add(rFist);
    j.rightFist = rFist;

    // 5. Heavy Stone Legs & Broad Feet
    // Left Leg
    const lHip = new THREE.Group();
    lHip.position.set(-0.78, -0.3, 0);
    pelvis.add(lHip);
    j.leftHip = lHip;

    const lThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.42, 1.2, 8), m.darkGranite);
    lThigh.position.y = -0.58;
    lHip.add(lThigh);

    const lKnee = new THREE.Group();
    lKnee.position.set(0, -1.15, 0);
    lHip.add(lKnee);
    j.leftKnee = lKnee;

    const lKneeCap = new THREE.Mesh(new THREE.DodecahedronGeometry(0.4, 1), m.stone);
    lKneeCap.position.set(0, 0, 0.42);
    lKnee.add(lKneeCap);

    const lShin = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.55, 1.3, 8), m.stone);
    lShin.position.y = -0.65;
    lKnee.add(lShin);

    const lFootGeo = new THREE.DodecahedronGeometry(0.65, 1);
    lFootGeo.scale(1.25, 0.68, 1.9);
    const lFoot = new THREE.Mesh(lFootGeo, m.darkGranite);
    lFoot.position.set(0, -1.28, 0.28);
    lKnee.add(lFoot);

    // Right Leg
    const rHip = new THREE.Group();
    rHip.position.set(0.78, -0.3, 0);
    pelvis.add(rHip);
    j.rightHip = rHip;

    const rThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.42, 1.2, 8), m.darkGranite);
    rThigh.position.y = -0.58;
    rHip.add(rThigh);

    const rKnee = new THREE.Group();
    rKnee.position.set(0, -1.15, 0);
    rHip.add(rKnee);
    j.rightKnee = rKnee;

    const rKneeCap = new THREE.Mesh(new THREE.DodecahedronGeometry(0.4, 1), m.stone);
    rKneeCap.position.set(0, 0, 0.42);
    rKnee.add(rKneeCap);

    const rShin = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.55, 1.3, 8), m.stone);
    rShin.position.y = -0.65;
    rKnee.add(rShin);

    const rFootGeo = new THREE.DodecahedronGeometry(0.65, 1);
    rFootGeo.scale(1.25, 0.68, 1.9);
    const rFoot = new THREE.Mesh(rFootGeo, m.darkGranite);
    rFoot.position.set(0, -1.28, 0.28);
    rKnee.add(rFoot);

    // Telegraph decals
    this.createTelegraphDecals();
  }

  initAmbientParticles() {
    const particleCount = 45;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 3.5;
      positions[i * 3 + 1] = Math.random() * 4.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
      scales[i] = Math.random() * 0.12 + 0.05;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

    const mat = new THREE.PointsMaterial({
      color: 0xff4500,
      size: 0.22,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });

    this.ambientEmberParticles = new THREE.Points(geo, mat);
    this.root.add(this.ambientEmberParticles);
  }

  updateAmbientParticles(delta) {
    if (!this.ambientEmberParticles) return;
    const positions = this.ambientEmberParticles.geometry.attributes.position.array;
    for (let i = 0; i < positions.length / 3; i++) {
      positions[i * 3 + 1] += delta * 1.8; // Drift upwards
      positions[i * 3] += Math.sin(Date.now() * 0.003 + i) * delta * 0.3;
      positions[i * 3 + 2] += Math.cos(Date.now() * 0.003 + i) * delta * 0.3;

      if (positions[i * 3 + 1] > 5.5) {
        positions[i * 3 + 1] = 0.5;
        positions[i * 3] = (Math.random() - 0.5) * 3.0;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 3.0;
      }
    }
    this.ambientEmberParticles.geometry.attributes.position.needsUpdate = true;
  }

  createTelegraphDecals() {
    // 1. Slam Circular Warning Decal (High-visibility composite danger zone)
    this.slamTelegraphCircle = new THREE.Group();
    this.slamTelegraphCircle.position.set(0, 0.08, 0);
    this.slamTelegraphCircle.rotation.x = -Math.PI / 2;
    this.slamTelegraphCircle.renderOrder = 50;
    this.slamTelegraphCircle.visible = false;

    const slamFill = new THREE.Mesh(new THREE.CircleGeometry(5.5, 48), this.materials.telegraphFill);
    slamFill.renderOrder = 50;
    this.slamTelegraphCircle.add(slamFill);

    const slamBorder = new THREE.Mesh(new THREE.RingGeometry(5.15, 5.5, 48), this.materials.telegraphBorder);
    slamBorder.renderOrder = 51;
    this.slamTelegraphCircle.add(slamBorder);

    const slamGlow = new THREE.Mesh(new THREE.RingGeometry(5.5, 5.85, 48), this.materials.telegraphDecal);
    slamGlow.renderOrder = 49;
    this.slamTelegraphCircle.add(slamGlow);

    const slamWave = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.5, 36), this.materials.telegraphBorder);
    slamWave.renderOrder = 52;
    this.slamTelegraphCircle.add(slamWave);
    this.slamTelegraphWave = slamWave;

    this.root.add(this.slamTelegraphCircle);

    // 2. Fire Wave Rectangular Warning Lane Decal (High-contrast corridor with directional chevrons)
    this.fireLaneTelegraph = new THREE.Group();
    this.fireLaneTelegraph.position.set(0, 0.08, 0);
    this.fireLaneTelegraph.rotation.x = -Math.PI / 2;
    this.fireLaneTelegraph.renderOrder = 50;
    this.fireLaneTelegraph.visible = false;

    const laneFill = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 26.0), this.materials.fireLaneDecal);
    laneFill.position.set(0, 13.0, 0);
    laneFill.renderOrder = 50;
    this.fireLaneTelegraph.add(laneFill);

    const leftBorder = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 26.0), this.materials.fireLaneBorder);
    leftBorder.position.set(-3.6, 13.0, 0);
    leftBorder.renderOrder = 51;
    this.fireLaneTelegraph.add(leftBorder);

    const rightBorder = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 26.0), this.materials.fireLaneBorder);
    rightBorder.position.set(3.6, 13.0, 0);
    rightBorder.renderOrder = 51;
    this.fireLaneTelegraph.add(rightBorder);

    // Directional chevron arrows pointing forward along the fire corridor
    [5.0, 11.0, 17.0, 23.0].forEach(yPos => {
      const chevGroup = new THREE.Group();
      chevGroup.position.set(0, yPos, 0);

      const leftArm = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 2.0), this.materials.fireLaneBorder);
      leftArm.position.set(-0.7, -0.7, 0);
      leftArm.rotation.z = Math.PI / 4;
      leftArm.renderOrder = 52;
      chevGroup.add(leftArm);

      const rightArm = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 2.0), this.materials.fireLaneBorder);
      rightArm.position.set(0.7, -0.7, 0);
      rightArm.rotation.z = -Math.PI / 4;
      rightArm.renderOrder = 52;
      chevGroup.add(rightArm);

      this.fireLaneTelegraph.add(chevGroup);
    });

    this.root.add(this.fireLaneTelegraph);

    // 3. Teleport Warning Circle Decal (World-space target zone with countdown pulse)
    this.teleportWarningCircle = new THREE.Group();
    this.teleportWarningCircle.rotation.x = -Math.PI / 2;
    this.teleportWarningCircle.renderOrder = 50;
    this.teleportWarningCircle.visible = false;

    const tpFill = new THREE.Mesh(new THREE.CircleGeometry(4.8, 48), this.materials.telegraphFill);
    tpFill.renderOrder = 50;
    this.teleportWarningCircle.add(tpFill);

    const tpBorder = new THREE.Mesh(new THREE.RingGeometry(4.45, 4.8, 48), this.materials.telegraphBorder);
    tpBorder.renderOrder = 51;
    this.teleportWarningCircle.add(tpBorder);

    const tpInner = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.1, 36), this.materials.telegraphBorder);
    tpInner.renderOrder = 51;
    this.teleportWarningCircle.add(tpInner);

    const tpLineH = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 9.6), this.materials.telegraphBorder);
    tpLineH.renderOrder = 51;
    this.teleportWarningCircle.add(tpLineH);

    const tpLineV = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 0.2), this.materials.telegraphBorder);
    tpLineV.renderOrder = 51;
    this.teleportWarningCircle.add(tpLineV);

    const tpWave = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.6, 36), this.materials.telegraphBorder);
    tpWave.renderOrder = 52;
    this.teleportWarningCircle.add(tpWave);
    this.teleportWarningWave = tpWave;
  }

  getCoreWorldPosition() {
    if (this.joints.core) {
      const pos = new THREE.Vector3();
      this.joints.core.getWorldPosition(pos);
      return pos;
    }
    return this.root.position.clone().add(new THREE.Vector3(0, 3.2, 0));
  }

  isVulnerable() {
    if (this.round === 1) {
      return this.isCoreExposed || this.state === BossState.CORE_EXPOSED;
    }
    return this.isCoreExposed || this.state === BossState.RECOVERY || this.state === BossState.STAGGERED;
  }

  /**
   * Expose Core: Sliders pull open wide and core ignites cyan
   */
  exposeCore() {
    this.isCoreExposed = true;
    this.vulnerableTimer = this.vulnerableDuration;
    this.protectionState = BossProtectionState.CORE_EXPOSED;
    this.state = BossState.CORE_EXPOSED;
    this.stateTimer = 0;

    if (this.joints.chestPlateL) {
      this.joints.chestPlateL.position.x = -1.35;
    }
    if (this.joints.chestPlateR) {
      this.joints.chestPlateR.position.x = 1.35;
    }
    if (this.joints.core) {
      this.joints.core.material = this.materials.elementalCoreExposed;
      this.joints.core.scale.set(1.4, 1.4, 1.4);
    }
    if (this.joints.coreAura) {
      this.joints.coreAura.material.color.setHex(0x00ffff);
      this.joints.coreAura.scale.set(1.75, 1.75, 1.75);
    }
    if (this.ambientEmberParticles) {
      this.ambientEmberParticles.material.color.setHex(0x00ffff);
    }
  }

  /**
   * Close Core: Armor plates lock shut over chest core
   */
  closeCore() {
    this.isCoreExposed = false;
    this.protectionState = BossProtectionState.PROTECTED;
    if (this.state === BossState.CORE_EXPOSED) {
      this.state = BossState.IDLE;
      this.stateTimer = 0;
    }

    if (this.joints.chestPlateL) {
      this.joints.chestPlateL.position.x = -0.36;
    }
    if (this.joints.chestPlateR) {
      this.joints.chestPlateR.position.x = 0.36;
    }
    if (this.joints.core) {
      this.joints.core.material = this.materials.elementalCoreProtected;
      this.joints.core.scale.set(1.0, 1.0, 1.0);
    }
    if (this.joints.coreAura) {
      this.joints.coreAura.material.color.setHex(0xff5500);
      this.joints.coreAura.scale.set(1.0, 1.0, 1.0);
    }
    if (this.ambientEmberParticles) {
      this.ambientEmberParticles.material.color.setHex(0xff4500);
    }
  }

  /**
   * Authoritative Damage Pipeline
   * Supports:
   * 1. CORE EXPOSED: Full Massive Critical Damage (100%)
   * 2. RECOVERY / STAGGER: Fractured Armor Counterattack Window (40%)
   * 3. IDLE / ATTACKING / TELEPORT: Deflected by stone armor (0%)
   */
  takeDamage(amount, isCoreStrike = false, attackName = 'Attack') {
    if (this.state === BossState.DEFEATED) {
      return { damaged: false, actualDamage: 0, remainingHealth: 0, reason: 'DEFEATED' };
    }

    // Round 1: Authoritative invulnerability until all required altars are activated and core exposure is active
    const isVulnerableCore = this.isCoreExposed || this.state === BossState.CORE_EXPOSED;

    // Round 2: Fractured armor recovery windows allow 40% counterattack damage
    const isRecoveryWindow = (this.round === 2) && (this.state === BossState.RECOVERY || this.state === BossState.STAGGERED);

    let damageMultiplier = 0;
    let hitReason = 'ARMOR_PROTECTED';

    if (isVulnerableCore) {
      // Direct hit on exposed core!
      damageMultiplier = 1.0;
      hitReason = 'CORE_DAMAGED';
    } else if (isRecoveryWindow) {
      // Overheated / cracked armor opening during recovery in Round 2
      damageMultiplier = 0.4;
      hitReason = 'ARMOR_FRACTURED';
    } else {
      // Armor protection active (0 damage, no health reduction, no stagger reaction)
      if (window.DEBUG_COMBAT) {
        console.log(`[COMBAT DEBUG] Deflected by Armor | Round: ${this.round} | State: ${this.state} | Core: ${this.isCoreExposed}`);
      }
      return {
        damaged: false,
        actualDamage: 0,
        remainingHealth: this.health,
        reason: 'ARMOR_PROTECTED'
      };
    }

    const actualDamage = Math.max(1, Math.round(amount * damageMultiplier));
    this.health = Math.max(0, this.health - actualDamage);

    // Stagger hit reaction
    this.triggerStagger();

    if (window.DEBUG_COMBAT) {
      console.log(`[COMBAT DEBUG] ${hitReason} (${attackName}) | -${actualDamage} HP | Boss HP: ${this.health}/${this.maxHealth} | Round: ${this.round}`);
    }

    // Check Defeat / Round Transition
    if (this.health <= 0) {
      if (this.round === 1) {
        return {
          damaged: true,
          actualDamage,
          remainingHealth: 0,
          reason: 'ROUND_1_COMPLETE'
        };
      } else {
        this.state = BossState.DEFEATED;
        this.protectionState = BossProtectionState.DEFEATED;
        if (this.defeatCallback) {
          this.defeatCallback();
        }
        return {
          damaged: true,
          actualDamage,
          remainingHealth: 0,
          reason: 'FATAL'
        };
      }
    }

    // Phase Transitions
    if (this.round === 1) {
      if (this.health < 260 && this.phase < 3) {
        this.phase = 3;
        if (!this.isCoreExposed) {
          this.state = BossState.PHASE_TRANSITION;
          this.stateTimer = 0;
        }
      } else if (this.health < 520 && this.phase < 2) {
        this.phase = 2;
        if (!this.isCoreExposed) {
          this.state = BossState.PHASE_TRANSITION;
          this.stateTimer = 0;
        }
      }
    } else {
      if (this.health < 350 && this.phase < 3) {
        this.phase = 3;
        if (!this.isCoreExposed) {
          this.state = BossState.PHASE_TRANSITION;
          this.stateTimer = 0;
        }
      }
    }

    return {
      damaged: true,
      actualDamage,
      remainingHealth: this.health,
      reason: hitReason
    };
  }

  /**
   * Transition to Round 2: Awakened Elemental Fury
   */
  startRound2(soundManager, scene, uiManager) {
    this.round = 2;
    this.maxHealth = 1000;
    this.health = 1000;
    this.phase = 2;
    this.state = BossState.PHASE_TRANSITION;
    this.stateTimer = 0;
    this.protectionState = BossProtectionState.PUZZLE_IN_PROGRESS;
    this.isCoreExposed = false;

    // Clear Round 1 hazards
    if (scene) {
      this.activeShockwaves.forEach(sw => scene.remove(sw.mesh));
      this.activeFireWaves.forEach(fw => scene.remove(fw.mesh));
      this.activeRocks.forEach(r => scene.remove(r.mesh));
    }
    this.activeShockwaves = [];
    this.activeFireWaves = [];
    this.activeRocks = [];
    this.clearRockWarningDecals();

    // Intensify magma veins for Awakened Fury
    this.materials.magmaVein.emissiveIntensity = 2.8;
    this.materials.magmaVein.color.setHex(0xff3300);

    this.closeCore();

    if (soundManager && soundManager.playRoundTransition) {
      soundManager.playRoundTransition();
    }
    if (uiManager) {
      uiManager.showAttackWarning('ROUND 2: AWAKENED ELEMENTAL FURY!');
      uiManager.updateBossHealth(this.health, this.maxHealth, this.phase, false, 2);
    }
  }

  triggerStagger() {
    this.isStaggered = true;
    this.staggerTimer = 0.5;
    if (!this.isCoreExposed) {
      this.protectionState = BossProtectionState.STAGGERED;
    }
  }

  applyWaterTrapSlow(duration = 4.0) {
    this.isSlowed = true;
    this.slowTimer = duration;
  }

  disruptFromWaterBurst(pos, radius = 8.5, scene) {
    for (let i = this.activeRocks.length - 1; i >= 0; i--) {
      const r = this.activeRocks[i];
      if (r.mesh.position.distanceTo(pos) <= radius) {
        if (scene) scene.remove(r.mesh);
        this.activeRocks.splice(i, 1);
      }
    }
    for (let i = this.activeFireWaves.length - 1; i >= 0; i--) {
      const fw = this.activeFireWaves[i];
      if (fw.mesh.position.distanceTo(pos) <= radius) {
        if (scene) scene.remove(fw.mesh);
        this.activeFireWaves.splice(i, 1);
      }
    }
  }

  update(delta, playerPos, soundManager, scene) {
    if (!scene && this.root.parent) {
      scene = this.root.parent;
    }

    if (scene && this.teleportWarningCircle && !this.teleportWarningCircle.parent) {
      scene.add(this.teleportWarningCircle);
    }

    this.updateAmbientParticles(delta);

    let effectiveDelta = delta;
    if (this.isSlowed) {
      this.slowTimer -= delta;
      if (this.slowTimer <= 0) {
        this.isSlowed = false;
      }
      effectiveDelta *= 0.55;
    }

    this.stateTimer += effectiveDelta;

    if (this.isStaggered) {
      this.staggerTimer -= delta;
      this.joints.torso.rotation.x = 0.35;
      this.joints.head.rotation.x = 0.25;
      if (this.staggerTimer <= 0) {
        this.isStaggered = false;
      }
      this.updateActiveHazards(delta, playerPos, scene);
      return;
    }

    switch (this.state) {
      case BossState.IDLE:
        this.updateIdle(effectiveDelta, playerPos);
        break;
      case BossState.TELEGRAPH:
        this.updateTelegraph(effectiveDelta, soundManager, scene);
        break;
      case BossState.ATTACK:
        this.updateAttack(effectiveDelta, soundManager, scene);
        break;
      case BossState.RECOVERY:
        this.updateRecovery(effectiveDelta, playerPos);
        break;
      case BossState.TELEPORT:
        this.updateTeleport(effectiveDelta, playerPos, soundManager);
        break;
      case BossState.CORE_EXPOSED:
        this.updateVulnerable(effectiveDelta);
        break;
      case BossState.PHASE_TRANSITION:
        this.updatePhaseTransition(effectiveDelta, soundManager);
        break;
      case BossState.DEFEATED:
        this.updateDefeated(effectiveDelta);
        break;
    }

    this.updateActiveHazards(delta, playerPos, scene);
  }

  updateIdle(delta, playerPos) {
    const toPlayer = new THREE.Vector3().subVectors(playerPos, this.root.position);
    toPlayer.y = 0;
    if (toPlayer.length() > 0.1) {
      const targetRotY = Math.atan2(toPlayer.x, toPlayer.z);
      this.root.rotation.y = THREE.MathUtils.lerp(this.root.rotation.y, targetRotY, delta * 3.2);
    }

    const breath = Math.sin(Date.now() * 0.003) * 0.06;
    this.joints.torso.rotation.x = 0.08 + breath;
    this.joints.leftShoulder.rotation.x = -breath;
    this.joints.rightShoulder.rotation.x = breath;

    // Pacing between attacks (Tuned for challenging, dynamic combat)
    const idleLimit = this.round === 2 ? 0.65 : 0.95;
    if (this.stateTimer >= idleLimit) {
      this.chooseNextAttack(playerPos);
    }
  }

  chooseNextAttack(playerPos) {
    const dist = this.root.position.distanceTo(playerPos);
    const pool = [];

    // Avoid back-to-back repeats of any major attack
    const canUseDual = this.lastAttack !== BossAttackType.DUAL_BARRAGE;
    const canUseTeleport = this.lastAttack !== BossAttackType.TELEPORT_AMBUSH;
    const canUseSlam = this.lastAttack !== BossAttackType.SLAM;

    if (this.round === 2) {
      // High-intensity final round: responsive combos and adaptive distance pressure
      if (dist < 8.5 && canUseSlam) {
        pool.push(BossAttackType.SLAM);
      }
      if (this.lastAttack !== BossAttackType.FIRE_WAVE) {
        pool.push(BossAttackType.FIRE_WAVE);
      }
      if (this.lastAttack !== BossAttackType.ROCK_BARRAGE) {
        pool.push(BossAttackType.ROCK_BARRAGE);
      }
      // DUAL_BARRAGE: periodic tactical challenge in round 2
      if (canUseDual && this.phase >= 2 && Math.random() < 0.28) {
        pool.push(BossAttackType.DUAL_BARRAGE);
      }
      // TELEPORT_AMBUSH: fast repositioning when player retreats to distance
      if (dist > 9.0 && canUseTeleport && Math.random() < 0.35) {
        pool.push(BossAttackType.TELEPORT_AMBUSH);
      }
    } else {
      if (dist < 8.5) {
        pool.push(BossAttackType.SLAM);
      }
      if (dist > 7.0) {
        pool.push(BossAttackType.ROCK_BARRAGE, BossAttackType.FIRE_WAVE);
      }
      if (this.phase >= 2 && Math.random() < 0.35 && canUseTeleport) {
        pool.push(BossAttackType.TELEPORT_AMBUSH);
      }
    }

    if (pool.length === 0) {
      pool.push(BossAttackType.SLAM, BossAttackType.FIRE_WAVE);
    }

    this.currentAttack = pool[Math.floor(Math.random() * pool.length)];
    this.lastAttack = this.currentAttack;
    this.currentAttackId++;
    this.hasDamagedPlayerThisAttack = false;

    if (this.currentAttack === BossAttackType.TELEPORT_AMBUSH) {
      this.state = BossState.TELEPORT;
      this.stateTimer = 0;
      this.teleportSubPhase = 0;
    } else {
      this.state = BossState.TELEGRAPH;
      this.stateTimer = 0;
      // Readable warning decals with tightened reaction windows (1.15s - 1.45s)
      if (this.currentAttack === BossAttackType.DUAL_BARRAGE) {
        this.telegraphDuration = 1.45;
      } else if (this.currentAttack === BossAttackType.ROCK_BARRAGE) {
        this.telegraphDuration = 1.25;
      } else if (this.currentAttack === BossAttackType.SLAM) {
        this.telegraphDuration = 1.15;
      } else {
        this.telegraphDuration = 1.15; // FIRE_WAVE
      }
      this.showAttackTelegraph(playerPos);
    }
  }

  showAttackTelegraph(playerPos) {
    if (this.currentAttack === BossAttackType.SLAM) {
      this.slamTelegraphCircle.visible = true;
    } else if (this.currentAttack === BossAttackType.FIRE_WAVE) {
      this.fireLaneTelegraph.visible = true;
    } else if (this.currentAttack === BossAttackType.ROCK_BARRAGE) {
      this.spawnRockWarningDecals(playerPos);
    } else if (this.currentAttack === BossAttackType.DUAL_BARRAGE) {
      this.slamTelegraphCircle.visible = true;
      this.spawnRockWarningDecals(playerPos);
    }
  }

  spawnRockWarningDecals(playerPos) {
    this.clearRockWarningDecals();
    // 3 warning decals with safe escape lanes between them
    const count = 3;
    for (let i = 0; i < count; i++) {
      const decalGroup = new THREE.Group();
      decalGroup.rotation.x = -Math.PI / 2;
      decalGroup.renderOrder = 50;

      // Inner danger fill (2.9m radius matching damage check)
      const fill = new THREE.Mesh(new THREE.CircleGeometry(2.9, 36), this.materials.rockWarningDecal);
      fill.renderOrder = 50;
      decalGroup.add(fill);

      // High-visibility glowing border
      const border = new THREE.Mesh(new THREE.RingGeometry(2.65, 2.9, 36), this.materials.telegraphBorder);
      border.renderOrder = 51;
      decalGroup.add(border);

      // Outer glow ring
      const glow = new THREE.Mesh(new THREE.RingGeometry(2.9, 3.2, 36), this.materials.telegraphDecal);
      glow.renderOrder = 49;
      decalGroup.add(glow);

      // Targeting reticle crosshairs
      const crossH = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 5.8), this.materials.telegraphBorder);
      crossH.renderOrder = 51;
      decalGroup.add(crossH);

      const crossV = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 0.18), this.materials.telegraphBorder);
      crossV.renderOrder = 51;
      decalGroup.add(crossV);

      // Center target pip
      const pip = new THREE.Mesh(new THREE.CircleGeometry(0.38, 16), this.materials.telegraphBorder);
      pip.renderOrder = 52;
      decalGroup.add(pip);

      const offsetDist = i === 0 ? 0 : (Math.random() * 4.5 + 3.8);
      const angle = Math.random() * Math.PI * 2;
      decalGroup.position.set(
        playerPos.x + Math.cos(angle) * offsetDist,
        0.08,
        playerPos.z + Math.sin(angle) * offsetDist
      );

      if (this.root.parent) {
        this.root.parent.add(decalGroup);
      }
      this.rockWarningDecals.push(decalGroup);
    }
  }

  clearRockWarningDecals() {
    this.rockWarningDecals.forEach(d => {
      if (d.parent) d.parent.remove(d);
      if (d.geometry) d.geometry.dispose();
      d.traverse(child => {
        if (child.geometry) child.geometry.dispose();
      });
    });
    this.rockWarningDecals = [];
  }

  updateTelegraph(delta, soundManager, scene) {
    const progress = Math.min(1, this.stateTimer / this.telegraphDuration);

    if (this.currentAttack === BossAttackType.SLAM) {
      // Raise massive stone fists high
      this.joints.leftShoulder.rotation.x = THREE.MathUtils.lerp(0, -Math.PI * 0.72, progress);
      this.joints.rightShoulder.rotation.x = THREE.MathUtils.lerp(0, -Math.PI * 0.72, progress);
      this.joints.torso.rotation.x = THREE.MathUtils.lerp(0.08, -0.22, progress);

      const pulse = 1.0 + Math.sin(Date.now() * 0.018) * 0.05;
      this.slamTelegraphCircle.scale.set(pulse, pulse, 1);
      if (this.slamTelegraphWave) {
        const waveScale = progress * 9.5 + 0.1;
        this.slamTelegraphWave.scale.set(waveScale, waveScale, 1);
      }
    } else if (this.currentAttack === BossAttackType.FIRE_WAVE) {
      this.joints.rightShoulder.rotation.set(-0.4, 0.5, 0.3);
      this.joints.rightElbow.rotation.x = -1.1;
      this.materials.magmaVein.emissiveIntensity = 1.6 + progress * 2.2;

      const pulse = 0.98 + Math.sin(Date.now() * 0.018) * 0.04;
      this.fireLaneTelegraph.scale.set(pulse, 1, 1);
    } else if (this.currentAttack === BossAttackType.ROCK_BARRAGE) {
      this.joints.leftShoulder.rotation.x = -0.7;
      this.joints.rightShoulder.rotation.x = -0.7;
      this.rockWarningDecals.forEach(d => {
        const p = 1.0 + Math.sin(Date.now() * 0.022) * 0.08;
        d.scale.set(p, p, 1);
      });
    } else if (this.currentAttack === BossAttackType.DUAL_BARRAGE) {
      this.joints.leftShoulder.rotation.x = THREE.MathUtils.lerp(0, -Math.PI * 0.75, progress);
      this.joints.rightShoulder.rotation.x = THREE.MathUtils.lerp(0, -Math.PI * 0.75, progress);
      this.joints.torso.rotation.x = THREE.MathUtils.lerp(0.08, -0.25, progress);

      const pulse = 1.0 + Math.sin(Date.now() * 0.02) * 0.06;
      this.slamTelegraphCircle.scale.set(pulse, pulse, 1);
      if (this.slamTelegraphWave) {
        const waveScale = progress * 9.5 + 0.1;
        this.slamTelegraphWave.scale.set(waveScale, waveScale, 1);
      }
      this.rockWarningDecals.forEach(d => {
        const p = 1.0 + Math.sin(Date.now() * 0.022) * 0.08;
        d.scale.set(p, p, 1);
      });
    }

    if (this.stateTimer >= this.telegraphDuration) {
      this.state = BossState.ATTACK;
      this.stateTimer = 0;
      this.slamTelegraphCircle.visible = false;
      this.fireLaneTelegraph.visible = false;
      this.executeAttack(soundManager, scene);
    }
  }

  executeAttack(soundManager, scene) {
    if (this.currentAttack === BossAttackType.SLAM) {
      soundManager.playGroundSlam();
      this.spawnShockwave(scene);
    } else if (this.currentAttack === BossAttackType.FIRE_WAVE) {
      soundManager.playFireWave();
      this.spawnFireWave(scene);
    } else if (this.currentAttack === BossAttackType.ROCK_BARRAGE) {
      soundManager.playRockBarrage();
      this.spawnRockBarrage(scene, 1.4);
    } else if (this.currentAttack === BossAttackType.DUAL_BARRAGE) {
      // Sequential, fair hazards: Ground slam shockwave first, followed by rocks landing after wave passes
      soundManager.playGroundSlam();
      this.spawnShockwave(scene);
      this.spawnRockBarrage(scene, 2.2);
    }
  }

  updateAttack(delta, soundManager, scene) {
    const p = Math.min(1, this.stateTimer / this.activeAttackDuration);

    if (this.currentAttack === BossAttackType.SLAM || this.currentAttack === BossAttackType.DUAL_BARRAGE) {
      // Fists crash into arena floor
      this.joints.leftShoulder.rotation.x = THREE.MathUtils.lerp(-Math.PI * 0.72, 0.75, p);
      this.joints.rightShoulder.rotation.x = THREE.MathUtils.lerp(-Math.PI * 0.72, 0.75, p);
      this.joints.torso.rotation.x = THREE.MathUtils.lerp(-0.22, 0.58, p);
      this.joints.pelvis.position.y = THREE.MathUtils.lerp(2.2, 1.55, p);
    } else if (this.currentAttack === BossAttackType.FIRE_WAVE) {
      this.joints.rightShoulder.rotation.set(0.65, -0.35, 0);
      this.joints.rightElbow.rotation.x = 0;
      this.materials.magmaVein.emissiveIntensity = 2.4;
    }

    if (this.stateTimer >= this.activeAttackDuration) {
      this.state = BossState.RECOVERY;
      this.stateTimer = 0;
      // Balanced recovery opening for player counterattacks (Tuned by Round)
      const rMod = this.round === 2 ? 0.65 : 1.0;
      if (this.currentAttack === BossAttackType.DUAL_BARRAGE) {
        this.recoveryDuration = 1.7 * rMod;
      } else if (this.currentAttack === BossAttackType.SLAM) {
        this.recoveryDuration = 1.5 * rMod;
      } else {
        this.recoveryDuration = 1.35 * rMod;
      }
    }
  }

  updateRecovery(delta, playerPos) {
    const p = Math.min(1, this.stateTimer / this.recoveryDuration);

    // Keep fists down / overheated during first half of recovery (clear attack opening)
    if (p < 0.55) {
      this.joints.torso.rotation.x = 0.42;
      this.joints.pelvis.position.y = 1.65;
    } else {
      const returnP = (p - 0.55) / 0.45;
      this.joints.leftShoulder.rotation.x = THREE.MathUtils.lerp(this.joints.leftShoulder.rotation.x, 0, returnP);
      this.joints.rightShoulder.rotation.x = THREE.MathUtils.lerp(this.joints.rightShoulder.rotation.x, 0, returnP);
      this.joints.torso.rotation.x = THREE.MathUtils.lerp(0.42, 0.08, returnP);
      this.joints.pelvis.position.y = THREE.MathUtils.lerp(1.65, 2.2, returnP);
    }

    const baseIntensity = this.round === 2 ? 2.6 : 1.8;
    this.materials.magmaVein.emissiveIntensity = THREE.MathUtils.lerp(this.materials.magmaVein.emissiveIntensity, baseIntensity, p);

    if (this.stateTimer >= this.recoveryDuration) {
      this.state = BossState.IDLE;
      this.stateTimer = 0;
    }
  }

  updateTeleport(delta, playerPos, soundManager) {
    if (this.teleportSubPhase === 0) {
      const p = this.stateTimer / 0.45;
      this.root.scale.setScalar(Math.max(0.01, 1 - p));

      if (this.stateTimer >= 0.45) {
        soundManager.playTeleportWhoosh();
        this.teleportSubPhase = 1;
        this.stateTimer = 0;
        this.root.visible = false;

        // Keep reappearance strictly inside arena bounds (arenaRadius - 6.0m)
        const angle = Math.random() * Math.PI * 2;
        const offsetDist = THREE.MathUtils.lerp(6.5, 9.0, Math.random());
        const candidatePos = new THREE.Vector3(
          playerPos.x + Math.cos(angle) * offsetDist,
          0,
          playerPos.z + Math.sin(angle) * offsetDist
        );

        if (candidatePos.length() > this.arenaRadius - 6.0) {
          candidatePos.setLength(this.arenaRadius - 6.0);
        }

        this.teleportTargetPos.copy(candidatePos);
        this.teleportWarningCircle.position.set(candidatePos.x, 0.08, candidatePos.z);
        this.teleportWarningCircle.visible = true;
      }
    } else if (this.teleportSubPhase === 1) {
      const pulse = 1.0 + Math.sin(Date.now() * 0.02) * 0.08;
      this.teleportWarningCircle.scale.set(pulse, pulse, 1);
      if (this.teleportWarningWave) {
        const progress = Math.min(1, this.stateTimer / 1.25);
        const waveScale = progress * 7.5 + 0.1;
        this.teleportWarningWave.scale.set(waveScale, waveScale, 1);
      }

      // 1.25s reappearance warning (table requirement: 1.0–1.4s)
      if (this.stateTimer >= 1.25) {
        soundManager.playTeleportAppear();
        this.teleportWarningCircle.visible = false;

        this.root.position.copy(this.teleportTargetPos);
        this.root.visible = true;
        this.root.scale.set(1, 1, 1);

        const toPlayer = new THREE.Vector3().subVectors(playerPos, this.root.position);
        toPlayer.y = 0;
        if (toPlayer.length() > 0.1) {
          this.root.rotation.y = Math.atan2(toPlayer.x, toPlayer.z);
        }

        this.teleportSubPhase = 2;
        this.stateTimer = 0;
      }
    } else if (this.teleportSubPhase === 2) {
      const p = Math.min(1, this.stateTimer / 0.65);
      this.joints.rightShoulder.rotation.x = THREE.MathUtils.lerp(-Math.PI * 0.72, 0.65, p);

      // Strike check at 0.38s (gives clear dodge window after reappearance)
      if (this.stateTimer >= 0.38 && !this.hasDamagedPlayerThisAttack) {
        const dist = playerPos.distanceTo(this.root.position);
        if (dist < 4.8) {
          this.tryDamagePlayer();
        }
      }

      if (this.stateTimer >= 0.65) {
        this.state = BossState.RECOVERY;
        this.stateTimer = 0;
        this.recoveryDuration = 2.0; // In 1.8 - 2.5s range
      }
    }
  }

  updateVulnerable(delta) {
    this.vulnerableTimer -= delta;

    // Colossus drops to one knee with arms at side, core fully exposed
    this.joints.leftKnee.rotation.x = 1.15;
    this.joints.rightKnee.rotation.x = 0.55;
    this.joints.torso.rotation.x = 0.22;
    this.joints.pelvis.position.y = 1.45;

    if (this.vulnerableTimer <= 0) {
      this.closeCore();
    }
  }

  updatePhaseTransition(delta, soundManager) {
    this.joints.torso.rotation.x = -0.3;
    this.joints.head.rotation.x = -0.4;
    this.joints.leftShoulder.rotation.set(-0.6, 0, -0.5);
    this.joints.rightShoulder.rotation.set(-0.6, 0, 0.5);

    const magmaIntensity = this.round === 2 ? 2.8 : (this.phase === 2 ? 2.0 : 2.4);
    this.materials.magmaVein.emissiveIntensity = magmaIntensity;

    if (this.stateTimer >= 1.8) {
      this.state = BossState.IDLE;
      this.stateTimer = 0;
    }
  }

  updateDefeated(delta) {
    this.joints.pelvis.position.y = THREE.MathUtils.lerp(this.joints.pelvis.position.y, 0.55, delta * 2.5);
    this.joints.torso.rotation.x = THREE.MathUtils.lerp(this.joints.torso.rotation.x, 1.15, delta * 2.5);
    this.joints.leftShoulder.rotation.z = THREE.MathUtils.lerp(this.joints.leftShoulder.rotation.z, -1.0, delta * 2);
    this.joints.rightShoulder.rotation.z = THREE.MathUtils.lerp(this.joints.rightShoulder.rotation.z, 1.0, delta * 2);

    if (this.joints.core) {
      this.joints.core.position.y = 0.45;
      this.joints.core.material.color.setHex(0x00f0ff);
      this.joints.core.material.emissive.setHex(0x0088cc);
    }
  }

  spawnShockwave(scene) {
    if (!scene) return;
    const ringGeo = new THREE.RingGeometry(0.5, 2.0, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.copy(this.root.position);
    ring.position.y = 0.1;
    scene.add(ring);

    this.activeShockwaves.push({
      mesh: ring,
      radius: 1.0,
      maxRadius: 20.0,
      speed: 14.0,
      origin: this.root.position.clone()
    });
  }

  spawnFireWave(scene) {
    if (!scene) return;
    const waveGeo = new THREE.PlaneGeometry(7.2, 2.6);
    const waveMat = new THREE.MeshBasicMaterial({
      color: 0xff3300,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide
    });
    const wave = new THREE.Mesh(waveGeo, waveMat);
    wave.position.copy(this.root.position);
    wave.position.y = 1.2;

    const forward = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.root.rotation.y);
    wave.rotation.y = this.root.rotation.y;
    scene.add(wave);

    this.activeFireWaves.push({
      mesh: wave,
      direction: forward.normalize(),
      speed: 13.5,
      distanceTraveled: 0,
      maxDistance: 30.0
    });
  }

  spawnRockBarrage(scene, baseFlightTime = 1.35) {
    if (!scene) return;
    this.rockWarningDecals.forEach((decal, i) => {
      const targetPos = decal.position.clone();
      const rockGeo = new THREE.DodecahedronGeometry(0.85 + Math.random() * 0.25, 1);
      const rock = new THREE.Mesh(rockGeo, this.materials.stone);
      rock.position.copy(this.root.position);
      rock.position.y = 3.6;

      const flightTime = baseFlightTime + i * 0.18;
      const vx = (targetPos.x - rock.position.x) / flightTime;
      const vz = (targetPos.z - rock.position.z) / flightTime;
      const vy = 13.0;

      scene.add(rock);

      this.activeRocks.push({
        mesh: rock,
        velocity: new THREE.Vector3(vx, vy, vz),
        gravity: 20.0,
        targetPos: targetPos,
        decal: decal,
        hasImpacted: false
      });
    });
  }

  updateActiveHazards(delta, playerPos, scene) {
    // 1. Shockwaves
    for (let i = this.activeShockwaves.length - 1; i >= 0; i--) {
      const sw = this.activeShockwaves[i];
      sw.radius += sw.speed * delta;
      sw.mesh.scale.set(sw.radius, sw.radius, 1);
      sw.mesh.material.opacity = Math.max(0, 1 - sw.radius / sw.maxRadius);

      const dist = playerPos.distanceTo(sw.origin);
      if (Math.abs(dist - sw.radius) < 1.5 && !this.hasDamagedPlayerThisAttack) {
        this.tryDamagePlayer();
      }

      if (sw.radius >= sw.maxRadius) {
        if (scene) scene.remove(sw.mesh);
        sw.mesh.geometry.dispose();
        sw.mesh.material.dispose();
        this.activeShockwaves.splice(i, 1);
      }
    }

    // 2. Fire Waves
    for (let i = this.activeFireWaves.length - 1; i >= 0; i--) {
      const fw = this.activeFireWaves[i];
      const step = fw.speed * delta;
      fw.mesh.position.addScaledVector(fw.direction, step);
      fw.distanceTraveled += step;

      const dist = playerPos.distanceTo(fw.mesh.position);
      if (dist < 3.4 && !this.hasDamagedPlayerThisAttack) {
        this.tryDamagePlayer();
      }

      if (fw.distanceTraveled >= fw.maxDistance) {
        if (scene) scene.remove(fw.mesh);
        fw.mesh.geometry.dispose();
        fw.mesh.material.dispose();
        this.activeFireWaves.splice(i, 1);
      }
    }

    // 3. Rock Barrage
    for (let i = this.activeRocks.length - 1; i >= 0; i--) {
      const rock = this.activeRocks[i];
      rock.velocity.y -= rock.gravity * delta;
      rock.mesh.position.addScaledVector(rock.velocity, delta);
      rock.mesh.rotation.x += delta * 3.5;
      rock.mesh.rotation.y += delta * 2.8;

      // Keep target reticle pulsing while projectile is in flight!
      if (rock.decal) {
        const p = 1.0 + Math.sin(Date.now() * 0.022) * 0.08;
        rock.decal.scale.set(p, p, 1);
      }

      if (rock.mesh.position.y <= 0.4 && !rock.hasImpacted) {
        rock.hasImpacted = true;

        const dist = playerPos.distanceTo(rock.targetPos);
        if (dist < 2.9 && !this.hasDamagedPlayerThisAttack) {
          this.tryDamagePlayer();
        }

        if (rock.decal && rock.decal.parent) {
          rock.decal.parent.remove(rock.decal);
          rock.decal.traverse(child => {
            if (child.geometry) child.geometry.dispose();
          });
        }
        if (scene) scene.remove(rock.mesh);
        rock.mesh.geometry.dispose();
        this.activeRocks.splice(i, 1);
      }
    }
  }

  onPlayerDamage(callback) {
    this.playerDamageCallback = callback;
  }

  onDefeat(callback) {
    this.defeatCallback = callback;
  }

  tryDamagePlayer() {
    if (this.hasDamagedPlayerThisAttack) return;
    this.hasDamagedPlayerThisAttack = true;
    if (this.playerDamageCallback) {
      this.playerDamageCallback();
    }
  }

  reset(scene) {
    this.round = 1;
    this.maxHealth = 800;
    this.health = 800;
    this.phase = 1;
    this.protectionState = BossProtectionState.PROTECTED;
    this.state = BossState.IDLE;
    this.stateTimer = 0;
    this.isCoreExposed = false;
    this.vulnerableTimer = 0;
    this.hasDamagedPlayerThisAttack = false;
    this.isStaggered = false;
    this.isSlowed = false;
    this.slowTimer = 0;

    if (scene) {
      this.activeShockwaves.forEach(sw => scene.remove(sw.mesh));
      this.activeFireWaves.forEach(fw => scene.remove(fw.mesh));
      this.activeRocks.forEach(r => scene.remove(r.mesh));
    }
    this.activeShockwaves = [];
    this.activeFireWaves = [];
    this.activeRocks = [];
    this.clearRockWarningDecals();

    if (this.slamTelegraphCircle) this.slamTelegraphCircle.visible = false;
    if (this.fireLaneTelegraph) this.fireLaneTelegraph.visible = false;
    if (this.teleportWarningCircle) this.teleportWarningCircle.visible = false;

    this.root.position.set(0, 0, -14);
  }
}
