/**
 * WarriorMeshBuilder: Constructs the detailed 3D Fantasy Warrior character model
 * for The Vayu Astra: Skybound Odyssey.
 * 
 * Features:
 * - Young male fantasy warrior anatomy (1.8m height, realistic proportions)
 * - Layered dark-blue fabric tunic with gold-embroidered trim
 * - Ornate bronze and antique-gold shoulder pauldrons with gold rivets
 * - Weathered leather chest straps, brass buckles, and hip utility pouches
 * - Wide leather belt with ornate circular golden runic medallion
 * - Deep-blue neck wrap / scarf with dynamic multi-jointed fluttering tails
 * - Sculpted face, determined expression, and messy dark layered hair
 * - Forearm vambraces, wrapped leather combat gloves, and bronze-capped boots
 * - Fully articulated joint hierarchy supporting Idle, Walk/Run, Jump/Launch, and Gliding flight poses
 */
class WarriorMeshBuilder {
  constructor() {
    this.materials = this.createMaterials();
  }

  createMaterials() {
    // 1. Procedural textures for rich surface detail
    const leatherCanvas = document.createElement('canvas');
    leatherCanvas.width = 256;
    leatherCanvas.height = 256;
    const lCtx = leatherCanvas.getContext('2d');
    lCtx.fillStyle = '#422a18';
    lCtx.fillRect(0, 0, 256, 256);
    // Subtle leather grain noise
    for (let i = 0; i < 4000; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      lCtx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.06)';
      lCtx.fillRect(x, y, 2, 2);
    }
    // Stitch lines along edges
    lCtx.strokeStyle = '#c8963e';
    lCtx.lineWidth = 2;
    lCtx.setLineDash([4, 4]);
    lCtx.strokeRect(6, 6, 244, 244);
    const leatherTex = new THREE.CanvasTexture(leatherCanvas);
    leatherTex.wrapS = THREE.RepeatWrapping;
    leatherTex.wrapT = THREE.RepeatWrapping;

    const fabricCanvas = document.createElement('canvas');
    fabricCanvas.width = 256;
    fabricCanvas.height = 256;
    const fCtx = fabricCanvas.getContext('2d');
    fCtx.fillStyle = '#182747';
    fCtx.fillRect(0, 0, 256, 256);
    // Weave pattern
    fCtx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    fCtx.lineWidth = 1;
    for (let x = 0; x < 256; x += 4) {
      fCtx.beginPath();
      fCtx.moveTo(x, 0);
      fCtx.lineTo(x, 256);
      fCtx.stroke();
    }
    // Golden rune embroidery accent
    fCtx.strokeStyle = 'rgba(245, 176, 65, 0.6)';
    fCtx.lineWidth = 3;
    fCtx.strokeRect(12, 12, 232, 232);
    const fabricTex = new THREE.CanvasTexture(fabricCanvas);

