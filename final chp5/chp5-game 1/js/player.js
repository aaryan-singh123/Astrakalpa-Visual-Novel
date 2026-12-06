/**
 * ASTROKALP: CHAPTER 5 — KAALDHAR'S ILLUSION MAZE
 * Aariv — 3D Playable Protagonist Controller & Character Rig
 */

class Player {
  constructor(scene) {
    this.scene = scene;
    this.mesh = new THREE.Group();

    // Movement state
    this.position = new THREE.Vector3(0, 0, 0);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.radius = 0.45;
    this.height = 1.8;
    this.speed = 5.0;
    this.sprintMultiplier = 1.65;
    this.isSprinting = false;
    this.isGrounded = true;
    this.jumpForce = 8.2;
    this.gravity = 20.0;
    this.facingAngle = 0;
    this.targetAngle = 0;

    // Animation state
    this.animTime = 0;
    this.isMoving = false;
    this.isInteracting = false;
    this.interactTimer = 0;

    // Procedural Rig Nodes
    this.limbs = {};

    this.buildCharacterMesh();
    this.scene.add(this.mesh);
  }

  buildCharacterMesh() {
    // Curated materials matching reference character art
    const tunicMat = new THREE.MeshStandardMaterial({
      color: 0x162846, // Deep Prussian / Midnight royal blue
      roughness: 0.65,
      metalness: 0.12
    });

    const capeMat = new THREE.MeshStandardMaterial({
      color: 0x223d60, // Slate cerulean flowing cloak fabric
      roughness: 0.75,
      metalness: 0.08,
      side: THREE.DoubleSide
    });

    const kamarbandhMat = new THREE.MeshStandardMaterial({
      color: 0xd4a843, // Rich golden-yellow folded silk sash
      roughness: 0.4,
      metalness: 0.4
    });

    const goldTrimMat = new THREE.MeshStandardMaterial({
      color: 0xdfba5a, // Ornate golden zari embroidery trim
      roughness: 0.3,
      metalness: 0.8
    });

    const leatherMat = new THREE.MeshStandardMaterial({
      color: 0x3d2719, // Deep saddle/harness leather
      roughness: 0.65,
      metalness: 0.15
    });

    const bootMat = new THREE.MeshStandardMaterial({
      color: 0x241810, // Dark espresso leather boots
      roughness: 0.7,
      metalness: 0.2
    });

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xcdd5e0, // Traditional polished Indian steel
      roughness: 0.25,
      metalness: 0.88
    });

    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xc9946d, // Warm Indian warrior skin tone
      roughness: 0.82,
      metalness: 0.05
    });

    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x0f1114, // Jet black combed hair
      roughness: 0.88,
      metalness: 0.1
    });

    // Root node (Center of mass / waist pivot)
    const root = new THREE.Group();
    root.position.y = 0.9;
    this.mesh.add(root);
    this.limbs.root = root;

    // --- TORSO (Angarkha Robe Upper) ---
    const torsoGeo = new THREE.CylinderGeometry(0.25, 0.19, 0.52, 10);
    const torsoMesh = new THREE.Mesh(torsoGeo, tunicMat);
    torsoMesh.castShadow = true;
    torsoMesh.receiveShadow = true;
    root.add(torsoMesh);
    this.limbs.torso = torsoMesh;

    // Mandarin Collar & Neck Trim
    const collarGeo = new THREE.CylinderGeometry(0.12, 0.13, 0.08, 10);
    const collarMesh = new THREE.Mesh(collarGeo, tunicMat);
    collarMesh.position.y = 0.28;
    torsoMesh.add(collarMesh);

    const collarTrimGeo = new THREE.TorusGeometry(0.125, 0.012, 6, 12);
    const collarTrimMesh = new THREE.Mesh(collarTrimGeo, goldTrimMat);
    collarTrimMesh.rotation.x = Math.PI / 2;
    collarTrimMesh.position.y = 0.31;
    torsoMesh.add(collarTrimMesh);

    // Shoulder Golden Zari Embroidery Plates
    const leftShoulderTrim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.11, 0.03, 8),
      goldTrimMat
    );
    leftShoulderTrim.position.set(-0.25, 0.22, 0);
    leftShoulderTrim.rotation.z = 0.35;
    torsoMesh.add(leftShoulderTrim);

    const rightShoulderTrim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.11, 0.03, 8),
      goldTrimMat
    );
    rightShoulderTrim.position.set(0.25, 0.22, 0);
    rightShoulderTrim.rotation.z = -0.35;
    torsoMesh.add(rightShoulderTrim);

    // Cross-body Baldric Leather Harness (slung across chest and back)
    const chestStrapGeo = new THREE.BoxGeometry(0.05, 0.012, 0.62);
    const chestStrapMesh = new THREE.Mesh(chestStrapGeo, leatherMat);
    chestStrapMesh.position.set(0.02, 0.06, 0);
    chestStrapMesh.rotation.x = 0.85;
    chestStrapMesh.rotation.y = 0.35;
    torsoMesh.add(chestStrapMesh);

    // Back Harness Secondary Strap
    const backStrapGeo = new THREE.BoxGeometry(0.045, 0.012, 0.55);
    const backStrapMesh = new THREE.Mesh(backStrapGeo, leatherMat);
    backStrapMesh.position.set(-0.04, 0.08, -0.05);
    backStrapMesh.rotation.x = -0.75;
    backStrapMesh.rotation.y = -0.3;
    torsoMesh.add(backStrapMesh);

    // Harness Brass Ring/Buckle on back
    const buckleGeo = new THREE.TorusGeometry(0.035, 0.008, 6, 10);
    const buckleMesh = new THREE.Mesh(buckleGeo, goldTrimMat);
    buckleMesh.position.set(0.06, 0.12, -0.21);
    buckleMesh.rotation.y = 0.2;
    torsoMesh.add(buckleMesh);

    // --- BROAD GOLDEN SASH (Kamarbandh) ---
    // Broad wrapped sash around waist with layered folds
    const sashGeo = new THREE.CylinderGeometry(0.205, 0.215, 0.13, 12);
    const sashMesh = new THREE.Mesh(sashGeo, kamarbandhMat);
    sashMesh.position.y = -0.22;
    torsoMesh.add(sashMesh);

    const sashFold1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.21, 0.014, 6, 16),
      kamarbandhMat
    );
    sashFold1.rotation.x = Math.PI / 2;
    sashFold1.position.y = -0.18;
    torsoMesh.add(sashFold1);

    const sashFold2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.215, 0.014, 6, 16),
      kamarbandhMat
    );
    sashFold2.rotation.x = Math.PI / 2;
    sashFold2.position.y = -0.25;
    torsoMesh.add(sashFold2);

    // --- LOWER TUNIC SKIRT (Gherdar Angarkha Skirt) ---
    // Flared skirt extending below the kamarbandh to mid-thigh / near knee
    const skirtGroup = new THREE.Group();
    skirtGroup.position.set(0, -0.27, 0);
    torsoMesh.add(skirtGroup);
    this.limbs.skirt = skirtGroup;

    const skirtGeo = new THREE.CylinderGeometry(0.215, 0.33, 0.42, 12, 1, true);
    const skirtMesh = new THREE.Mesh(skirtGeo, tunicMat);
    skirtMesh.position.y = -0.21;
    skirtMesh.castShadow = true;
    skirtGroup.add(skirtMesh);

    // Ornate Golden Zari Hem Border along bottom of skirt
    const hemBorderGeo = new THREE.CylinderGeometry(0.328, 0.332, 0.045, 12, 1, true);
    const hemBorderMesh = new THREE.Mesh(hemBorderGeo, goldTrimMat);
    hemBorderMesh.position.y = -0.395;
    skirtGroup.add(hemBorderMesh);

    // Skirt Hem Ring Beading
    const hemRingGeo = new THREE.TorusGeometry(0.33, 0.012, 6, 16);
    const hemRingMesh = new THREE.Mesh(hemRingGeo, goldTrimMat);
    hemRingMesh.rotation.x = Math.PI / 2;
    hemRingMesh.position.y = -0.415;
    skirtGroup.add(hemRingMesh);

    // Center Vertical Gold Piping on skirt
    const skirtCenterPiping = new THREE.Mesh(
      new THREE.BoxGeometry(0.016, 0.42, 0.015),
      goldTrimMat
    );
    skirtCenterPiping.position.set(0, -0.21, 0.27);
    skirtGroup.add(skirtCenterPiping);

    // --- FLOWING DRAPED CAPE (Uttariya / Chaddar) ---
    // Single-shoulder draped cape pinned at left shoulder, cascading past knees
    const capeGroup = new THREE.Group();
    capeGroup.position.set(-0.10, 0.22, -0.16); // Anchored at shoulder/back
    torsoMesh.add(capeGroup);
    this.limbs.cape = capeGroup;

    // Draped Shoulder Folds
    const shoulderDrapeGeo = new THREE.CylinderGeometry(0.12, 0.16, 0.18, 8, 1, true);
    const shoulderDrape = new THREE.Mesh(shoulderDrapeGeo, capeMat);
    shoulderDrape.position.set(-0.12, -0.05, 0.02);
    shoulderDrape.rotation.z = -0.35;
    shoulderDrape.rotation.y = 0.2;
    capeGroup.add(shoulderDrape);

    // Main Cascading Cloak Mesh (Draped diagonally across back, flowing outwards)
    const capeShape = new THREE.Shape();
    capeShape.moveTo(-0.15, 0);
    capeShape.lineTo(0.22, 0);
    capeShape.lineTo(0.36, -0.45);
    capeShape.lineTo(0.52, -0.92); // Long tail billowing to right
    capeShape.lineTo(0.28, -0.96);
    capeShape.lineTo(0.08, -0.88);
    capeShape.lineTo(-0.22, -0.55);
    capeShape.closePath();

    const capeGeo = new THREE.ShapeGeometry(capeShape, 8);
    const capeMesh = new THREE.Mesh(capeGeo, capeMat);
    capeMesh.castShadow = true;
    capeMesh.rotation.y = Math.PI; // Face outwards to back
    capeMesh.rotation.x = 0.08;
    capeMesh.position.set(0.05, 0, -0.04);
    capeGroup.add(capeMesh);

    // Cape Golden Zari Border Trim along hem and outer tail
    const capeTrimShape = new THREE.Shape();
    capeTrimShape.moveTo(0.06, -0.88);
    capeTrimShape.lineTo(0.52, -0.92);
    capeTrimShape.lineTo(0.49, -0.87);
    capeTrimShape.lineTo(0.12, -0.83);
    capeTrimShape.closePath();

    const capeTrimGeo = new THREE.ShapeGeometry(capeTrimShape);
    const capeTrimMesh = new THREE.Mesh(capeTrimGeo, goldTrimMat);
    capeTrimMesh.rotation.y = Math.PI;
    capeTrimMesh.rotation.x = 0.08;
    capeTrimMesh.position.set(0.05, 0, -0.041);
    capeGroup.add(capeTrimMesh);

    // --- CURVED INDIAN TALWAR SWORD & SCABBARD ---
    // Slung diagonally across back with curved tip and disc-pommel hilt
    const swordGroup = new THREE.Group();
    swordGroup.position.set(0.04, 0.05, -0.22);
    swordGroup.rotation.z = -0.68; // Slung diagonal
    swordGroup.rotation.y = 0.12;
    torsoMesh.add(swordGroup);

    // Curved Scabbard Body (Leather sheath with slight curve)
    const scabbardUpper = new THREE.Mesh(
      new THREE.CylinderGeometry(0.034, 0.03, 0.52, 8),
      leatherMat
    );
    scabbardUpper.position.y = -0.15;
    scabbardUpper.castShadow = true;
    swordGroup.add(scabbardUpper);

    // Curved Lower Scabbard
    const scabbardLower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.024, 0.35, 8),
      leatherMat
    );
    scabbardLower.position.set(-0.025, -0.52, 0);
    scabbardLower.rotation.z = -0.15; // Curve inward
    swordGroup.add(scabbardLower);

    // Steel Chape / Scabbard Tip
    const chapeGeo = new THREE.ConeGeometry(0.025, 0.08, 8);
    const chapeMesh = new THREE.Mesh(chapeGeo, steelMat);
    chapeMesh.position.set(-0.06, -0.71, 0);
    chapeMesh.rotation.z = Math.PI - 0.25;
    swordGroup.add(chapeMesh);

    // Steel Scabbard Throat / Mouth
    const throatMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.036, 0.06, 8),
      steelMat
    );
    throatMesh.position.y = 0.11;
    swordGroup.add(throatMesh);

    // Traditional Talwar Hilt & Guard
    const hiltGroup = new THREE.Group();
    hiltGroup.position.y = 0.14;
    swordGroup.add(hiltGroup);

    // Quillons / Crossguard
    const crossguardGeo = new THREE.BoxGeometry(0.12, 0.02, 0.035);
    const crossguardMesh = new THREE.Mesh(crossguardGeo, steelMat);
    hiltGroup.add(crossguardMesh);

    // Ergonomic Barrel Grip
    const gripGeo = new THREE.CylinderGeometry(0.018, 0.02, 0.14, 8);
    const gripMesh = new THREE.Mesh(gripGeo, steelMat);
    gripMesh.position.y = 0.08;
    hiltGroup.add(gripMesh);

    // Disc Pommel (Katori) — Iconic Indian Talwar Feature
    const pommelDiscGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.015, 12);
    const pommelDiscMesh = new THREE.Mesh(pommelDiscGeo, steelMat);
    pommelDiscMesh.position.y = 0.16;
    pommelDiscMesh.rotation.z = 0.1;
    hiltGroup.add(pommelDiscMesh);

    // Central Finial Spike on Pommel
    const finialGeo = new THREE.ConeGeometry(0.015, 0.045, 8);
    const finialMesh = new THREE.Mesh(finialGeo, steelMat);
    finialMesh.position.set(0.005, 0.19, 0);
    hiltGroup.add(finialMesh);

    // Curved Knuckle-Bow Guard (extends from crossguard to disc pommel)
    const knuckleGuardGeo = new THREE.TorusGeometry(0.07, 0.008, 6, 12, Math.PI * 0.85);
    const knuckleGuardMesh = new THREE.Mesh(knuckleGuardGeo, steelMat);
    knuckleGuardMesh.position.set(0.035, 0.08, 0);
    knuckleGuardMesh.rotation.z = -Math.PI * 0.45;
    hiltGroup.add(knuckleGuardMesh);

    // --- HEAD & WARRIOR TOPKNOT (Juda) ---
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.38, 0);
    torsoMesh.add(headGroup);
    this.limbs.head = headGroup;

    // Neck
    const neckGeo = new THREE.CylinderGeometry(0.07, 0.08, 0.09, 8);
    const neckMesh = new THREE.Mesh(neckGeo, skinMat);
    neckMesh.position.y = -0.04;
    headGroup.add(neckMesh);

    // Head Skull & Face
    const headGeo = new THREE.SphereGeometry(0.138, 12, 12);
    const headMesh = new THREE.Mesh(headGeo, skinMat);
    headMesh.castShadow = true;
    headGroup.add(headMesh);

    // Sleek Back Jet-Black Hair Cap
    const hairGeo = new THREE.SphereGeometry(0.145, 12, 12, 0, Math.PI * 2, 0, Math.PI * 0.65);
    const hairMesh = new THREE.Mesh(hairGeo, hairMat);
    hairMesh.position.set(0, 0.02, -0.01);
    headGroup.add(hairMesh);

    // High Traditional Indian Warrior Topknot Bun (Juda)
    // Perched high on the top-rear of head with bun tie wrap
    const topknotGroup = new THREE.Group();
    topknotGroup.position.set(0, 0.135, -0.065);
    topknotGroup.rotation.x = -0.35;
    headGroup.add(topknotGroup);

    // Bun Base Tie Wrap / Ring
    const bunRingGeo = new THREE.TorusGeometry(0.042, 0.012, 6, 12);
    const bunRingMesh = new THREE.Mesh(bunRingGeo, hairMat);
    bunRingMesh.rotation.x = Math.PI / 2;
    topknotGroup.add(bunRingMesh);

    // Prominent Topknot Bun Sphere
    const bunGeo = new THREE.SphereGeometry(0.065, 10, 10);
    const bunMesh = new THREE.Mesh(bunGeo, hairMat);
    bunMesh.position.y = 0.045;
    bunMesh.scale.set(0.9, 1.1, 0.95); // Natural tear/oval topknot
    topknotGroup.add(bunMesh);

    // Combed Hair Strands around nape and temples
    const hairNape = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.06, 0.08, 8),
      hairMat
    );
    hairNape.position.set(0, -0.04, -0.085);
    hairNape.rotation.x = 0.2;
    headGroup.add(hairNape);

    // --- ARMS & LEATHER VAMBRACES ---
    // Left Upper Arm
    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.28, 0.20, 0);
    torsoMesh.add(leftArmGroup);
    this.limbs.leftArm = leftArmGroup;

    const armGeo = new THREE.CylinderGeometry(0.062, 0.052, 0.28, 8);
    const leftArmMesh = new THREE.Mesh(armGeo, tunicMat);
    leftArmMesh.position.y = -0.14;
    leftArmGroup.add(leftArmMesh);

    // Left Arm Gold Embroidery Band
    const armBandGeo = new THREE.TorusGeometry(0.058, 0.008, 6, 12);
    const leftArmBand = new THREE.Mesh(armBandGeo, goldTrimMat);
    leftArmBand.rotation.x = Math.PI / 2;
    leftArmBand.position.y = -0.21;
    leftArmGroup.add(leftArmBand);

    // Left Forearm with Leather Vambrace
    const leftForearmGroup = new THREE.Group();
    leftForearmGroup.position.set(0, -0.28, 0);
    leftArmGroup.add(leftForearmGroup);
    this.limbs.leftForearm = leftForearmGroup;

    const vambraceGeo = new THREE.CylinderGeometry(0.054, 0.046, 0.26, 8);
    const leftVambraceMesh = new THREE.Mesh(vambraceGeo, leatherMat);
    leftVambraceMesh.position.y = -0.13;
    leftForearmGroup.add(leftVambraceMesh);

    // Vambrace Gold Stitching Trim at Wrist
    const wristTrimGeo = new THREE.TorusGeometry(0.048, 0.006, 6, 12);
    const leftWristTrim = new THREE.Mesh(wristTrimGeo, goldTrimMat);
    leftWristTrim.rotation.x = Math.PI / 2;
    leftWristTrim.position.y = -0.23;
    leftForearmGroup.add(leftWristTrim);

    const leftHandGeo = new THREE.SphereGeometry(0.044, 6, 6);
    const leftHand = new THREE.Mesh(leftHandGeo, skinMat);
    leftHand.position.y = -0.27;
    leftForearmGroup.add(leftHand);

    // Right Upper Arm
    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.28, 0.20, 0);
    torsoMesh.add(rightArmGroup);
    this.limbs.rightArm = rightArmGroup;

    const rightArmMesh = new THREE.Mesh(armGeo, tunicMat);
    rightArmMesh.position.y = -0.14;
    rightArmGroup.add(rightArmMesh);

    const rightArmBand = new THREE.Mesh(armBandGeo, goldTrimMat);
    rightArmBand.rotation.x = Math.PI / 2;
    rightArmBand.position.y = -0.21;
    rightArmGroup.add(rightArmBand);

    // Right Forearm with Leather Vambrace
    const rightForearmGroup = new THREE.Group();
    rightForearmGroup.position.set(0, -0.28, 0);
    rightArmGroup.add(rightForearmGroup);
    this.limbs.rightForearm = rightForearmGroup;

    const rightVambraceMesh = new THREE.Mesh(vambraceGeo, leatherMat);
    rightVambraceMesh.position.y = -0.13;
    rightForearmGroup.add(rightVambraceMesh);

    const rightWristTrim = new THREE.Mesh(wristTrimGeo, goldTrimMat);
    rightWristTrim.rotation.x = Math.PI / 2;
    rightWristTrim.position.y = -0.23;
    rightForearmGroup.add(rightWristTrim);

    const rightHand = new THREE.Mesh(leftHandGeo, skinMat);
    rightHand.position.y = -0.27;
    rightForearmGroup.add(rightHand);

    // Mystical Astra Palm Rune on right palm
    const palmGlowGeo = new THREE.CircleGeometry(0.025, 8);
    const palmGlowMat = new THREE.MeshBasicMaterial({
      color: 0x56e9ff,
      side: THREE.DoubleSide
    });
    const palmGlow = new THREE.Mesh(palmGlowGeo, palmGlowMat);
    palmGlow.position.set(0, -0.28, 0.04);
    rightForearmGroup.add(palmGlow);

    // --- LEGS & TALL LEATHER RIDING BOOTS ---
    // Left Thigh (Dark blue trousers)
    const leftLegGroup = new THREE.Group();
    leftLegGroup.position.set(-0.11, -0.28, 0);
    root.add(leftLegGroup);
    this.limbs.leftLeg = leftLegGroup;

    const thighGeo = new THREE.CylinderGeometry(0.075, 0.058, 0.36, 8);
    const leftThighMesh = new THREE.Mesh(thighGeo, tunicMat);
    leftThighMesh.position.y = -0.18;
    leftLegGroup.add(leftThighMesh);

    // Left Shin & Knee-High Riding Boot
    const leftShinGroup = new THREE.Group();
    leftShinGroup.position.set(0, -0.36, 0);
    leftLegGroup.add(leftShinGroup);
    this.limbs.leftShin = leftShinGroup;

    const bootShaftGeo = new THREE.CylinderGeometry(0.065, 0.052, 0.38, 8);
    const leftBootShaft = new THREE.Mesh(bootShaftGeo, bootMat);
    leftBootShaft.position.y = -0.19;
    leftBootShaft.castShadow = true;
    leftShinGroup.add(leftBootShaft);

    // Boot Knee-Cuff & Buckle Straps
    const cuffGeo = new THREE.TorusGeometry(0.066, 0.012, 6, 12);
    const leftCuff = new THREE.Mesh(cuffGeo, leatherMat);
    leftCuff.rotation.x = Math.PI / 2;
    leftCuff.position.y = -0.04;
    leftShinGroup.add(leftCuff);

    const ankleStrapGeo = new THREE.TorusGeometry(0.056, 0.01, 6, 12);
    const leftAnkleStrap = new THREE.Mesh(ankleStrapGeo, leatherMat);
    leftAnkleStrap.rotation.x = Math.PI / 2;
    leftAnkleStrap.position.y = -0.30;
    leftShinGroup.add(leftAnkleStrap);

    const footGeo = new THREE.BoxGeometry(0.095, 0.075, 0.18);
    const leftFootMesh = new THREE.Mesh(footGeo, bootMat);
    leftFootMesh.position.set(0, -0.37, 0.04);
    leftShinGroup.add(leftFootMesh);

    // Right Thigh (Dark blue trousers)
    const rightLegGroup = new THREE.Group();
    rightLegGroup.position.set(0.11, -0.28, 0);
    root.add(rightLegGroup);
    this.limbs.rightLeg = rightLegGroup;

    const rightThighMesh = new THREE.Mesh(thighGeo, tunicMat);
    rightThighMesh.position.y = -0.18;
    rightLegGroup.add(rightThighMesh);

    // Right Shin & Knee-High Riding Boot
    const rightShinGroup = new THREE.Group();
    rightShinGroup.position.set(0, -0.36, 0);
    rightLegGroup.add(rightShinGroup);
    this.limbs.rightShin = rightShinGroup;

    const rightBootShaft = new THREE.Mesh(bootShaftGeo, bootMat);
    rightBootShaft.position.y = -0.19;
    rightBootShaft.castShadow = true;
    rightShinGroup.add(rightBootShaft);

    const rightCuff = new THREE.Mesh(cuffGeo, leatherMat);
    rightCuff.rotation.x = Math.PI / 2;
    rightCuff.position.y = -0.04;
    rightShinGroup.add(rightCuff);

    const rightAnkleStrap = new THREE.Mesh(ankleStrapGeo, leatherMat);
    rightAnkleStrap.rotation.x = Math.PI / 2;
    rightAnkleStrap.position.y = -0.30;
    rightShinGroup.add(rightAnkleStrap);

    const rightFootMesh = new THREE.Mesh(footGeo, bootMat);
    rightFootMesh.position.set(0, -0.37, 0.04);
    rightShinGroup.add(rightFootMesh);
  }

  triggerInteract() {
    this.isInteracting = true;
    this.interactTimer = 0.65;
  }

  jump() {
    if (this.isGrounded) {
      this.velocity.y = this.jumpForce;
      this.isGrounded = false;
      try {
        window.SoundEngine?.playJump?.();
      } catch (e) {}
    }
  }

  update(delta, inputDir, cameraAngle, collisionColliders) {
    if (this._isRespawning) {
      return;
    }

    // Interaction timer
    if (this.isInteracting) {
      this.interactTimer -= delta;
      if (this.interactTimer <= 0) {
        this.isInteracting = false;
      }
    }

    // Determine movement direction relative to camera
    const isMoving = inputDir.lengthSq() > 0.01;
    this.isMoving = isMoving;

    const currentSpeed = (this.isSprinting ? this.speed * this.sprintMultiplier : this.speed);

    if (isMoving) {
      // Calculate move angle based on input + camera yaw
      const moveAngle = Math.atan2(inputDir.x, inputDir.z) + cameraAngle;
      this.targetAngle = moveAngle;

      this.velocity.x = Math.sin(moveAngle) * currentSpeed;
      this.velocity.z = Math.cos(moveAngle) * currentSpeed;
    } else {
      // Smooth deceleration
      this.velocity.x *= 0.75;
      this.velocity.z *= 0.75;
      if (Math.abs(this.velocity.x) < 0.01) this.velocity.x = 0;
      if (Math.abs(this.velocity.z) < 0.01) this.velocity.z = 0;
    }

    // Apply Gravity
    if (!this.isGrounded) {
      this.velocity.y -= this.gravity * delta;
    }

    // Proposed new position
    const nextX = this.position.x + this.velocity.x * delta;
    const nextZ = this.position.z + this.velocity.z * delta;
    const nextY = this.position.y + this.velocity.y * delta;

    // Resolve Horizontal Collisions
    const resolvedPos = this.resolveCollisions(nextX, nextZ, collisionColliders);
    this.position.x = resolvedPos.x;
    this.position.z = resolvedPos.z;

    // Ground check & vertical collision - Full seamless map access across all mazes
    const groundInfo = this.getGroundHeight(this.position.x, this.position.z, collisionColliders);
    const groundY = (typeof groundInfo === 'object') ? groundInfo.groundY : groundInfo;

    if (nextY <= groundY) {
      this.position.y = groundY;
      this.velocity.y = 0;
      this.isGrounded = true;
    } else {
      this.position.y = nextY;
      this.isGrounded = false;
    }

    // Smoothly rotate mesh to target angle
    let diff = this.targetAngle - this.facingAngle;
    while (diff < -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    this.facingAngle += diff * Math.min(1.0, delta * 12.0);

    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = this.facingAngle;

    // Update animations
    this.animate(delta, isMoving);

    // Audio step
    if (isMoving && this.isGrounded) {
      if (Math.sin(this.animTime) < -0.92) {
        window.SoundEngine?.playFootstep?.();
      }
    }
  }

  resolveCollisions(x, z, colliders) {
    let px = x;
    let pz = z;
    const pr = this.radius;

    if (!colliders || colliders.length === 0) return { x: px, z: pz };

    // CPU Optimization: Fast spatial AABB prune to skip distant maze sections (> 12m away)
    const pruneDist = 12.0;

    // Resolve Circle vs AABB Boxes
    for (let i = 0; i < colliders.length; i++) {
      const col = colliders[i];
      if (!col.enabled || col.isPlatform) continue;

      // Ignore boxes that are strictly above or below the player
      if (col.minY !== undefined && col.maxY !== undefined) {
        if (this.position.y > col.maxY || this.position.y + this.height < col.minY) {
          continue;
        }
      }

      if (col.type === 'box') {
        const minX = col.minX;
        const maxX = col.maxX;
        const minZ = col.minZ;
        const maxZ = col.maxZ;

        // Skip distant boxes immediately in 1 fast check
        if (px < minX - pruneDist || px > maxX + pruneDist || pz < minZ - pruneDist || pz > maxZ + pruneDist) {
          continue;
        }

        // Closest point on box to player circle center
        const closestX = Math.max(minX, Math.min(px, maxX));
        const closestZ = Math.max(minZ, Math.min(pz, maxZ));

        const dx = px - closestX;
        const dz = pz - closestZ;
        const distSq = dx * dx + dz * dz;

        if (distSq < pr * pr) {
          const dist = Math.sqrt(distSq);
          if (dist > 0.0001) {
            const overlap = pr - dist;
            px += (dx / dist) * overlap;
            pz += (dz / dist) * overlap;
          } else {
            // Push out along smallest penetration axis
            const penLeft = Math.abs(px - minX);
            const penRight = Math.abs(maxX - px);
            const penTop = Math.abs(pz - minZ);
            const penBottom = Math.abs(maxZ - pz);
            const minPen = Math.min(penLeft, penRight, penTop, penBottom);
            if (minPen === penLeft) px = minX - pr;
            else if (minPen === penRight) px = maxX + pr;
            else if (minPen === penTop) pz = minZ - pr;
            else pz = maxZ + pr;
          }
        }
      } else if (col.type === 'cylinder') {
        // Fast spatial prune for cylinders
        if (Math.abs(px - col.x) > pruneDist || Math.abs(pz - col.z) > pruneDist) {
          continue;
        }

        // Pillar circle vs player circle
        const dx = px - col.x;
        const dz = pz - col.z;
        const minDist = pr + col.radius;
        const distSq = dx * dx + dz * dz;
        if (distSq < minDist * minDist) {
          const dist = Math.sqrt(distSq) || 0.001;
          const overlap = minDist - dist;
          px += (dx / dist) * overlap;
          pz += (dz / dist) * overlap;
        }
      }
    }

    return { x: px, z: pz };
  }

  getGroundHeight(x, z, colliders) {
    let highestPlatform = -999;
    let onPlatform = false;

    if (colliders) {
      for (let i = 0; i < colliders.length; i++) {
        const col = colliders[i];
        if (col.isPlatform && col.enabled) {
          if (x >= col.minX && x <= col.maxX && z >= col.minZ && z <= col.maxZ) {
            if (col.height > highestPlatform) {
              highestPlatform = col.height;
              onPlatform = true;
            }
          }
        }
      }
    }

    // Full seamless ground across all mazes (Maze A, B, C, D)
    return {
      groundY: onPlatform ? Math.max(0, highestPlatform) : 0,
      onPlatform: true
    };
  }

  handleChasmFall() {
    if (this._isRespawning) return;
    this._isRespawning = true;
    this.velocity.set(0, 0, 0); // Immediately cancel falling momentum
    try {
      window.SoundEngine?.playPortalWarp?.();
    } catch (e) {}
    if (window.UI?.showToast) {
      window.UI.showToast('CHASM FALL! Stay on the path & Jump across breaks with [SPACE]!', 'gold');
    }
    setTimeout(() => {
      let respawnX = 220;
      let respawnZ = 198; // Maze C North Entrance Dais

      const inMazeD = (this.position.x >= -45 && this.position.x <= 45);
      if (inMazeD) {
        // Respawn at Grand Central Crossroads Dais in Maze D
        respawnX = 0;
        respawnZ = 220;
      } else {
        // Maze C checkpoints
        if (this.position.z >= 212) {
          respawnX = 220;
          respawnZ = 220; // Central Platform
        }
      }

      this.teleport(respawnX, 0.25, respawnZ);
      this.facingAngle = 0;
      this.targetAngle = 0;
      this.velocity.set(0, 0, 0);
      this.isGrounded = true;

      if (window.Game?.cameraController) {
        window.Game.cameraController.theta = 0;
        window.Game.cameraController.phi = 0.35;
        window.Game.cameraController.distance = 4.8;
        window.Game.cameraController.targetDistance = 4.8;
        const activeCols = window.Game.stageManager?.getActiveColliders?.() || window.Game.stageManager?.colliders;
        window.Game.cameraController.update(0.016, this.position, activeCols);
      }

      this._isRespawning = false;
    }, 320);
  }

  animate(delta, isMoving) {
    const rate = this.isSprinting ? 14 : 9;
    if (isMoving) {
      this.animTime += delta * rate;
    } else {
      this.animTime += delta * 2.5; // Idle breathing
    }

    const t = this.animTime;

    if (this.isInteracting) {
      // Aariv raises right arm toward object with mystical focus
      this.limbs.rightArm.rotation.x = -1.35;
      this.limbs.rightArm.rotation.z = -0.2;
      this.limbs.rightForearm.rotation.x = -0.4;
      this.limbs.leftArm.rotation.x = 0.2;
      this.limbs.torso.position.y = 0;

      if (this.limbs.cape) {
        this.limbs.cape.rotation.x = 0.08;
        this.limbs.cape.rotation.z = -0.02;
      }
      return;
    }

    if (isMoving) {
      const swing = Math.sin(t) * 0.7;
      // Leg swing
      this.limbs.leftLeg.rotation.x = swing;
      this.limbs.rightLeg.rotation.x = -swing;

      // Knee bend on back swing
      this.limbs.leftShin.rotation.x = swing < 0 ? -swing * 0.9 : 0.05;
      this.limbs.rightShin.rotation.x = swing > 0 ? swing * 0.9 : 0.05;

      // Arm counter-swing
      this.limbs.leftArm.rotation.x = -swing * 0.8;
      this.limbs.rightArm.rotation.x = swing * 0.8;
      this.limbs.leftForearm.rotation.x = -0.2;
      this.limbs.rightForearm.rotation.x = -0.2;

      // Torso bounce & slight forward lean
      this.limbs.torso.position.y = Math.abs(Math.sin(t * 2)) * 0.04;
      this.limbs.torso.rotation.x = this.isSprinting ? 0.18 : 0.08;
      this.limbs.torso.rotation.y = Math.sin(t) * 0.08;
      this.limbs.head.rotation.x = this.isSprinting ? -0.12 : -0.05;

      // Flowing cape aerodynamic flutter & billow
      if (this.limbs.cape) {
        const capeBase = this.isSprinting ? 0.52 : 0.26;
        this.limbs.cape.rotation.x = capeBase + Math.sin(t * 1.3) * 0.14;
        this.limbs.cape.rotation.z = Math.cos(t * 0.9) * 0.08 - 0.04;
        this.limbs.cape.rotation.y = Math.sin(t * 0.7) * 0.06;
      }

      // Tunic skirt natural motion
      if (this.limbs.skirt) {
        this.limbs.skirt.rotation.x = Math.sin(t * 2) * 0.04 + (this.isSprinting ? 0.08 : 0.03);
        this.limbs.skirt.rotation.y = -Math.sin(t) * 0.06;
      }
    } else {
      // Idle breathing
      const breath = Math.sin(t) * 0.03;
      this.limbs.torso.position.y = breath;
      this.limbs.torso.rotation.x = 0;
      this.limbs.torso.rotation.y = Math.sin(t * 0.5) * 0.04;

      this.limbs.leftArm.rotation.x = 0.05 + breath;
      this.limbs.rightArm.rotation.x = 0.05 + breath;
      this.limbs.leftArm.rotation.z = 0.08;
      this.limbs.rightArm.rotation.z = -0.08;

      this.limbs.leftLeg.rotation.x = 0.04;
      this.limbs.rightLeg.rotation.x = -0.04;
      this.limbs.leftShin.rotation.x = 0;
      this.limbs.rightShin.rotation.x = 0;
      this.limbs.head.rotation.x = -breath;

      // Gentle breeze idle cape sway
      if (this.limbs.cape) {
        this.limbs.cape.rotation.x = 0.06 + Math.sin(t * 0.7) * 0.04;
        this.limbs.cape.rotation.z = -0.02 + Math.cos(t * 0.5) * 0.03;
        this.limbs.cape.rotation.y = Math.sin(t * 0.4) * 0.02;
      }

      if (this.limbs.skirt) {
        this.limbs.skirt.rotation.x = 0;
        this.limbs.skirt.rotation.y = 0;
      }
    }
  }

  teleport(x, y, z) {
    this.position.set(x, y, z);
    this.mesh.position.copy(this.position);
    this.velocity.set(0, 0, 0);
  }
}

window.Player = Player;
