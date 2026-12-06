/**
 * ASTROKALP — Awaken the Five Astras
 * 3D Environment Manager:
 * Faithful realization of the official Ancient Sanctuary artwork:
 * - Monumental carved granite pillars with carved niches & stepped capitals
 * - Cracked ancient stone flagstone floor with scattered rubble & broken masonry
 * - Ornate carved pedestal with the tilted memory tablet in the central light pool
 * - Double ceiling skylight openings with radiant volumetric golden godrays
 * - Heavy sealed ancient door at the far end
 * - Shaant Hota Sansaar (Peaceful Mountain Pass) & Gaon Wapsi (Village Courtyard)
 */

import { SANCTUARY_BG_DATA_URI } from "./environmentAssets.js";

export class EnvironmentManager {
  constructor(scene) {
    this.scene = scene;
    this.sanctuaryGroup = new THREE.Group();
    this.peacefulGroup = new THREE.Group();
    this.villageGroup = new THREE.Group();

    this.scene.add(this.sanctuaryGroup);
    this.scene.add(this.peacefulGroup);
    this.scene.add(this.villageGroup);

    this.peacefulGroup.visible = false;
    this.villageGroup.visible = false;

    // Door animation state
    this.isDoorOpening = false;
    this.doorOpenProgress = 0;
    this.doorLeft = null;
    this.doorRight = null;
    this.doorLeftPivot = null;
    this.doorRightPivot = null;
    this.doorGodray = null;
    this.portalSunLight = null;
    this.doorDebris = [];
    this.doorDustPuffs = [];

    // Tablet rune glow
    this.tabletRuneMat = null;
    this.tabletRunes = [];
    this.pedestalLight = null;

    // Ambient particles & godrays
    this.dustParticles = null;
    this.godrays = [];

    // Build environments
    this._buildSanctuary();
    this._buildPeacefulWorld();
    this._buildVillage();
  }