    return {
      // Skin
      skin: new THREE.MeshLambertMaterial({
        color: 0xdfb48c
      }),
      // Dark messy hair
      hair: new THREE.MeshLambertMaterial({
        color: 0x1c1714
      }),
      // Deep blue layered fabric tunic
      tunicBlue: new THREE.MeshLambertMaterial({
        map: fabricTex,
        color: 0x1a2e5c
      }),
      // Scarf & headwrap
      scarfBlue: new THREE.MeshLambertMaterial({
        color: 0x174092,
        emissive: 0x0a1e4a,
        emissiveIntensity: 0.3
      }),
      // Weathered brown leather
      leather: new THREE.MeshLambertMaterial({
        map: leatherTex,
        color: 0x5a381e
      }),
      // Dark leather (boots, belt)
      darkLeather: new THREE.MeshLambertMaterial({
        color: 0x2e1d13
      }),
      // Ornate antique gold metal
      antiqueGold: new THREE.MeshLambertMaterial({
        color: 0xf5b041,
        emissive: 0x80520c,
        emissiveIntensity: 0.45
      }),
      // Bronze shoulder armor
      bronzeArmor: new THREE.MeshLambertMaterial({
        color: 0x935923
      }),
      // Charcoal trousers
      trousers: new THREE.MeshLambertMaterial({
        color: 0x141824
      }),
      // Cyan gem core
      gemCyan: new THREE.MeshLambertMaterial({
        color: 0x00d2ff,
        emissive: 0x00d2ff,
        emissiveIntensity: 0.9
      })
    };
  }

  buildWarrior() {
    const warriorRoot = new THREE.Group();
    warriorRoot.name = 'Warrior_Character_Visuals';

    const mats = this.materials;

    // --- 1. PELVIS / LOWER TORSO ROOT ---
    const pelvis = new THREE.Group();
    pelvis.position.set(0, 0.95, 0); // Center waist height
    warriorRoot.add(pelvis);

    // Belt dais
    const beltGeo = new THREE.CylinderGeometry(0.33, 0.32, 0.15, 14);
    const belt = new THREE.Mesh(beltGeo, mats.darkLeather);
    pelvis.add(belt);

    // Ornate gold center medallion buckle
    const buckleOuterGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.04, 16);
    buckleOuterGeo.rotateX(Math.PI / 2);
    const buckleMesh = new THREE.Mesh(buckleOuterGeo, mats.antiqueGold);
    buckleMesh.position.set(0, 0, 0.32);
    pelvis.add(buckleMesh);

    const buckleGemGeo = new THREE.OctahedronGeometry(0.04, 0);
    const buckleGem = new THREE.Mesh(buckleGemGeo, mats.gemCyan);
    buckleGem.position.set(0, 0, 0.35);
    pelvis.add(buckleGem);

    // Hip utility pouches & scabbard
    const pouchGeo = new THREE.BoxGeometry(0.1, 0.13, 0.07);
    const pouch = new THREE.Mesh(pouchGeo, mats.leather);
    pouch.position.set(0.32, -0.04, 0.05);
    pouch.rotation.z = -0.15;
    pelvis.add(pouch);

    // Side dagger scabbard
    const scabbardGeo = new THREE.CylinderGeometry(0.03, 0.02, 0.45, 6);
    const scabbard = new THREE.Mesh(scabbardGeo, mats.darkLeather);
    scabbard.position.set(-0.32, -0.12, 0.02);
    scabbard.rotation.z = 0.35;
    scabbard.rotation.x = 0.2;
    pelvis.add(scabbard);

    const daggerHiltGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.12, 6);
    const daggerHilt = new THREE.Mesh(daggerHiltGeo, mats.antiqueGold);
    daggerHilt.position.set(-0.37, 0.12, -0.03);
    daggerHilt.rotation.z = 0.35;
    daggerHilt.rotation.x = 0.2;
    pelvis.add(daggerHilt);

    // Layered tunic skirt flaps (faulds)
    const fauldFrontGeo = new THREE.PlaneGeometry(0.32, 0.36);
    const fauldFront = new THREE.Mesh(fauldFrontGeo, mats.tunicBlue);
    fauldFront.position.set(0, -0.22, 0.3);
    fauldFront.rotation.x = 0.12;
    pelvis.add(fauldFront);

    const fauldBack = fauldFront.clone();
    fauldBack.position.set(0, -0.22, -0.3);
    fauldBack.rotation.x = -0.12;
    fauldBack.rotation.y = Math.PI;
    pelvis.add(fauldBack);

    // --- 2. UPPER TORSO & CHEST ---
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.12, 0);
    pelvis.add(torsoGroup);

    // Chest mesh (tapered athletic chest)
    const chestGeo = new THREE.CylinderGeometry(0.34, 0.29, 0.45, 12);
    const chest = new THREE.Mesh(chestGeo, mats.tunicBlue);
    chest.position.y = 0.22;
    torsoGroup.add(chest);

    // Leather chest harness straps (diagonal X)
    const strapGeo = new THREE.BoxGeometry(0.06, 0.48, 0.03);
    const strap1 = new THREE.Mesh(strapGeo, mats.leather);
    strap1.position.set(0, 0.22, 0.3);
    strap1.rotation.z = 0.45;
    torsoGroup.add(strap1);

    const strap2 = new THREE.Mesh(strapGeo, mats.leather);
    strap2.position.set(0, 0.22, 0.3);
    strap2.rotation.z = -0.45;
    torsoGroup.add(strap2);

    // Bronze chest buckle center
    const harnessBuckleGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.04, 8);
    harnessBuckleGeo.rotateX(Math.PI / 2);
    const harnessBuckle = new THREE.Mesh(harnessBuckleGeo, mats.antiqueGold);
    harnessBuckle.position.set(0, 0.22, 0.32);
    torsoGroup.add(harnessBuckle);

    // --- 3. NECK & FLOWING SCARF ---
    const neckGeo = new THREE.CylinderGeometry(0.12, 0.14, 0.15, 10);
    const neck = new THREE.Mesh(neckGeo, mats.skin);
    neck.position.y = 0.48;
    torsoGroup.add(neck);

    // Layered cowl neck wrap
    const cowlGeo = new THREE.TorusGeometry(0.22, 0.08, 8, 16);
    const cowl = new THREE.Mesh(cowlGeo, mats.scarfBlue);
    cowl.position.set(0, 0.44, 0.02);
    cowl.rotation.x = Math.PI / 2;
    torsoGroup.add(cowl);

    // Dynamic trailing scarf tails (reacts to wind & flight speed)
    const scarfTailGroup = new THREE.Group();
    scarfTailGroup.position.set(0.08, 0.42, -0.2);
    torsoGroup.add(scarfTailGroup);

    const scarfJoints = [];
    let parentJoint = scarfTailGroup;
    for (let i = 0; i < 4; i++) {
      const joint = new THREE.Group();
      joint.position.set(0, -0.14, -0.06);
      parentJoint.add(joint);

      const ribbonGeo = new THREE.BoxGeometry(0.14 - i * 0.02, 0.16, 0.025);
      const ribbonMesh = new THREE.Mesh(ribbonGeo, mats.scarfBlue);
      ribbonMesh.position.y = -0.08;
      joint.add(ribbonMesh);

      joint.part1 = joint;
      joint.part2 = joint;
      scarfJoints.push(joint);
      parentJoint = joint;
    }

    // --- 4. HEAD, FACE & MESSY HAIR ---
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.6, 0);
    torsoGroup.add(headGroup);

    // Sculpted head base
    const headGeo = new THREE.SphereGeometry(0.2, 16, 14);
    headGeo.scale(0.9, 1.15, 1.0);
    const headMesh = new THREE.Mesh(headGeo, mats.skin);
    headGroup.add(headMesh);

    // Nose
    const noseGeo = new THREE.ConeGeometry(0.035, 0.08, 4);
    noseGeo.rotateX(Math.PI / 2);
    const nose = new THREE.Mesh(noseGeo, mats.skin);
    nose.position.set(0, 0.02, 0.2);
    headGroup.add(nose);

    // Blue Headband with golden crest
    const headbandGeo = new THREE.TorusGeometry(0.21, 0.028, 6, 16);
    const headband = new THREE.Mesh(headbandGeo, mats.scarfBlue);
    headband.position.set(0, 0.08, 0);
    headband.rotation.x = Math.PI / 2;
    headGroup.add(headband);

    const crestGeo = new THREE.OctahedronGeometry(0.035, 0);
    const crest = new THREE.Mesh(crestGeo, mats.antiqueGold);
    crest.position.set(0, 0.08, 0.22);
    crest.rotation.z = Math.PI / 4;
    headGroup.add(crest);

    // Sculpted Dark Messy Hair: Multi-layered locks & fringe
    const hairGroup = new THREE.Group();
    hairGroup.position.set(0, 0.1, 0);
    headGroup.add(hairGroup);

    // Top volume
    const hairTopGeo = new THREE.SphereGeometry(0.21, 10, 8);
    hairTopGeo.scale(1.0, 0.8, 1.15);
    const hairTop = new THREE.Mesh(hairTopGeo, mats.hair);
    hairTop.position.set(0, 0.08, -0.04);
    hairGroup.add(hairTop);

    // Individual messy spiky hair clumps
    const clumpGeo = new THREE.ConeGeometry(0.05, 0.18, 5);
    clumpGeo.rotateX(-Math.PI / 3);

    const hairPositions = [
      { pos: [0, 0.12, 0.18], rot: [0.3, 0, 0] },     // Center fringe
      { pos: [-0.08, 0.11, 0.17], rot: [0.2, -0.4, 0] }, // Left lock
      { pos: [0.08, 0.11, 0.17], rot: [0.2, 0.4, 0] },  // Right lock
      { pos: [-0.16, 0.06, 0.1], rot: [0.1, -0.8, -0.2] }, // Left temple
      { pos: [0.16, 0.06, 0.1], rot: [0.1, 0.8, 0.2] },   // Right temple
      { pos: [-0.12, 0.18, 0], rot: [0.6, -0.3, 0] },   // Top messy spikes
      { pos: [0.12, 0.18, 0], rot: [0.6, 0.3, 0] },
      { pos: [0, 0.2, -0.08], rot: [0.8, 0, 0] },
      { pos: [0, 0.02, -0.2], rot: [-0.6, 0, 0] }      // Nape hair
    ];

    hairPositions.forEach(cfg => {
      const lock = new THREE.Mesh(clumpGeo, mats.hair);
      lock.position.set(...cfg.pos);
      lock.rotation.set(...cfg.rot);
      hairGroup.add(lock);
    });

    // --- 5. SHOULDERS & ARMS (Left & Right) ---
    // Helper to build ornate pauldrons
    const buildPauldron = (isLeft) => {
      const pauldron = new THREE.Group();
      // Outer bronze curved shell
      const shellGeo = new THREE.SphereGeometry(0.16, 8, 8, 0, Math.PI);
      const shell = new THREE.Mesh(shellGeo, mats.bronzeArmor);
      shell.rotation.x = -Math.PI / 2;
      shell.rotation.z = isLeft ? -0.3 : 0.3;
      shell.scale.set(1.1, 0.9, 0.8);
      pauldron.add(shell);

      // Gold rim trim
      const rimGeo = new THREE.TorusGeometry(0.16, 0.025, 6, 12, Math.PI);
      const rim = new THREE.Mesh(rimGeo, mats.antiqueGold);
      rim.rotation.x = -Math.PI / 2;
      rim.rotation.z = isLeft ? -0.3 : 0.3;
      pauldron.add(rim);

      // Gold rivet studs
      const studGeo = new THREE.SphereGeometry(0.025, 4, 4);
      const stud = new THREE.Mesh(studGeo, mats.antiqueGold);
      stud.position.set(isLeft ? -0.05 : 0.05, 0.12, 0);
      pauldron.add(stud);

      return pauldron;
    };

    // Helper to build complete arm
    const buildArm = (isLeft) => {
      const armRoot = new THREE.Group();
      const side = isLeft ? -1 : 1;
      armRoot.position.set(side * 0.36, 0.34, 0);

      // Pauldron
      const pauldron = buildPauldron(isLeft);
      pauldron.position.set(side * 0.02, 0.06, 0);
      armRoot.add(pauldron);

      // Upper arm
      const upperGeo = new THREE.CylinderGeometry(0.09, 0.08, 0.32, 8);
      const upperMesh = new THREE.Mesh(upperGeo, mats.tunicBlue);
      upperMesh.position.y = -0.16;
      armRoot.add(upperMesh);

      // Forearm & Vambrace
      const forearm = new THREE.Group();
      forearm.position.set(0, -0.32, 0);
      armRoot.add(forearm);

      const forearmGeo = new THREE.CylinderGeometry(0.085, 0.07, 0.3, 8);
      const forearmMesh = new THREE.Mesh(forearmGeo, mats.leather);
      forearmMesh.position.y = -0.15;
      forearm.add(forearmMesh);

      // Bronze vambrace plate
      const vambraceGeo = new THREE.CylinderGeometry(0.09, 0.075, 0.22, 6, 1, false, 0, Math.PI);
      const vambrace = new THREE.Mesh(vambraceGeo, mats.bronzeArmor);
      vambrace.position.set(0, -0.14, 0.02);
      vambrace.rotation.y = side > 0 ? 0 : Math.PI;
      forearm.add(vambrace);

      // Gold rim on vambrace
      const vambraceTrimGeo = new THREE.TorusGeometry(0.085, 0.015, 4, 8, Math.PI);
      const vambraceTrim = new THREE.Mesh(vambraceTrimGeo, mats.antiqueGold);
      vambraceTrim.position.set(0, -0.06, 0.02);
      vambraceTrim.rotation.x = Math.PI / 2;
      forearm.add(vambraceTrim);

      // Hand with wrapped leather gloves
      const handGeo = new THREE.BoxGeometry(0.08, 0.12, 0.06);
      const hand = new THREE.Mesh(handGeo, mats.darkLeather);
      hand.position.set(0, -0.34, 0);
      forearm.add(hand);

      return { armRoot, forearm, hand };
    };

    const leftArm = buildArm(true);
    torsoGroup.add(leftArm.armRoot);

    const rightArm = buildArm(false);
    torsoGroup.add(rightArm.armRoot);

    // --- 6. HIPS, LEGS & COMBAT BOOTS ---
    const buildLeg = (isLeft) => {
      const legRoot = new THREE.Group();
      const side = isLeft ? -1 : 1;
      legRoot.position.set(side * 0.17, -0.08, 0);

      // Upper leg (Thigh in dark trousers)
      const thighGeo = new THREE.CylinderGeometry(0.14, 0.11, 0.45, 8);
      const thigh = new THREE.Mesh(thighGeo, mats.trousers);
      thigh.position.y = -0.22;
      legRoot.add(thigh);

      // Leather thigh strap wrap
      const legStrapGeo = new THREE.TorusGeometry(0.13, 0.02, 4, 10);
      const legStrap = new THREE.Mesh(legStrapGeo, mats.leather);
      legStrap.position.set(0, -0.22, 0);
      legStrap.rotation.x = Math.PI / 2;
      legRoot.add(legStrap);

      // Lower leg & Boot joint
      const lowerLeg = new THREE.Group();
      lowerLeg.position.set(0, -0.45, 0);
      legRoot.add(lowerLeg);

      // Calf with leather wrap
      const calfGeo = new THREE.CylinderGeometry(0.11, 0.09, 0.42, 8);
      const calf = new THREE.Mesh(calfGeo, mats.darkLeather);
      calf.position.y = -0.2;
      lowerLeg.add(calf);

      // Bronze boot cap & sole
      const bootFootGeo = new THREE.BoxGeometry(0.13, 0.12, 0.26);
      const boot = new THREE.Mesh(bootFootGeo, mats.darkLeather);
      boot.position.set(0, -0.42, 0.06);
      lowerLeg.add(boot);

      const toeCapGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.1, 6);
      toeCapGeo.rotateZ(Math.PI / 2);
      const toeCap = new THREE.Mesh(toeCapGeo, mats.bronzeArmor);
      toeCap.position.set(0, -0.44, 0.16);
      lowerLeg.add(toeCap);

      return { legRoot, lowerLeg, boot };
    };

    const leftLeg = buildLeg(true);
    pelvis.add(leftLeg.legRoot);

    const rightLeg = buildLeg(false);
    pelvis.add(rightLeg.legRoot);

    return {
      mesh: warriorRoot,
      bones: {
        pelvis,
        torso: torsoGroup,
        head: headGroup,
        leftArm: leftArm.armRoot,
        leftForearm: leftArm.forearm,
        rightArm: rightArm.armRoot,
        rightForearm: rightArm.forearm,
        leftLeg: leftLeg.legRoot,
        leftLowerLeg: leftLeg.lowerLeg,
        rightLeg: rightLeg.legRoot,
        rightLowerLeg: rightLeg.lowerLeg,
        scarfJoints
      }
    };
  }
}
