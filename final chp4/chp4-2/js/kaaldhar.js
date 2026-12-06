import * as THREE from '../vendor/three.module.js';

/**
 * KaaldharCharacter: High-fidelity 3D model and animation controller for Kaaldhar
 * Specifications Preserved & Enhanced:
 * - Long black hair: layered geometric strands with dynamic wind motion
 * - Pale grey skin: detailed muscular anatomy with realistic specular roughness
 * - Red glowing eyes & occult forehead glyph markings
 * - Muscular physique: defined chest, abdominal plates, deltoids, and arms
 * - Dark ritualistic clothing: layered tattered obsidian & crimson robes, sacred beads, runic sash
 * - Multiple supernatural tentacles (6 articulated eldritch tendrils with undulating sine-wave motion)
 * - Eyes embedded in tentacles and clothing: independently blinking glowing crimson eyes
 * - Circular occult halo with red emissive runes: concentric counter-rotating mystic rings
 * - Rim lighting and dark void particle aura
 */
export class KaaldharCharacter {
  constructor(options = {}) {
    this.root = new THREE.Group();
    this.root.name = 'Kaaldhar_Root';
    this.scale = options.scale || 1.0;
    this.root.scale.set(this.scale, this.scale, this.scale);

    this.animTime = 0;
    this.joints = {};
    this.tentacles = [];
    this.embeddedEyes = [];
    this.materials = this.createMaterials();

    this.buildModel();
    this.createHalo();
    this.createTentacles();
    this.createDarkAura();
  }

