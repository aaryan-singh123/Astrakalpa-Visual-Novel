import * as THREE from '../vendor/three.module.js';

/**
 * AakashGuardianCharacter: High-fidelity 3D model and animation controller for Aakash Guardian
 * Specifications Preserved & Enhanced:
 * - Long white hair and flowing white beard: layered sculpted strands with cosmic breeze motion
 * - Golden crown: ornate 7-point celestial tiara with embedded sapphire and high gold reflections
 * - Muscular build: sculpted heroic torso with bare right shoulder & draped sash
 * - Golden and white robes: cascading imperial golden mantle with realistic folds
 * - Blue fabric decorated with stars: deep midnight-blue lower robe adorned with celestial constellations
 * - Golden and blue accessories: golden bracers with starry engravings and sapphire gems
 * - Celestial staff containing a galaxy: ornate golden staff topped by a rotating 3D spiral galaxy sphere
 * - Golden halo and blue cosmic energy: sun-disc halo with pulsating blue cosmic rays and controlled lightning
 * - Divine lighting and celestial particle aura
 */
export class AakashGuardianCharacter {
  constructor(options = {}) {
    this.root = new THREE.Group();
    this.root.name = 'Aakash_Guardian_Root';
    this.scale = options.scale || 1.0;
    this.root.scale.set(this.scale, this.scale, this.scale);

    this.animTime = 0;
    this.joints = {};
    this.galaxyStars = [];
    this.cosmicArcs = [];
    this.materials = this.createMaterials();

    this.buildModel();
    this.createCelestialStaff();
    this.createGoldenHalo();
    this.createCosmicParticles();
  }

  createMaterials() {
    // 1. Procedural Midnight Blue Starry Robe Texture
    const starCanvas = document.createElement('canvas');
    starCanvas.width = 512;
    starCanvas.height = 512;
    const sCtx = starCanvas.getContext('2d');
    // Midnight blue gradient background
    const bgGrad = sCtx.createLinearGradient(0, 0, 0, 512);
    bgGrad.addColorStop(0, '#0a122c');
    bgGrad.addColorStop(0.5, '#12204c');
    bgGrad.addColorStop(1, '#070d1e');
    sCtx.fillStyle = bgGrad;
    sCtx.fillRect(0, 0, 512, 512);

    // Draw glowing 5-pointed gold and white stars
    function drawStar(cx, cy, spikes, outerRadius, innerRadius, color) {
      let rot = Math.PI / 2 * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;
      sCtx.beginPath();
      sCtx.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        sCtx.lineTo(x, y);
        rot += step;
        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        sCtx.lineTo(x, y);
        rot += step;
      }
      sCtx.lineTo(cx, cy - outerRadius);
      sCtx.closePath();
      sCtx.fillStyle = color;
      sCtx.fill();
    }

    // Large Golden Stars
    const starCoords = [
      [80, 120, 16], [220, 70, 20], [380, 140, 18], [140, 280, 22],
      [320, 310, 24], [460, 250, 16], [90, 420, 18], [250, 450, 26], [420, 420, 20]
    ];
    starCoords.forEach(([x, y, r]) => {
      // Glow halo
      const radGrad = sCtx.createRadialGradient(x, y, 0, x, y, r * 1.6);
      radGrad.addColorStop(0, 'rgba(255, 230, 120, 0.8)');
      radGrad.addColorStop(1, 'rgba(255, 230, 120, 0)');
      sCtx.fillStyle = radGrad;
      sCtx.beginPath();
      sCtx.arc(x, y, r * 1.6, 0, Math.PI * 2);
      sCtx.fill();
      drawStar(x, y, 5, r, r * 0.45, '#ffe570');
    });

    // Small background starfield
    sCtx.fillStyle = '#ffffff';
    for (let i = 0; i < 180; i++) {
      const sx = Math.random() * 512;
      const sy = Math.random() * 512;
      const sr = 0.8 + Math.random() * 2.0;
      sCtx.beginPath();
      sCtx.arc(sx, sy, sr, 0, Math.PI * 2);
      sCtx.fill();
    }
    const starryTex = new THREE.CanvasTexture(starCanvas);

    // 2. Procedural Gold Sun Halo Texture
    const haloCanvas = document.createElement('canvas');
    haloCanvas.width = 512;
    haloCanvas.height = 512;
    const hCtx = haloCanvas.getContext('2d');
    hCtx.clearRect(0, 0, 512, 512);