  _buildSanctuary() {
    const textureLoader = new THREE.TextureLoader();

    // Load official background texture
    const bgTex = textureLoader.load(
      "assets/environments/sanctuary_corridor.jpg",
      undefined,
      undefined,
      () => {
        const fallbackTex = textureLoader.load(SANCTUARY_BG_DATA_URI);
        if (this.backdropMesh) this.backdropMesh.material.map = fallbackTex;
      }
    );

    // Warm, earthy stone materials matching the official artwork
    const stoneFloorMat = new THREE.MeshStandardMaterial({
      color: 0x5a4836, // Earthy brown cracked sandstone
      roughness: 0.85,
      metalness: 0.1
    });
    const pillarStoneMat = new THREE.MeshStandardMaterial({
      color: 0x6e5741, // Weathered ancient carved granite
      roughness: 0.75,
      metalness: 0.15
    });
    const wallStoneMat = new THREE.MeshStandardMaterial({
      color: 0x473728, // Darker stone wall with reliefs
      roughness: 0.85
    });
    const rubbleMat = new THREE.MeshStandardMaterial({
      color: 0x544332,
      roughness: 0.9
    });
    const woodDoorMat = new THREE.MeshStandardMaterial({
      color: 0x2e2319, // Heavy weathered dark door
      roughness: 0.8
    });
    const goldOrnamentMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.35,
      metalness: 0.7
    });

    // 1. High-Resolution Panoramic Background at Far End (z = -25)
    // Matches the exact perspective and atmosphere of the artwork
    const backdropGeo = new THREE.PlaneGeometry(28, 15.6);
    const backdropMat = new THREE.MeshBasicMaterial({
      map: bgTex,
      side: THREE.DoubleSide
    });
    this.backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
    this.backdropMesh.position.set(0, 7.5, -24.8);
    this.sanctuaryGroup.add(this.backdropMesh);

    // 2. Sanctuary Flagstone Floor (-7 < x < 7, -25 < z < 25)
    const floorGeo = new THREE.PlaneGeometry(16, 52, 24, 48);
    floorGeo.rotateX(-Math.PI / 2);

    // Subtle flagstone grid displacement
    const pos = floorGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const z = pos.getZ(i);
      const x = pos.getX(i);
      // Crack wave
      const bump = Math.sin(x * 2.5) * Math.cos(z * 1.8) * 0.025;
      pos.setY(i, bump);
    }
    floorGeo.computeVertexNormals();

    const floor = new THREE.Mesh(floorGeo, stoneFloorMat);
    floor.position.set(0, 0, 0);
    floor.receiveShadow = true;
    this.sanctuaryGroup.add(floor);

    // 3. Left and Right Sanctuary Relief Walls (Box Sides)
    const wallGeo = new THREE.BoxGeometry(1.2, 11.0, 48.0);

    const leftWall = new THREE.Mesh(wallGeo, wallStoneMat);
    leftWall.position.set(-7.6, 5.5, -3.5);
    leftWall.receiveShadow = true;
    this.sanctuaryGroup.add(leftWall);

    const rightWall = new THREE.Mesh(wallGeo, wallStoneMat);
    rightWall.position.set(7.6, 5.5, -3.5);
    rightWall.receiveShadow = true;
    this.sanctuaryGroup.add(rightWall);

    // 4. Back Wall (Sealing the rear into a fixed box at z = +15.6)
    const backWallGeo = new THREE.BoxGeometry(16.4, 11.0, 1.4);
    const backWall = new THREE.Mesh(backWallGeo, wallStoneMat);
    backWall.position.set(0, 5.5, 15.6);
    backWall.receiveShadow = true;
    this.sanctuaryGroup.add(backWall);

    // Decorative carved pilasters & temple niche on rear wall
    const rearNiche = new THREE.Mesh(new THREE.BoxGeometry(6.4, 7.8, 0.4), pillarStoneMat);
    rearNiche.position.set(0, 4.4, 15.0);
    this.sanctuaryGroup.add(rearNiche);

    // 5. Front Wall Flanking Panels (Sealing the front around the doorway at z = -23.6)
    const frontWallL = new THREE.Mesh(new THREE.BoxGeometry(4.2, 11.0, 1.4), wallStoneMat);
    frontWallL.position.set(-5.6, 5.5, -23.6);
    this.sanctuaryGroup.add(frontWallL);

    const frontWallR = new THREE.Mesh(new THREE.BoxGeometry(4.2, 11.0, 1.4), wallStoneMat);
    frontWallR.position.set(5.6, 5.5, -23.6);
    this.sanctuaryGroup.add(frontWallR);

    // 6. Solid Ceiling (Box Top at y = 11.0)
    const ceilingGeo = new THREE.BoxGeometry(16.4, 1.0, 48.0);
    const ceiling = new THREE.Mesh(ceilingGeo, wallStoneMat);
    ceiling.position.set(0, 11.0, -3.5);
    this.sanctuaryGroup.add(ceiling);

    // 5. Monumental Carved Stone Pillars (Matching Artwork)
    this.pillars = [];
    const pillarPositions = [
      [-4.5, -16], [4.5, -16],
      [-4.5, -8],  [4.5, -8],
      [-4.5, 3],   [4.5, 3],
      [-4.5, 12],  [4.5, 12]
    ];

    pillarPositions.forEach(([x, z]) => {
      const pillarGroup = new THREE.Group();
      pillarGroup.position.set(x, 0, z);

      // Tier 1: Massive Square Carved Base with Niche Relinquary
      const baseGeo = new THREE.BoxGeometry(1.8, 2.2, 1.8);
      const base = new THREE.Mesh(baseGeo, pillarStoneMat);
      base.position.y = 1.1;
      base.castShadow = true;
      base.receiveShadow = true;
      pillarGroup.add(base);

      // Inset carved figure relief in base niche
      const nicheGeo = new THREE.BoxGeometry(0.8, 1.4, 0.1);
      const nicheL = new THREE.Mesh(nicheGeo, wallStoneMat);
      nicheL.position.set(0, 1.1, x < 0 ? 0.91 : -0.91);
      pillarGroup.add(nicheL);

      // Stepped transition
      const stepGeo = new THREE.BoxGeometry(1.6, 0.4, 1.6);
      const step = new THREE.Mesh(stepGeo, pillarStoneMat);
      step.position.y = 2.4;
      pillarGroup.add(step);

      // Tier 2: Octagonal Carved Column Shaft
      const shaftGeo = new THREE.CylinderGeometry(0.65, 0.72, 6.2, 8);
      const shaft = new THREE.Mesh(shaftGeo, pillarStoneMat);
      shaft.position.y = 5.7;
      shaft.castShadow = true;
      pillarGroup.add(shaft);

      // Tier 3: Ring Moldings & Upper Stepped Bracket Capital
      const ringGeo = new THREE.TorusGeometry(0.75, 0.08, 8, 16);
      ringGeo.rotateX(Math.PI / 2);
      const ring = new THREE.Mesh(ringGeo, goldOrnamentMat);
      ring.position.y = 8.8;
      pillarGroup.add(ring);

      const capGeo = new THREE.BoxGeometry(1.9, 0.9, 1.9);
      const cap = new THREE.Mesh(capGeo, pillarStoneMat);
      cap.position.y = 9.4;
      pillarGroup.add(cap);

      this.sanctuaryGroup.add(pillarGroup);
      this.pillars.push({ x, z, radius: 1.0 });
    });

    // 6. Scattered Rubble & Broken Masonry along floor & pillar bases
    for (let i = 0; i < 28; i++) {
      const s = 0.2 + Math.random() * 0.45;
      const rubbleGeo = new THREE.BoxGeometry(s, s * 0.7, s * 1.2);
      const rubble = new THREE.Mesh(rubbleGeo, rubbleMat);

      // Scatter near pillars or side walls
      const side = Math.random() > 0.5 ? 1 : -1;
      const rx = (side * (3.8 + Math.random() * 2.5));
      const rz = (Math.random() - 0.5) * 40;
      rubble.position.set(rx, s * 0.35, rz);
      rubble.rotation.set(Math.random(), Math.random(), Math.random());
      rubble.castShadow = true;
      this.sanctuaryGroup.add(rubble);
    }

    // 7. Central Carved Stone Pedestal & Tilted Tablet (at x=0, z=0)
    // Directly illuminated under the skylight
    this.pedestal = new THREE.Group();
    this.pedestal.position.set(0, 0, 0);

    // Ornate square-stepped carved plinth matching the artwork
    const pBase = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.35, 2.0), pillarStoneMat);
    pBase.position.y = 0.175;
    this.pedestal.add(pBase);

    const pMid = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.85, 1.5), pillarStoneMat);
    pMid.position.y = 0.775;
    pMid.castShadow = true;
    this.pedestal.add(pMid);

    // Golden relief band on pedestal
    const pBand = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.16, 1.54), goldOrnamentMat);
    pBand.position.y = 0.75;
    this.pedestal.add(pBand);

    const pTop = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.25, 1.7), pillarStoneMat);
    pTop.position.y = 1.325;
    this.pedestal.add(pTop);

    // Slanted Ancient Memory Tablet (tilted upright toward Aariv)
    const tabletGeo = new THREE.BoxGeometry(1.1, 0.9, 0.14);
    tabletGeo.rotateX(-0.25); // Tilted facing approaching player
    this.tabletMesh = new THREE.Mesh(tabletGeo, pillarStoneMat);
    this.tabletMesh.position.set(0, 1.85, 0.05);
    this.tabletMesh.castShadow = true;
    this.pedestal.add(this.tabletMesh);

    // Tablet Rune Inscription Face (glowing memory seal)
    const runeFaceGeo = new THREE.BoxGeometry(0.95, 0.75, 0.02);
    runeFaceGeo.rotateX(-0.25);
    this.tabletRuneMat = new THREE.MeshStandardMaterial({
      color: 0x22180e,
      emissive: 0xb8860b,
      emissiveIntensity: 0.25,
      roughness: 0.4
    });
    this.tabletRuneMesh = new THREE.Mesh(runeFaceGeo, this.tabletRuneMat);
    this.tabletRuneMesh.position.set(0, 1.85, 0.13);
    this.pedestal.add(this.tabletRuneMesh);

    // 5 Glowing Astra Runes matching "SCENE 3 - PUZZLE COMPLETED AND ANCIENT DOOR OPENING":
    // 1. Dharti (Earth): Yellow-gold circular emblem at top-left
    // 2. Jal (Water): Cyan-blue wave emblem at top-right
    // 3. Vayu (Wind): White-silver vortex swirl at center-left
    // 4. Agni (Fire): Fiery orange flame emblem at center
    // 5. Aakash (Space): Celestial violet rune at center-right
    this.tabletRunes = [];
    const runeDefs = [
      { name: "dharti", col: 0xffea79, emiss: 0xd97706, x: -0.27, y: 0.22, w: 0.18, h: 0.18 },
      { name: "jal",    col: 0x67e8f9, emiss: 0x0284c7, x: 0.27,  y: 0.22, w: 0.18, h: 0.15 },
      { name: "vayu",   col: 0xf1f5f9, emiss: 0x94a3b8, x: -0.29, y: -0.16, w: 0.16, h: 0.16 },
      { name: "agni",   col: 0xff782d, emiss: 0xc2410c, x: 0.0,   y: -0.15, w: 0.18, h: 0.20 },
      { name: "aakash", col: 0xd8b4fe, emiss: 0x9333ea, x: 0.29,  y: -0.16, w: 0.16, h: 0.18 }
    ];

    runeDefs.forEach(r => {
      const rMat = new THREE.MeshStandardMaterial({
        color: r.col,
        emissive: r.emiss,
        emissiveIntensity: 0.35,
        roughness: 0.2,
        metalness: 0.1
      });
      const rGeo = new THREE.BoxGeometry(r.w, r.h, 0.03);
      rGeo.rotateX(-0.25);
      const rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.position.set(r.x, 1.85 + r.y * 0.96, 0.14 - r.y * 0.24);
      this.pedestal.add(rMesh);
      this.tabletRunes.push({ mesh: rMesh, mat: rMat, def: r });
    });

    // Soft warm point light hovering over pedestal tablet
    this.pedestalLight = new THREE.PointLight(0xffdf88, 0.6, 5.0);
    this.pedestalLight.position.set(0, 2.3, 0.6);
    this.pedestal.add(this.pedestalLight);

    this.sanctuaryGroup.add(this.pedestal);

    // 8. Sealed Ancient Doorway at Far End (z = -23.5)
    this._buildSealedDoorway(pillarStoneMat, woodDoorMat);

    // 9. Radiant Volumetric Godrays & Dust Motes
    this._buildGodraysAndDust();
  }

  _buildSealedDoorway(frameMat, doorMat) {
    const doorFrameGroup = new THREE.Group();
    doorFrameGroup.position.set(0, 0, -23.6);

    // Outer Stone Portal Arch / Massive Carved Jambs matching Artwork
    const jambGeo = new THREE.BoxGeometry(1.8, 9.4, 1.4);
    const leftJamb = new THREE.Mesh(jambGeo, frameMat);
    leftJamb.position.set(-3.9, 4.7, 0);
    leftJamb.castShadow = true;
    leftJamb.receiveShadow = true;
    doorFrameGroup.add(leftJamb);

    const rightJamb = new THREE.Mesh(jambGeo, frameMat);
    rightJamb.position.set(3.9, 4.7, 0);
    rightJamb.castShadow = true;
    rightJamb.receiveShadow = true;
    doorFrameGroup.add(rightJamb);

    // Carved Lintel Beam
    const lintelGeo = new THREE.BoxGeometry(9.6, 2.0, 1.6);
    const lintel = new THREE.Mesh(lintelGeo, frameMat);
    lintel.position.set(0, 9.7, 0);
    lintel.castShadow = true;
    doorFrameGroup.add(lintel);

    // Stepped Threshold
    const threshGeo = new THREE.BoxGeometry(7.0, 0.4, 2.2);
    const thresh = new THREE.Mesh(threshGeo, frameMat);
    thresh.position.set(0, 0.2, 0);
    doorFrameGroup.add(thresh);

    // Left and Right Hinged Double Doors (Pivoting outwards like in user reference image)
    const doorSlabGeo = new THREE.BoxGeometry(3.05, 8.4, 0.65);
    const reliefGeo = new THREE.BoxGeometry(2.35, 3.5, 0.12);

    // Left Door Pivot (Hinge at x = -3.05)
    this.doorLeftPivot = new THREE.Group();
    this.doorLeftPivot.position.set(-3.05, 4.2, 0);

    this.doorLeft = new THREE.Mesh(doorSlabGeo, doorMat);
    this.doorLeft.position.set(1.525, 0, 0); // centered from pivot
    this.doorLeft.castShadow = true;
    this.doorLeft.receiveShadow = true;
    this.doorLeftPivot.add(this.doorLeft);

    // Carved relief panels on left door
    const lReliefTop = new THREE.Mesh(reliefGeo, frameMat);
    lReliefTop.position.set(1.525, 2.0, 0.35);
    this.doorLeftPivot.add(lReliefTop);

    const lReliefBot = new THREE.Mesh(reliefGeo, frameMat);
    lReliefBot.position.set(1.525, -2.0, 0.35);
    this.doorLeftPivot.add(lReliefBot);

    doorFrameGroup.add(this.doorLeftPivot);

    // Right Door Pivot (Hinge at x = 3.05)
    this.doorRightPivot = new THREE.Group();
    this.doorRightPivot.position.set(3.05, 4.2, 0);

    this.doorRight = new THREE.Mesh(doorSlabGeo, doorMat);
    this.doorRight.position.set(-1.525, 0, 0); // centered from pivot
    this.doorRight.castShadow = true;
    this.doorRight.receiveShadow = true;
    this.doorRightPivot.add(this.doorRight);

    // Carved relief panels on right door
    const rReliefTop = new THREE.Mesh(reliefGeo, frameMat);
    rReliefTop.position.set(-1.525, 2.0, 0.35);
    this.doorRightPivot.add(rReliefTop);

    const rReliefBot = new THREE.Mesh(reliefGeo, frameMat);
    rReliefBot.position.set(-1.525, -2.0, 0.35);
    this.doorRightPivot.add(rReliefBot);

    doorFrameGroup.add(this.doorRightPivot);

    // Outdoor sunlit walkway and colonnade visible through doorway
    const outdoorWalkGeo = new THREE.BoxGeometry(6.4, 0.3, 22.0);
    const outdoorWalk = new THREE.Mesh(outdoorWalkGeo, frameMat);
    outdoorWalk.position.set(0, 0.15, -11.0);
    outdoorWalk.receiveShadow = true;
    doorFrameGroup.add(outdoorWalk);

    // Warm outdoor sunlight flood plane behind door
    const outdoorLightGeo = new THREE.PlaneGeometry(8.0, 9.5);
    const outdoorLightMat = new THREE.MeshBasicMaterial({
      color: 0xfff6cf,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.0
    });
    this.outdoorLightMesh = new THREE.Mesh(outdoorLightGeo, outdoorLightMat);
    this.outdoorLightMesh.position.set(0, 4.5, -2.2);
    doorFrameGroup.add(this.outdoorLightMesh);

    // Directional sunlight beam streaming in through open portal
    this.portalSunLight = new THREE.DirectionalLight(0xfffae0, 0.0);
    this.portalSunLight.position.set(0, 7.0, -25.0);
    this.portalSunLight.target.position.set(0, 1.0, 0);
    doorFrameGroup.add(this.portalSunLight);
    doorFrameGroup.add(this.portalSunLight.target);

    // Volumetric Sunbeam / Godray cutting through doorway into sanctuary
    const doorRayGeo = new THREE.CylinderGeometry(0.5, 4.8, 18.0, 16, 1, true);
    doorRayGeo.rotateX(-Math.PI / 2);
    const doorRayMat = new THREE.MeshBasicMaterial({
      color: 0xffe28a,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.doorGodray = new THREE.Mesh(doorRayGeo, doorRayMat);
    this.doorGodray.position.set(0, 4.0, 8.5);
    doorFrameGroup.add(this.doorGodray);

    // Burst Debris & Rubble System (Stone fragments falling when seal breaks)
    this.doorDebris = [];
    const debrisCount = 42;
    for (let i = 0; i < debrisCount; i++) {
      const sz = 0.07 + Math.random() * 0.18;
      const dGeo = Math.random() > 0.5 ?
        new THREE.DodecahedronGeometry(sz, 0) :
        new THREE.BoxGeometry(sz, sz * 0.8, sz * 1.2);
      const dMesh = new THREE.Mesh(dGeo, frameMat);
      dMesh.visible = false;
      doorFrameGroup.add(dMesh);

      this.doorDebris.push({
        mesh: dMesh,
        active: false,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 2.2,
          Math.random() * 1.8 + 0.6,
          Math.random() * 2.4 + 1.2
        ),
        rot: new THREE.Vector3(Math.random() * 4, Math.random() * 4, Math.random() * 4)
      });
    }

    // Expanding Dust Cloud Puffs
    this.doorDustPuffs = [];
    const dustMat = new THREE.MeshBasicMaterial({
      color: 0xdec69a,
      transparent: true,
      opacity: 0.0,
      depthWrite: false
    });
    for (let i = 0; i < 10; i++) {
      const pMesh = new THREE.Mesh(new THREE.SphereGeometry(0.7, 8, 8), dustMat.clone());
      pMesh.position.set((Math.random() - 0.5) * 3.5, 1.0 + Math.random() * 6.0, 0.5);
      doorFrameGroup.add(pMesh);
      this.doorDustPuffs.push(pMesh);
    }

    this.sanctuaryGroup.add(doorFrameGroup);
  }

  _buildGodraysAndDust() {
    // Two large angled golden godrays coming from ceiling skylights directly onto pedestal
    const rayGeo = new THREE.CylinderGeometry(0.8, 3.8, 12.0, 16, 1, true);
    const rayMat = new THREE.MeshBasicMaterial({
      color: 0xffdf88, // Radiant golden warm sunlight
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    // Primary Godray (Overhead onto pedestal at z=0)
    const ray1 = new THREE.Mesh(rayGeo, rayMat);
    ray1.position.set(0, 5.5, 0.5);
    ray1.rotation.x = -0.12;
    this.sanctuaryGroup.add(ray1);
    this.godrays.push(ray1);

    // Secondary Godray (Slightly further forward)
    const ray2 = new THREE.Mesh(rayGeo, rayMat);
    ray2.position.set(0, 5.5, -5.5);
    ray2.rotation.x = 0.08;
    this.sanctuaryGroup.add(ray2);
    this.godrays.push(ray2);

    // Floating Golden Dust Motes in the light beams
    const dustCount = 550;
    const dustGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(dustCount * 3);

    for (let i = 0; i < dustCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 10;
      positions[i + 1] = Math.random() * 9 + 0.3;
      positions[i + 2] = (Math.random() - 0.5) * 44;
    }
    dustGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const dustMat = new THREE.PointsMaterial({
      color: 0xffe294,
      size: 0.09,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending
    });
    this.dustParticles = new THREE.Points(dustGeo, dustMat);
    this.sanctuaryGroup.add(this.dustParticles);
  }

  _buildPeacefulWorld() {
    const grassMat = new THREE.MeshStandardMaterial({ color: 0x486432, roughness: 0.85 });
    const mountainMat = new THREE.MeshStandardMaterial({ color: 0x3d434d, roughness: 0.9 });
    const riverMat = new THREE.MeshStandardMaterial({
      color: 0x3282b8,
      roughness: 0.2,
      transparent: true,
      opacity: 0.85
    });
    const ruinMat = new THREE.MeshStandardMaterial({ color: 0x6e5741, roughness: 0.8 });

    // Mountain pass terrain
    const terrainGeo = new THREE.PlaneGeometry(80, 80, 32, 32);
    terrainGeo.rotateX(-Math.PI / 2);
    const pos = terrainGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, Math.sin(x * 0.1) * 1.5 + Math.cos(z * 0.08) * 2.0);
    }
    terrainGeo.computeVertexNormals();

    const terrain = new THREE.Mesh(terrainGeo, grassMat);
    terrain.position.set(0, -0.5, 0);
    terrain.receiveShadow = true;
    this.peacefulGroup.add(terrain);

    // Distant mountain peaks
    for (let i = -3; i <= 3; i++) {
      const peak = new THREE.Mesh(new THREE.ConeGeometry(8 + Math.random() * 5, 24, 8), mountainMat);
      peak.position.set(i * 14 + (Math.random() - 0.5) * 4, 8, -45 - Math.random() * 10);
      this.peacefulGroup.add(peak);
    }

    // Overgrown Ancient Ruins
    for (let i = 0; i < 6; i++) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 4.5, 8), ruinMat);
      col.position.set((Math.random() - 0.5) * 20, 2.0, (Math.random() - 0.5) * 25);
      col.rotation.z = (Math.random() - 0.5) * 0.3;
      col.castShadow = true;
      this.peacefulGroup.add(col);
    }

    // River
    const river = new THREE.Mesh(new THREE.PlaneGeometry(6, 60), riverMat);
    river.rotateX(-Math.PI / 2);
    river.position.set(8, -0.2, 0);
    this.peacefulGroup.add(river);
  }

  _buildVillage() {
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x6e5843, roughness: 0.95 });
    const houseWallMat = new THREE.MeshStandardMaterial({ color: 0x8c7355, roughness: 0.9 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0xa84a2a, roughness: 0.7 });

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), groundMat);
    ground.rotateX(-Math.PI / 2);
    ground.receiveShadow = true;
    this.villageGroup.add(ground);

    const houseCoords = [
      [-12, -8], [12, -8],
      [-14, 8],  [14, 8]
    ];

    houseCoords.forEach(([hx, hz]) => {
      const houseGroup = new THREE.Group();
      houseGroup.position.set(hx, 0, hz);

      const walls = new THREE.Mesh(new THREE.BoxGeometry(7, 4.5, 6), houseWallMat);
      walls.position.y = 2.25;
      walls.castShadow = true;
      houseGroup.add(walls);

      const roof = new THREE.Mesh(new THREE.ConeGeometry(5.5, 2.8, 4), roofMat);
      roof.position.y = 5.6;
      roof.rotation.y = Math.PI / 4;
      houseGroup.add(roof);

      this.villageGroup.add(houseGroup);
    });

    // Central Plinth & Grandmother NPC
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 3.0, 0.6, 16), groundMat);
    plinth.position.set(0, 0.3, -5);
    this.villageGroup.add(plinth);

    this.grandmother = this._buildGrandmother();
    this.grandmother.position.set(0, 0, -4.5);
    this.villageGroup.add(this.grandmother);
  }

  _buildGrandmother() {
    const group = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xbf8e67, roughness: 0.7 });
    const sariMat = new THREE.MeshStandardMaterial({ color: 0xded5c5, roughness: 0.8 });
    const borderMat = new THREE.MeshStandardMaterial({ color: 0x8b2500, roughness: 0.6 });

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 1.4, 12), sariMat);
    body.position.y = 0.9;
    group.add(body);

    const border = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.04, 8, 16), borderMat);
    border.position.y = 0.4;
    border.rotateX(Math.PI / 2);
    group.add(border);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), skinMat);
    head.position.y = 1.75;
    group.add(head);

    const drape = new THREE.Mesh(new THREE.SphereGeometry(0.27, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2), sariMat);
    drape.position.y = 1.78;
    group.add(drape);

    return group;
  }

  activateGlowingRunes() {
    if (this.tabletRunes) {
      this.tabletRunes.forEach(r => {
        r.mesh.visible = true;
        r.mat.emissiveIntensity = 2.4;
      });
    }
    if (this.pedestalLight) {
      this.pedestalLight.intensity = 2.8;
    }
  }

  openAncientDoor() {
    this.isDoorOpening = true;
    this.activateGlowingRunes();
  }

  openSanctuaryDoor() {
    this.isDoorOpening = true;
    this.doorOpenProgress = 1.0;
    if (this.doorLeftPivot && this.doorRightPivot) {
      this.doorLeftPivot.rotation.y = -1.48;
      this.doorRightPivot.rotation.y = 1.48;
    }
    if (this.doorGodray) {
      this.doorGodray.material.opacity = 0.45;
      this.doorGodray.scale.set(1.0, 1.0, 1.0);
    }
    if (this.outdoorLightMesh) {
      this.outdoorLightMesh.material.opacity = 0.95;
    }
    if (this.portalSunLight) {
      this.portalSunLight.intensity = 3.5;
    }
    this.activateGlowingRunes();
  }

  update(dt = 0.016) {
    // 1. Dust motes float animation
    if (this.dustParticles) {
      const pos = this.dustParticles.geometry.attributes.position;
      const t = performance.now() * 0.001;
      for (let i = 1; i < pos.count * 3; i += 3) {
        pos.array[i] += Math.sin(t + i) * 0.005;
        if (pos.array[i] > 9.5) pos.array[i] = 0.3;
      }
      pos.needsUpdate = true;
    }

    // 2. Godrays gentle shimmer
    if (this.godrays.length > 0) {
      const pulse = 0.18 + Math.sin(performance.now() * 0.002) * 0.04;
      this.godrays.forEach(r => r.material.opacity = pulse);
    }

    // 3. Ancient Door Opening Animation matching "SCENE 3 - PUZZLE COMPLETED AND ANCIENT DOOR OPENING"
    if (this.isDoorOpening && this.doorOpenProgress < 1.0) {
      this.doorOpenProgress = Math.min(1.0, this.doorOpenProgress + dt * 0.22); // majestic 4.5s opening

      // Smooth easing curve
      const p = this.doorOpenProgress;
      const ease = p * p * (3 - 2 * p); // smoothstep

      if (this.doorLeftPivot && this.doorRightPivot) {
        // Hinged double doors pivot outward into the sunlight
        this.doorLeftPivot.rotation.y = -ease * 1.48; // ~85 deg outward
        this.doorRightPivot.rotation.y = ease * 1.48;
      }

      // Volumetric sunbeam intensifies and expands
      if (this.doorGodray) {
        this.doorGodray.material.opacity = Math.min(0.48, ease * 0.52);
        this.doorGodray.scale.set(Math.max(0.01, ease), 1.0, Math.min(1.0, ease * 1.3));
      }

      // Outdoor sunlight plane & directional light flood
      if (this.outdoorLightMesh) {
        this.outdoorLightMesh.material.opacity = Math.min(0.96, ease * 1.15);
      }
      if (this.portalSunLight) {
        this.portalSunLight.intensity = ease * 3.6;
      }

      // Update falling stone debris
      if (this.doorDebris) {
        this.doorDebris.forEach((deb, idx) => {
          if (!deb.active && p > 0.06 + idx * 0.015) {
            deb.active = true;
            deb.mesh.visible = true;
            deb.mesh.position.set((Math.random() - 0.5) * 1.6, 3.5 + Math.random() * 4.5, 0.2);
          }
          if (deb.active) {
            deb.mesh.position.addScaledVector(deb.vel, dt);
            deb.vel.y -= 9.8 * dt; // gravity
            deb.mesh.rotation.x += deb.rot.x * dt;
            deb.mesh.rotation.y += deb.rot.y * dt;
            if (deb.mesh.position.y <= 0.15) {
              deb.mesh.position.y = 0.15;
              deb.vel.set(0, 0, 0);
            }
          }
        });
      }

      // Dust puffs billowing from seal
      if (this.doorDustPuffs) {
        this.doorDustPuffs.forEach((puff, idx) => {
          if (p > 0.05) {
            puff.material.opacity = Math.max(0, (1.0 - p) * 0.28);
            puff.scale.addScalar(dt * 0.6);
            puff.position.z += dt * 1.1;
          }
        });
      }

      // Tablet runes flare up and pulse with vibrant divine resonance
      if (this.tabletRunes) {
        const pulse = 1.0 + Math.sin(performance.now() * 0.006) * 0.25;
        this.tabletRunes.forEach(r => {
          r.mat.emissiveIntensity = Math.min(2.8, ease * 2.5) * pulse;
        });
      }
      if (this.pedestalLight) {
        this.pedestalLight.intensity = 0.8 + ease * 2.4;
      }
    }
  }

  switchEnvironment(envName) {
    this.sanctuaryGroup.visible = envName === "sanctuary";
    this.peacefulGroup.visible = envName === "peaceful";
    this.villageGroup.visible = envName === "village";
  }
}
