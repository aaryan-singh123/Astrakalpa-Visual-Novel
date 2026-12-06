/**
 * THE LOST ASTRAS — CHAPTER 5: THE LOST PATH OF AAKASH
 * Level Architecture: Ancient Indian Celestial Temple, Sky Islands & Sacred Ruins
 */

import * as THREE from 'three';

export class LevelBuilder {
  constructor(scene, physics) {
    this.scene = scene;
    this.physics = physics;

    // Moving cloud meshes for animation
    this.cloudMeshes = [];
    this.runes = [];

    // Shared reusable materials for performance
    this.initMaterials();
  }

  initMaterials() {
    // Weathered Ancient Sandstone (Temple stone)
    this.stoneMat = new THREE.MeshStandardMaterial({
      color: 0x9a8b78,
      roughness: 0.85,
      metalness: 0.12
    });

    // Darker Carved Basalt / Obsidian
    this.darkStoneMat = new THREE.MeshStandardMaterial({
      color: 0x3d3942,
      roughness: 0.8,
      metalness: 0.2
    });

    // Antique Indian Gold
    this.goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.35,
      metalness: 0.85
    });

    // Celestial Cosmic Blue Rune Glow
    this.cyanRuneMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 2.2,
      roughness: 0.3
    });

    // Mystical Violet Glow
    this.violetRuneMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x7e22ce,
      emissiveIntensity: 2.5,
      roughness: 0.2
    });

    // Fluffy Atmospheric Cloud Material
    this.cloudMat = new THREE.MeshLambertMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    });
  }

  buildAll() {
    this.buildSkyAndAtmosphere();
    this.buildLighting();
    this.buildDistantFloatingMountains();
    this.buildCloudSea();

    // 1. Starting Island & Ancient Torana Gate
    this.buildStartingIsland();

    // 2. Stage 1 Bridge Piers
    this.buildStage1BridgePiers();

    // 3. Stage 2 Vayu Terrace Island & Gap Chasm
    this.buildStage2Islands();

    // 4. Stage 3 Staircase Cliffs
    this.buildStage3Cliffs();

    // 5. Stage 4 Elevator Tower & Satellite Platforms
    this.buildStage4ElevatorStructure();

    // 6. Upper Temple Complex (Puzzles 1, 2, 3, 4 & Grand Sanctum)
    this.buildUpperTempleComplex();
  }

  // --- Sky, Fog & Celestial Atmosphere ---
  buildSkyAndAtmosphere() {
    // Atmospheric celestial fog
    this.scene.fog = new THREE.FogExp2(0x181a30, 0.0035);

    // Celestial Sky Dome with Gradient Vertex Colors
    const skyGeo = new THREE.SphereGeometry(650, 24, 24);
    const count = skyGeo.attributes.position.count;
    const colors = new Float32Array(count * 3);

    const zenith = new THREE.Color(0x070919); // Deep space cosmic navy
    const horizon = new THREE.Color(0x27244d); // Mystical violet horizon
    const nadir = new THREE.Color(0x0e1322); // Deep cloud mist

    for (let i = 0; i < count; i++) {
      const y = skyGeo.attributes.position.getY(i);
      const normalizedY = y / 650; // -1 to 1

      const c = new THREE.Color();
      if (normalizedY > 0) {
        c.lerpColors(horizon, zenith, Math.pow(normalizedY, 0.7));
      } else {
        c.lerpColors(horizon, nadir, Math.pow(-normalizedY, 0.8));
      }

      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    skyGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const skyMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      side: THREE.BackSide
    });

    const skyMesh = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(skyMesh);
  }

  // --- Lighting ---
  buildLighting() {
    // Ambient Celestial Light
    const hemiLight = new THREE.HemisphereLight(0x818cf8, 0x1e1b4b, 0.9);
    this.scene.add(hemiLight);

    // Main Sun Directional Light (Golden hour through mountain clouds)
    const sunLight = new THREE.DirectionalLight(0xfef08a, 1.8);
    sunLight.position.set(120, 220, -100);
    sunLight.castShadow = false;
    sunLight.shadow.mapSize.width = 512;
    sunLight.shadow.mapSize.height = 512;
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 600;
    const d = 160;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    this.scene.add(sunLight);

    // Warm Secondary Fill Light
    const fillLight = new THREE.DirectionalLight(0xc084fc, 0.7);
    fillLight.position.set(-120, 150, 120);
    this.scene.add(fillLight);
  }

  // --- Distant Floating Peaks ---
  buildDistantFloatingMountains() {
    const mountainGeo = new THREE.ConeGeometry(45, 120, 6);
    const mountainMat = new THREE.MeshStandardMaterial({
      color: 0x1e1b38,
      roughness: 0.9,
      metalness: 0.1
    });

    const positions = [
      [-180, 40, -150], [210, 80, -120], [-260, 90, 80],
      [240, 110, 250], [-200, 130, 400], [280, 160, 500]
    ];

    positions.forEach(([x, y, z]) => {
      const peak = new THREE.Mesh(mountainGeo, mountainMat);
      peak.position.set(x, y, z);
      peak.rotation.y = Math.random() * Math.PI;
      peak.scale.set(1 + Math.random() * 0.8, 1 + Math.random() * 0.5, 1 + Math.random() * 0.8);
      this.scene.add(peak);

      // Inverted floating rock base underneath
      const baseGeo = new THREE.ConeGeometry(45, 80, 6);
      const base = new THREE.Mesh(baseGeo, mountainMat);
      base.position.set(x, y - 90, z);
      base.rotation.x = Math.PI;
      this.scene.add(base);
    });
  }

  // --- Cloud Ocean Layer ---
  buildCloudSea() {
    const cloudPuffGeo = new THREE.DodecahedronGeometry(14, 1);
    for (let i = 0; i < 48; i++) {
      const puff = new THREE.Mesh(cloudPuffGeo, this.cloudMat);
      const x = (Math.random() - 0.5) * 500;
      const y = -15 + (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 600 + 250;
      puff.position.set(x, y, z);
      puff.scale.set(1.5 + Math.random() * 2.0, 0.6 + Math.random() * 0.5, 1.5 + Math.random() * 2.0);
      this.scene.add(puff);
      this.cloudMeshes.push({
        mesh: puff,
        speedX: (Math.random() - 0.5) * 0.8,
        speedZ: 0.4 + Math.random() * 0.6
      });
    }
  }

  // --- 1. Starting Island & Gate ---
  buildStartingIsland() {
    const islandGroup = new THREE.Group();

    // Main octagonal stone terrace
    const mainPlazaGeo = new THREE.CylinderGeometry(14, 11, 4, 8);
    const mainPlaza = new THREE.Mesh(mainPlazaGeo, this.stoneMat);
    mainPlaza.position.set(0, 8, 0);
    mainPlaza.receiveShadow = true;
    mainPlaza.castShadow = true;
    islandGroup.add(mainPlaza);
    this.physics.registerCollider(mainPlaza);

    // Inverted floating stalactite underneath island
    const rockBottomGeo = new THREE.ConeGeometry(12, 28, 8);
    const rockBottom = new THREE.Mesh(rockBottomGeo, this.darkStoneMat);
    rockBottom.position.set(0, -8, 0);
    rockBottom.rotation.x = Math.PI;
    islandGroup.add(rockBottom);

    // Carved Lotus Center Emblem
    const lotusCenterGeo = new THREE.CylinderGeometry(3.5, 3.5, 0.15, 16);
    const lotusCenter = new THREE.Mesh(lotusCenterGeo, this.goldMat);
    lotusCenter.position.set(0, 10.08, 0);
    islandGroup.add(lotusCenter);

    // Ancient Sanskrit Inscription Pillar Gateway (Torana)
    const toranaGroup = this.createAncientTorana(0, 10, 12);
    islandGroup.add(toranaGroup);

    // 4 Corner Shakti Peeth Pillars
    const cornerOffsets = [[-8, -8], [8, -8], [-8, 8], [8, 8]];
    cornerOffsets.forEach(([cx, cz]) => {
      const pillar = this.createVedicPillar(cx, 10, cz, 6.5);
      islandGroup.add(pillar);
    });

    this.scene.add(islandGroup);
  }

  // --- 2. Stage 1 Bridge Piers ---
  buildStage1BridgePiers() {
    // Massive broken stone bridge piers flanking the crossing (spaced wide at X = +/-18 to frame wide S-curve)
    [30, 65, 100, 125].forEach(z => {
      [-18.0, 18.0].forEach(x => {
        const pierGeo = new THREE.CylinderGeometry(1.8, 2.4, 28, 8);
        const pier = new THREE.Mesh(pierGeo, this.stoneMat);
        pier.position.set(x, 2, z);
        pier.castShadow = true;
        this.scene.add(pier);
        this.physics.registerCollider(pier);

        // Gold carved capital
        const capGeo = new THREE.BoxGeometry(4.0, 0.8, 4.0);
        const cap = new THREE.Mesh(capGeo, this.goldMat);
        cap.position.set(x, 16, z);
        this.scene.add(cap);
      });
    });

    // Bridge end safe landing platform (Checkpoint 1) - Positioned at Z = 129
    const landingGeo = new THREE.CylinderGeometry(7.5, 6.0, 3.5, 8);
    const landing = new THREE.Mesh(landingGeo, this.stoneMat);
    landing.position.set(0, 8.25, 129);
    landing.receiveShadow = true;
    landing.castShadow = true;
    this.scene.add(landing);
    this.physics.registerCollider(landing);

    // Floating rock base
    const baseGeo = new THREE.ConeGeometry(6.5, 20, 8);
    const base = new THREE.Mesh(baseGeo, this.darkStoneMat);
    base.position.set(0, -3.5, 129);
    base.rotation.x = Math.PI;
    this.scene.add(base);
  }

  // --- 3. Stage 2 Vayu Terrace & Gap Islands ---
  buildStage2Islands() {
    // Stepping island in mid-chasm
    const midIslandGeo = new THREE.CylinderGeometry(6, 4.5, 3, 8);
    const midIsland = new THREE.Mesh(midIslandGeo, this.stoneMat);
    midIsland.position.set(16, 18, 155);
    midIsland.receiveShadow = true;
    this.scene.add(midIsland);
    this.physics.registerCollider(midIsland);

    const midBase = new THREE.ConeGeometry(5, 14, 6);
    const mbMesh = new THREE.Mesh(midBase, this.darkStoneMat);
    mbMesh.position.set(16, 9, 155);
    mbMesh.rotation.x = Math.PI;
    this.scene.add(mbMesh);

    // Destination Island of Stage 2 (Checkpoint 2)
    const island2Geo = new THREE.CylinderGeometry(10.5, 8.5, 4, 8);
    const island2 = new THREE.Mesh(island2Geo, this.stoneMat);
    island2.position.set(0, 28, 215);
    island2.receiveShadow = true;
    island2.castShadow = true;
    this.scene.add(island2);
    this.physics.registerCollider(island2);

    const base2Geo = new THREE.ConeGeometry(9.0, 22, 8);
    const base2 = new THREE.Mesh(base2Geo, this.darkStoneMat);
    base2.position.set(0, 13, 215);
    base2.rotation.x = Math.PI;
    this.scene.add(base2);

    // --- 3.5 Sacred Hollow Sky Chasm & Floating Lotus Stepping Stones ---
    this.buildSacredWaterPool();
  }

  // Sacred Temple Stepping Stones across the Open Hollow Sky Chasm
  // The flanking solid floor, ghats, and water foundation have been removed to create
  // the requested hollow space: slipping off the stones drops the player into the sky abyss.
  buildSacredWaterPool() {
    const chasmGroup = new THREE.Group();

    // 4 Floating Sacred Stepping Platforms across the Open Sky Chasm
    // Gaps: ~4.5m center-to-center (air gap ~1.6m - 1.8m), completely solvable with normal jump
    const steppingStones = [
      { pos: [0, 27.8, 228.0], size: [4.4, 0.8, 3.8] },
      { pos: [-1.8, 28.5, 233.0], size: [4.2, 0.8, 3.8] },
      { pos: [1.8, 28.9, 237.5], size: [4.2, 0.8, 3.8] },
      { pos: [0, 29.2, 242.0], size: [6.8, 1.0, 4.2] } // Exit terrace leading into Stage 3 staircase
    ];

    steppingStones.forEach(ws => {
      const sGeo = new THREE.BoxGeometry(...ws.size);
      const sMesh = new THREE.Mesh(sGeo, this.stoneMat);
      sMesh.position.set(...ws.pos);
      sMesh.receiveShadow = true;
      sMesh.castShadow = true;
      chasmGroup.add(sMesh);
      this.physics.registerCollider(sMesh);

      // Gold inlay mandala medallion on stepping stones
      const goldRimGeo = new THREE.CylinderGeometry(ws.size[0] * 0.35, ws.size[0] * 0.35, 0.05, 12);
      const goldRim = new THREE.Mesh(goldRimGeo, this.goldMat);
      goldRim.position.set(ws.pos[0], ws.pos[1] + ws.size[1] / 2 + 0.02, ws.pos[2]);
      chasmGroup.add(goldRim);

      // Inverted floating stone cone underneath each stepping stone
      const coneHeight = 3.6;
      const coneGeo = new THREE.ConeGeometry(ws.size[0] * 0.38, coneHeight, 6);
      const cone = new THREE.Mesh(coneGeo, this.darkStoneMat);
      cone.position.set(ws.pos[0], ws.pos[1] - coneHeight / 2 - 0.2, ws.pos[2]);
      cone.rotation.x = Math.PI;
      cone.castShadow = true;
      chasmGroup.add(cone);
    });

    // Distant floating ruined temple pillars at chasm flanks (X = +-10, no colliders)
    // for authentic celestial atmosphere without catching or blocking falling players
    [-10, 10].forEach(px => {
      const ruinPedestalGeo = new THREE.CylinderGeometry(1.6, 1.2, 1.0, 6);
      const ruinPedestal = new THREE.Mesh(ruinPedestalGeo, this.darkStoneMat);
      ruinPedestal.position.set(px, 26.0, 234);
      chasmGroup.add(ruinPedestal);

      const lampPillar = this.createVedicPillar(px, 26.5, 234, 5.0);
      chasmGroup.add(lampPillar);
    });

    this.scene.add(chasmGroup);
  }

  // --- 4. Stage 3 Staircase Cliffs ---
  buildStage3Cliffs() {
    // Flanking colossal mountain ruins around the vertical rock climb
    const leftCliffGeo = new THREE.BoxGeometry(16, 75, 45);
    const leftCliff = new THREE.Mesh(leftCliffGeo, this.darkStoneMat);
    leftCliff.position.set(-24, 55, 265);
    this.scene.add(leftCliff);
    this.physics.registerCollider(leftCliff);

    const rightCliffGeo = new THREE.BoxGeometry(16, 75, 45);
    const rightCliff = new THREE.Mesh(rightCliffGeo, this.darkStoneMat);
    rightCliff.position.set(24, 55, 265);
    this.scene.add(rightCliff);
    this.physics.registerCollider(rightCliff);

    // Destination Landing of Stage 3 (Base of Elevator, Checkpoint 3)
    // Architected with ZERO overhang over the sky stones (Stones 10, 11, 12, 13).
    // The main landing terrace is centered at Z = 322 with a welcoming front threshold at Z = 308.5.
    // There is 100% open sky clearance above every stone, completely eliminating collision glitches!
    const topLandingGroup = new THREE.Group();

    // Main sanctuary terrace platform (Z: 308.5 -> 335.5, Y surface = 63.0)
    const topLandingGeo = new THREE.CylinderGeometry(13.5, 10.5, 3.0, 8);
    const topLanding = new THREE.Mesh(topLandingGeo, this.stoneMat);
    topLanding.position.set(0, 61.5, 322); // Top surface at 61.5 + 1.5 = 63.0
    topLanding.receiveShadow = true;
    topLandingGroup.add(topLanding);
    this.physics.registerCollider(topLanding);

    // Front approach entrance threshold (bridges Z: 306.8 -> 310.2 smoothly from Stone 13)
    const thresholdGeo = new THREE.BoxGeometry(7.2, 2.0, 3.5);
    const threshold = new THREE.Mesh(thresholdGeo, this.stoneMat);
    threshold.position.set(0, 62.0, 308.5); // Top surface at 63.0
    threshold.receiveShadow = true;
    topLandingGroup.add(threshold);
    this.physics.registerCollider(threshold);

    // Decorative golden inlay rim on the terrace entrance threshold
    const goldRimGeo = new THREE.BoxGeometry(7.4, 0.08, 0.6);
    const goldRim = new THREE.Mesh(goldRimGeo, this.goldMat);
    goldRim.position.set(0, 63.04, 307.0);
    topLandingGroup.add(goldRim);

    // Inverted celestial cone foundation beneath sanctuary (centered at Z = 322, completely clear of path)
    const baseConeGeo = new THREE.ConeGeometry(9.5, 16.0, 8);
    const baseCone = new THREE.Mesh(baseConeGeo, this.darkStoneMat);
    baseCone.position.set(0, 52.0, 322);
    baseCone.rotation.x = Math.PI;
    topLandingGroup.add(baseCone);

    this.scene.add(topLandingGroup);
  }

  // --- 5. Stage 4 Elevator Tower & Satellite Platforms ---
  buildStage4ElevatorStructure() {
    // 4 Gigantic Towering Shakti Pillars flanking the elevator shaft
    const pillarPositions = [[-9, -9], [9, -9], [-9, 9], [9, 9]];
    pillarPositions.forEach(([px, pz]) => {
      const shaftPillar = this.createVedicPillar(px, 65, 335 + pz, 62);
      this.scene.add(shaftPillar);
      this.physics.registerCollider(shaftPillar);
    });

    // 3 Satellite Platforms for the Energy Stones (surface level with terrace at Y = 63.0):
    // Platform 1 (West: Agni Shakti)
    const plat1Geo = new THREE.CylinderGeometry(4.5, 3.5, 2.5, 6);
    const plat1 = new THREE.Mesh(plat1Geo, this.stoneMat);
    plat1.position.set(-22, 61.75, 335); // Top surface at 61.75 + 1.25 = 63.0
    this.scene.add(plat1);
    this.physics.registerCollider(plat1);

    // Stepping bridge to West platform
    const bridge1Geo = new THREE.BoxGeometry(10, 0.8, 3);
    const bridge1 = new THREE.Mesh(bridge1Geo, this.stoneMat);
    bridge1.position.set(-13, 62.6, 335); // Top surface at 62.6 + 0.4 = 63.0
    this.scene.add(bridge1);
    this.physics.registerCollider(bridge1);

    // Platform 2 (East: Jala Shakti)
    const plat2 = new THREE.Mesh(plat1Geo, this.stoneMat);
    plat2.position.set(22, 61.75, 335); // Top surface at 63.0
    this.scene.add(plat2);
    this.physics.registerCollider(plat2);

    const bridge2 = new THREE.Mesh(bridge1Geo, this.stoneMat);
    bridge2.position.set(13, 62.6, 335); // Top surface at 63.0
    this.scene.add(bridge2);
    this.physics.registerCollider(bridge2);

    // Platform 3 (North: Vayu Shakti)
    const plat3Geo = new THREE.CylinderGeometry(4.5, 3.5, 2.5, 6);
    const plat3 = new THREE.Mesh(plat3Geo, this.stoneMat);
    plat3.position.set(0, 61.75, 360); // Top surface at 63.0
    this.scene.add(plat3);
    this.physics.registerCollider(plat3);

    const bridge3Geo = new THREE.BoxGeometry(3, 0.8, 12);
    const bridge3 = new THREE.Mesh(bridge3Geo, this.stoneMat);
    bridge3.position.set(0, 62.6, 348); // Top surface at 63.0
    this.scene.add(bridge3);
    this.physics.registerCollider(bridge3);
  }

  // --- 6. Upper Temple Complex (Puzzles 1-4 & Grand Sanctum) ---
  buildUpperTempleComplex() {
    // Elevated Courtyard ($Y = 125, Z \approx 390 \to 680$)
    const courtyardGeo = new THREE.BoxGeometry(38, 4, 300);
    const courtyard = new THREE.Mesh(courtyardGeo, this.stoneMat);
    courtyard.position.set(0, 123, 535);
    courtyard.receiveShadow = true;
    courtyard.castShadow = true;
    this.scene.add(courtyard);
    this.physics.registerCollider(courtyard);

    // Colonnade Pillars along Courtyard edges
    for (let z = 390; z <= 640; z += 24) {
      [-17, 17].forEach(x => {
        const pillar = this.createVedicPillar(x, 125, z, 10);
        this.scene.add(pillar);
        this.physics.registerCollider(pillar);
      });
    }

    // Chamber 1 Doorway Arch ($Z = 425$)
    this.door1 = this.createGateStructure(0, 125, 435);
    this.scene.add(this.door1.group);

    // Chamber 2 Gateway Arch ($Z = 490$)
    this.door2 = this.createGateStructure(0, 125, 500);
    this.scene.add(this.door2.group);

    // Chamber 3 Gateway Arch ($Z = 550$)
    this.door3 = this.createGateStructure(0, 125, 560);
    this.scene.add(this.door3.group);

    // Chamber 4 Gateway Arch ($Z = 615$)
    this.door4 = this.createGateStructure(0, 125, 625);
    this.scene.add(this.door4.group);

    // Grand Sanctum Facade of Aakash Temple ($Z = 665$)
    this.buildGrandTempleFacade();
  }

  // Grand Golden-Domed Shakti Peeth Facade & Sanctum
  buildGrandTempleFacade() {
    const templeGroup = new THREE.Group();
    templeGroup.position.set(0, 125, 665);

    // Tiered Mandapa Base
    const base1 = new THREE.Mesh(new THREE.BoxGeometry(45, 6, 32), this.stoneMat);
    base1.position.y = 3;
    templeGroup.add(base1);
    this.physics.registerCollider(base1);

    // Grand Temple Columns
    [-15, -9, 9, 15].forEach(x => {
      const col = this.createVedicPillar(x, 6, 0, 18);
      templeGroup.add(col);
    });

    // Massive Shikhara / Dome Tower
    const domeTowerGeo = new THREE.CylinderGeometry(14, 18, 35, 12);
    const domeTower = new THREE.Mesh(domeTowerGeo, this.stoneMat);
    domeTower.position.set(0, 38, -12);
    templeGroup.add(domeTower);

    // Golden Kalash Finial on Dome Top
    const kalashGeo = new THREE.SphereGeometry(6, 12, 12);
    const kalash = new THREE.Mesh(kalashGeo, this.goldMat);
    kalash.position.set(0, 58, -12);
    templeGroup.add(kalash);

    const finialGeo = new THREE.ConeGeometry(2.5, 9, 8);
    const finial = new THREE.Mesh(finialGeo, this.goldMat);
    finial.position.set(0, 68, -12);
    templeGroup.add(finial);

    // Massive Temple Entrance Portal with sliding double doors
    this.grandLeftDoor = new THREE.Mesh(new THREE.BoxGeometry(6, 16, 1.2), this.goldMat);
    this.grandLeftDoor.position.set(-3, 14, 2);
    templeGroup.add(this.grandLeftDoor);

    this.grandRightDoor = new THREE.Mesh(new THREE.BoxGeometry(6, 16, 1.2), this.goldMat);
    this.grandRightDoor.position.set(3, 14, 2);
    templeGroup.add(this.grandRightDoor);

    // Pedestal inside the sanctum holding the Aakash Astra
    const pedestalGeo = new THREE.CylinderGeometry(1.5, 2.0, 3.5, 8);
    const pedestal = new THREE.Mesh(pedestalGeo, this.darkStoneMat);
    pedestal.position.set(0, 8, -8);
    templeGroup.add(pedestal);

    // Glowing legendary AAKASH ASTRA
    this.aakashAstraGroup = new THREE.Group();
    this.aakashAstraGroup.position.set(0, 12.5, -8);

    const astraCoreGeo = new THREE.OctahedronGeometry(1.2, 0);
    const astraCore = new THREE.Mesh(astraCoreGeo, new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 3.5,
      roughness: 0.1
    }));
    this.aakashAstraGroup.add(astraCore);

    // Cosmic spinning rings around Astra
    const ringGeo1 = new THREE.TorusGeometry(2.2, 0.08, 8, 24);
    const ringMesh1 = new THREE.Mesh(ringGeo1, this.goldMat);
    this.aakashAstraGroup.add(ringMesh1);
    this.astraRing1 = ringMesh1;

    const ringGeo2 = new THREE.TorusGeometry(3.0, 0.08, 8, 24);
    const ringMesh2 = new THREE.Mesh(ringGeo2, this.cyanRuneMat);
    ringMesh2.rotation.x = Math.PI / 2;
    this.aakashAstraGroup.add(ringMesh2);
    this.astraRing2 = ringMesh2;

    // Divine Astra Light Beacon
    const astraLight = new THREE.PointLight(0x38bdf8, 4.0, 35);
    this.aakashAstraGroup.add(astraLight);

    templeGroup.add(this.aakashAstraGroup);
    this.scene.add(templeGroup);
  }

  // --- Helper: Ancient Vedic Pillar with Kalash & Fluting ---
  createVedicPillar(x, y, z, height = 7.0) {
    const group = new THREE.Group();
    group.position.set(x, y, z);

    // Base plinth
    const baseGeo = new THREE.BoxGeometry(2.0, 1.2, 2.0);
    const base = new THREE.Mesh(baseGeo, this.stoneMat);
    base.position.y = 0.6;
    group.add(base);

    // Shaft
    const shaftGeo = new THREE.CylinderGeometry(0.7, 0.85, height - 2.2, 8);
    const shaft = new THREE.Mesh(shaftGeo, this.stoneMat);
    shaft.position.y = (height - 2.2) / 2 + 1.2;
    group.add(shaft);

    // Capital & Gold Kalash
    const capGeo = new THREE.BoxGeometry(2.2, 0.8, 2.2);
    const cap = new THREE.Mesh(capGeo, this.goldMat);
    cap.position.y = height - 0.4;
    group.add(cap);

    return group;
  }

  // --- Helper: Ancient Gate Structure with sliding doors & full-width blocking walls ---
  createGateStructure(x, y, z) {
    const group = new THREE.Group();
    group.position.set(x, y, z);

    // Left & Right full-width blocking walls (covers the hollow space completely to the courtyard edge)
    // Courtyard is width 38 (-19 to +19). Door opening is from -5.8 to +5.8.
    [-13.15, 13.15].forEach(wx => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(14.7, 14, 3.2), this.stoneMat);
      wall.position.set(wx, 7, 0);
      wall.castShadow = true;
      wall.receiveShadow = true;
      group.add(wall);
      this.physics.registerCollider(wall);

      // Decorative carved pilaster flanking the doorway
      const innerPillar = this.createVedicPillar(wx > 0 ? 6.8 : -6.8, 0, 0, 13);
      group.add(innerPillar);

      // Decorative outer edge pillar
      const outerPillar = this.createVedicPillar(wx > 0 ? 19.5 : -19.5, 0, 0, 14);
      group.add(outerPillar);
      this.physics.registerCollider(outerPillar);
    });

    // Central lintel beam across doorway opening
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(12.8, 2.5, 3.5), this.goldMat);
    lintel.position.set(0, 13.2, 0);
    group.add(lintel);
    this.physics.registerCollider(lintel);

    // Upper grand cornice across the entire wall width (41m wide)
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(41, 1.8, 4.0), this.stoneMat);
    cornice.position.set(0, 14.8, 0);
    group.add(cornice);
    this.physics.registerCollider(cornice);

    // Movable stone door slab (centered in doorway between -5.8 and +5.8)
    const doorSlab = new THREE.Mesh(new THREE.BoxGeometry(11.6, 12, 1.4), this.darkStoneMat);
    doorSlab.position.set(0, 6, 0);
    group.add(doorSlab);
    this.physics.registerCollider(doorSlab);

    return { group, doorSlab, isOpen: false };
  }

  // --- Helper: Torana Entrance Arch ---
  createAncientTorana(x, y, z) {
    const group = new THREE.Group();
    group.position.set(x, y, z);

    [-4.5, 4.5].forEach(px => {
      const pillar = this.createVedicPillar(px, 0, 0, 7.5);
      group.add(pillar);
      this.physics.registerCollider(pillar);
    });

    // Arch Beam with Gold Runes
    const beam = new THREE.Mesh(new THREE.BoxGeometry(12, 1.2, 1.4), this.goldMat);
    beam.position.set(0, 7.6, 0);
    group.add(beam);

    return group;
  }

  // Update animated clouds & astra rings each frame
  update(dt, elapsedTime) {
    // Drifting clouds
    for (const c of this.cloudMeshes) {
      c.mesh.position.x += c.speedX * dt;
      c.mesh.position.z += c.speedZ * dt;
      if (c.mesh.position.z > 650) {
        c.mesh.position.z = -150;
      }
    }

    // Spin Aakash Astra rings in final sanctum
    if (this.astraRing1 && this.astraRing2) {
      this.astraRing1.rotation.y += 0.8 * dt;
      this.astraRing1.rotation.z += 0.4 * dt;
      this.astraRing2.rotation.x += 0.6 * dt;
      this.astraRing2.rotation.y += 0.9 * dt;
    }
  }
}