    // Radiant sun rays
    hCtx.strokeStyle = '#ffd700';
    hCtx.lineWidth = 4;
    for (let i = 0; i < 32; i++) {
      const angle = (i / 32) * Math.PI * 2;
      const len = (i % 2 === 0) ? 240 : 205;
      hCtx.beginPath();
      hCtx.moveTo(256 + Math.cos(angle) * 150, 256 + Math.sin(angle) * 150);
      hCtx.lineTo(256 + Math.cos(angle) * len, 256 + Math.sin(angle) * len);
      hCtx.stroke();
    }
    // Outer concentric ring
    hCtx.lineWidth = 6;
    hCtx.beginPath();
    hCtx.arc(256, 256, 175, 0, Math.PI * 2);
    hCtx.stroke();
    const haloTex = new THREE.CanvasTexture(haloCanvas);

    return {
      skin: new THREE.MeshStandardMaterial({
        color: 0xf2c49b, // Warm heroic skin
        roughness: 0.55,
        metalness: 0.08
      }),
      hairWhite: new THREE.MeshStandardMaterial({
        color: 0xeeeeff,
        roughness: 0.7,
        metalness: 0.15
      }),
      robeGold: new THREE.MeshStandardMaterial({
        color: 0xdeb030,
        roughness: 0.42,
        metalness: 0.45,
        emissive: 0x423005,
        emissiveIntensity: 0.2
      }),
      robeWhite: new THREE.MeshStandardMaterial({
        color: 0xf5f5fa,
        roughness: 0.65,
        metalness: 0.1
      }),
      robeStarryBlue: new THREE.MeshStandardMaterial({
        map: starryTex,
        color: 0x1a2e72,
        roughness: 0.4,
        metalness: 0.25,
        emissive: 0x081236,
        emissiveIntensity: 0.4
      }),
      goldCrown: new THREE.MeshStandardMaterial({
        color: 0xffd700,
        roughness: 0.22,
        metalness: 0.88,
        emissive: 0x554400,
        emissiveIntensity: 0.35
      }),
      sapphire: new THREE.MeshStandardMaterial({
        color: 0x0088ff,
        emissive: 0x0055ff,
        emissiveIntensity: 0.8,
        roughness: 0.15,
        metalness: 0.6
      }),
      galaxyCore: new THREE.MeshBasicMaterial({
        color: 0x7b44ff
      }),
      galaxyStars: new THREE.MeshBasicMaterial({
        color: 0x00d4ff
      }),
      haloGold: new THREE.MeshBasicMaterial({
        map: haloTex,
        transparent: true,
        opacity: 0.92,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      }),
      cosmicBeam: new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    };
  }

  buildModel() {
    const m = this.materials;
    const j = this.joints;

    // Root Body Group
    const bodyGroup = new THREE.Group();
    bodyGroup.position.set(0, 0, 0);
    this.root.add(bodyGroup);
    j.body = bodyGroup;

    // 1. Pelvis & Starry Blue Lower Robes
    const pelvis = new THREE.Group();
    pelvis.position.set(0, 1.45, 0);
    bodyGroup.add(pelvis);
    j.pelvis = pelvis;

    // Deep midnight-blue starry gown
    const skirtGeo = new THREE.CylinderGeometry(0.55, 1.05, 1.5, 20, 6, true);
    const skirt = new THREE.Mesh(skirtGeo, m.robeStarryBlue);
    skirt.position.set(0, -0.68, 0);
    skirt.castShadow = true;
    pelvis.add(skirt);
    j.skirt = skirt;

    // Cascading imperial saffron-gold mantle over lower robe
    const mantleGeo = new THREE.CylinderGeometry(0.58, 1.02, 1.25, 16, 4, true, 0, Math.PI * 1.5);
    const mantle = new THREE.Mesh(mantleGeo, m.robeGold);
    mantle.position.set(0, -0.55, 0);
    mantle.rotation.y = -Math.PI / 4;
    mantle.castShadow = true;
    pelvis.add(mantle);
    j.mantle = mantle;

    // Golden waist belt with star emblem
    const beltGeo = new THREE.CylinderGeometry(0.56, 0.58, 0.18, 16);
    const belt = new THREE.Mesh(beltGeo, m.goldCrown);
    belt.position.set(0, 0.02, 0);
    pelvis.add(belt);

    const buckleGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.05, 8);
    const buckle = new THREE.Mesh(buckleGeo, m.sapphire);
    buckle.rotation.x = Math.PI / 2;
    buckle.position.set(0, 0.02, 0.57);
    pelvis.add(buckle);

    // 2. Torso (Sculpted heroic muscular torso, bare right chest & shoulder draped with gold/white sash)
    const spine = new THREE.Group();
    spine.position.set(0, 0.25, 0);
    pelvis.add(spine);
    j.spine = spine;

    // Chest mesh
    const chestGeo = new THREE.BoxGeometry(0.9, 0.95, 0.52);
    const chest = new THREE.Mesh(chestGeo, m.skin);
    chest.position.set(0, 0.5, 0);
    chest.castShadow = true;
    spine.add(chest);

    // Pectorals
    const pecGeo = new THREE.BoxGeometry(0.38, 0.32, 0.18);
    const rightPec = new THREE.Mesh(pecGeo, m.skin);
    rightPec.position.set(0.2, 0.65, 0.24);
    spine.add(rightPec);

    // Left pectoral covered by white & golden sash drape
    const sashGeo = new THREE.BoxGeometry(0.42, 0.92, 0.26);
    const sash = new THREE.Mesh(sashGeo, m.robeWhite);
    sash.position.set(-0.22, 0.48, 0.15);
    sash.rotation.z = -0.15;
    spine.add(sash);

    // Saffron golden imperial cape draping from left shoulder around back
    const capeGeo = new THREE.PlaneGeometry(1.4, 2.2, 6, 8);
    const cape = new THREE.Mesh(capeGeo, m.robeGold);
    cape.position.set(-0.15, 0.35, -0.32);
    cape.rotation.y = Math.PI;
    cape.rotation.x = 0.08;
    spine.add(cape);
    j.cape = cape;

    // 3. Neck & Head
    const neck = new THREE.Group();
    neck.position.set(0, 1.05, 0);
    spine.add(neck);

    const head = new THREE.Group();
    head.position.set(0, 0.25, 0);
    neck.add(head);
    j.head = head;

    // Face / Head
    const faceGeo = new THREE.BoxGeometry(0.42, 0.48, 0.45);
    const face = new THREE.Mesh(faceGeo, m.skin);
    head.add(face);

    // Calm, divine eyes
    const eyeGeo = new THREE.SphereGeometry(0.045, 8, 8);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x3388ff });
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.11, 0.05, 0.23);
    head.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.11, 0.05, 0.23);
    head.add(rightEye);

    // Flowing Layered White Beard (Cascading down the chest)
    const beardGroup = new THREE.Group();
    beardGroup.position.set(0, -0.12, 0.18);
    head.add(beardGroup);
    j.beard = beardGroup;

    // Upper beard mustache & chin
    const mustacheGeo = new THREE.BoxGeometry(0.38, 0.12, 0.14);
    const mustache = new THREE.Mesh(mustacheGeo, m.hairWhite);
    mustache.position.set(0, 0.02, 0.08);
    beardGroup.add(mustache);

    // Cascading beard locks
    for (let b = 0; b < 5; b++) {
      const bLen = 0.75 + Math.random() * 0.35;
      const bCone = new THREE.ConeGeometry(0.08, bLen, 6);
      const bMesh = new THREE.Mesh(bCone, m.hairWhite);
      const bOffset = ((b - 2) / 3) * 0.22;
      bMesh.position.set(bOffset, -bLen / 2, 0.05 + Math.abs(bOffset) * 0.05);
      bMesh.rotation.x = 0.15;
      beardGroup.add(bMesh);
    }

    // Long Silver-White Hair (Layered locks flowing past shoulders)
    const hairGroup = new THREE.Group();
    hairGroup.position.set(0, 0.12, -0.05);
    head.add(hairGroup);
    j.hair = hairGroup;

    for (let h = 0; h < 9; h++) {
      const hLen = 1.3 + Math.random() * 0.4;
      const strandGeo = new THREE.ConeGeometry(0.1, hLen, 5);
      const strand = new THREE.Mesh(strandGeo, m.hairWhite);
      const hAngle = ((h - 4) / 4.5) * 1.1;
      strand.position.set(Math.sin(hAngle) * 0.32, -hLen / 2 + 0.1, -0.22 + Math.cos(hAngle) * 0.08);
      strand.rotation.x = 0.22;
      strand.rotation.z = -hAngle * 0.4;
      hairGroup.add(strand);
    }

    // 4. Golden Celestial Crown (7-Point Sunburst with Center Sapphire)
    const crownGroup = new THREE.Group();
    crownGroup.position.set(0, 0.28, 0);
    head.add(crownGroup);
    j.crown = crownGroup;

    // Crown base ring
    const crownBaseGeo = new THREE.CylinderGeometry(0.26, 0.27, 0.12, 16);
    const crownBase = new THREE.Mesh(crownBaseGeo, m.goldCrown);
    crownGroup.add(crownBase);

    // 7 Golden crown spikes
    for (let p = 0; p < 7; p++) {
      const pAngle = ((p - 3) / 3.5) * (Math.PI * 0.55);
      const pHeight = 0.28 - Math.abs(p - 3) * 0.035;
      const spikeGeo = new THREE.ConeGeometry(0.045, pHeight, 4);
      const spike = new THREE.Mesh(spikeGeo, m.goldCrown);
      spike.position.set(Math.sin(pAngle) * 0.26, 0.12 + pHeight / 2, Math.cos(pAngle) * 0.26);
      spike.rotation.y = pAngle;
      crownGroup.add(spike);
    }

    // Embedded Crown Sapphire Gem
    const crownGemGeo = new THREE.DodecahedronGeometry(0.065);
    const crownGem = new THREE.Mesh(crownGemGeo, m.sapphire);
    crownGem.position.set(0, 0.12, 0.27);
    crownGroup.add(crownGem);

    // 5. Arms & Golden/Blue Accessories
    // Right Arm (Bare muscular right arm holding staff)
    const rightShoulder = new THREE.Group();
    rightShoulder.position.set(0.58, 0.85, 0);
    spine.add(rightShoulder);
    j.rightShoulder = rightShoulder;

    const deltoidGeo = new THREE.SphereGeometry(0.18, 8, 8);
    const rightDelt = new THREE.Mesh(deltoidGeo, m.skin);
    rightShoulder.add(rightDelt);

    const bicepGeo = new THREE.CylinderGeometry(0.13, 0.115, 0.5, 8);
    const rightBicep = new THREE.Mesh(bicepGeo, m.skin);
    rightBicep.position.set(0, -0.32, 0);
    rightShoulder.add(rightBicep);

    const rightForearm = new THREE.Group();
    rightForearm.position.set(0, -0.58, 0);
    rightShoulder.add(rightForearm);
    j.rightForearm = rightForearm;

    const forearmGeo = new THREE.CylinderGeometry(0.12, 0.105, 0.55, 8);
    const rightForearmMesh = new THREE.Mesh(forearmGeo, m.skin);
    rightForearmMesh.position.set(0, -0.28, 0);
    rightForearm.add(rightForearmMesh);

    // Ornate Golden & Sapphire Bracer
    const bracerGeo = new THREE.CylinderGeometry(0.135, 0.12, 0.24, 12);
    const rightBracer = new THREE.Mesh(bracerGeo, m.goldCrown);
    rightBracer.position.set(0, -0.28, 0);
    rightForearm.add(rightBracer);

    const bracerGem = new THREE.Mesh(new THREE.DodecahedronGeometry(0.045), m.sapphire);
    bracerGem.position.set(0, -0.28, 0.135);
    rightForearm.add(bracerGem);

    // Right Fist (Posed grasping staff)
    const fistGeo = new THREE.BoxGeometry(0.15, 0.16, 0.15);
    const rightFist = new THREE.Mesh(fistGeo, m.skin);
    rightFist.position.set(0, -0.6, 0);
    rightForearm.add(rightFist);
    j.rightFist = rightFist;

    // Left Arm (Draped with white tunic & gold trim)
    const leftShoulder = new THREE.Group();
    leftShoulder.position.set(-0.58, 0.85, 0);
    spine.add(leftShoulder);
    j.leftShoulder = leftShoulder;

    const leftDelt = new THREE.Mesh(deltoidGeo, m.robeWhite);
    leftShoulder.add(leftDelt);

    const leftBicep = new THREE.Mesh(bicepGeo, m.robeWhite);
    leftBicep.position.set(0, -0.32, 0);
    leftShoulder.add(leftBicep);

    const leftForearm = new THREE.Group();
    leftForearm.position.set(0, -0.58, 0);
    leftShoulder.add(leftForearm);
    j.leftForearm = leftForearm;

    const leftForearmMesh = new THREE.Mesh(forearmGeo, m.skin);
    leftForearmMesh.position.set(0, -0.28, 0);
    leftForearm.add(leftForearmMesh);

    const leftBracer = new THREE.Mesh(bracerGeo, m.goldCrown);
    leftBracer.position.set(0, -0.28, 0);
    leftForearm.add(leftBracer);

    const leftFist = new THREE.Mesh(fistGeo, m.skin);
    leftFist.position.set(0, -0.6, 0);
    leftForearm.add(leftFist);
  }

  createCelestialStaff() {
    // Ornate Tall Golden Staff topped by Sun-Spiral enclosing a 3D Galaxy Sphere
    const staffGroup = new THREE.Group();
    staffGroup.position.set(0.68, 1.35, 0.28);
    this.root.add(staffGroup);
    this.joints.staff = staffGroup;

    // Staff Shaft (3.2m tall burnished gold shaft)
    const shaftGeo = new THREE.CylinderGeometry(0.045, 0.04, 3.2, 12);
    const shaft = new THREE.Mesh(shaftGeo, this.materials.goldCrown);
    staffGroup.add(shaft);

    // Decorative golden rings along shaft
    [-0.8, -0.2, 0.4, 0.9].forEach((yPos) => {
      const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.02, 6, 12), this.materials.goldCrown);
      ringMesh.position.set(0, yPos, 0);
      ringMesh.rotation.x = Math.PI / 2;
      staffGroup.add(ringMesh);
    });

    // Staff Head: Ornate Sun-Wheel Enclosing Galaxy
    const staffHead = new THREE.Group();
    staffHead.position.set(0, 1.6, 0);
    staffGroup.add(staffHead);
    this.joints.staffHead = staffHead;

    // Outer Solar Ring
    const sunRingGeo = new THREE.TorusGeometry(0.38, 0.04, 8, 24);
    const sunRing = new THREE.Mesh(sunRingGeo, this.materials.goldCrown);
    staffHead.add(sunRing);

    // 8 Solar Crest Rays around head
    for (let r = 0; r < 8; r++) {
      const rAngle = (r / 8) * Math.PI * 2;
      const rayGeo = new THREE.ConeGeometry(0.045, 0.22, 4);
      const ray = new THREE.Mesh(rayGeo, this.materials.goldCrown);
      ray.position.set(Math.cos(rAngle) * 0.45, Math.sin(rAngle) * 0.45, 0);
      ray.rotation.z = rAngle - Math.PI / 2;
      staffHead.add(ray);
    }

    // TRUE 3D ROTATING GALAXY SPHERE
    const galaxyGroup = new THREE.Group();
    staffHead.add(galaxyGroup);
    this.joints.galaxy = galaxyGroup;

    // Glowing Galactic Core
    const coreGeo = new THREE.SphereGeometry(0.12, 12, 12);
    const coreMesh = new THREE.Mesh(coreGeo, this.materials.galaxyCore);
    galaxyGroup.add(coreMesh);

    // Spiraling Galaxy Nebula Cloud & Star Disc
    const galaxyParticleCount = 90;
    const gGeo = new THREE.BufferGeometry();
    const gPositions = new Float32Array(galaxyParticleCount * 3);
    const gColors = new Float32Array(galaxyParticleCount * 3);

    for (let i = 0; i < galaxyParticleCount; i++) {
      // 2-armed logarithmic spiral
      const arm = i % 2;
      const dist = 0.08 + Math.random() * 0.24;
      const angle = dist * 8.0 + arm * Math.PI;

      gPositions[i * 3 + 0] = Math.cos(angle) * dist + (Math.random() - 0.5) * 0.04;
      gPositions[i * 3 + 1] = (Math.random() - 0.5) * 0.06;
      gPositions[i * 3 + 2] = Math.sin(angle) * dist + (Math.random() - 0.5) * 0.04;

      // Color from violet core to cyan outer stars
      gColors[i * 3 + 0] = 0.3 + (1 - dist / 0.32) * 0.7; // R
      gColors[i * 3 + 1] = 0.7 + (dist / 0.32) * 0.3;     // G
      gColors[i * 3 + 2] = 1.0;                           // B
    }
    gGeo.setAttribute('position', new THREE.BufferAttribute(gPositions, 3));
    gGeo.setAttribute('color', new THREE.BufferAttribute(gColors, 3));

    const gMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });
    const galaxyPoints = new THREE.Points(gGeo, gMat);
    galaxyGroup.add(galaxyPoints);

    // Pulsing staff light
    const staffLight = new THREE.PointLight(0x00c8ff, 3.0, 10);
    staffLight.position.set(0, 0, 0);
    staffHead.add(staffLight);
    this.staffLight = staffLight;
  }

  createGoldenHalo() {
    // Golden Halo & Blue Cosmic Rays (Floating behind head)
    const haloGroup = new THREE.Group();
    haloGroup.position.set(0, 2.7, -0.32);
    this.root.add(haloGroup);
    this.joints.halo = haloGroup;

    // Radiant Sun-Disc Halo
    const haloMesh = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.5, 36), this.materials.haloGold);
    haloGroup.add(haloMesh);
    this.joints.haloMesh = haloMesh;

    // Concentric Inner Celestial Ring
    const innerHalo = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.82, 28), this.materials.haloGold);
    innerHalo.position.set(0, 0, 0.02);
    haloGroup.add(innerHalo);
    this.joints.innerHalo = innerHalo;

    // Celestial Warm Ambient Light
    const haloLight = new THREE.PointLight(0xffea88, 2.8, 9);
    haloLight.position.set(0, 0, 0.25);
    haloGroup.add(haloLight);
  }

  createCosmicParticles() {
    // Orbiting Blue Cosmic Stardust Particles
    const pCount = 50;
    const pGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(pCount * 3);

    for (let i = 0; i < pCount; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 3.2;
      positions[i * 3 + 1] = Math.random() * 3.6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.2;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const pMat = new THREE.PointsMaterial({
      color: 0x55ccff,
      size: 0.12,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });

    this.cosmicParticles = new THREE.Points(pGeo, pMat);
    this.root.add(this.cosmicParticles);
  }

  update(delta) {
    this.animTime += delta;
    const t = this.animTime;

    // 1. Divine Hover / Levitation Float
    const hoverY = Math.sin(t * 1.4) * 0.1;
    if (this.joints.body) {
      this.joints.body.position.y = hoverY;
    }

    // 2. Chest Breathing
    if (this.joints.spine) {
      this.joints.spine.rotation.x = Math.sin(t * 1.1) * 0.035;
    }

    // 3. Flowing Beard & Hair dynamic cosmic breeze
    if (this.joints.beard) {
      this.joints.beard.rotation.x = 0.15 + Math.sin(t * 2.0) * 0.08;
      this.joints.beard.rotation.z = Math.cos(t * 1.6) * 0.05;
    }
    if (this.joints.hair) {
      this.joints.hair.rotation.x = 0.22 + Math.sin(t * 1.8) * 0.06;
      this.joints.hair.rotation.z = Math.cos(t * 2.2) * 0.05;
    }

    // 4. Robe Mantle Drift
    if (this.joints.cape) {
      this.joints.cape.rotation.x = 0.08 + Math.sin(t * 1.9) * 0.07;
    }

    // 5. Staff Levitation & Sway
    if (this.joints.staff) {
      this.joints.staff.position.y = 1.35 + hoverY * 0.7;
      this.joints.staff.rotation.z = Math.sin(t * 1.3) * 0.04;
    }

    // 6. TRUE 3D SPINNING GALAXY SPHERE
    if (this.joints.galaxy) {
      this.joints.galaxy.rotation.y += delta * 1.8;
      this.joints.galaxy.rotation.x = Math.sin(t * 0.8) * 0.25;
    }

    // Pulsating Staff Light
    if (this.staffLight) {
      this.staffLight.intensity = 2.4 + Math.sin(t * 4.0) * 0.8;
    }

    // 7. Halo Golden Sun Rotation
    if (this.joints.haloMesh) {
      this.joints.haloMesh.rotation.z += delta * 0.35;
    }
    if (this.joints.innerHalo) {
      this.joints.innerHalo.rotation.z -= delta * 0.55;
    }
    if (this.joints.halo) {
      this.joints.halo.position.y = 2.7 + hoverY * 0.8;
    }

    // 8. Cosmic Stardust Drift
    if (this.cosmicParticles) {
      const pos = this.cosmicParticles.geometry.attributes.position.array;
      for (let i = 0; i < pos.length / 3; i++) {
        pos[i * 3 + 1] += delta * 0.35;
        if (pos[i * 3 + 1] > 3.8) {
          pos[i * 3 + 1] = 0.1;
        }
      }
      this.cosmicParticles.geometry.attributes.position.needsUpdate = true;
      this.cosmicParticles.rotation.y += delta * 0.12;
    }
  }

  dispose() {
    this.root.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }
}