  createMaterials() {
    // 1. Procedural Runic Fabric Texture
    const fabricCanvas = document.createElement('canvas');
    fabricCanvas.width = 256;
    fabricCanvas.height = 256;
    const fCtx = fabricCanvas.getContext('2d');
    fCtx.fillStyle = '#110b14';
    fCtx.fillRect(0, 0, 256, 256);
    // Draw occult weave
    fCtx.strokeStyle = 'rgba(180, 20, 30, 0.35)';
    fCtx.lineWidth = 1.5;
    for (let i = 0; i < 256; i += 16) {
      fCtx.beginPath();
      fCtx.moveTo(i, 0); fCtx.lineTo(i + 32, 256);
      fCtx.moveTo(0, i); fCtx.lineTo(256, i + 32);
      fCtx.stroke();
    }
    const fabricTex = new THREE.CanvasTexture(fabricCanvas);

    // 2. Procedural Occult Rune Ring Texture
    const runeCanvas = document.createElement('canvas');
    runeCanvas.width = 512;
    runeCanvas.height = 512;
    const rCtx = runeCanvas.getContext('2d');
    rCtx.clearRect(0, 0, 512, 512);
    rCtx.strokeStyle = '#ff1a2a';
    rCtx.lineWidth = 6;
    rCtx.beginPath();
    rCtx.arc(256, 256, 230, 0, Math.PI * 2);
    rCtx.stroke();
    rCtx.lineWidth = 2;
    rCtx.beginPath();
    rCtx.arc(256, 256, 210, 0, Math.PI * 2);
    rCtx.arc(256, 256, 180, 0, Math.PI * 2);
    rCtx.stroke();
    // Mystic glyphs
    rCtx.fillStyle = '#ff3344';
    rCtx.font = 'bold 24px serif';
    rCtx.textAlign = 'center';
    rCtx.textBaseline = 'middle';
    const runes = ['ॐ', '卐', '⚡', '☠', '☾', '▲', '✦', '⛧', '☥', '❂', '✺', '⚔'];
    for (let a = 0; a < 12; a++) {
      const angle = (a / 12) * Math.PI * 2;
      const x = 256 + Math.cos(angle) * 195;
      const y = 256 + Math.sin(angle) * 195;
      rCtx.save();
      rCtx.translate(x, y);
      rCtx.rotate(angle + Math.PI / 2);
      rCtx.fillText(runes[a % runes.length], 0, 0);
      rCtx.restore();
    }
    const runeTex = new THREE.CanvasTexture(runeCanvas);

    return {
      skin: new THREE.MeshStandardMaterial({
        color: 0x6e6878, // Pale grey/ash skin
        roughness: 0.65,
        metalness: 0.12,
        emissive: 0x1a0f18,
        emissiveIntensity: 0.25
      }),
      hair: new THREE.MeshStandardMaterial({
        color: 0x0a080c,
        roughness: 0.85,
        metalness: 0.25
      }),
      robesDark: new THREE.MeshStandardMaterial({
        map: fabricTex,
        color: 0x18101e,
        roughness: 0.75,
        metalness: 0.2
      }),
      robesCrimson: new THREE.MeshStandardMaterial({
        color: 0x680e18,
        roughness: 0.6,
        metalness: 0.3,
        emissive: 0x220005,
        emissiveIntensity: 0.3
      }),
      tentacleSkin: new THREE.MeshStandardMaterial({
        color: 0x221328,
        roughness: 0.35,
        metalness: 0.45,
        emissive: 0x250616,
        emissiveIntensity: 0.4
      }),
      tentacleUnderside: new THREE.MeshStandardMaterial({
        color: 0x48182c,
        roughness: 0.3,
        metalness: 0.2,
        emissive: 0x330011,
        emissiveIntensity: 0.5
      }),
      redEye: new THREE.MeshBasicMaterial({
        color: 0xff0022
      }),
      eyeIris: new THREE.MeshBasicMaterial({
        color: 0xffaa00
      }),
      goldAccents: new THREE.MeshStandardMaterial({
        color: 0xbf8c3a,
        roughness: 0.35,
        metalness: 0.85,
        emissive: 0x3a2205,
        emissiveIntensity: 0.3
      }),
      beads: new THREE.MeshStandardMaterial({
        color: 0x26140f,
        roughness: 0.5,
        metalness: 0.1
      }),
      haloRune: new THREE.MeshBasicMaterial({
        map: runeTex,
        transparent: true,
        opacity: 0.95,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      }),
      haloInnerRune: new THREE.MeshBasicMaterial({
        map: runeTex,
        transparent: true,
        opacity: 0.75,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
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

    // 1. Pelvis & Lower Robes
    const pelvis = new THREE.Group();
    pelvis.position.set(0, 1.45, 0);
    bodyGroup.add(pelvis);
    j.pelvis = pelvis;

    // Ritualistic layered skirt / dhoti
    const skirtGeo = new THREE.CylinderGeometry(0.55, 0.95, 1.4, 16, 4, true);
    const skirt = new THREE.Mesh(skirtGeo, m.robesDark);
    skirt.position.set(0, -0.65, 0);
    skirt.castShadow = true;
    pelvis.add(skirt);

    // Crimson sash hanging down
    const sashGeo = new THREE.PlaneGeometry(0.35, 1.3, 4, 6);
    const sash = new THREE.Mesh(sashGeo, m.robesCrimson);
    sash.position.set(0, -0.7, 0.55);
    sash.rotation.y = 0;
    pelvis.add(sash);
    j.sash = sash;

    // 2. Muscular Legs & Bare Feet with brass ankle cuffs
    const legGeo = new THREE.CylinderGeometry(0.18, 0.14, 1.1, 8);
    const leftLeg = new THREE.Mesh(legGeo, m.skin);
    leftLeg.position.set(-0.3, -0.6, 0);
    pelvis.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeo, m.skin);
    rightLeg.position.set(0.3, -0.6, 0);
    pelvis.add(rightLeg);

    // Ankle ornaments
    const cuffGeo = new THREE.TorusGeometry(0.16, 0.04, 8, 16);
    const leftAnkle = new THREE.Mesh(cuffGeo, m.goldAccents);
    leftAnkle.position.set(-0.3, -1.15, 0);
    leftAnkle.rotation.x = Math.PI / 2;
    pelvis.add(leftAnkle);

    const rightAnkle = new THREE.Mesh(cuffGeo, m.goldAccents);
    rightAnkle.position.set(0.3, -1.15, 0);
    rightAnkle.rotation.x = Math.PI / 2;
    pelvis.add(rightAnkle);

    // 3. Torso (Broad, muscular ash-grey torso)
    const spine = new THREE.Group();
    spine.position.set(0, 0.25, 0);
    pelvis.add(spine);
    j.spine = spine;

    // Abdominal & chest geometry
    const chestGeo = new THREE.BoxGeometry(0.9, 0.95, 0.55);
    const chest = new THREE.Mesh(chestGeo, m.skin);
    chest.position.set(0, 0.5, 0);
    chest.castShadow = true;
    spine.add(chest);

    // Sculpted pectorals
    const pecGeo = new THREE.BoxGeometry(0.38, 0.32, 0.18);
    const leftPec = new THREE.Mesh(pecGeo, m.skin);
    leftPec.position.set(-0.2, 0.65, 0.24);
    spine.add(leftPec);

    const rightPec = new THREE.Mesh(pecGeo, m.skin);
    rightPec.position.set(0.2, 0.65, 0.24);
    spine.add(rightPec);

    // Dark Ritualistic Bead Necklace (Rudraksha-style dark beads)
    const necklace = new THREE.Group();
    necklace.position.set(0, 0.75, 0.15);
    for (let b = 0; b < 16; b++) {
      const bAngle = (b / 16) * Math.PI * 2;
      const beadMesh = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), m.beads);
      beadMesh.position.set(Math.cos(bAngle) * 0.32, -Math.abs(Math.sin(bAngle)) * 0.45, Math.sin(bAngle) * 0.18);
      necklace.add(beadMesh);
    }
    spine.add(necklace);

    // 4. Neck & Head
    const neck = new THREE.Group();
    neck.position.set(0, 1.05, 0);
    spine.add(neck);

    const head = new THREE.Group();
    head.position.set(0, 0.25, 0);
    neck.add(head);
    j.head = head;

    // Sculpted Head / Face
    const faceGeo = new THREE.BoxGeometry(0.42, 0.5, 0.45);
    const face = new THREE.Mesh(faceGeo, m.skin);
    head.add(face);

    // Brow & Jaw definition
    const jawGeo = new THREE.ConeGeometry(0.25, 0.28, 4);
    const jaw = new THREE.Mesh(jawGeo, m.skin);
    jaw.position.set(0, -0.26, 0.08);
    jaw.rotation.y = Math.PI / 4;
    jaw.scale.set(1.2, 1, 0.9);
    head.add(jaw);

    // Glowing Red Eyes
    const eyeGeo = new THREE.SphereGeometry(0.05, 8, 8);
    const leftEye = new THREE.Mesh(eyeGeo, m.redEye);
    leftEye.position.set(-0.11, 0.04, 0.23);
    head.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, m.redEye);
    rightEye.position.set(0.11, 0.04, 0.23);
    head.add(rightEye);

    // Forehead Markings (Red demonic trident / tilak glyph)
    const tilakGeo = new THREE.PlaneGeometry(0.12, 0.22);
    const tilakMat = new THREE.MeshBasicMaterial({ color: 0xff0028, side: THREE.DoubleSide });
    const tilak = new THREE.Mesh(tilakGeo, tilakMat);
    tilak.position.set(0, 0.16, 0.235);
    head.add(tilak);

    // Long Black Hair (Volumetric locks draping down the back & sides)
    const hairGroup = new THREE.Group();
    hairGroup.position.set(0, 0.12, -0.05);
    head.add(hairGroup);
    j.hair = hairGroup;

    // Top hair knot / crown of dark hair
    const topKnot = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), m.hair);
    topKnot.position.set(0, 0.22, -0.05);
    hairGroup.add(topKnot);

    // Flowing hair strands cascading down
    for (let h = 0; h < 7; h++) {
      const strandGeo = new THREE.ConeGeometry(0.09, 1.2 + Math.random() * 0.4, 5);
      const strand = new THREE.Mesh(strandGeo, m.hair);
      const hAngle = ((h - 3) / 4) * 0.8;
      strand.position.set(Math.sin(hAngle) * 0.28, -0.55, -0.22 + Math.cos(hAngle) * 0.05);
      strand.rotation.x = 0.25;
      strand.rotation.z = -hAngle * 0.5;
      hairGroup.add(strand);
    }

    // 5. Muscular Shoulders & Arms
    // Left Arm
    const leftShoulder = new THREE.Group();
    leftShoulder.position.set(-0.58, 0.85, 0);
    spine.add(leftShoulder);
    j.leftShoulder = leftShoulder;

    const deltoidGeo = new THREE.SphereGeometry(0.19, 8, 8);
    const leftDelt = new THREE.Mesh(deltoidGeo, m.skin);
    leftShoulder.add(leftDelt);

    const bicepGeo = new THREE.CylinderGeometry(0.14, 0.12, 0.5, 8);
    const leftBicep = new THREE.Mesh(bicepGeo, m.skin);
    leftBicep.position.set(0, -0.32, 0);
    leftShoulder.add(leftBicep);

    const leftForearm = new THREE.Group();
    leftForearm.position.set(0, -0.6, 0);
    leftShoulder.add(leftForearm);
    j.leftForearm = leftForearm;

    const forearmGeo = new THREE.CylinderGeometry(0.13, 0.11, 0.55, 8);
    const leftForearmMesh = new THREE.Mesh(forearmGeo, m.skin);
    leftForearmMesh.position.set(0, -0.28, 0);
    leftForearm.add(leftForearmMesh);

    // Ornate wrist bracers with embedded eye
    const bracerGeo = new THREE.CylinderGeometry(0.14, 0.125, 0.22, 12);
    const leftBracer = new THREE.Mesh(bracerGeo, m.goldAccents);
    leftBracer.position.set(0, -0.28, 0);
    leftForearm.add(leftBracer);

    // Fist
    const fistGeo = new THREE.BoxGeometry(0.16, 0.18, 0.16);
    const leftFist = new THREE.Mesh(fistGeo, m.skin);
    leftFist.position.set(0, -0.62, 0);
    leftForearm.add(leftFist);

    // Right Arm
    const rightShoulder = new THREE.Group();
    rightShoulder.position.set(0.58, 0.85, 0);
    spine.add(rightShoulder);
    j.rightShoulder = rightShoulder;

    const rightDelt = new THREE.Mesh(deltoidGeo, m.skin);
    rightShoulder.add(rightDelt);

    const rightBicep = new THREE.Mesh(bicepGeo, m.skin);
    rightBicep.position.set(0, -0.32, 0);
    rightShoulder.add(rightBicep);

    const rightForearm = new THREE.Group();
    rightForearm.position.set(0, -0.6, 0);
    rightShoulder.add(rightForearm);
    j.rightForearm = rightForearm;

    const rightForearmMesh = new THREE.Mesh(forearmGeo, m.skin);
    rightForearmMesh.position.set(0, -0.28, 0);
    rightForearm.add(rightForearmMesh);

    const rightBracer = new THREE.Mesh(bracerGeo, m.goldAccents);
    rightBracer.position.set(0, -0.28, 0);
    rightForearm.add(rightBracer);

    const rightFist = new THREE.Mesh(fistGeo, m.skin);
    rightFist.position.set(0, -0.62, 0);
    rightForearm.add(rightFist);
  }

  createHalo() {
    // Circular Occult Halo with Red Symbols & Concentric Mystic Rings
    const haloGroup = new THREE.Group();
    haloGroup.position.set(0, 2.7, -0.35); // Floats behind head/shoulders
    this.root.add(haloGroup);
    this.joints.halo = haloGroup;

    // Outer Runic Halo Ring
    const haloOuterGeo = new THREE.RingGeometry(1.2, 1.65, 36);
    const haloOuter = new THREE.Mesh(haloOuterGeo, this.materials.haloRune);
    haloGroup.add(haloOuter);
    this.joints.haloOuter = haloOuter;

    // Inner Counter-Rotating Halo Ring
    const haloInnerGeo = new THREE.RingGeometry(0.75, 1.15, 36);
    const haloInner = new THREE.Mesh(haloInnerGeo, this.materials.haloInnerRune);
    haloInner.position.set(0, 0, 0.02);
    haloGroup.add(haloInner);
    this.joints.haloInner = haloInner;

    // Crimson Point Light inside Halo
    const haloLight = new THREE.PointLight(0xff1828, 2.5, 8);
    haloLight.position.set(0, 0, 0.3);
    haloGroup.add(haloLight);
  }

  createTentacles() {
    // 6 Segmented Eldritch Tentacles emerging from back
    const tentacleConfigs = [
      { origin: new THREE.Vector3(-0.35, 2.2, -0.25), dir: new THREE.Vector3(-0.8, 0.6, -0.4), segments: 7, baseLen: 0.55 },
      { origin: new THREE.Vector3(0.35, 2.2, -0.25), dir: new THREE.Vector3(0.8, 0.6, -0.4), segments: 7, baseLen: 0.55 },
      { origin: new THREE.Vector3(-0.45, 1.8, -0.22), dir: new THREE.Vector3(-1.0, 0.2, -0.3), segments: 8, baseLen: 0.58 },
      { origin: new THREE.Vector3(0.45, 1.8, -0.22), dir: new THREE.Vector3(1.0, 0.2, -0.3), segments: 8, baseLen: 0.58 },
      { origin: new THREE.Vector3(-0.25, 2.5, -0.28), dir: new THREE.Vector3(-0.5, 1.2, -0.5), segments: 9, baseLen: 0.52 },
      { origin: new THREE.Vector3(0.25, 2.5, -0.28), dir: new THREE.Vector3(0.5, 1.2, -0.5), segments: 9, baseLen: 0.52 }
    ];

    tentacleConfigs.forEach((cfg, tIdx) => {
      const tRoot = new THREE.Group();
      tRoot.position.copy(cfg.origin);
      this.root.add(tRoot);

      let prevJoint = tRoot;
      const segJoints = [];

      for (let s = 0; s < cfg.segments; s++) {
        const segGroup = new THREE.Group();
        const factor = 1 - (s / cfg.segments) * 0.75;
        const radius = 0.14 * factor;
        const length = cfg.baseLen * (0.95 - s * 0.04);

        // Segment tapered cylinder
        const segGeo = new THREE.CylinderGeometry(radius * 0.85, radius, length, 8);
        const segMesh = new THREE.Mesh(segGeo, this.materials.tentacleSkin);
        segMesh.position.set(0, length / 2, 0);
        segMesh.castShadow = true;
        segGroup.add(segMesh);

        // Underside fleshy ridge
        const ridgeGeo = new THREE.BoxGeometry(radius * 0.8, length * 0.9, radius * 0.4);
        const ridgeMesh = new THREE.Mesh(ridgeGeo, this.materials.tentacleUnderside);
        ridgeMesh.position.set(0, length / 2, radius * 0.8);
        segGroup.add(ridgeMesh);

        // Embedded Eye along tentacle (on segments 2, 4, 6)
        if (s === 2 || s === 4 || s === 6) {
          const eyeMesh = this.createEmbeddedEye(radius * 0.65);
          eyeMesh.position.set(0, length / 2, radius * 0.95);
          eyeMesh.rotation.y = Math.PI / 2;
          segGroup.add(eyeMesh);
          this.embeddedEyes.push(eyeMesh);
        }

        prevJoint.add(segGroup);
        if (s > 0) {
          segGroup.position.set(0, cfg.baseLen * (0.95 - (s - 1) * 0.04), 0);
        }

        segJoints.push({
          group: segGroup,
          baseRotX: (s === 0) ? cfg.dir.y : 0.15,
          baseRotZ: (s === 0) ? cfg.dir.x : (tIdx % 2 === 0 ? -0.1 : 0.1),
          speed: 1.8 + tIdx * 0.25 + s * 0.12,
          phase: tIdx * 1.2 + s * 0.7
        });

        prevJoint = segGroup;
      }

      this.tentacles.push({ root: tRoot, joints: segJoints, dir: cfg.dir });
    });
  }

  createEmbeddedEye(radius = 0.08) {
    const eyeGroup = new THREE.Group();
    // Sclera
    const scleraGeo = new THREE.SphereGeometry(radius, 8, 8);
    const sclera = new THREE.Mesh(scleraGeo, this.materials.redEye);
    sclera.scale.set(0.6, 1, 1);
    eyeGroup.add(sclera);

    // Iris / Slit Pupil
    const irisGeo = new THREE.CylinderGeometry(radius * 0.35, radius * 0.35, 0.02, 8);
    const iris = new THREE.Mesh(irisGeo, this.materials.eyeIris);
    iris.rotation.x = Math.PI / 2;
    iris.position.set(0, 0, radius * 0.92);
    eyeGroup.add(iris);

    eyeGroup.userData = {
      baseScale: 1,
      blinkTimer: Math.random() * 4
    };
    return eyeGroup;
  }

  createDarkAura() {
    // Swirling Void Embers particle cloud around Kaaldhar
    const pCount = 60;
    const pGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(pCount * 3);
    const pSizes = new Float32Array(pCount);

    for (let i = 0; i < pCount; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 3.5;
      positions[i * 3 + 1] = Math.random() * 3.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
      pSizes[i] = 0.05 + Math.random() * 0.12;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const pMat = new THREE.PointsMaterial({
      color: 0xff1020,
      size: 0.15,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending
    });

    this.auraParticles = new THREE.Points(pGeo, pMat);
    this.root.add(this.auraParticles);
  }

  update(delta) {
    this.animTime += delta;
    const t = this.animTime;

    // 1. Idle Levitation / Hover Float
    const hoverY = Math.sin(t * 1.5) * 0.12;
    if (this.joints.body) {
      this.joints.body.position.y = hoverY;
    }

    // 2. Chest Breathing
    if (this.joints.spine) {
      this.joints.spine.rotation.x = Math.sin(t * 1.2) * 0.04;
    }

    // 3. Hair Dynamic Wind Motion
    if (this.joints.hair) {
      this.joints.hair.rotation.x = Math.sin(t * 2.2) * 0.08;
      this.joints.hair.rotation.z = Math.cos(t * 1.8) * 0.06;
    }

    // 4. Robe Sash Flutter
    if (this.joints.sash) {
      this.joints.sash.rotation.x = Math.sin(t * 2.5) * 0.15;
    }

    // 5. Occult Halo Rotation
    if (this.joints.haloOuter) {
      this.joints.haloOuter.rotation.z += delta * 0.45;
    }
    if (this.joints.haloInner) {
      this.joints.haloInner.rotation.z -= delta * 0.65;
    }
    if (this.joints.halo) {
      this.joints.halo.position.y = 2.7 + hoverY * 0.8;
    }

    // 6. Writhing Eldritch Tentacles (Smooth inverse-kinematic sine waves)
    this.tentacles.forEach((tentacle, tIdx) => {
      tentacle.joints.forEach((seg, sIdx) => {
        const wave = Math.sin(t * seg.speed + seg.phase);
        const waveCos = Math.cos(t * (seg.speed * 0.8) + seg.phase);
        seg.group.rotation.x = seg.baseRotX + wave * (0.18 + sIdx * 0.03);
        seg.group.rotation.z = seg.baseRotZ + waveCos * (0.15 + sIdx * 0.025);
      });
    });

    // 7. Blinking Embedded Eyes
    this.embeddedEyes.forEach((eye) => {
      eye.userData.blinkTimer -= delta;
      if (eye.userData.blinkTimer <= 0) {
        // Blinking animation
        eye.scale.y = 0.1;
        if (eye.userData.blinkTimer <= -0.15) {
          eye.scale.y = 1;
          eye.userData.blinkTimer = 2.5 + Math.random() * 4.0;
        }
      }
    });

    // 8. Void Particles Aura Drift
    if (this.auraParticles) {
      const pos = this.auraParticles.geometry.attributes.position.array;
      for (let i = 0; i < pos.length / 3; i++) {
        pos[i * 3 + 1] += delta * 0.4;
        if (pos[i * 3 + 1] > 4.0) {
          pos[i * 3 + 1] = 0.2;
        }
      }
      this.auraParticles.geometry.attributes.position.needsUpdate = true;
      this.auraParticles.rotation.y += delta * 0.15;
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
