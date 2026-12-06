/**
 * ASTROKALP: CHAPTER 5 — KAALDHAR'S ILLUSION MAZE
 * Grand-Scale 80m x 80m Dimensional Labyrinths with Wide Corridors,
 * 100% Mathematically Solvable Arterial Paths, True vs Trick Mirror Deductions,
 * and the Ancient Truth Observation Mirror System.
 */

class StageManager {
  constructor(scene, player, cameraController) {
    this.scene = scene;
    this.player = player;
    this.cameraController = cameraController;

    this.currentRealm = 'A'; // 'A', 'B', 'C', 'D'
    this.currentStageNum = 1;
    this.colliders = [];
    this.realmColliders = { A: [], B: [], C: [], D: [] };
    this.animatedObjects = [];
    this.portalLights = [];
    this.isWarping = false;

    // Truth Vision state
    this.isTruthVisionActive = false;
    this.truthVisionTimer = 0;
    this.truthVisionDuration = 18;
    this.truthBeam = null;
    this.lastResonanceTime = 0;
    this.last5sChimeTime = 0;
    this.last10sChimeTime = 0;

    // Dimensions: 80m x 80m per realm
    this.mazeSize = 80;
    this.halfSize = 40;

    // Structured data for high-resolution mini-map
    this.mazeWalls = { A: [], B: [], C: [], D: [] };
    this.mazeMirrors = { A: [], B: [], C: [], D: [] };

    this.stageState = {
      visitedRealms: { A: true, B: false, C: false, D: false },
      finalCoreSolved: false,
      mazeCRelays: { 1: false, 2: false, 3: false },
      mazeCPuzzleSolved: false,
      mazeDControls: { 1: false, 2: false, 3: false, 4: false },
      mazeDMiddleSphereAwake: false
    };
    this.gearRelayMeshes = {};
    this.sanctumControlMeshes = {};
    this.shiftingBridges = {};
    this.c4Barrier = null;
    this.c4TrueBeam = null;
    this.c4LockGlyphs = [];
    this.roadConduits = { 1: [], 2: [], 3: [], main: [] };

    // Textures & Materials
    this.ancientMossyWallTex = window.TextureGenerator.createAncientMossyWallTexture();
    this.ancientMossyWallTex.repeat.set(3, 2);
    this.mossyFloorTex = window.TextureGenerator.createMossyFlagstoneFloorTexture();
    this.mossyFloorTex.repeat.set(8, 8);
    this.mistTex = window.TextureGenerator.createMistTexture();

    // Maze B: Dark polished stone with glowing red runes & wet reflective floor
    this.crimsonRuneWallTex = window.TextureGenerator.createDarkCrimsonRuneWallTexture();
    this.crimsonRuneWallTex.repeat.set(3, 2);
    this.wetReflectiveFloorTex = window.TextureGenerator.createWetReflectiveBlackFloorTexture();
    this.wetReflectiveFloorTex.repeat.set(8, 8);
    this.crimsonInfinityMirrorTex = window.TextureGenerator.createCrimsonInfinityMirrorTexture();

    this.stoneWallTex = window.TextureGenerator.createStoneWallTexture();
    this.stoneWallTex.repeat.set(3, 2);
    this.floorTileTex = window.TextureGenerator.createFloorTileTexture();
    this.floorTileTex.repeat.set(8, 8);
    this.goldTrimTex = window.TextureGenerator.createGoldTrimTexture();

    // Thematic Materials - CPU-Optimized MeshLambertMaterial (Fast per-vertex diffuse without GPU microfacet overhead)
    // Maze A: Ancient mossy ruined stone
    this.wallMatA = new THREE.MeshLambertMaterial({
      map: this.ancientMossyWallTex
    });
    this.floorMatA = new THREE.MeshLambertMaterial({
      map: this.mossyFloorTex
    });

    // Maze B: Dark polished stone carved with glowing red runes & wet reflective floor
    this.wallMatB = new THREE.MeshLambertMaterial({
      map: this.crimsonRuneWallTex
    });
    this.floorMatB = new THREE.MeshLambertMaterial({
      map: this.wetReflectiveFloorTex
    });

    this.darkObsidianMat = new THREE.MeshLambertMaterial({
      color: 0x242836
    });
    this.crimsonRuneGlowMat = new THREE.MeshBasicMaterial({
      color: 0xff2550
    });

    // Maze C: Mechanical Interlocking Cubes & Suspended Catwalks (The Shifting Labyrinth)
    this.mechanicalCubeTex = window.TextureGenerator.createMechanicalCubeTexture();
    this.mechanicalCubeTex.repeat.set(1, 1);
    this.catwalkGratingTex = window.TextureGenerator.createCatwalkGratingTexture();
    this.catwalkGratingTex.repeat.set(1, 4);
    this.mechanicalPortalTex = window.TextureGenerator.createMechanicalPortalTexture();

    this.cubeMatC = new THREE.MeshLambertMaterial({
      map: this.mechanicalCubeTex
    });
    this.catwalkMatC = new THREE.MeshLambertMaterial({
      map: this.catwalkGratingTex
    });
    this.metalGirderMat = new THREE.MeshLambertMaterial({
      color: 0x3d4352
    });
    this.amberGlowMat = new THREE.MeshBasicMaterial({
      color: 0xffa028
    });
    this.sapphireGemMat = new THREE.MeshBasicMaterial({
      color: 0x48d8ff
    });

    this.wallMatC = this.cubeMatC;
    // Maze D: Grand Golden Sanctum Colonnade, Inlaid Beam Walkways & Baroque Mirrors
    this.sandstoneRunicPillarTex = window.TextureGenerator.createSandstoneRunicPillarTexture();
    this.sandstoneRunicPillarTex.repeat.set(1, 1);
    this.sandstoneBeamFloorTex = window.TextureGenerator.createSandstoneBeamFloorTexture();
    this.sandstoneBeamFloorTex.repeat.set(1, 1);
    this.baroqueMirrorTex = window.TextureGenerator.createBaroqueGildedMirrorTexture();
    this.normalMirrorGlassTex = window.TextureGenerator.createNormalMirrorGlassTexture();
    this.sandstoneWallTex = window.TextureGenerator.createSandstoneWallTexture();
    this.sandstoneWallTex.repeat.set(3, 2);

    this.pillarMatD = new THREE.MeshLambertMaterial({
      map: this.sandstoneRunicPillarTex
    });
    this.floorMatD = new THREE.MeshLambertMaterial({
      map: this.sandstoneBeamFloorTex
    });
    this.wallMatD = new THREE.MeshLambertMaterial({
      map: this.sandstoneWallTex
    });
    this.lintelMatD = new THREE.MeshLambertMaterial({
      map: this.sandstoneWallTex
    });
    this.cyanRunicGlowMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff
    });
    this.baroqueGoldMat = new THREE.MeshLambertMaterial({
      map: this.goldTrimTex,
      color: 0xffd978
    });

    this.goldMaterial = new THREE.MeshLambertMaterial({ map: this.goldTrimTex });

    // Ancient Ruin vegetation & bioluminescent materials
    this.vineMat = new THREE.MeshStandardMaterial({
      color: 0x244c22,
      roughness: 0.85,
      metalness: 0.05
    });
    this.mossMat = new THREE.MeshStandardMaterial({
      color: 0x3e7236,
      roughness: 0.9,
      metalness: 0.02
    });
    this.mushroomCapMat = new THREE.MeshStandardMaterial({
      color: 0x36ebd0,
      emissive: 0x36ebd0,
      emissiveIntensity: 0.92,
      roughness: 0.28,
      metalness: 0.1
    });
    this.mushroomStemMat = new THREE.MeshStandardMaterial({
      color: 0xd2f5ee,
      roughness: 0.65,
      metalness: 0.05
    });

    // Build the 4 Grand Labyrinths
    this.buildAllMazes();
  }

  getRealmFromCoords(x, z) {
    if (x < 110 && z < 110) return 'A';
    if (x >= 110 && z < 110) return 'B';
    if (x >= 110 && z >= 110) return 'C';
    return 'D';
  }

  getActiveColliders() {
    const realm = this.currentRealm || 'A';
    if (this.realmColliders && this.realmColliders[realm]) {
      return this.realmColliders[realm];
    }
    return this.colliders;
  }

  addBoxCollider(minX, maxX, minZ, maxZ, minY = -2, maxY = 8, isPlatform = false, height = 0) {
    const centerX = (minX + maxX) * 0.5;
    const centerZ = (minZ + maxZ) * 0.5;
    const realm = this.getRealmFromCoords(centerX, centerZ);
    const col = {
      type: 'box',
      minX, maxX, minZ, maxZ, minY, maxY,
      isPlatform, height,
      enabled: true,
      realm: realm
    };
    this.colliders.push(col);
    if (!this.realmColliders) this.realmColliders = { A: [], B: [], C: [], D: [] };
    if (!this.realmColliders[realm]) this.realmColliders[realm] = [];
    this.realmColliders[realm].push(col);
    return col;
  }

  addCylinderCollider(x, z, radius) {
    const realm = this.getRealmFromCoords(x, z);
    const col = { type: 'cylinder', x, z, radius, enabled: true, realm: realm };
    this.colliders.push(col);
    if (!this.realmColliders) this.realmColliders = { A: [], B: [], C: [], D: [] };
    if (!this.realmColliders[realm]) this.realmColliders[realm] = [];
    this.realmColliders[realm].push(col);
    return col;
  }

  createWall(realm, x, z, w, d, mat, H = 7.5) {
    const geo = new THREE.BoxGeometry(w, H, d);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, H / 2, z);
    mesh.updateMatrix();
    mesh.matrixAutoUpdate = false; // CPU optimization: freezes matrix computation for static maze walls
    this.scene.add(mesh);

    this.addBoxCollider(x - w / 2, x + w / 2, z - d / 2, z + d / 2);

    // Save for mini-map rendering
    this.mazeWalls[realm].push({ x, z, w, d });
    return mesh;
  }

  createTorch(x, y, z, color = 0x56e9ff) {
    // Torch provides constant decorative flame without causing harsh light falloff
    const light = new THREE.PointLight(color, 0.4, 8);
    light.position.set(x, y, z);
    light.updateMatrix();
    light.matrixAutoUpdate = false;
    this.scene.add(light);

    // Visual flame mesh
    const flameGeo = new THREE.SphereGeometry(0.2, 6, 6);
    const flameMat = new THREE.MeshBasicMaterial({ color });
    const flame = new THREE.Mesh(flameGeo, flameMat);
    flame.position.set(x, y, z);
    flame.updateMatrix();
    flame.matrixAutoUpdate = false;
    this.scene.add(flame);
  }

  createPillar(x, z, mat, height = 11, radius = 0.9) {
    const geo = new THREE.CylinderGeometry(radius, radius * 1.15, height, 10);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, height / 2, z);
    mesh.updateMatrix();
    mesh.matrixAutoUpdate = false;
    this.scene.add(mesh);
    this.addCylinderCollider(x, z, radius);
    return mesh;
  }

  // --- ANCIENT RUINS ARCHITECTURAL GENERATORS (Maze A) ---

  // Majestic Weathered Romanesque Stone Archway spanning corridors
  createArchway(realm, x, z, angle, span = 4.4, height = 5.2, isBroken = false) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.rotation.y = angle;
    this.scene.add(group);

    const halfSpan = span * 0.5;
    const archMat = (realm === 'D') ? this.wallMatD : ((realm === 'B') ? this.wallMatB : this.wallMatA);

    // Left Column Pillar
    const leftPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.44, height, 12),
      archMat
    );
    leftPillar.position.set(-halfSpan, height * 0.5, 0);
    leftPillar.castShadow = true;
    leftPillar.receiveShadow = true;
    group.add(leftPillar);

    // Left Plinth & Capital
    const plinthGeo = new THREE.BoxGeometry(0.9, 0.45, 0.9);
    const leftPlinth = new THREE.Mesh(plinthGeo, archMat);
    leftPlinth.position.set(-halfSpan, 0.22, 0);
    group.add(leftPlinth);

    const leftCap = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.35, 0.95), archMat);
    leftCap.position.set(-halfSpan, height, 0);
    group.add(leftCap);

    // Left Pillar Creeping Ivy Vines (ruins of A only)
    if (realm === 'A') {
      for (let v = 0; v < 3; v++) {
        const vineRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 6, 12), this.vineMat);
        vineRing.position.set(-halfSpan, 1.2 + v * 1.4, 0);
        vineRing.rotation.x = Math.PI / 2 + (v * 0.2);
        group.add(vineRing);
      }
    }

    // Right Column Pillar (if broken, cut lower with debris)
    const rHeight = isBroken ? height * 0.48 : height;
    const rightPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.44, rHeight, 12),
      archMat
    );
    rightPillar.position.set(halfSpan, rHeight * 0.5, 0);
    rightPillar.castShadow = true;
    rightPillar.receiveShadow = true;
    group.add(rightPillar);

    const rightPlinth = new THREE.Mesh(plinthGeo, archMat);
    rightPlinth.position.set(halfSpan, 0.22, 0);
    group.add(rightPlinth);

    if (!isBroken) {
      const rightCap = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.35, 0.95), archMat);
      rightCap.position.set(halfSpan, height, 0);
      group.add(rightCap);

      if (realm === 'A') {
        for (let v = 0; v < 3; v++) {
          const vineRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 6, 12), this.vineMat);
          vineRing.position.set(halfSpan, 1.2 + v * 1.4, 0);
          vineRing.rotation.x = Math.PI / 2 - (v * 0.2);
          group.add(vineRing);
        }
      }

      // Semicircular Stone Arch Voussoirs
      const archGeo = new THREE.TorusGeometry(halfSpan, 0.38, 8, 16, Math.PI);
      const archMesh = new THREE.Mesh(archGeo, archMat);
      archMesh.position.set(0, height, 0);
      archMesh.castShadow = true;
      group.add(archMesh);

      // Keystone Block at peak
      const keystoneGeo = new THREE.BoxGeometry(0.7, 0.55, 0.85);
      const keystone = new THREE.Mesh(keystoneGeo, archMat);
      keystone.position.set(0, height + halfSpan, 0);
      group.add(keystone);

      // Ivy foliage hanging from keystone
      if (realm === 'A') {
        const ivyHang = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.8, 0.15), this.vineMat);
        ivyHang.position.set(0, height + halfSpan - 0.4, 0.3);
        group.add(ivyHang);
      }
    } else {
      // Broken arch: fractured left arch remnant and fallen stone blocks below
      const brokenArchGeo = new THREE.TorusGeometry(halfSpan, 0.38, 8, 10, Math.PI * 0.45);
      const brokenArchMesh = new THREE.Mesh(brokenArchGeo, archMat);
      brokenArchMesh.position.set(0, height, 0);
      group.add(brokenArchMesh);

      // Fallen stone blocks on right side
      const fallen1 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.6, 0.7), archMat);
      fallen1.position.set(halfSpan * 0.7, 0.3, 0.4);
      fallen1.rotation.set(0.2, 0.5, 0.1);
      group.add(fallen1);

      const fallen2 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, 0.6), archMat);
      fallen2.position.set(halfSpan * 0.9, 0.25, -0.3);
      fallen2.rotation.set(-0.3, 0.2, 0.4);
      group.add(fallen2);
    }

    // Cylindrical colliders on side pillars to keep central path open
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const lpX = x - halfSpan * cosA;
    const lpZ = z - halfSpan * sinA;
    const rpX = x + halfSpan * cosA;
    const rpZ = z + halfSpan * sinA;

    this.addCylinderCollider(lpX, lpZ, 0.55);
    this.addCylinderCollider(rpX, rpZ, 0.55);

    return group;
  }

  // Crumbling / Broken Stone Pillar with Ivy
  createRuinedPillar(realm, x, z, height = 7.5, isBroken = false) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    this.scene.add(group);

    const actualHeight = isBroken ? Math.min(height, 3.8) : height;

    const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 1.2), this.wallMatA);
    baseMesh.position.y = 0.25;
    group.add(baseMesh);

    const shaftMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.48, 0.54, actualHeight, 14),
      this.wallMatA
    );
    shaftMesh.position.y = actualHeight * 0.5 + 0.25;
    shaftMesh.castShadow = true;
    shaftMesh.receiveShadow = true;
    group.add(shaftMesh);

    if (!isBroken) {
      const capMesh = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.45, 1.25), this.wallMatA);
      capMesh.position.y = actualHeight + 0.45;
      group.add(capMesh);
    } else {
      // Jagged fracture slab on top
      const jagged = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.35, 0.6), this.wallMatA);
      jagged.position.set(0.1, actualHeight + 0.35, -0.05);
      jagged.rotation.set(0.2, 0.4, 0.3);
      group.add(jagged);

      // Fallen pillar drum at base
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.48, 0.8, 10), this.wallMatA);
      drum.position.set(0.75, 0.4, 0.6);
      drum.rotation.z = Math.PI / 2;
      group.add(drum);
    }

    // Ivy vines wrapping around pillar
    for (let i = 0; i < 2; i++) {
      const vine = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.045, 6, 12), this.vineMat);
      vine.position.y = 1.0 + i * 1.2;
      vine.rotation.x = Math.PI / 2 + (i % 2 === 0 ? 0.25 : -0.25);
      group.add(vine);
    }

    this.addCylinderCollider(x, z, 0.7);
    return group;
  }

  // Ancient Standing Runic Megalith / Stele with glowing inscription
  createRunicMegalith(realm, x, z, rotY = 0, tilt = 0.12) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.rotation.y = rotY;
    group.rotation.z = tilt;
    this.scene.add(group);

    // Weathered standing stone stele
    const steleGeo = new THREE.BoxGeometry(1.4, 3.4, 0.75);
    const steleMesh = new THREE.Mesh(steleGeo, this.wallMatA);
    steleMesh.position.y = 1.7;
    steleMesh.castShadow = true;
    steleMesh.receiveShadow = true;
    group.add(steleMesh);

    // Glowing carved Astrokalp ancient rune on face
    const runeTex = window.TextureGenerator.createRuneTexture('cyan');
    const runePlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 1.1),
      new THREE.MeshBasicMaterial({
        map: runeTex,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide
      })
    );
    runePlane.position.set(0, 1.85, 0.385);
    group.add(runePlane);

    // Moss patch at base
    const mossBase = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 0.25, 8), this.mossMat);
    mossBase.position.y = 0.12;
    group.add(mossBase);

    this.addBoxCollider(x - 0.7, x + 0.7, z - 0.45, z + 0.45);
    return group;
  }

  // Bioluminescent Glowing Mushroom Cluster (Mystical Fungi)
  createMushroomCluster(x, z, count = 7, lightColor = 0x3df5d5) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    this.scene.add(group);

    // Local subtle cyan bioluminescent point light
    const light = new THREE.PointLight(lightColor, 0.4, 6.0);
    light.position.set(0, 0.45, 0);
    group.add(light);

    // Cluster of mushrooms of varied heights & angles
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const dist = 0.15 + Math.random() * 0.55;
      const mx = Math.cos(angle) * dist;
      const mz = Math.sin(angle) * dist;

      const stemH = 0.18 + Math.random() * 0.25;
      const capR = 0.06 + Math.random() * 0.08;

      const mGroup = new THREE.Group();
      mGroup.position.set(mx, 0, mz);
      mGroup.rotation.y = Math.random() * Math.PI * 2;
      mGroup.rotation.z = (Math.random() - 0.5) * 0.25;
      group.add(mGroup);

      // Stem
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.022, stemH, 6),
        this.mushroomStemMat
      );
      stem.position.y = stemH * 0.5;
      mGroup.add(stem);

      // Glowing Dome Cap
      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(capR, 8, 8, 0, Math.PI * 2, 0, Math.PI * 0.58),
        this.mushroomCapMat
      );
      cap.position.y = stemH;
      mGroup.add(cap);
    }
    return group;
  }

  // Fallen Stone Blocks & Debris Rubble
  createRubblePile(realm, x, z) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    this.scene.add(group);

    const blocks = [
      { w: 0.8, h: 0.5, d: 0.7, px: 0, py: 0.25, pz: 0, rx: 0.2, ry: 0.4, rz: 0.1 },
      { w: 0.6, h: 0.4, d: 0.6, px: 0.4, py: 0.2, pz: 0.3, rx: -0.3, ry: 0.2, rz: 0.3 },
      { w: 0.5, h: 0.3, d: 0.5, px: -0.35, py: 0.15, pz: -0.25, rx: 0.1, ry: -0.5, rz: 0.2 }
    ];

    blocks.forEach(b => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), this.wallMatA);
      mesh.position.set(b.px, b.py, b.pz);
      mesh.rotation.set(b.rx, b.ry, b.rz);
      mesh.castShadow = true;
      group.add(mesh);
    });

    const moss = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 0.12, 8), this.mossMat);
    moss.position.y = 0.06;
    group.add(moss);

    this.addBoxCollider(x - 0.6, x + 0.6, z - 0.6, z + 0.6);
    return group;
  }

  // Low-lying Drifting Corridor Mist / Fog Plane
  createCorridorMist(x, z, size = 16) {
    const mistGeo = new THREE.PlaneGeometry(size, size);
    const mistMat = new THREE.MeshBasicMaterial({
      map: this.mistTex,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const mistMesh = new THREE.Mesh(mistGeo, mistMat);
    mistMesh.rotation.x = -Math.PI / 2;
    mistMesh.position.set(x, 0.45, z);
    this.scene.add(mistMesh);

    this.animatedObjects.push({
      realm: this.getRealmFromCoords(x, z),
      update: (delta, time) => {
        mistMesh.rotation.z += delta * 0.02;
        mistMesh.position.y = 0.45 + Math.sin(time * 0.6 + x) * 0.08;
      }
    });
    return mistMesh;
  }

  // Moonlit Water Puddle Reflection Decal
  createWaterPuddle(x, z, radX = 3.2, radZ = 2.4) {
    const puddleGeo = new THREE.PlaneGeometry(radX * 2, radZ * 2);
    const puddleMat = new THREE.MeshStandardMaterial({
      color: 0x143238,
      roughness: 0.12,
      metalness: 0.88,
      transparent: true,
      opacity: 0.82
    });
    const puddleMesh = new THREE.Mesh(puddleGeo, puddleMat);
    puddleMesh.rotation.x = -Math.PI / 2;
    puddleMesh.position.set(x, 0.02, z);
    this.scene.add(puddleMesh);

    // Ripple ring
    const rippleGeo = new THREE.RingGeometry(radX * 0.3, radX * 0.35, 16);
    const rippleMat = new THREE.MeshBasicMaterial({
      color: 0x56e9ff,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide
    });
    const ripple = new THREE.Mesh(rippleGeo, rippleMat);
    ripple.rotation.x = -Math.PI / 2;
    ripple.position.set(x, 0.025, z);
    this.scene.add(ripple);

    this.animatedObjects.push({
      realm: this.getRealmFromCoords(x, z),
      update: (delta, time) => {
        const s = 1.0 + Math.sin(time * 1.5 + x) * 0.12;
        ripple.scale.set(s, s, s);
      }
    });
    return puddleMesh;
  }

  // --- MAZE B: CRIMSON RUNIC ARCHITECTURE GENERATORS ---

  // Deceptive Doorway Arch / Hallway Portal
  createDeceptiveDoorway(realm, x, z, angle, width = 4.2, height = 5.4, isFakeAlcove = false, alcoveDepth = 2.8) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.rotation.y = angle;
    this.scene.add(group);

    const halfW = width * 0.5;

    // Left Door Jamb with Carved Glowing Red Runes
    const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.85, height, 0.9), this.wallMatB);
    jambL.position.set(-halfW - 0.42, height * 0.5, 0);
    jambL.castShadow = true;
    jambL.receiveShadow = true;
    group.add(jambL);

    // Right Door Jamb with Carved Glowing Red Runes
    const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.85, height, 0.9), this.wallMatB);
    jambR.position.set(halfW + 0.42, height * 0.5, 0);
    jambR.castShadow = true;
    jambR.receiveShadow = true;
    group.add(jambR);

    // Massive Stone Lintel Header with Rune Inscriptions
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(width + 1.8, 0.9, 1.0), this.wallMatB);
    lintel.position.set(0, height + 0.45, 0);
    lintel.castShadow = true;
    lintel.receiveShadow = true;
    group.add(lintel);

    // Dark polished stone inner portal trim
    const trimTop = new THREE.Mesh(new THREE.BoxGeometry(width, 0.15, 0.92), this.darkObsidianMat);
    trimTop.position.set(0, height, 0);
    group.add(trimTop);

    // Side colliders on doorjambs to keep the central corridor completely open
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const offset = halfW + 0.42;

    const jL_X = x - offset * cosA;
    const jL_Z = z - offset * sinA;
    const jR_X = x + offset * cosA;
    const jR_Z = z + offset * sinA;

    this.addBoxCollider(jL_X - 0.45, jL_X + 0.45, jL_Z - 0.45, jL_Z + 0.45);
    this.addBoxCollider(jR_X - 0.45, jR_X + 0.45, jR_Z - 0.45, jR_Z + 0.45);

    if (isFakeAlcove) {
      // ⭐ Deceptive Doorway: Appears to open into an endless hallway from distance,
      // but features a recessed dead-end with a nested infinity reflection!
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(width, height, 0.6), this.wallMatB);
      backWall.position.set(0, height * 0.5, -alcoveDepth);
      group.add(backWall);

      // Side alcove depth walls
      const sideWallL = new THREE.Mesh(new THREE.BoxGeometry(0.6, height, alcoveDepth), this.wallMatB);
      sideWallL.position.set(-halfW, height * 0.5, -alcoveDepth * 0.5);
      group.add(sideWallL);

      const sideWallR = new THREE.Mesh(new THREE.BoxGeometry(0.6, height, alcoveDepth), this.wallMatB);
      sideWallR.position.set(halfW, height * 0.5, -alcoveDepth * 0.5);
      group.add(sideWallR);

      // Deceptive nested infinity mirror panel on back wall
      const falseMirror = new THREE.Mesh(
        new THREE.PlaneGeometry(width * 0.75, height * 0.75),
        new THREE.MeshStandardMaterial({
          map: this.crimsonInfinityMirrorTex,
          emissive: 0xff1e46,
          emissiveIntensity: 0.45
        })
      );
      falseMirror.position.set(0, height * 0.5, -alcoveDepth + 0.32);
      group.add(falseMirror);

      // Block entry into false alcove wall
      const alcoveCenterX = x - (alcoveDepth * 0.8) * (-sinA);
      const alcoveCenterZ = z - (alcoveDepth * 0.8) * cosA;
      this.addBoxCollider(alcoveCenterX - 1.2, alcoveCenterX + 1.2, alcoveCenterZ - 1.2, alcoveCenterZ + 1.2);
    }

    return group;
  }

  // Crimson Runic Pillar covered on all faces with glowing occult runes
  createCrimsonRunicPillar(realm, x, z, height = 9.0) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    this.scene.add(group);

    // Heavy Plinth Base
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.6, 1.4), this.darkObsidianMat);
    plinth.position.y = 0.3;
    group.add(plinth);

    // Square Pillar Shaft in Runic Stone
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(1.0, height, 1.0), this.wallMatB);
    shaft.position.y = height * 0.5 + 0.3;
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    group.add(shaft);

    // Carved Capital
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.5, 1.45), this.darkObsidianMat);
    cap.position.y = height + 0.55;
    group.add(cap);

    // Ominous Crimson Point Light casting light down corridors
    const light = new THREE.PointLight(0xff1e46, 0.55, 9.0);
    light.position.set(0, 3.5, 0);
    group.add(light);

    this.addBoxCollider(x - 0.7, x + 0.7, z - 0.7, z + 0.7);
    return group;
  }

  // Crimson Fire Brazier Pedestal
  createCrimsonBrazier(x, y, z) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    this.scene.add(group);

    // Dark iron stand
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.45, 1.8, 8), this.darkObsidianMat);
    stand.position.y = 0.9;
    group.add(stand);

    // Fire bowl
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.4, 0.4, 8), this.darkObsidianMat);
    bowl.position.y = 1.9;
    group.add(bowl);

    // Glowing crimson magical flame
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 8), this.crimsonRuneGlowMat);
    flame.position.y = 2.15;
    group.add(flame);

    // Ominous Crimson light
    const light = new THREE.PointLight(0xff1e46, 0.65, 10.0);
    light.position.set(0, 2.3, 0);
    group.add(light);

    this.addCylinderCollider(x, z, 0.5);
    return group;
  }

  // Wet Reflective Floor Puddle Mirror
  createCrimsonFloorReflection(x, z, w = 6.0, d = 4.0) {
    const geo = new THREE.PlaneGeometry(w, d);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x05060a,
      roughness: 0.08,
      metalness: 0.92,
      transparent: true,
      opacity: 0.88
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.02, z);
    this.scene.add(mesh);
    return mesh;
  }

  // --- MECHANICAL SHIFTING LABYRINTH GENERATORS (Maze C) ---

  // Massive Mechanical Interlocking Cube Monolith
  createMechanicalCubeTower(realm, x, z, w = 4.0, d = 4.0, h = 8.0) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, this.cubeMatC);
    mesh.position.set(x, h * 0.5, z);
    mesh.updateMatrix();
    mesh.matrixAutoUpdate = false;
    this.scene.add(mesh);

    this.addBoxCollider(x - w * 0.5, x + w * 0.5, z - d * 0.5, z + d * 0.5);
    this.mazeWalls[realm].push({ x, z, w, d });
    return mesh;
  }

  // Floating Mechanical Cube that rotates in 3D space
  createRotatingMechanicalCube(realm, x, y, z, size = 3.6, rotSpeed = 0.25, tiltX = 0.2, tiltZ = 0.15) {
    const geo = new THREE.BoxGeometry(size, size, size);
    const mesh = new THREE.Mesh(geo, this.cubeMatC);
    mesh.position.set(x, y, z);
    mesh.rotation.x = tiltX;
    mesh.rotation.z = tiltZ;
    this.scene.add(mesh);

    // Dynamic rotation animation
    this.animatedObjects.push({
      realm: realm,
      update: (delta, time) => {
        mesh.rotation.y = time * rotSpeed;
        mesh.rotation.x = tiltX + Math.sin(time * 0.4) * 0.1;
      }
    });

    // Only add collision if cube intersects player height (0m to 2.5m)
    const cubeMinY = y - size * 0.5;
    const cubeMaxY = y + size * 0.5;
    if (cubeMaxY >= 0 && cubeMinY <= 2.5) {
      this.addBoxCollider(x - size * 0.5, x + size * 0.5, z - size * 0.5, z + size * 0.5, cubeMinY, cubeMaxY);
    }
    this.mazeWalls[realm].push({ x, z, w: size, d: size });
    return mesh;
  }

  // Real-time Shifting Architectural Block that slides smoothly along tracks
  createShiftingMechanicalBlock(realm, x, y, z, w = 4.0, d = 4.0, h = 6.0, axis = 'y', distance = 2.5, speed = 0.65, phase = 0) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, this.cubeMatC);
    mesh.position.set(x, y, z);
    this.scene.add(mesh);

    const basePos = mesh.position.clone();
    const col = this.addBoxCollider(x - w * 0.5, x + w * 0.5, z - d * 0.5, z + d * 0.5);

    // Dynamic shifting animation
    this.animatedObjects.push({
      realm: realm,
      update: (delta, time) => {
        const offset = Math.sin(time * speed + phase) * distance;
        if (axis === 'y') {
          mesh.position.y = basePos.y + offset;
        } else if (axis === 'x') {
          mesh.position.x = basePos.x + offset;
          col.minX = mesh.position.x - w * 0.5;
          col.maxX = mesh.position.x + w * 0.5;
        } else if (axis === 'z') {
          mesh.position.z = basePos.z + offset;
          col.minZ = mesh.position.z - d * 0.5;
          col.maxZ = mesh.position.z + d * 0.5;
        }
      }
    });

    this.mazeWalls[realm].push({ x, z, w, d });
    return mesh;
  }

  // Real-time Smooth Moving Labyrinth Wall adding dynamic obstacle & disturbance
  createMovingLabyrinthWall(realm, x, z, w, d, h = 8.0, axis = 'x', distance = 2.4, speed = 0.65, phase = 0) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, this.cubeMatC);
    mesh.position.set(x, h * 0.5, z);
    mesh.matrixAutoUpdate = true;
    this.scene.add(mesh);

    const basePos = mesh.position.clone();
    const col = this.addBoxCollider(x - w * 0.5, x + w * 0.5, z - d * 0.5, z + d * 0.5, -1, h + 1);

    const wallObj = { x, z, w, d };
    if (this.mazeWalls && this.mazeWalls[realm]) {
      this.mazeWalls[realm].push(wallObj);
    }

    this.animatedObjects.push({
      realm: realm,
      update: (delta, time) => {
        const offset = Math.sin(time * speed + phase) * distance;
        if (axis === 'x') {
          mesh.position.x = basePos.x + offset;
          col.minX = mesh.position.x - w * 0.5;
          col.maxX = mesh.position.x + w * 0.5;
          wallObj.x = mesh.position.x;
        } else if (axis === 'z') {
          mesh.position.z = basePos.z + offset;
          col.minZ = mesh.position.z - d * 0.5;
          col.maxZ = mesh.position.z + d * 0.5;
          wallObj.z = mesh.position.z;
        } else if (axis === 'y') {
          mesh.position.y = basePos.y + offset;
          col.minY = mesh.position.y - h * 0.5;
          col.maxY = mesh.position.y + h * 0.5;
        }
      }
    });

    return mesh;
  }

  // Suspended Metal Walkway / Industrial Catwalk Crossing Between Blocks
  createSuspendedCatwalk(realm, x, z, length, width = 3.8, isAlongZ = true, elevation = 0.15, hasRails = true) {
    const group = new THREE.Group();
    const w = isAlongZ ? width : length;
    const d = isAlongZ ? length : width;
    group.position.set(x, elevation, z);

    // Walkway grating slab
    const floorGeo = new THREE.BoxGeometry(w, 0.3, d);
    const floorMesh = new THREE.Mesh(floorGeo, this.catwalkMatC);
    floorMesh.position.y = 0;
    group.add(floorMesh);

    // Left and Right safety trusses / handrails (only when hasRails is true)
    if (hasRails) {
      const railH = 1.1;
      const railThick = 0.12;

      if (isAlongZ) {
        // Side handrails along Z
        const railGeo = new THREE.BoxGeometry(railThick, railH, d);
        const railL = new THREE.Mesh(railGeo, this.metalGirderMat);
        railL.position.set(-w * 0.5 + 0.1, railH * 0.5, 0);
        group.add(railL);

        const railR = new THREE.Mesh(railGeo, this.metalGirderMat);
        railR.position.set(w * 0.5 - 0.1, railH * 0.5, 0);
        group.add(railR);
      } else {
        // Side handrails along X
        const railGeo = new THREE.BoxGeometry(w, railH, railThick);
        const railFront = new THREE.Mesh(railGeo, this.metalGirderMat);
        railFront.position.set(0, railH * 0.5, -d * 0.5 + 0.1);
        group.add(railFront);

        const railBack = new THREE.Mesh(railGeo, this.metalGirderMat);
        railBack.position.set(0, railH * 0.5, d * 0.5 - 0.1);
        group.add(railBack);
      }
    } else {
      // Open intersection hub: Add 4 structural corner support pylons (leaves all 4 corridor mouths wide open!)
      const pylonGeo = new THREE.BoxGeometry(0.35, 1.4, 0.35);
      const halfW = w * 0.5 - 0.25;
      const halfD = d * 0.5 - 0.25;
      const corners = [
        [-halfW, -halfD], [halfW, -halfD],
        [-halfW, halfD], [halfW, halfD]
      ];
      corners.forEach(([px, pz]) => {
        const pylon = new THREE.Mesh(pylonGeo, this.metalGirderMat);
        pylon.position.set(px, 0.7, pz);
        group.add(pylon);
      });
    }

    group.updateMatrix();
    group.matrixAutoUpdate = false;
    this.scene.add(group);

    // Platform collider so player walks seamlessly
    this.addBoxCollider(x - w * 0.5, x + w * 0.5, z - d * 0.5, z + d * 0.5, -1, 3, true, elevation);
    return group;
  }

  // Suspended Catwalk with Continuous Reinforced Walkway
  createBrokenCatwalkWithGap(realm, x, z, length, width = 4.0, isAlongZ = true, gapSize = 2.8, gapOffset = 0, elevation = 0.18) {
    return this.createSuspendedCatwalk(realm, x, z, length, width, isAlongZ, elevation, true);
  }

  // Paved Highway & Road System for Maze C
  createPavedRoad(realm, x, z, width, length, isAlongZ = true, conduitSector = null) {
    const group = new THREE.Group();
    const w = isAlongZ ? width : length;
    const d = isAlongZ ? length : width;
    group.position.set(x, 0.08, z);

    // Main paved road surface slab
    const roadGeo = new THREE.BoxGeometry(w, 0.16, d);
    const roadMesh = new THREE.Mesh(roadGeo, this.catwalkMatC);
    roadMesh.receiveShadow = true;
    group.add(roadMesh);

    // Heavy industrial steel curbs on both edges of the road
    const curbW = isAlongZ ? 0.28 : w;
    const curbD = isAlongZ ? d : 0.28;
    const curbH = 0.22;
    const curbGeo = new THREE.BoxGeometry(curbW, curbH, curbD);
    const curbL = new THREE.Mesh(curbGeo, this.metalGirderMat);
    const curbR = new THREE.Mesh(curbGeo, this.metalGirderMat);
    if (isAlongZ) {
      curbL.position.set(-w * 0.5 + 0.14, curbH * 0.5, 0);
      curbR.position.set(w * 0.5 - 0.14, curbH * 0.5, 0);
    } else {
      curbL.position.set(0, curbH * 0.5, -d * 0.5 + 0.14);
      curbR.position.set(0, curbH * 0.5, d * 0.5 - 0.14);
    }
    group.add(curbL);
    group.add(curbR);

    // Central Glowing Energy Conduit Strip embedded in the center of the road
    const cW = isAlongZ ? 0.35 : Math.max(0.5, w - 0.6);
    const cD = isAlongZ ? Math.max(0.5, d - 0.6) : 0.35;
    const conduitGeo = new THREE.PlaneGeometry(cW, cD);
    const conduitMat = new THREE.MeshBasicMaterial({
      color: 0x56e9ff,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });
    const conduit = new THREE.Mesh(conduitGeo, conduitMat);
    conduit.rotation.x = -Math.PI / 2;
    conduit.position.y = 0.085;
    group.add(conduit);

    if (conduitSector && this.roadConduits && this.roadConduits[conduitSector]) {
      this.roadConduits[conduitSector].push(conduit);
    }

    group.updateMatrix();
    this.scene.add(group);

    // Solid platform collider so character walks 100% seamlessly
    this.addBoxCollider(x - w * 0.5, x + w * 0.5, z - d * 0.5, z + d * 0.5, -1, 3, true, 0.16);
    return group;
  }

  // Warm Amber Cube Core Lantern / Aperture Glow
  createAmberLantern(x, y, z, intensity = 1.2, dist = 12.0) {
    const light = new THREE.PointLight(0xff9420, intensity, dist);
    light.position.set(x, y, z);
    this.scene.add(light);

    // Glowing amber diamond core mesh
    const coreGeo = new THREE.OctahedronGeometry(0.35);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xffaa28 });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.rotation.y = Math.PI / 4;
    this.scene.add(coreMesh);
    return light;
  }

  // --- MAZE D: GRAND GOLDEN SANCTUM & COLONNADE GENERATORS ---

  // Grand Sandstone Pillar with Carved Glowing Cyan Inscriptions & Fluted Capital
  createColonnadePillar(realm, x, z, height = 9.6, radius = 0.92) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    this.scene.add(group);

    // Tiered Pedestal Base (Sandstone & Gold Trim)
    const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.5, 2.4), this.wallMatD);
    basePlinth.position.y = 0.25;
    basePlinth.receiveShadow = true;
    group.add(basePlinth);

    const subPlinth = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.4, 2.0), this.wallMatD);
    subPlinth.position.y = 0.65;
    group.add(subPlinth);

    const torusBase = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.15, 0.15, 6, 12), this.wallMatD);
    torusBase.rotation.x = Math.PI / 2;
    torusBase.position.y = 0.95;
    group.add(torusBase);

    // Cylindrical Shaft with Carved Glowing Cyan Runes (from pillarMatD - 12 radial segments for CPU speed)
    const shaftGeo = new THREE.CylinderGeometry(radius * 0.92, radius, height, 12);
    const shaft = new THREE.Mesh(shaftGeo, this.pillarMatD);
    shaft.position.y = height * 0.5 + 1.0;
    group.add(shaft);

    // Mid-shaft Bronze Astral Astrolabe Band
    const midBand = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.95 + 0.08, 0.09, 6, 12), this.baroqueGoldMat);
    midBand.rotation.x = Math.PI / 2;
    midBand.position.y = height * 0.45 + 1.0;
    group.add(midBand);

    // Classical Fluted Capital & Abacus
    const necking = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.94 + 0.1, 0.14, 6, 12), this.baroqueGoldMat);
    necking.rotation.x = Math.PI / 2;
    necking.position.y = height + 0.95;
    group.add(necking);

    const capitalEchinus = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.35, radius * 0.95, 0.5, 10), this.wallMatD);
    capitalEchinus.position.y = height + 1.25;
    group.add(capitalEchinus);

    const abacusSlab = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.45, 2.5), this.wallMatD);
    abacusSlab.position.y = height + 1.65;
    group.add(abacusSlab);

    // Static matrix freeze for CPU efficiency
    group.updateMatrix();
    group.matrixAutoUpdate = false;

    this.addCylinderCollider(x, z, radius + 0.25);
    return group;
  }

  // Overhead Horizontal Sandstone Architrave / Lintel Connecting Columns
  createColonnadeArchitrave(x1, z1, x2, z2, height = 11.2, width = 1.35, depth = 0.9) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const length = Math.hypot(dx, dz);
    const angle = Math.atan2(dx, dz);

    const geo = new THREE.BoxGeometry(width, depth, length);
    const mesh = new THREE.Mesh(geo, this.lintelMatD);
    mesh.position.set((x1 + x2) * 0.5, height, (z1 + z2) * 0.5);
    mesh.rotation.y = angle;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.updateMatrix();
    mesh.matrixAutoUpdate = false;
    this.scene.add(mesh);

    // Gilded bottom molding trim
    const trimGeo = new THREE.BoxGeometry(width + 0.15, 0.12, length);
    const trim = new THREE.Mesh(trimGeo, this.baroqueGoldMat);
    trim.position.set((x1 + x2) * 0.5, height - depth * 0.5 - 0.06, (z1 + z2) * 0.5);
    trim.rotation.y = angle;
    trim.updateMatrix();
    trim.matrixAutoUpdate = false;
    this.scene.add(trim);
    return mesh;
  }

  // Raised Sandstone Beam Walkway Slab across the Abyss
  createRaisedSandstoneWalkway(realm, x, z, length, width = 4.4, isAlongZ = true, elevation = 0.25) {
    const group = new THREE.Group();
    const w = isAlongZ ? width : length;
    const d = isAlongZ ? length : width;
    group.position.set(x, elevation, z);

    // Modular square stone slabs (matching the individual rectangular stone beam blocks in reference art)
    const slabCount = Math.max(1, Math.round(length / width));
    const slabStep = length / slabCount;

    for (let s = 0; s < slabCount; s++) {
      const sw = isAlongZ ? width : slabStep;
      const sd = isAlongZ ? slabStep : width;
      const slabMesh = new THREE.Mesh(new THREE.BoxGeometry(sw - 0.08, 0.5, sd - 0.08), this.floorMatD);
      const offset = -length * 0.5 + slabStep * (s + 0.5);
      if (isAlongZ) {
        slabMesh.position.set(0, 0, offset);
      } else {
        slabMesh.position.set(offset, 0, 0);
      }
      slabMesh.receiveShadow = true;
      group.add(slabMesh);
    }

    // Golden Curb Edges along the sides of the beam walkway
    const curbW = 0.22;
    const curbH = 0.32;
    if (isAlongZ) {
      const curbL = new THREE.Mesh(new THREE.BoxGeometry(curbW, curbH, d), this.baroqueGoldMat);
      curbL.position.set(-w * 0.5 + curbW * 0.5, curbH * 0.5, 0);
      group.add(curbL);

      const curbR = new THREE.Mesh(new THREE.BoxGeometry(curbW, curbH, d), this.baroqueGoldMat);
      curbR.position.set(w * 0.5 - curbW * 0.5, curbH * 0.5, 0);
      group.add(curbR);
    } else {
      const curbF = new THREE.Mesh(new THREE.BoxGeometry(w, curbH, curbW), this.baroqueGoldMat);
      curbF.position.set(0, curbH * 0.5, -d * 0.5 + curbW * 0.5);
      group.add(curbF);

      const curbB = new THREE.Mesh(new THREE.BoxGeometry(w, curbH, curbW), this.baroqueGoldMat);
      curbB.position.set(0, curbH * 0.5, d * 0.5 - curbW * 0.5);
      group.add(curbB);
    }

    group.updateMatrix();
    group.matrixAutoUpdate = false;
    this.scene.add(group);

    // Platform collider
    this.addBoxCollider(x - w * 0.5, x + w * 0.5, z - d * 0.5, z + d * 0.5, -2, 4, true, elevation);
    return group;
  }

  // Standing Antique Baroque Gold Mirror Framing the Hallway
  createBaroqueStandingMirrorDeco(realm, x, z, rotY = 0) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.rotation.y = rotY;

    // Sandstone Plinth Base
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.45, 0.65), this.wallMatD);
    plinth.position.y = 0.22;
    group.add(plinth);

    // Ornate Baroque Gilded Frame
    const frameGeo = new THREE.BoxGeometry(2.4, 3.8, 0.24);
    const frame = new THREE.Mesh(frameGeo, this.baroqueGoldMat);
    frame.position.y = 2.4;
    group.add(frame);

    // Scrolled acanthus crest at top
    const crest = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.16, 8, 16, Math.PI), this.baroqueGoldMat);
    crest.position.set(0, 4.3, 0.04);
    group.add(crest);

    // Finial crown
    const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.24), this.baroqueGoldMat);
    finial.position.set(0, 5.2, 0.05);
    group.add(finial);

    // Cyan crystalline reflective mirror surface
    const mirrorGeo = new THREE.PlaneGeometry(2.0, 3.3);
    const mirrorMat = new THREE.MeshStandardMaterial({
      map: this.baroqueMirrorTex,
      metalness: 0.95,
      roughness: 0.05,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.55
    });
    const mirrorPlane = new THREE.Mesh(mirrorGeo, mirrorMat);
    mirrorPlane.position.set(0, 2.4, 0.13);
    group.add(mirrorPlane);

    const mirrorBack = new THREE.Mesh(mirrorGeo, mirrorMat);
    mirrorBack.position.set(0, 2.4, -0.13);
    mirrorBack.rotation.y = Math.PI;
    group.add(mirrorBack);

    this.scene.add(group);
    const isZ = Math.abs(Math.sin(rotY)) > 0.5;
    const bx = isZ ? 0.35 : 1.2;
    const bz = isZ ? 1.2 : 0.35;
    this.addBoxCollider(x - bx, x + bx, z - bz, z + bz);
    return group;
  }

  // Floating Tilted Baroque Mirror / Prism (Matching Reference Art background)
  createFloatingBaroqueMirror(x, y, z, rotX = 0.15, rotY = 0.4, rotZ = 0.1, scale = 1.0) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.rotation.set(rotX, rotY, rotZ);
    group.scale.set(scale, scale, scale);

    // Antique Gilded Baroque Frame
    const frameGeo = new THREE.BoxGeometry(2.4, 3.6, 0.22);
    const frame = new THREE.Mesh(frameGeo, this.baroqueGoldMat);
    group.add(frame);

    // Scrolled acanthus crest at top
    const crest = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.15, 6, 12, Math.PI), this.baroqueGoldMat);
    crest.position.set(0, 1.9, 0.05);
    group.add(crest);

    // Cyan crystalline mirror pane
    const paneGeo = new THREE.PlaneGeometry(2.0, 3.2);
    const paneMat = new THREE.MeshStandardMaterial({
      map: this.baroqueMirrorTex,
      metalness: 0.95,
      roughness: 0.05,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.65
    });
    const paneFront = new THREE.Mesh(paneGeo, paneMat);
    paneFront.position.z = 0.12;
    group.add(paneFront);

    const paneBack = new THREE.Mesh(paneGeo, paneMat);
    paneBack.position.z = -0.12;
    paneBack.rotation.y = Math.PI;
    group.add(paneBack);

    // Cyan magical halo light
    const light = new THREE.PointLight(0x00f0ff, 0.7, 8.0);
    group.add(light);

    this.scene.add(group);

    // Gentle floating oscillation
    const basePosY = y;
    this.animatedObjects.push({
      realm: this.getRealmFromCoords(x, z),
      update: (delta, time) => {
        group.position.y = basePosY + Math.sin(time * 0.8 + x) * 0.25;
        group.rotation.y = rotY + Math.sin(time * 0.4 + z) * 0.08;
      }
    });

    return group;
  }

  // Celestial Light Shaft / God-Ray piercing through temple ceiling
  createCelestialGodRay(x, z, rotX = 0.22, rotZ = 0.12, height = 30, radius = 3.2) {
    const geo = new THREE.CylinderGeometry(radius * 0.4, radius * 1.4, height, 14, 1, true);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xfffae2,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const ray = new THREE.Mesh(geo, mat);
    ray.position.set(x, height * 0.5, z);
    ray.rotation.x = rotX;
    ray.rotation.z = rotZ;
    this.scene.add(ray);
    return ray;
  }

  buildAllMazes() {
    this.buildMazeA();
    this.buildMazeB();
    this.buildMazeC();
    this.buildMazeD();

    // 🚀 CPU SPECIFIC OPTIMIZATION: Dynamic Realm Visibility Culling
    // Partitions all scene geometry into 4 distinct realms.
    // Inactive mazes are hidden (visible = false), dropping draw calls & vertex processing by 75%!
    this.categorizeRealmObjects();
    this.updateRealmVisibility(this.currentRealm || 'A');
  }

  categorizeRealmObjects() {
    this.realmGroups = { A: [], B: [], C: [], D: [] };
    const children = this.scene.children;
    for (let i = 0; i < children.length; i++) {
      const obj = children[i];
      // Keep global atmosphere lights, player mesh, particles, and sky meshes always active
      if (obj.isHemisphereLight || obj.isAmbientLight || obj.isDirectionalLight) {
        continue;
      }
      if ((this.player && (obj === this.player.mesh || obj === this.player.group)) || (obj.name && obj.name.includes('sky')) || obj.isPoints) {
        continue;
      }
      const px = obj.position.x;
      const pz = obj.position.z;
      const realm = this.getRealmFromCoords(px, pz);
      this.realmGroups[realm].push(obj);
    }
  }

  updateRealmVisibility(activeRealm) {
    this.currentRealm = activeRealm;
    // Always guarantee Aariv's third-person mesh is visible
    if (this.player && this.player.mesh) {
      this.player.mesh.visible = true;
    }
    if (!this.realmGroups) return;
    for (const [realmKey, objects] of Object.entries(this.realmGroups)) {
      const isVisible = (realmKey === activeRealm);
      for (let i = 0; i < objects.length; i++) {
        objects[i].visible = isVisible;
      }
    }
  }

  // ==========================================
  // MAZE A: ANCIENT RUINED LABYRINTH (80m x 80m)
  // Mossy stone walls, weathered archways, crumbling pillars,
  // bioluminescent mushrooms, and moonlit misty corridors
  // Center: (0, 0) | 100% Solvable Wide Corridors
  // ==========================================
  buildMazeA() {
    const cx = 0, cz = 0;
    const S = this.halfSize; // 40m
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), this.floorMatA);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(cx, 0, cz);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Perimeter boundary walls in weathered ruined stone
    this.createWall('A', cx, cz - S, 80, 1.5, this.wallMatA);
    this.createWall('A', cx, cz + S, 80, 1.5, this.wallMatA);
    this.createWall('A', cx - S, cz, 1.5, 80, this.wallMatA);
    this.createWall('A', cx + S, cz, 1.5, 80, this.wallMatA);

    const w = (x, z, width, depth) => this.createWall('A', cx + x, cz + z, width, depth, this.wallMatA);

    // --- CENTRAL SPAWN COURTYARD (10m x 10m) ---
    // Ruined corner pillars with climbing ivy
    this.createRuinedPillar('A', cx - 5, cz - 5, 8.5, false);
    this.createRuinedPillar('A', cx + 5, cz - 5, 5.5, true); // Broken pillar
    this.createRuinedPillar('A', cx - 5, cz + 5, 5.0, true); // Broken pillar
    this.createRuinedPillar('A', cx + 5, cz + 5, 8.5, false);

    // Central ancient water pool reflecting moonbeams
    this.createWaterPuddle(cx, cz, 2.6, 2.0);

    // Central torch flame on ruined altar pedestal
    this.createTorch(cx, 4.5, cz, 0x56e9ff);

    // Central courtyard perimeter walls with 4m gateways at cardinal points
    w(-7, -5.5, 4, 1.2);
    w(7, -5.5, 4, 1.2);
    w(-7, 5.5, 4, 1.2);
    w(7, 5.5, 4, 1.2);
    w(-5.5, -7, 1.2, 4);
    w(-5.5, 7, 1.2, 4);
    w(5.5, -7, 1.2, 4);
    w(5.5, 7, 1.2, 4);

    // Weathered Stone Archways framing the 4 Central Gateways
    this.createArchway('A', cx, cz - 5.5, 0, 4.2, 5.4, false); // North Gateway Arch
    this.createArchway('A', cx, cz + 5.5, 0, 4.2, 5.4, true);  // South Broken Gateway Arch
    this.createArchway('A', cx - 5.5, cz, Math.PI / 2, 4.2, 5.4, false); // West Gateway Arch
    this.createArchway('A', cx + 5.5, cz, Math.PI / 2, 4.2, 5.4, false); // East Gateway Arch

    // Ancient Standing Runic Megaliths near courtyard gateways
    this.createRunicMegalith('A', cx - 3.2, cz - 3.8, 0.35, 0.12);
    this.createRunicMegalith('A', cx + 3.2, cz - 3.8, -0.35, -0.10);
    this.createRunicMegalith('A', cx - 3.4, cz + 3.8, 0.45, 0.14);

    // Clusters of Bioluminescent Glowing Mushrooms in Courtyard
    this.createMushroomCluster(cx - 3.8, cz - 3.2, 8);
    this.createMushroomCluster(cx + 3.6, cz - 3.4, 7);
    this.createMushroomCluster(cx - 2.8, cz + 3.5, 9);
    this.createMushroomCluster(cx + 2.5, cz + 3.2, 6);

    // Floating Ground Mist drifting across Courtyard
    this.createCorridorMist(cx, cz, 18);

    // --- INNER LABYRINTH RING 1 (Radius 10m - 14m) ---
    // Deflects straight exits into winding ring corridors
    w(0, -11, 14, 1.2);
    w(0, 11, 14, 1.2);
    w(-11, 0, 1.2, 14);
    w(11, 0, 1.2, 14);

    w(-11, -11, 1.2, 6);
    w(11, -11, 1.2, 6);
    w(-11, 11, 1.2, 6);
    w(11, 11, 1.2, 6);

    // Archways crossing Ring 1 corridors
    this.createArchway('A', cx - 11, cz - 8, Math.PI / 2, 4.0, 5.0, false);
    this.createArchway('A', cx + 11, cz - 8, Math.PI / 2, 4.0, 5.0, true);
    this.createArchway('A', cx - 11, cz + 8, Math.PI / 2, 4.0, 5.0, false);
    this.createArchway('A', cx + 11, cz + 8, Math.PI / 2, 4.0, 5.0, false);

    // Ruined Pillars & Megaliths in Ring 1
    this.createRuinedPillar('A', cx - 8, cz - 11, 6.0, true);
    this.createRuinedPillar('A', cx + 8, cz - 11, 8.0, false);
    this.createRuinedPillar('A', cx - 8, cz + 11, 7.5, false);
    this.createRuinedPillar('A', cx + 8, cz + 11, 5.2, true);

    this.createRunicMegalith('A', cx - 12.5, cz - 5.5, 0.2, 0.15);
    this.createRunicMegalith('A', cx + 12.5, cz + 5.5, -0.4, -0.12);

    this.createMushroomCluster(cx - 11, cz - 11, 9);
    this.createMushroomCluster(cx + 11, cz - 11, 8);
    this.createMushroomCluster(cx - 11, cz + 11, 7);
    this.createMushroomCluster(cx + 11, cz + 11, 9);

    this.createWaterPuddle(cx - 8, cz - 8, 2.2, 1.6);
    this.createWaterPuddle(cx + 8, cz + 8, 2.0, 1.8);

    // --- MIDDLE LABYRINTH RING 2 (Radius 16m - 22m) ---
    // North meanders
    w(-10, -17, 16, 1.2);
    w(10, -17, 16, 1.2);
    w(-17, -13, 1.2, 8);
    w(17, -13, 1.2, 8);

    // South meanders
    w(-10, 17, 16, 1.2);
    w(10, 17, 16, 1.2);
    w(-17, 13, 1.2, 8);
    w(17, 13, 1.2, 8);

    // West meanders
    w(-17, 0, 1.2, 14);
    w(-22, -9, 12, 1.2);
    w(-22, 9, 12, 1.2);

    // East meanders
    w(17, 0, 1.2, 14);
    w(22, -9, 12, 1.2);
    w(22, 9, 12, 1.2);

    // Weathered Archways in Ring 2 corridors
    this.createArchway('A', cx - 17, cz - 9, Math.PI / 2, 4.2, 5.2, false);
    this.createArchway('A', cx + 17, cz - 9, Math.PI / 2, 4.2, 5.2, false);
    this.createArchway('A', cx - 17, cz + 9, Math.PI / 2, 4.2, 5.2, true);
    this.createArchway('A', cx + 17, cz + 9, Math.PI / 2, 4.2, 5.2, false);

    // Rubble debris and crumbling pillars along Ring 2
    this.createRubblePile('A', cx - 19, cz - 15);
    this.createRubblePile('A', cx + 19, cz - 15);
    this.createRubblePile('A', cx - 19, cz + 15);
    this.createRubblePile('A', cx + 19, cz + 15);

    this.createMushroomCluster(cx - 17, cz - 13, 8);
    this.createMushroomCluster(cx + 17, cz - 13, 8);
    this.createMushroomCluster(cx - 17, cz + 13, 7);
    this.createMushroomCluster(cx + 17, cz + 13, 9);

    this.createCorridorMist(cx - 15, cz - 15, 14);
    this.createCorridorMist(cx + 15, cz - 15, 14);
    this.createCorridorMist(cx - 15, cz + 15, 14);
    this.createCorridorMist(cx + 15, cz + 15, 14);

    // --- OUTER LABYRINTH RING 3 (Radius 24m - 34m) ---
    // North Avenue leading into North Shrine Mirror A3
    w(-4, -26, 1.2, 16);
    w(4, -26, 1.2, 16);
    w(-12, -24, 14, 1.2);
    w(12, -24, 14, 1.2);
    w(-20, -28, 1.2, 10);
    w(20, -28, 1.2, 10);

    // ⭐ Tiered Ruined Archways Procession leading along North Avenue to Shrine Mirror A3
    // (Directly matching the majestic sequence of stone arches in the reference artwork!)
    this.createArchway('A', cx, cz - 21, 0, 4.4, 5.4, false); // Arch 1
    this.createArchway('A', cx, cz - 26, 0, 4.4, 5.4, false); // Arch 2
    this.createArchway('A', cx, cz - 31, 0, 4.4, 5.4, true);  // Arch 3 (Weathered/broken)

    this.createWaterPuddle(cx, cz - 24, 2.5, 1.6);
    this.createWaterPuddle(cx, cz - 29, 2.2, 1.5);

    this.createMushroomCluster(cx - 3.2, cz - 22, 9);
    this.createMushroomCluster(cx + 3.2, cz - 25, 8);
    this.createMushroomCluster(cx - 3.2, cz - 28, 9);
    this.createMushroomCluster(cx + 3.2, cz - 31, 8);

    this.createCorridorMist(cx, cz - 26, 18);

    // South Ring Channels
    w(-8, 24, 16, 1.2);
    w(8, 24, 16, 1.2);
    w(-4, 30, 1.2, 12);
    w(4, 30, 1.2, 12);
    w(-20, 28, 1.2, 10);
    w(20, 28, 1.2, 10);

    this.createArchway('A', cx, cz + 24, 0, 4.4, 5.2, false);
    this.createArchway('A', cx, cz + 29, 0, 4.4, 5.2, true);

    // West Ring Channels leading to NW / SW Alcoves
    w(-28, -18, 1.2, 16);
    w(-28, 18, 1.2, 16);
    w(-28, 0, 1.2, 12);
    w(-34, -10, 12, 1.2);
    w(-34, 10, 12, 1.2);

    // East Ring Channels leading to NE / SE Alcoves
    w(28, -18, 1.2, 16);
    w(28, 18, 1.2, 16);
    w(28, 0, 1.2, 12);
    w(34, -10, 12, 1.2);
    w(34, 10, 12, 1.2);

    // Deep perimeter alcove baffle walls
    w(-16, -34, 16, 1.2);
    w(16, -34, 16, 1.2);
    w(-16, 34, 16, 1.2);
    w(16, 34, 16, 1.2);

    // Outer corner ruined pillars and megaliths
    this.createRuinedPillar('A', cx - 28, cz - 28, 7.5, false);
    this.createRuinedPillar('A', cx + 28, cz - 28, 6.0, true);
    this.createRuinedPillar('A', cx - 28, cz + 28, 5.5, true);
    this.createRuinedPillar('A', cx + 28, cz + 28, 8.0, false);

    this.createRunicMegalith('A', cx - 30, cz - 25, 0.5, 0.14);
    this.createRunicMegalith('A', cx + 30, cz - 25, -0.5, -0.12);
    this.createRunicMegalith('A', cx - 30, cz + 25, 0.4, 0.12);
    this.createRunicMegalith('A', cx + 30, cz + 25, -0.4, -0.15);

    // Torches at labyrinth branch points
    this.createTorch(cx - 14, 4.5, cz - 14, 0x56e9ff);
    this.createTorch(cx + 14, 4.5, cz - 14, 0x56e9ff);
    this.createTorch(cx - 14, 4.5, cz + 14, 0x56e9ff);
    this.createTorch(cx + 14, 4.5, cz + 14, 0x56e9ff);
    this.createTorch(cx, 4.5, cz - 30, 0x56e9ff);

    // --- 5 MIRRORS IN MAZE A (With Bioluminescent Mushroom Shrines) ---
    this.createPortalMirror('A1', cx - 32, cz - 32, Math.PI / 4, 'A', 15, 15, false, 'The mirror echoes your footsteps in an endless loop.');
    this.createMushroomCluster(cx - 30.5, cz - 30.5, 8);

    this.createPortalMirror('A2', cx + 32, cz - 32, -Math.PI / 4, 'A', -15, 15, false, 'A shadowy reflection pulls you back to the entrance.');
    this.createMushroomCluster(cx + 30.5, cz - 30.5, 8);

    // ⭐ True Dimension Warp Mirror A3 (North Shrine)
    this.createPortalMirror('A3', cx, cz - 35, 0, 'B', 220, 20, true, 'Harmonic resonance! Warping across dimensions into Maze B (Violet Realm)...');
    this.createMushroomCluster(cx - 2.5, cz - 34.5, 9);
    this.createMushroomCluster(cx + 2.5, cz - 34.5, 9);
    this.createRunicMegalith('A', cx - 3.5, cz - 34.5, 0.3, 0.1);
    this.createRunicMegalith('A', cx + 3.5, cz - 34.5, -0.3, -0.1);

    this.createPortalMirror('A4', cx - 32, cz + 32, 3 * Math.PI / 4, 'A', 0, 0, false, 'The reflection glitched and threw you back to the center.');
    this.createMushroomCluster(cx - 30.5, cz + 30.5, 8);

    this.createPortalMirror('A5', cx + 32, cz + 32, -3 * Math.PI / 4, 'A', -10, -10, false, 'The false mirror vibrates and resets your location.');
    this.createMushroomCluster(cx + 30.5, cz + 30.5, 8);
  }

  // ==========================================
  // MAZE B: CRIMSON RUNIC ILLUSION LABYRINTH (80m x 80m)
  // Dark polished stone walls carved with glowing red runes,
  // wet reflective stone floors, deceptive doorways, and recessed mirrors
  // Center: (220, 0) | 100% Solvable Wide Corridors
  // ==========================================
  buildMazeB() {
    const cx = 220, cz = 0;
    const S = this.halfSize;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), this.floorMatB);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(cx, 0, cz);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Perimeter boundary walls in dark polished stone with glowing red runes
    this.createWall('B', cx, cz - S, 80, 1.5, this.wallMatB);
    this.createWall('B', cx, cz + S, 80, 1.5, this.wallMatB);
    this.createWall('B', cx - S, cz, 1.5, 80, this.wallMatB);
    this.createWall('B', cx + S, cz, 1.5, 80, this.wallMatB);

    const w = (x, z, width, depth) => this.createWall('B', cx + x, cz + z, width, depth, this.wallMatB);

    // --- CENTRAL CRIMSON PLAZA (12m x 12m) ---
    // 4 Grand Runic Pillars with glowing red runes casting crimson light
    this.createCrimsonRunicPillar('B', cx - 5, cz - 5, 9.0);
    this.createCrimsonRunicPillar('B', cx + 5, cz - 5, 9.0);
    this.createCrimsonRunicPillar('B', cx - 5, cz + 5, 9.0);
    this.createCrimsonRunicPillar('B', cx + 5, cz + 5, 9.0);

    // Central ancient brazier with ominous crimson magical flame
    this.createCrimsonBrazier(cx, 0, cz);

    // Wet reflective floor sheen across central plaza
    this.createCrimsonFloorReflection(cx, cz, 8.5, 8.5);

    // Central Plaza Perimeter Walls with 4m gateways
    w(-7, -5.5, 4, 1.2);
    w(7, -5.5, 4, 1.2);
    w(-7, 5.5, 4, 1.2);
    w(7, 5.5, 4, 1.2);
    w(-5.5, -7, 1.2, 4);
    w(-5.5, 7, 1.2, 4);
    w(5.5, -7, 1.2, 4);
    w(5.5, 7, 1.2, 4);

    // Deceptive Stone Doorway Portals framing the 4 Central Exits
    this.createDeceptiveDoorway('B', cx, cz - 5.5, 0, 4.2, 5.4, false); // North Exit Portal
    this.createDeceptiveDoorway('B', cx, cz + 5.5, 0, 4.2, 5.4, false); // South Exit Portal
    this.createDeceptiveDoorway('B', cx - 5.5, cz, Math.PI / 2, 4.2, 5.4, false); // West Exit Portal
    this.createDeceptiveDoorway('B', cx + 5.5, cz, Math.PI / 2, 4.2, 5.4, false); // East Exit Portal

    // --- INNER SPIRAL RING 1 (Radius 10m - 14m) ---
    w(0, -11, 14, 1.2);
    w(0, 11, 14, 1.2);
    w(-11, 0, 1.2, 14);
    w(11, 0, 1.2, 14);

    w(-11, -11, 1.2, 6);
    w(11, -11, 1.2, 6);
    w(-11, 11, 1.2, 6);
    w(11, 11, 1.2, 6);

    // Doorway portals spanning Ring 1 corridors
    this.createDeceptiveDoorway('B', cx - 11, cz - 8, Math.PI / 2, 4.2, 5.2, false);
    this.createDeceptiveDoorway('B', cx + 11, cz - 8, Math.PI / 2, 4.2, 5.2, false);
    this.createDeceptiveDoorway('B', cx - 11, cz + 8, Math.PI / 2, 4.2, 5.2, false);
    this.createDeceptiveDoorway('B', cx + 11, cz + 8, Math.PI / 2, 4.2, 5.2, false);

    this.createCrimsonRunicPillar('B', cx - 8, cz - 11, 8.5);
    this.createCrimsonRunicPillar('B', cx + 8, cz - 11, 8.5);
    this.createCrimsonRunicPillar('B', cx - 8, cz + 11, 8.5);
    this.createCrimsonRunicPillar('B', cx + 8, cz + 11, 8.5);

    // --- MIDDLE LABYRINTH RING 2 (Radius 16m - 22m) ---
    // North meanders
    w(-10, -17, 16, 1.2);
    w(10, -17, 16, 1.2);
    w(-17, -13, 1.2, 8);
    w(17, -13, 1.2, 8);

    // South meanders
    w(-10, 17, 16, 1.2);
    w(10, 17, 16, 1.2);
    w(-17, 13, 1.2, 8);
    w(17, 13, 1.2, 8);

    // West meanders
    w(-17, 0, 1.2, 14);
    w(-22, -9, 12, 1.2);
    w(-22, 9, 12, 1.2);

    // East meanders
    w(17, 0, 1.2, 14);
    w(22, -9, 12, 1.2);
    w(22, 9, 12, 1.2);

    // Deceptive Doorways spanning Ring 2 corridors
    this.createDeceptiveDoorway('B', cx - 17, cz - 9, Math.PI / 2, 4.2, 5.2, false);
    this.createDeceptiveDoorway('B', cx + 17, cz - 9, Math.PI / 2, 4.2, 5.2, false);
    this.createDeceptiveDoorway('B', cx - 17, cz + 9, Math.PI / 2, 4.2, 5.2, false);
    this.createDeceptiveDoorway('B', cx + 17, cz + 9, Math.PI / 2, 4.2, 5.2, false);

    // ⭐ Deceptive Fake Alcove Doorways (Create false deep perspectives that deceive the player)
    this.createDeceptiveDoorway('B', cx - 22, cz - 14, 0, 4.0, 5.2, true, 2.8);
    this.createDeceptiveDoorway('B', cx + 22, cz - 14, 0, 4.0, 5.2, true, 2.8);
    this.createDeceptiveDoorway('B', cx - 22, cz + 14, 0, 4.0, 5.2, true, 2.8);
    this.createDeceptiveDoorway('B', cx + 22, cz + 14, 0, 4.0, 5.2, true, 2.8);

    // Crimson Fire Braziers along Ring 2 corners
    this.createCrimsonBrazier(cx - 15, 0, cz - 15);
    this.createCrimsonBrazier(cx + 15, 0, cz - 15);
    this.createCrimsonBrazier(cx - 15, 0, cz + 15);
    this.createCrimsonBrazier(cx + 15, 0, cz + 15);

    // Wet Reflective Stone Floor Sheens mirroring crimson glow
    this.createCrimsonFloorReflection(cx - 15, cz - 15, 5.5, 5.5);
    this.createCrimsonFloorReflection(cx + 15, cz - 15, 5.5, 5.5);
    this.createCrimsonFloorReflection(cx - 15, cz + 15, 5.5, 5.5);
    this.createCrimsonFloorReflection(cx + 15, cz + 15, 5.5, 5.5);

    // --- OUTER LABYRINTH RING 3 (Radius 24m - 34m) ---
    // North Avenue Procession leading into North Shrine Mirror B3
    w(-4, -26, 1.2, 16);
    w(4, -26, 1.2, 16);
    w(-12, -24, 14, 1.2);
    w(12, -24, 14, 1.2);
    w(-20, -28, 1.2, 10);
    w(20, -28, 1.2, 10);

    // ⭐ Symmetrical Line of Deceptive Doorways receding down the North Hallway
    // (Directly creating the iconic infinite stone doorway perspective from the reference art!)
    this.createDeceptiveDoorway('B', cx, cz - 20, 0, 4.2, 5.4, false); // Portal 1
    this.createDeceptiveDoorway('B', cx, cz - 25, 0, 4.2, 5.4, false); // Portal 2
    this.createDeceptiveDoorway('B', cx, cz - 30, 0, 4.2, 5.4, false); // Portal 3

    // Wet reflective floor down North hallway mirroring crimson runes
    this.createCrimsonFloorReflection(cx, cz - 20, 4.2, 6.0);
    this.createCrimsonFloorReflection(cx, cz - 27, 4.2, 6.0);

    // Crimson Fire Brazier illuminating the approach to North Shrine
    this.createCrimsonBrazier(cx, 0, cz - 31);

    // South Ring Channels
    w(-8, 24, 16, 1.2);
    w(8, 24, 16, 1.2);
    w(-4, 30, 1.2, 12);
    w(4, 30, 1.2, 12);
    w(-20, 28, 1.2, 10);
    w(20, 28, 1.2, 10);

    this.createDeceptiveDoorway('B', cx, cz + 24, 0, 4.2, 5.2, false);
    this.createDeceptiveDoorway('B', cx, cz + 29, 0, 4.2, 5.2, false);

    // West Ring Channels leading to NW / SW Alcoves
    w(-28, -18, 1.2, 16);
    w(-28, 18, 1.2, 16);
    w(-28, 0, 1.2, 12);
    w(-34, -10, 12, 1.2);
    w(-34, 10, 12, 1.2);

    // East Ring Channels leading to NE / SE Alcoves
    w(28, -18, 1.2, 16);
    w(28, 18, 1.2, 16);
    w(28, 0, 1.2, 12);
    w(34, -10, 12, 1.2);
    w(34, 10, 12, 1.2);

    // Deep perimeter alcove baffle walls
    w(-16, -34, 16, 1.2);
    w(16, -34, 16, 1.2);
    w(-16, 34, 16, 1.2);
    w(16, 34, 16, 1.2);

    // Outer corner runic pillars
    this.createCrimsonRunicPillar('B', cx - 28, cz - 28, 8.5);
    this.createCrimsonRunicPillar('B', cx + 28, cz - 28, 8.5);
    this.createCrimsonRunicPillar('B', cx - 28, cz + 28, 8.5);
    this.createCrimsonRunicPillar('B', cx + 28, cz + 28, 8.5);

    // Deceptive fake alcoves in outer corridors
    this.createDeceptiveDoorway('B', cx - 34, cz, Math.PI / 2, 4.0, 5.2, true, 2.8);
    this.createDeceptiveDoorway('B', cx + 34, cz, -Math.PI / 2, 4.0, 5.2, true, 2.8);

    // Torches at labyrinth branch points
    this.createTorch(cx - 15, 4.5, cz - 15, 0xff1e46);
    this.createTorch(cx + 15, 4.5, cz - 15, 0xff1e46);
    this.createTorch(cx - 15, 4.5, cz + 15, 0xff1e46);
    this.createTorch(cx + 15, 4.5, cz + 15, 0xff1e46);
    this.createTorch(cx, 4.5, cz - 30, 0xff1e46);

    // --- 5 RECESSED MIRRORS IN MAZE B (Blending Directly into Dark Architecture) ---
    this.createPortalMirror('B1', cx - 32, cz - 32, Math.PI / 4, 'A', 0, 0, false, 'Kaaldhar\'s illusion rejects you! You are thrown back into Maze A.');
    this.createCrimsonFloorReflection(cx - 32, cz - 32, 4.5, 4.5);

    this.createPortalMirror('B2', cx + 32, cz - 32, -Math.PI / 4, 'B', cx - 15, cz + 15, false, 'The crimson haze swirls, looping you around Maze B.');
    this.createCrimsonFloorReflection(cx + 32, cz - 32, 4.5, 4.5);

    // ⭐ True Dimension Warp Mirror B3 (North Shrine)
    // Recessed mirror blending directly into the dark architecture with nested crimson infinity portals!
    // Pulses with harmonic resonance every 5 seconds!
    this.createPortalMirror('B3', cx, cz - 35, 0, 'C', 220, 200, true, 'Harmonic resonance! The crimson mirror breaks the illusion and warps you into Maze C.');
    this.createCrimsonRunicPillar('B', cx - 3.2, cz - 34.5, 9.0);
    this.createCrimsonRunicPillar('B', cx + 3.2, cz - 34.5, 9.0);
    this.createCrimsonFloorReflection(cx, cz - 34, 5.0, 5.0);

    this.createPortalMirror('B4', cx - 32, cz + 32, 3 * Math.PI / 4, 'A', 10, 10, false, 'Corrupted crimson feedback knocks you back to Maze A.');
    this.createCrimsonFloorReflection(cx - 32, cz + 32, 4.5, 4.5);

    this.createPortalMirror('B5', cx + 32, cz + 32, -3 * Math.PI / 4, 'B', cx, cz, false, 'The mirror projection flickers and resets your position.');
    this.createCrimsonFloorReflection(cx + 32, cz + 32, 4.5, 4.5);
  }

  // ==========================================
  // MAZE C: THE SHIFTING LABYRINTH (80m x 80m)
  // Massive, mechanical interlocking stone & metallic cubes that constantly rotate,
  // slide, and shift architecture in real time with suspended catwalks across an abyss!
  // Center: (220, 220) | 100% Solvable Wide Corridors (4.0m+)
  // ==========================================
  buildMazeC() {
    const cx = 220, cz = 220;
    const S = this.halfSize; // 40m

    // Solid Walkable Mechanical Floor across all corridors in Maze C (80m x 80m)
    const floorC = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), this.catwalkMatC);
    floorC.rotation.x = -Math.PI / 2;
    floorC.position.set(cx, 0, cz);
    floorC.receiveShadow = true;
    this.scene.add(floorC);
    this.addBoxCollider(cx - S, cx + S, cz - S, cz + S, -2, 1, true, 0);

    // Deep abyss atmospheric blue-grey foggy mist layer
    const mistGeo = new THREE.PlaneGeometry(90, 90);
    const mistMat = new THREE.MeshBasicMaterial({
      map: this.mistTex,
      color: 0x3d5675,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const mistPlane = new THREE.Mesh(mistGeo, mistMat);
    mistPlane.rotation.x = -Math.PI / 2;
    mistPlane.position.set(cx, -4.5, cz);
    this.scene.add(mistPlane);

    // Perimeter boundary constructed of massive towering mechanical cube monoliths
    this.createMechanicalCubeTower('C', cx, cz - S, 80, 2.5, 11.0);
    this.createMechanicalCubeTower('C', cx, cz + S, 80, 2.5, 11.0);
    this.createMechanicalCubeTower('C', cx - S, cz, 2.5, 80, 11.0);
    this.createMechanicalCubeTower('C', cx + S, cz, 2.5, 80, 11.0);

    // ==========================================
    // 🌟 CONTINUOUS PAVED HIGHWAY & ROAD NETWORK
    // Clean, wide (6m), perfectly connected roads across the entire labyrinth
    // ==========================================

    // 1. CENTRAL GRAND PLAZA (16m x 16m Hub)
    this.createPavedRoad('C', cx, cz, 16.0, 16.0, true, 'main');
    this.createAmberLantern(cx, 3.8, cz, 1.8, 16.0);

    // 2. GRAND NORTH AVENUE (Entrance Boulevard from North Dais to Central Plaza)
    this.createPavedRoad('C', cx, cz - 18, 6.0, 36.0, true, 'main');
    // North Entrance Staging Dais (arrival point from Mirror B3 at [cx, cz - 20])
    this.createPavedRoad('C', cx, cz - 22, 10.0, 8.0, true, 'main');
    // Dais at North Mirror C3
    this.createPavedRoad('C', cx, cz - 35, 10.0, 8.0, true, 'main');

    // 3. GRAND SOUTH AVENUE (The Sanctum Highway leading directly to Mirror C4)
    this.createPavedRoad('C', cx, cz + 18, 6.0, 36.0, true, 'main');
    // Dais at True Portal Mirror C4 (Completely open & unobstructed!)
    this.createPavedRoad('C', cx, cz + 35, 10.0, 8.0, true, 'main');

    // 4. WEST BOULEVARD & ALCOVE (to Relay #1 & Mirror C1)
    this.createPavedRoad('C', cx - 18, cz, 6.0, 36.0, false, 1);
    this.createPavedRoad('C', cx - 30, cz - 18, 6.0, 34.0, true, 1);
    this.createPavedRoad('C', cx - 32, cz - 32, 10.0, 8.0, true, 1);

    // 5. EAST BOULEVARD & ALCOVE (to Relay #2 & Mirror C2)
    this.createPavedRoad('C', cx + 18, cz, 6.0, 36.0, false, 2);
    this.createPavedRoad('C', cx + 30, cz - 18, 6.0, 34.0, true, 2);
    this.createPavedRoad('C', cx + 32, cz - 32, 10.0, 8.0, true, 2);

    // 6. NORTHEAST BOULEVARD & ALCOVE (to Relay #3 & Mirror C5)
    this.createPavedRoad('C', cx + 30, cz + 18, 6.0, 34.0, true, 3);
    this.createPavedRoad('C', cx + 32, cz + 32, 10.0, 8.0, true, 3);

    // 7. NORTHWEST CONNECTOR BOULEVARD
    this.createPavedRoad('C', cx - 30, cz + 18, 6.0, 34.0, true, 'main');
    this.createPavedRoad('C', cx - 32, cz + 32, 10.0, 8.0, true, 'main');

    // ==========================================
    // 🧱 LABYRINTH ARCHITECTURAL WALLS
    // Framed corridors with 6m+ clearance so ZERO roads are ever blocked!
    // ==========================================
    const cw = (x, z, width, depth, height = 8.5) => this.createWall('C', cx + x, cz + z, width, depth, this.cubeMatC, height);
    const cube = (x, z, w = 4.2, d = 4.2, h = 8.5) => this.createMechanicalCubeTower('C', cx + x, cz + z, w, d, h);

    // 4 Monumental Corner Monoliths framing Central Plaza (x = ±8, z = ±8)
    cube(-8, -8, 4.5, 4.5, 9.5);
    cube(8, -8, 4.5, 4.5, 9.5);
    cube(-8, 8, 4.5, 4.5, 9.5);
    cube(8, 8, 4.5, 4.5, 9.5);

    // Flanking Walls along Grand North Avenue (Open 6.2m road clearance)
    cw(-4.5, -20, 1.4, 24);
    cw(4.5, -20, 1.4, 24);

    // Flanking Walls along Grand South Avenue (Open 6.2m road clearance)
    cw(-4.5, 20, 1.4, 24);
    cw(4.5, 20, 1.4, 24);

    // Flanking Walls along West Boulevard (Open 6.2m road clearance)
    cw(-18, -4.5, 20, 1.4);
    cw(-18, 4.5, 20, 1.4);

    // Flanking Walls along East Boulevard (Open 6.2m road clearance)
    cw(18, -4.5, 20, 1.4);
    cw(18, 4.5, 20, 1.4);

    // Intermediate labyrinth corridor walls framing the outer branches
    cw(-16, -18, 1.4, 18);
    cw(16, -18, 1.4, 18);
    cw(-16, 18, 1.4, 18);
    cw(16, 18, 1.4, 18);

    cw(-22, -14, 10, 1.4);
    cw(22, -14, 10, 1.4);
    cw(-22, 14, 10, 1.4);
    cw(22, 14, 10, 1.4);

    // Perimeter baffle walls
    cw(-16, -34, 16, 1.4);
    cw(16, -34, 16, 1.4);
    cw(-16, 34, 16, 1.4);
    cw(16, 34, 16, 1.4);

    // --- REAL-TIME ROTATING MECHANICAL CUBES (Floating in 3D Space) ---
    this.createRotatingMechanicalCube('C', cx - 18, 5.2, cz - 14, 4.2, 0.22, 0.25, 0.15);
    this.createRotatingMechanicalCube('C', cx + 18, 5.2, cz - 14, 4.2, -0.22, -0.25, 0.15);
    this.createRotatingMechanicalCube('C', cx - 18, 5.2, cz + 16, 4.2, -0.20, 0.2, -0.2);
    this.createRotatingMechanicalCube('C', cx + 18, 5.2, cz + 16, 4.2, 0.20, -0.2, 0.2);

    // Floating cubes in the atmospheric depths
    this.createRotatingMechanicalCube('C', cx - 12, -3.0, cz - 10, 4.2, 0.18, 0.25, 0.1);
    this.createRotatingMechanicalCube('C', cx + 12, -3.5, cz + 10, 3.8, -0.15, -0.2, 0.15);
    this.createRotatingMechanicalCube('C', cx, -4.5, cz + 22, 4.4, 0.22, 0.1, -0.15);
    this.createRotatingMechanicalCube('C', cx - 22, -2.5, cz + 20, 3.6, -0.18, 0.15, 0.2);

    // Towering floating cubes high above the roads
    this.createRotatingMechanicalCube('C', cx - 15, 12.5, cz - 12, 4.6, 0.14, 0.25, 0.12);
    this.createRotatingMechanicalCube('C', cx + 15, 14.0, cz - 12, 4.4, -0.16, -0.2, 0.15);
    this.createRotatingMechanicalCube('C', cx - 14, 11.5, cz + 18, 4.2, -0.18, 0.15, -0.22);
    this.createRotatingMechanicalCube('C', cx + 14, 13.0, cz + 18, 4.5, 0.16, -0.15, 0.2);

    // --- REAL-TIME SMOOTH MOVING LABYRINTH WALLS (Adding dynamic disturbance & obstacles) ---
    // Moving wall across Grand North Avenue (sliding smoothly across X)
    this.createMovingLabyrinthWall('C', cx, cz - 12, 3.8, 1.4, 8.0, 'x', 2.2, 0.7, 0);
    // Moving walls across Grand South Avenue (blocking direct line-of-sight and adding dynamic disturbance)
    this.createMovingLabyrinthWall('C', cx, cz + 14, 4.0, 1.4, 8.0, 'x', 2.4, 0.65, 1.2);
    this.createMovingLabyrinthWall('C', cx, cz + 26, 4.0, 1.4, 8.0, 'x', 2.3, 0.8, 2.4);
    // Moving walls along West and East Boulevards
    this.createMovingLabyrinthWall('C', cx - 14, cz, 1.4, 3.8, 8.0, 'z', 2.2, 0.75, 0.8);
    this.createMovingLabyrinthWall('C', cx + 14, cz, 1.4, 3.8, 8.0, 'z', 2.2, 0.7, 1.9);
    // Moving walls along Northwest Corridors (guarding the route to the hidden portal C4)
    this.createMovingLabyrinthWall('C', cx - 22, cz + 18, 3.8, 1.4, 8.0, 'x', 2.4, 0.6, 2.7);
    this.createMovingLabyrinthWall('C', cx - 30, cz + 24, 1.4, 3.8, 8.0, 'z', 2.2, 0.85, 1.5);
    // Moving walls in other sectors
    this.createMovingLabyrinthWall('C', cx + 22, cz + 18, 3.8, 1.4, 8.0, 'x', 2.2, 0.75, 3.1);
    this.createMovingLabyrinthWall('C', cx - 22, cz - 18, 3.8, 1.4, 8.0, 'x', 2.3, 0.68, 0.4);
    this.createMovingLabyrinthWall('C', cx + 22, cz - 18, 3.8, 1.4, 8.0, 'x', 2.3, 0.72, 1.6);

    // --- REAL-TIME SHIFTING & SLIDING MECHANICAL BLOCKS ---
    this.createShiftingMechanicalBlock('C', cx - 10, 4.2, cz - 26, 4.4, 4.4, 7.5, 'y', 2.4, 0.65, 0);
    this.createShiftingMechanicalBlock('C', cx + 10, 4.2, cz - 26, 4.4, 4.4, 7.5, 'y', 2.4, 0.65, Math.PI);
    this.createShiftingMechanicalBlock('C', cx - 26, 4.2, cz + 8, 4.4, 4.4, 7.5, 'x', 2.2, 0.55, 1.2);
    this.createShiftingMechanicalBlock('C', cx + 26, 4.2, cz + 8, 4.4, 4.4, 7.5, 'x', 2.2, 0.55, 2.4);

    // --- WARM AMBER LANTERNS & GLOWING BEACONS ---
    this.createAmberLantern(cx - 16, 4.2, cz - 16, 1.4, 14.0);
    this.createAmberLantern(cx + 16, 4.2, cz - 16, 1.4, 14.0);
    this.createAmberLantern(cx - 16, 4.2, cz + 16, 1.4, 14.0);
    this.createAmberLantern(cx + 16, 4.2, cz + 16, 1.4, 14.0);

    // Dedicated Amber Beacon Lanterns illuminating corridors
    this.createAmberLantern(cx - 32, 4.2, cz - 30, 1.4, 12.0); // Mirror C1
    this.createAmberLantern(cx + 32, 4.2, cz - 30, 1.4, 12.0); // Mirror C2
    this.createAmberLantern(cx, 4.2, cz - 33, 1.4, 12.0);     // Mirror C3
    this.createAmberLantern(cx, 4.2, cz + 24, 1.4, 12.0);     // South Avenue Corridor (placed safely along the avenue)
    this.createAmberLantern(cx + 32, 4.2, cz + 30, 1.4, 12.0); // Mirror C5

    // ==========================================
    // 🪞 5 PORTAL MIRRORS IN MAZE C
    // ==========================================
    // 1. Trick Mirror C1 (Southwest mechanical alcove at [188, 188])
    this.createPortalMirror('C1', cx - 32, cz - 32, Math.PI / 4, 'B', 220, 0, false, 'The mechanical shifting gear jammed, dropping you back into Maze B.');

    // 2. Trick Mirror C2 (Southeast mechanical alcove at [252, 188])
    this.createPortalMirror('C2', cx + 32, cz - 32, -Math.PI / 4, 'C', cx, cz, false, 'The interlocking cubes rotated, looping you back to the central catwalk hub.');

    // 3. Trick Mirror C3 (North Shrine at [220, 185])
    this.createPortalMirror('C3', cx, cz - 35, 0, 'A', 0, 0, false, 'A temporal gear distortion casts you all the way back to Maze A!');

    // At former South end position [220, 255]: Solid towering mechanical monolith dead-end (portal is hidden away)
    this.createMechanicalCubeTower('C', cx, cz + 35, 8.0, 3.0, 9.5);
    this.createWall('C', cx, cz + 34, 10.0, 1.4, this.cubeMatC, 8.5);

    // 4. ⭐ True Dimension Warp Mirror C4 (Concealed in the Northwest Shifting Vault at [cx - 32, cz + 34])
    // Hidden alcove framing walls:
    cw(-35, 34, 1.4, 6);
    cw(-29, 34, 1.4, 6);
    cw(-32, 37, 7.4, 1.4);
    this.createAmberLantern(cx - 32, 4.2, cz + 32, 1.4, 12.0);

    // Mirror C4 is tucked deep in this secluded Northwest vault:
    this.createPortalMirror('C4', cx - 32, cz + 34, Math.PI, 'D', 0, 200, true, 'Harmonic resonance! The golden celestial vortex activates and breaches Kaaldhar\'s Inner Sanctum!');

    // 5. Trick Mirror C5 (Northeast mechanical alcove at [252, 252])
    this.createPortalMirror('C5', cx + 32, cz + 32, -3 * Math.PI / 4, 'C', cx, cz, false, 'The shifting architectural block reset your position to the central catwalk.');

    // Mirror C4 is completely open, normal, and identical to all mirrors - no barrier, no glowing beam cylinder!
    this.c4Barrier = null;
    this.c4LockGlyphs = [];
    this.c4TrueBeam = null;

    // ==========================================
    // ⚙️ 3 GEAR RELAYS (Power Grid & Road Conduit Logic)
    // ==========================================
    // Relay 1 at Southwest Alcove near Mirror C1 (190, 194)
    this.createGearRelay(1, cx - 30, cz - 26, Math.PI / 4, 'GEAR RELAY #1 (WEST CONDUIT)', 'West power grid conduit activated!');
    // Relay 2 at Southeast Alcove near Mirror C2 (250, 194)
    this.createGearRelay(2, cx + 30, cz - 26, -Math.PI / 4, 'GEAR RELAY #2 (EAST CONDUIT)', 'East power grid conduit activated!');
    // Relay 3 at Northeast Alcove near Mirror C5 (250, 246)
    this.createGearRelay(3, cx + 30, cz + 26, -3 * Math.PI / 4, 'GEAR RELAY #3 (SANCTUM OVERLOOK)', 'Final power coupling engaged! Maximum harmonic resonance achieved!');

    // ==========================================
    // 📜 5 DEDUCTION & RIDDLE TERMINALS
    // ==========================================
    this.createDeductionTerminal('C1', cx - 33, cz - 30, Math.PI / 4, 'TERMINAL C-01 [SECTOR SW]',
      'CHRONO-LOG [SECTOR SW - MIRROR C1]\n\nResonance: 440 Hz (Negative Phase).\n\nWARNING: The gravitational curvature of Mirror C1 creates a severe retrograde field. Any traveler stepping through is cast backward into Maze B (Crimson Realm).\n\nADJACENT: Gear Relay #1 power conduit is active nearby.');

    this.createDeductionTerminal('C2', cx + 33, cz - 30, -Math.PI / 4, 'TERMINAL C-02 [SECTOR SE]',
      'SPATIAL TELEMETRY [SECTOR SE - MIRROR C2]\n\nResonance: 620 Hz (Circulatory).\n\nANALYSIS: Mirror C2 re-routes spatial coordinates into a closed loop, resetting travelers directly back to the Central Catwalk Intersection (0, 0).\n\nADJACENT: Gear Relay #2 power conduit is active nearby.');

    this.createDeductionTerminal('C3', cx - 2.8, cz - 33, 0, 'TERMINAL C-03 [NORTH SHRINE]',
      'ANCIENT ARCHIVE [NORTH SHRINE - MIRROR C3]\n\nResonance: 120 Hz Retrograde Cascade.\n\nDANGER: This mirror is entangled with the Genesis Matrix. Passing through triggers complete spatial collapse back to the starting corridors of Maze A (Ruined Labyrinth)!\n\nNote: Notice the 5-second flickering pulse — an unmistakable hallmark of a trick portal.');

    this.createDeductionTerminal('C4', cx - 30, cz + 30, Math.PI, 'TERMINAL C-04 [HIDDEN SANCTUARY]',
      'SANCTUM TELEMETRY [SECLUDED NORTHWEST VAULT - MIRROR C4]\n\nResonance: 880 Hz Harmonic Resonance (Golden Celestial Aura).\n\nCONFIRMED: Mirror C4 is the singular TRUE HARMONIC PORTAL breaching directly into Kaaldhar\'s Grand Golden Sanctum (Maze D)!\n\nLOCATION: Concealed deep within the Northwest Shifting Vault behind moving barrier walls. Synchronize the 3 Gear Relays to power the celestial road conduits for maximum harmonic resonance!');

    this.createDeductionTerminal('C5', cx + 33, cz + 30, -3 * Math.PI / 4, 'TERMINAL C-05 [SECTOR NE]',
      'GYROSCOPIC RELAY LOG [SECTOR NE - MIRROR C5]\n\nResonance: 510 Hz (Oscillating).\n\nANALYSIS: Mirror C5 triggers an internal architectural displacement, returning the traveler to the Central Nexus.\n\nADJACENT: Gear Relay #3 power conduit is active nearby.');
  }

  // ==========================================
  // MAZE D: GRAND GOLDEN SANCTUM LABYRINTH (80m x 80m)
  // Sandstone Colonnade with Carved Glowing Cyan Runes, Overhead Architraves,
  // Elevated Inlaid Stone Walkways over Celestial Abyss, and Baroque Mirrors
  // Center: (0, 220) | 100% Solvable Wide Corridors
  // ==========================================
  buildMazeD() {
    const cx = 0, cz = 220;
    const S = this.halfSize; // 40m

    // Grand golden sandstone floor spanning the entire 80m x 80m labyrinth
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), this.floorMatD);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(cx, 0, cz);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Ethereal subtle cyan mist drifting above the temple floor
    const mistPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 80),
      new THREE.MeshBasicMaterial({
        map: this.mistTex,
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    mistPlane.rotation.x = -Math.PI / 2;
    mistPlane.position.set(cx, 0.15, cz);
    this.scene.add(mistPlane);

    // Perimeter boundary walls in golden sandstone with carved cyan runes (height 10.0m)
    this.createWall('D', cx, cz - S, 80, 1.8, this.wallMatD, 10.0);
    this.createWall('D', cx, cz + S, 80, 1.8, this.wallMatD, 10.0);
    this.createWall('D', cx - S, cz, 1.8, 80, this.wallMatD, 10.0);
    this.createWall('D', cx + S, cz, 1.8, 80, this.wallMatD, 10.0);

    const dw = (x, z, width, depth, height = 8.5) => this.createWall('D', cx + x, cz + z, width, depth, this.wallMatD, height);

    // --- CENTRAL GRAND SANCTUM (14m x 14m Sacred Chamber) ---
    // Enclosed by golden sandstone walls with 4.2m grand colonnade portals facing cardinal points
    dw(-7, -5.5, 4, 1.4);
    dw(7, -5.5, 4, 1.4);
    dw(-7, 5.5, 4, 1.4);
    dw(7, 5.5, 4, 1.4);
    dw(-5.5, -7, 1.4, 4);
    dw(-5.5, 7, 1.4, 4);
    dw(5.5, -7, 1.4, 4);
    dw(5.5, 7, 1.4, 4);

    // Grand Colonnade Archways framing the 4 Central Sanctuary Portals
    this.createArchway('D', cx, cz - 5.5, 0, 4.4, 5.5, false); // North Entrance Arch
    this.createArchway('D', cx, cz + 5.5, 0, 4.4, 5.5, false); // South Entrance Arch
    this.createArchway('D', cx - 5.5, cz, Math.PI / 2, 4.4, 5.5, false); // West Entrance Arch
    this.createArchway('D', cx + 5.5, cz, Math.PI / 2, 4.4, 5.5, false); // East Entrance Arch

    // Central Grand Raised Dais (10m x 10m platform where the Cores hover)
    this.createRaisedSandstoneWalkway('D', cx, cz, 10.0, 10.0, true, 0.25);

    // 4 Grand Colonnade Pillars framing the Central Sanctum Dais
    const pNW = { x: cx - 3.4, z: cz + 3.4 };
    const pNE = { x: cx + 3.4, z: cz + 3.4 };
    const pSW = { x: cx - 3.4, z: cz - 3.4 };
    const pSE = { x: cx + 3.4, z: cz - 3.4 };

    this.createColonnadePillar('D', pNW.x, pNW.z, 9.8, 0.95);
    this.createColonnadePillar('D', pNE.x, pNE.z, 9.8, 0.95);
    this.createColonnadePillar('D', pSW.x, pSW.z, 9.8, 0.95);
    this.createColonnadePillar('D', pSE.x, pSE.z, 9.8, 0.95);

    // Overhead Architraves connecting the 4 central pillars into a pergola ceiling crown
    this.createColonnadeArchitrave(pSW.x, pSW.z, pSE.x, pSE.z, 11.4);
    this.createColonnadeArchitrave(pSE.x, pSE.z, pNE.x, pNE.z, 11.4);
    this.createColonnadeArchitrave(pNE.x, pNE.z, pNW.x, pNW.z, 11.4);
    this.createColonnadeArchitrave(pNW.x, pNW.z, pSW.x, pSW.z, 11.4);

    // Torches mounted on the 4 central colonnade pillars
    this.createTorch(pSW.x, 4.5, pSW.z + 1.2, 0xffbe55);
    this.createTorch(pSE.x, 4.5, pSE.z + 1.2, 0xffbe55);
    this.createTorch(pNW.x, 4.5, pNW.z - 1.2, 0xffbe55);
    this.createTorch(pNE.x, 4.5, pNE.z - 1.2, 0xffbe55);

    // Center Sanctum Dais Colonnade Torches

    // --- INNER LABYRINTH RING 1 (Radius 10m - 14m) ---
    // Golden sandstone walls deflecting straight exits into concentric labyrinth channels
    dw(0, -11, 14, 1.4);
    dw(0, 11, 14, 1.4);
    dw(-11, 0, 1.4, 14);
    dw(11, 0, 1.4, 14);

    dw(-11, -11, 1.4, 6);
    dw(11, -11, 1.4, 6);
    dw(-11, 11, 1.4, 6);
    dw(11, 11, 1.4, 6);

    // Colonnade archways spanning Ring 1 corridors
    this.createArchway('D', cx - 11, cz - 8, Math.PI / 2, 4.2, 5.2, false);
    this.createArchway('D', cx + 11, cz - 8, Math.PI / 2, 4.2, 5.2, false);
    this.createArchway('D', cx - 11, cz + 8, Math.PI / 2, 4.2, 5.2, false);
    this.createArchway('D', cx + 11, cz + 8, Math.PI / 2, 4.2, 5.2, false);

    // Colonnade pillars in Ring 1 with warm torches
    this.createColonnadePillar('D', cx - 8, cz - 11, 8.8, 0.85);
    this.createColonnadePillar('D', cx + 8, cz - 11, 8.8, 0.85);
    this.createColonnadePillar('D', cx - 8, cz + 11, 8.8, 0.85);
    this.createColonnadePillar('D', cx + 8, cz + 11, 8.8, 0.85);

    this.createTorch(cx - 8, 4.5, cz - 11, 0xffbe55);
    this.createTorch(cx + 8, 4.5, cz - 11, 0xffbe55);
    this.createTorch(cx - 8, 4.5, cz + 11, 0xffbe55);
    this.createTorch(cx + 8, 4.5, cz + 11, 0xffbe55);

    // --- MIDDLE LABYRINTH RING 2 (Radius 16m - 22m) ---
    // Winding meander walls forming authentic temple corridors
    dw(-10, -17, 16, 1.4);
    dw(10, -17, 16, 1.4);
    dw(-17, -13, 1.4, 8);
    dw(17, -13, 1.4, 8);

    dw(-10, 17, 16, 1.4);
    dw(10, 17, 16, 1.4);
    dw(-17, 13, 1.4, 8);
    dw(17, 13, 1.4, 8);

    dw(-17, 0, 1.4, 14);
    dw(-22, -9, 12, 1.4);
    dw(-22, 9, 12, 1.4);

    dw(17, 0, 1.4, 14);
    dw(22, -9, 12, 1.4);
    dw(22, 9, 12, 1.4);

    // Archways in Ring 2 corridors
    this.createArchway('D', cx - 17, cz - 9, Math.PI / 2, 4.2, 5.2, false);
    this.createArchway('D', cx + 17, cz - 9, Math.PI / 2, 4.2, 5.2, false);
    this.createArchway('D', cx - 17, cz + 9, Math.PI / 2, 4.2, 5.2, false);
    this.createArchway('D', cx + 17, cz + 9, Math.PI / 2, 4.2, 5.2, false);

    // Floating Baroque Mirrors in Ring 2 corners
    this.createFloatingBaroqueMirror(cx - 15, 4.2, cz - 15, 0.15, 0.4, 0.1, 0.95);
    this.createFloatingBaroqueMirror(cx + 15, 4.2, cz - 15, -0.15, -0.4, 0.1, 0.95);
    this.createFloatingBaroqueMirror(cx - 15, 4.2, cz + 15, 0.15, 0.4, -0.1, 0.95);
    this.createFloatingBaroqueMirror(cx + 15, 4.2, cz + 15, -0.15, -0.4, -0.1, 0.95);

    // --- OUTER LABYRINTH RING 3 (Radius 24m - 34m) ---
    // South Avenue leading to Mirror D1 (Entry from Maze C / Return Portal)
    dw(-4, -26, 1.4, 16);
    dw(4, -26, 1.4, 16);
    dw(-12, -24, 14, 1.4);
    dw(12, -24, 14, 1.4);
    dw(-20, -28, 1.4, 10);
    dw(20, -28, 1.4, 10);

    // Grand Archway Procession down South Avenue
    this.createArchway('D', cx, cz - 21, 0, 4.4, 5.4, false);
    this.createArchway('D', cx, cz - 27, 0, 4.4, 5.4, false);

    // North Avenue leading towards Grand Monumental Exit Gate
    dw(-4, 26, 1.4, 16);
    dw(4, 26, 1.4, 16);
    dw(-12, 24, 14, 1.4);
    dw(12, 24, 14, 1.4);
    dw(-20, 28, 1.4, 10);
    dw(20, 28, 1.4, 10);

    this.createArchway('D', cx, cz + 21, 0, 4.4, 5.4, false);
    this.createArchway('D', cx, cz + 27, 0, 4.4, 5.4, false);

    // West & East Ring Channels leading to D2, D3, D4, D5
    dw(-28, -18, 1.4, 16);
    dw(-28, 18, 1.4, 16);
    dw(-28, 0, 1.4, 12);
    dw(-34, -10, 12, 1.4);
    dw(-34, 10, 12, 1.4);

    dw(28, -18, 1.4, 16);
    dw(28, 18, 1.4, 16);
    dw(28, 0, 1.4, 12);
    dw(34, -10, 12, 1.4);
    dw(34, 10, 12, 1.4);

    // East Avenue Archway Procession to ⭐ Truth Observation Mirror D2
    this.createArchway('D', cx + 22, cz, Math.PI / 2, 4.4, 5.4, false);
    this.createArchway('D', cx + 28, cz, Math.PI / 2, 4.4, 5.4, false);

    // West Avenue Archway Procession to Mirror D3
    this.createArchway('D', cx - 22, cz, Math.PI / 2, 4.4, 5.4, false);
    this.createArchway('D', cx - 28, cz, Math.PI / 2, 4.4, 5.4, false);

    // Deep perimeter alcove baffle walls
    dw(-16, -34, 16, 1.4);
    dw(16, -34, 16, 1.4);
    dw(-16, 34, 16, 1.4);
    dw(16, 34, 16, 1.4);

    // Torches mounted at labyrinth branch points
    this.createTorch(cx - 14, 4.5, cz - 14, 0xffbe55);
    this.createTorch(cx + 14, 4.5, cz - 14, 0xffbe55);
    this.createTorch(cx - 14, 4.5, cz + 14, 0xffbe55);
    this.createTorch(cx + 14, 4.5, cz + 14, 0xffbe55);
    this.createTorch(cx, 4.5, cz - 30, 0xffbe55);
    this.createTorch(cx, 4.5, cz + 32, 0xffbe55);

    // Central Floating Cyan Energy Prism (hovering near Dais Colonnade)
    const prismGeo = new THREE.OctahedronGeometry(0.85);
    const prismMat = new THREE.MeshStandardMaterial({
      color: 0x5df5ff,
      emissive: 0x00d4ee,
      emissiveIntensity: 0.85,
      roughness: 0.08,
      metalness: 0.9
    });
    const prismMesh = new THREE.Mesh(prismGeo, prismMat);
    prismMesh.position.set(cx, 4.2, cz - 5.5);
    this.scene.add(prismMesh);
    this.animatedObjects.push({
      realm: 'D',
      update: (delta, time) => {
        prismMesh.rotation.y = time * 0.8;
        prismMesh.rotation.x = Math.sin(time * 0.6) * 0.2;
        prismMesh.position.y = 4.2 + Math.sin(time * 1.2) * 0.25;
      }
    });

    // --- CELESTIAL GOD-RAYS / SUNBEAMS STREAMING DOWN ---
    this.createCelestialGodRay(cx - 8, cz - 6, 0.22, 0.14, 30, 3.2);
    this.createCelestialGodRay(cx + 8, cz + 6, -0.20, -0.12, 30, 3.2);
    this.createCelestialGodRay(cx - 6, cz + 18, 0.18, -0.15, 28, 2.8);
    this.createCelestialGodRay(cx + 18, cz - 6, -0.16, 0.18, 28, 2.8);

    // --- 4 DECEPTIVE BAROQUE MIRRORS IN THE 4 WINGS OF MAZE D ---
    // If stepped into by mistake, directs player straight to Stage 1 (Maze A)!
    this.createPortalMirror('D1', cx, cz - 33.5, 0, 'A', 0, 0, false, 'A deceptive sanctum mirror rejected you! You were cast all the way back to Stage 1 (Maze A)!');
    this.createPortalMirror('D2', cx + 34.0, cz, -Math.PI / 2, 'A', 0, 0, false, 'A deceptive sanctum mirror rejected you! You were cast all the way back to Stage 1 (Maze A)!');
    this.createPortalMirror('D3', cx - 34.0, cz, Math.PI / 2, 'A', 0, 0, false, 'A deceptive sanctum mirror rejected you! You were cast all the way back to Stage 1 (Maze A)!');
    this.createPortalMirror('D4', cx, cz + 33.5, Math.PI, 'A', 0, 0, false, 'A deceptive sanctum mirror rejected you! You were cast all the way back to Stage 1 (Maze A)!');

    // --- 4 SANCTUM CONTROLS (Positioned in front of the 4 Mirrors in the 4 Wings) ---
    this.createSanctumControl(1, cx - 30.2, cz, Math.PI / 2, 'SANCTUM CONTROL [WEST]');
    this.createSanctumControl(2, cx + 30.2, cz, -Math.PI / 2, 'SANCTUM CONTROL [EAST]');
    this.createSanctumControl(3, cx, cz + 29.5, Math.PI, 'SANCTUM CONTROL [NORTH]');
    this.createSanctumControl(4, cx, cz - 29.5, 0, 'SANCTUM CONTROL [SOUTH]');

    // --- 4 CIRCULAR SPHERES DISPERSED IN 4 DIFFERENT WINGS + 1 CENTRAL GATE IN THE MIDDLE ---
    this.cores = [
      this.createCore(cx - 32.0, cz, 'purple', 1, false),      // 1. West Wing Sphere
      this.createCore(cx + 32.0, cz, 'crimson', 2, false),     // 2. East Wing Sphere
      this.createCore(cx, cz + 31.5, 'amber', 3, false),       // 3. North Wing Sphere
      this.createCore(cx, cz - 31.5, 'cyan', 4, false),        // 4. South Wing Sphere
      this.createCore(cx, cz, 'cyan_gold', 5, true)            // ⭐ CENTRAL SANCTUM GATE (Middle of the Maze)
    ];

    // Celestial Light Column / Truth Beam directly piercing Core 3
    const beamGeo = new THREE.CylinderGeometry(0.85, 1.35, 45, 16, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    this.truthBeam = new THREE.Mesh(beamGeo, beamMat);
    this.truthBeam.position.set(cx, 22.5, cz);
    this.truthBeam.visible = false;
    this.scene.add(this.truthBeam);

    // Monumental Final Exit Gate at North of Sanctum
    const exitGateGeo = new THREE.BoxGeometry(14, 10, 1.4);
    this.finalExitGate = new THREE.Mesh(exitGateGeo, this.baroqueGoldMat);
    this.finalExitGate.position.set(cx, 5, cz + 38);
    this.scene.add(this.finalExitGate);

    // Exit Gate Sandstone Pedestals
    const gatePillarL = this.createColonnadePillar('D', cx - 7.5, cz + 38, 10.5, 1.1);
    const gatePillarR = this.createColonnadePillar('D', cx + 7.5, cz + 38, 10.5, 1.1);
    this.createColonnadeArchitrave(cx - 7.5, cz + 38, cx + 7.5, cz + 38, 12.0, 1.8, 1.2);

    this.finalExitCollider = this.addBoxCollider(cx - 7, cx + 7, cz + 37, cz + 39);
  }

  // Create Gear Relay Station in Maze C
  createGearRelay(relayNum, x, z, angle, title, hintText) {
    const group = new THREE.Group();
    group.position.set(x, 0.18, z);
    group.rotation.y = angle;

    // Brass hexagonal base pedestal
    const baseGeo = new THREE.CylinderGeometry(0.7, 0.9, 1.2, 8);
    const baseMesh = new THREE.Mesh(baseGeo, this.metalGirderMat);
    baseMesh.position.y = 0.6;
    group.add(baseMesh);

    // Decorative gear collar
    const collarGeo = new THREE.TorusGeometry(0.55, 0.08, 8, 16);
    const collarMesh = new THREE.Mesh(collarGeo, this.amberGlowMat);
    collarMesh.rotation.x = Math.PI / 2;
    collarMesh.position.y = 1.15;
    group.add(collarMesh);

    // Rotating mechanical gear cog
    const gearGeo = new THREE.CylinderGeometry(0.65, 0.65, 0.15, 12);
    const gearMesh = new THREE.Mesh(gearGeo, this.cubeMatC);
    gearMesh.position.y = 1.25;
    group.add(gearMesh);

    // Glowing Power Core Crystal
    const crystalGeo = new THREE.OctahedronGeometry(0.32);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xffaa00,
      emissive: 0xff6600,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.8
    });
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    crystalMesh.position.y = 1.55;
    group.add(crystalMesh);

    // Dynamic light source
    const light = new THREE.PointLight(0xff9900, 1.4, 7.0);
    light.position.set(0, 1.6, 0);
    group.add(light);

    // Astral Truth Vision Sky Beacon (Vertical beam shown on V press)
    const beaconGeo = new THREE.CylinderGeometry(0.12, 0.65, 30, 8, 1, true);
    const beaconMat = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
    beaconMesh.position.set(0, 15, 0);
    beaconMesh.visible = false;
    group.add(beaconMesh);

    this.scene.add(group);
    this.addBoxCollider(x - 0.8, x + 0.8, z - 0.8, z + 0.8, -1, 3);

    this.gearRelayMeshes[relayNum] = {
      group,
      gearMesh,
      crystalMesh,
      light,
      beaconMesh,
      active: false
    };

    // Animated gear rotation
    this.animatedObjects.push({
      realm: 'C',
      update: (dt, t) => {
        const active = this.stageState.mazeCRelays[relayNum];
        gearMesh.rotation.y += dt * (active ? 4.5 : 0.8);
        crystalMesh.rotation.y += dt * (active ? 3.0 : 0.5);
        crystalMesh.position.y = 1.55 + Math.sin(t * (active ? 4.0 : 2.0)) * 0.06;
      }
    });

    // Interaction registration
    window.InteractionManager.register({
      id: `gear_relay_${relayNum}`,
      position: new THREE.Vector3(x, 1.2, z),
      range: 3.2,
      prompt: () => {
        if (this.stageState.mazeCRelays[relayNum]) {
          return `[ACTIVE] ${title}`;
        }
        return `ACTIVATE ${title} [E]`;
      },
      enabled: true,
      onInteract: () => {
        this.activateGearRelay(relayNum, title, hintText);
      }
    });
  }

  // Activate a Gear Relay
  activateGearRelay(relayNum, title, hintText) {
    if (this.stageState.mazeCRelays[relayNum]) {
      window.UI.showToast(`${title} is already active and supplying power to the grid.`, 'cyan');
      return;
    }

    this.stageState.mazeCRelays[relayNum] = true;
    const relay = this.gearRelayMeshes[relayNum];
    if (relay) {
      relay.active = true;
      relay.crystalMesh.material.color.setHex(0x56e9ff);
      relay.crystalMesh.material.emissive.setHex(0x00ffff);
      relay.crystalMesh.material.emissiveIntensity = 1.2;
      relay.light.color.setHex(0x56e9ff);
      relay.light.intensity = 3.5;
      if (relay.beaconMesh) relay.beaconMesh.visible = false;
    }

    // Play activate SFX
    if (window.SoundEngine) {
      window.SoundEngine.playAltarActivate();
      window.SoundEngine.playBeamConnect();
    }

    // Illuminate road energy conduits for this sector
    if (this.roadConduits && this.roadConduits[relayNum]) {
      this.roadConduits[relayNum].forEach(conduit => {
        if (conduit.material) {
          conduit.material.color.setHex(0x56e9ff);
          conduit.material.opacity = 1.0;
        }
      });
    }

    const activeCount = Object.values(this.stageState.mazeCRelays).filter(Boolean).length;
    if (activeCount === 3) {
      this.stageState.mazeCPuzzleSolved = true;
      if (this.roadConduits && this.roadConduits['main']) {
        this.roadConduits['main'].forEach(conduit => {
          if (conduit.material) {
            conduit.material.color.setHex(0xffd700);
            conduit.material.opacity = 1.0;
          }
        });
      }


      if (window.SoundEngine) {
        window.SoundEngine.playGateOpen();
        window.SoundEngine.playVictoryFanfare();
      }

      window.UI.showToast('⚡ CELESTIAL POWER GRID FULLY RESTORED! All 3 Gear Relays engaged. Mirror C4 is surging with maximum celestial energy! Step through to breach Maze D!', 'gold');
    } else {
      window.UI.showToast(`⚙️ ${title} ENGAGED! (${activeCount}/3 Relays Active). Road conduits surging with celestial power!`, 'cyan');
    }
  }

  // Create Deduction / Telemetry Terminal in Maze C
  createDeductionTerminal(id, x, z, angle, title, text) {
    const group = new THREE.Group();
    group.position.set(x, 0.18, z);
    group.rotation.y = angle;

    // Brass pedestal
    const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 1.1, 6), this.metalGirderMat);
    pylon.position.y = 0.55;
    group.add(pylon);

    // Slanted holographic display terminal
    const screenGeo = new THREE.BoxGeometry(0.75, 0.5, 0.1);
    const screenMat = new THREE.MeshStandardMaterial({
      color: 0x061828,
      emissive: 0x2288cc,
      emissiveIntensity: 0.6,
      roughness: 0.3,
      metalness: 0.7
    });
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.set(0, 1.15, 0.05);
    screen.rotation.x = -Math.PI / 6;
    group.add(screen);

    const termLight = new THREE.PointLight(0x56e9ff, 0.8, 4.0);
    termLight.position.set(0, 1.25, 0.2);
    group.add(termLight);

    this.scene.add(group);
    this.addBoxCollider(x - 0.5, x + 0.5, z - 0.5, z + 0.5, -1, 3);

    window.InteractionManager.register({
      id: `deduction_term_${id}`,
      position: new THREE.Vector3(x, 1.2, z),
      range: 2.8,
      prompt: () => `INSPECT ${title} [E]`,
      enabled: true,
      onInteract: () => {
        if (window.SoundEngine && window.SoundEngine.playButtonClick) {
          window.SoundEngine.playButtonClick();
        }
        if (window.UI && window.UI.showDialogue) {
          window.UI.showDialogue(title, text);
        } else {
          window.UI.showToast(text, 'cyan');
        }
      }
    });
  }

  // Create Normal Standing Mirror (Uniform across ALL realms and positions)
  createPortalMirror(id, x, z, rotY, targetRealm, destX, destZ, isTruePortal, desc) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.rotation.y = rotY;
    this.scene.add(group);

    // 1. Classical Carved Stone Pedestal Plinth Base
    const baseGeo = new THREE.BoxGeometry(2.6, 0.4, 0.9);
    const base = new THREE.Mesh(baseGeo, this.metalGirderMat);
    base.position.y = 0.2;
    base.receiveShadow = true;
    group.add(base);

    const stepGeo = new THREE.BoxGeometry(2.8, 0.15, 1.1);
    const step = new THREE.Mesh(stepGeo, this.metalGirderMat);
    step.position.y = 0.075;
    step.receiveShadow = true;
    group.add(step);

    this.addBoxCollider(x - 1.3, x + 1.3, z - 0.5, z + 0.5, -1, 3);

    // 2. Uniform Standing Mirror Frame (Antique Gilded Bronze / Brass)
    const frameGroup = new THREE.Group();
    frameGroup.position.y = 2.1;
    group.add(frameGroup);

    // Left and Right fluted mirror frame posts
    const postGeo = new THREE.BoxGeometry(0.22, 3.4, 0.22);
    const postL = new THREE.Mesh(postGeo, this.goldMaterial);
    postL.position.set(-1.15, 0, 0);
    frameGroup.add(postL);

    const postR = new THREE.Mesh(postGeo, this.goldMaterial);
    postR.position.set(1.15, 0, 0);
    frameGroup.add(postR);

    // Classical Arched Header Crown
    const headerGeo = new THREE.BoxGeometry(2.52, 0.35, 0.26);
    const header = new THREE.Mesh(headerGeo, this.goldMaterial);
    header.position.set(0, 1.7, 0);
    frameGroup.add(header);

    // Header arched crest
    const crestGeo = new THREE.TorusGeometry(0.75, 0.1, 6, 16, Math.PI);
    const crest = new THREE.Mesh(crestGeo, this.goldMaterial);
    crest.position.set(0, 1.85, 0.02);
    frameGroup.add(crest);

    // Bottom sill
    const sillGeo = new THREE.BoxGeometry(2.52, 0.25, 0.26);
    const sill = new THREE.Mesh(sillGeo, this.goldMaterial);
    sill.position.set(0, -1.7, 0);
    frameGroup.add(sill);

    // 3. Real Optical Planar Mirror Reflection (Reflects player Aariv, corridors, and lights in real time)
    const portalGeo = new THREE.PlaneGeometry(2.08, 3.15);
    let portal;
    let portalMat;
    if (typeof THREE !== 'undefined' && typeof THREE.Reflector === 'function') {
      portal = new THREE.Reflector(portalGeo, {
        clipBias: 0.003,
        textureWidth: 1024,
        textureHeight: 1024,
        color: 0x828892
      });
      portalMat = portal.material;
      portal.userData.realm = id.charAt(0);
    } else {
      portalMat = new THREE.MeshStandardMaterial({
        map: this.normalMirrorGlassTex,
        color: 0xffffff,
        metalness: 0.95,
        roughness: 0.08,
        emissive: 0x223344,
        emissiveIntensity: 0.18
      });
      portal = new THREE.Mesh(portalGeo, portalMat);
    }
    portal.position.set(0, 0, 0.06);
    frameGroup.add(portal);

    // Back cover plate of the mirror
    const backGeo = new THREE.PlaneGeometry(2.08, 3.15);
    const backMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.8 });
    const backMesh = new THREE.Mesh(backGeo, backMat);
    backMesh.rotation.y = Math.PI;
    backMesh.position.set(0, 0, -0.06);
    frameGroup.add(backMesh);

    // 4. Subtle, Natural Ambient Specular Mirror Lighting (Uniform for ALL mirrors)
    const portalLight = new THREE.PointLight(0xddeeff, 1.0, 7.0);
    portalLight.position.set(0, 2.2, 0.6);
    group.add(portalLight);

    this.portalLights.push({
      light: portalLight,
      mat: portalMat,
      pos: new THREE.Vector3(x, 1.8, z),
      isTrue: isTruePortal,
      id: id,
      realm: id.charAt(0)
    });

    window.InteractionManager.register({
      id: `mirror_portal_${id}`,
      position: new THREE.Vector3(x, 1.8, z),
      range: 3.2,
      prompt: () => 'press E to step through the mirror',
      enabled: true,
      onInteract: () => {
        if (this.isWarping) return;
        this.warpThroughMirror(id, targetRealm, destX, destZ, isTruePortal, desc);
      }
    });

    const realmKey = id.charAt(0);
    this.mazeMirrors[realmKey].push({ id, x, z, isTruePortal });
  }

  // Create Ancient Truth Observation Mirror (Mirror D2 in Maze D)
  // Create Ancient Truth Observation Mirror (Mirror D2 in Maze D)
  createTruthObservationMirror(id, x, z, rotY) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.rotation.y = rotY;
    this.scene.add(group);

    // 1. Classical Carved Stone Pedestal Plinth Base
    const baseGeo = new THREE.BoxGeometry(2.6, 0.4, 0.9);
    const base = new THREE.Mesh(baseGeo, this.metalGirderMat);
    base.position.y = 0.2;
    base.receiveShadow = true;
    group.add(base);

    const stepGeo = new THREE.BoxGeometry(2.8, 0.15, 1.1);
    const step = new THREE.Mesh(stepGeo, this.metalGirderMat);
    step.position.y = 0.075;
    step.receiveShadow = true;
    group.add(step);

    this.addBoxCollider(x - 1.3, x + 1.3, z - 0.5, z + 0.5, -1, 3);

    // 2. Uniform Standing Mirror Frame (Antique Gilded Bronze / Brass)
    const frameGroup = new THREE.Group();
    frameGroup.position.y = 2.1;
    group.add(frameGroup);

    const postGeo = new THREE.BoxGeometry(0.22, 3.4, 0.22);
    const postL = new THREE.Mesh(postGeo, this.goldMaterial);
    postL.position.set(-1.15, 0, 0);
    frameGroup.add(postL);

    const postR = new THREE.Mesh(postGeo, this.goldMaterial);
    postR.position.set(1.15, 0, 0);
    frameGroup.add(postR);

    const headerGeo = new THREE.BoxGeometry(2.52, 0.35, 0.26);
    const header = new THREE.Mesh(headerGeo, this.goldMaterial);
    header.position.set(0, 1.7, 0);
    frameGroup.add(header);

    const crestGeo = new THREE.TorusGeometry(0.75, 0.1, 6, 16, Math.PI);
    const crest = new THREE.Mesh(crestGeo, this.goldMaterial);
    crest.position.set(0, 1.85, 0.02);
    frameGroup.add(crest);

    const sillGeo = new THREE.BoxGeometry(2.52, 0.25, 0.26);
    const sill = new THREE.Mesh(sillGeo, this.goldMaterial);
    sill.position.set(0, -1.7, 0);
    frameGroup.add(sill);

    // 3. Real Optical Planar Mirror Reflection
    const portalGeo = new THREE.PlaneGeometry(2.08, 3.15);
    let portal;
    let portalMat;
    if (typeof THREE !== 'undefined' && typeof THREE.Reflector === 'function') {
      portal = new THREE.Reflector(portalGeo, {
        clipBias: 0.003,
        textureWidth: 1024,
        textureHeight: 1024,
        color: 0x828892
      });
      portalMat = portal.material;
      portal.userData.realm = 'D';
    } else {
      portalMat = new THREE.MeshStandardMaterial({
        map: this.normalMirrorGlassTex,
        color: 0xffffff,
        metalness: 0.95,
        roughness: 0.08,
        emissive: 0x223344,
        emissiveIntensity: 0.18
      });
      portal = new THREE.Mesh(portalGeo, portalMat);
    }
    portal.position.set(0, 0, 0.06);
    frameGroup.add(portal);

    const backGeo = new THREE.PlaneGeometry(2.08, 3.15);
    const backMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.8 });
    const backMesh = new THREE.Mesh(backGeo, backMat);
    backMesh.rotation.y = Math.PI;
    backMesh.position.set(0, 0, -0.06);
    frameGroup.add(backMesh);

    const truthLight = new THREE.PointLight(0xddeeff, 1.0, 7.0);
    truthLight.position.set(0, 2.2, 0.6);
    group.add(truthLight);

    this.portalLights.push({
      light: truthLight,
      mat: portalMat,
      pos: new THREE.Vector3(x, 1.8, z),
      isTrue: true,
      id: id,
      realm: 'D'
    });

    window.InteractionManager.register({
      id: `mirror_truth_${id}`,
      position: new THREE.Vector3(x, 1.8, z),
      range: 3.5,
      prompt: 'press E to step through the mirror',
      enabled: true,
      onInteract: () => {
        this.activateTruthMirror(id);
      }
    });

    this.mazeMirrors['D'].push({ id, x, z, isTruePortal: true });
  }

  activateTruthMirror(id) {
    this.player.triggerInteract();
    window.SoundEngine.playAltarActivate();
    window.SoundEngine.playBeamConnect();

    window.UI.showToast('TRUTH REVEALED: Look at the dais! Only Core 3 (Cyan & Gold) reflects in the glass!', 'cyan');
    this.activateTruthVision(18);
  }

  activateTruthVision(duration = 18) {
    this.isTruthVisionActive = true;
    this.truthVisionTimer = duration;
    this.truthVisionDuration = duration;

    window.UI.setTruthVisionActive(true);
    window.SoundEngine.playRuneHum();

    // Show heavenly light column on Core 3
    if (this.truthBeam) {
      this.truthBeam.visible = true;
    }

    // In Realm C: Reveal unactivated gear relays with towering golden beacons
    if (this.gearRelayMeshes) {
      for (const num in this.gearRelayMeshes) {
        const relay = this.gearRelayMeshes[num];
        if (relay && !this.stageState.mazeCRelays[num]) {
          if (relay.beaconMesh) relay.beaconMesh.visible = true;
          if (relay.light) relay.light.intensity = 5.0;
        }
      }
    }
    // Reveal decoys as faded wireframe illusions
    if (this.cores) {
      this.cores.forEach(c => {
        if (!c.isReal) {
          c.coreMesh.material.wireframe = true;
          c.coreMesh.material.color.setHex(0x401030);
          c.light.intensity = 0.25;
        } else {
          c.coreMesh.material.wireframe = false;
          c.coreMesh.material.color.setHex(0xffffff);
          c.light.color.setHex(0x56e9ff);
          c.light.intensity = 5.5;
        }
      });
    }
  }

  deactivateTruthVision() {
    this.isTruthVisionActive = false;
    window.UI.setTruthVisionActive(false);

    if (this.truthBeam && !this.stageState.mazeDMiddleSphereAwake) {
      this.truthBeam.visible = false;
    }

    // In Realm C: Hide unactivated gear relay beacons
    if (this.gearRelayMeshes) {
      for (const num in this.gearRelayMeshes) {
        const relay = this.gearRelayMeshes[num];
        if (relay && relay.beaconMesh) {
          relay.beaconMesh.visible = false;
          if (relay.light) relay.light.intensity = this.stageState.mazeCRelays[num] ? 3.5 : 1.4;
        }
      }
    }

    // Restore normal core appearance if not already solved
    if (!this.stageState.finalCoreSolved && this.cores) {
      this.cores.forEach(c => {
        if (!c.isReal) {
          c.coreMesh.material.wireframe = false;
          const isActive = this.stageState.mazeDControls && this.stageState.mazeDControls[c.coreId];
          c.coreMesh.material.color.setHex(isActive ? 0x56e9ff : c.originalColor);
          c.light.color.setHex(isActive ? 0x56e9ff : c.originalColor);
          c.light.intensity = isActive ? 3.5 : 1.2;
        } else {
          c.coreMesh.material.wireframe = false;
          const isAwake = this.stageState.mazeDMiddleSphereAwake;
          c.coreMesh.material.color.setHex(isAwake ? 0x56e9ff : 0x225577);
          c.light.color.setHex(isAwake ? 0x56e9ff : 0x226688);
          c.light.intensity = isAwake ? 8.5 : 1.0;
        }
      });
    }
  }

  warpThroughMirror(mirrorId, targetRealm, destX, destZ, isTruePortal, desc) {
    this.isWarping = true;
    this.player.triggerInteract();
    window.SoundEngine.playPortalWarp();

    const warpOverlay = document.getElementById('portal-warp-overlay');
    if (warpOverlay) {
      warpOverlay.classList.remove('warping');
      void warpOverlay.offsetWidth;
      warpOverlay.classList.add('warping');
    }

    setTimeout(() => {
      const targetY = (targetRealm === 'C' || targetRealm === 'D') ? 0.25 : 0;
      this.player.teleport(destX, targetY, destZ);
      this.currentRealm = targetRealm;
      this.updateRealmVisibility(targetRealm);
      this.stageState.visitedRealms[targetRealm] = true;

      window.UI.updateRealmTracker(targetRealm);
      if (isTruePortal) {
        window.UI.showToast(`PORTAL HARMONY: Entered Maze ${targetRealm}!`, 'cyan');
      } else {
        window.UI.showToast(desc, 'purple');
      }

      this.cameraController.theta = 0;
      this.cameraController.phi = 0.35;
      this.cameraController.distance = 4.8;
      this.cameraController.targetDistance = 4.8;
      this.cameraController.update(0.016, this.player.position, this.getActiveColliders());
      this.isWarping = false;

      // Save progression
      if (window.SaveSystem) {
        window.SaveSystem.saveProgress({
          currentRealm: targetRealm,
          visitedRealms: this.stageState.visitedRealms,
          lastPosition: { x: destX, y: targetY, z: destZ }
        });
      }
    }, 350);
  }

  // Create Sanctum Control Console in Maze D
  createSanctumControl(controlNum, x, z, angle, title) {
    const group = new THREE.Group();
    group.position.set(x, 0.18, z);
    group.rotation.y = angle;
    this.scene.add(group);

    // Antique golden sandstone pedestal
    const baseGeo = new THREE.CylinderGeometry(0.35, 0.45, 1.1, 8);
    const baseMesh = new THREE.Mesh(baseGeo, this.metalGirderMat || this.goldMaterial);
    baseMesh.position.y = 0.55;
    group.add(baseMesh);

    // Glowing Control Crystal
    const crystalGeo = new THREE.OctahedronGeometry(0.32);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x8a5520,
      emissive: 0x553311,
      emissiveIntensity: 0.5,
      roughness: 0.2,
      metalness: 0.8
    });
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    crystalMesh.position.y = 1.35;
    group.add(crystalMesh);

    // Control point light
    const light = new THREE.PointLight(0xffaa33, 0.8, 4.0);
    light.position.set(0, 1.45, 0);
    group.add(light);

    this.addBoxCollider(x - 0.5, x + 0.5, z - 0.5, z + 0.5, -1, 3);

    this.animatedObjects.push({
      realm: 'D',
      update: (delta, time) => {
        const active = this.stageState.mazeDControls && this.stageState.mazeDControls[controlNum];
        crystalMesh.rotation.y += delta * (active ? 3.0 : 0.6);
        crystalMesh.position.y = 1.35 + Math.sin(time * (active ? 4.0 : 2.0)) * 0.05;
      }
    });

    this.sanctumControlMeshes[controlNum] = { group, crystalMesh, light, active: false };

    window.InteractionManager.register({
      id: `sanctum_control_${controlNum}`,
      position: new THREE.Vector3(x, 1.2, z),
      range: 2.8,
      prompt: () => {
        if (this.stageState.mazeDControls && this.stageState.mazeDControls[controlNum]) {
          return `[ACTIVE] ${title}`;
        }
        return `ACTIVATE ${title} [E]`;
      },
      enabled: true,
      onInteract: () => {
        this.activateSanctumControl(controlNum, title);
      }
    });
  }

  activateSanctumControl(num, title) {
    if (this.stageState.mazeDControls && this.stageState.mazeDControls[num]) {
      window.UI.showToast(`${title} is already active and channeling celestial power.`, 'cyan');
      return;
    }

    if (!this.stageState.mazeDControls) {
      this.stageState.mazeDControls = { 1: false, 2: false, 3: false, 4: false };
    }
    this.stageState.mazeDControls[num] = true;

    const ctrl = this.sanctumControlMeshes[num];
    if (ctrl) {
      ctrl.active = true;
      ctrl.crystalMesh.material.color.setHex(0x56e9ff);
      ctrl.crystalMesh.material.emissive.setHex(0x00ffff);
      ctrl.crystalMesh.material.emissiveIntensity = 2.0;
      ctrl.light.color.setHex(0x56e9ff);
      ctrl.light.intensity = 3.5;
    }

    // Also energize corresponding outer sphere
    if (this.cores && this.cores[num - 1]) {
      const sp = this.cores[num - 1];
      if (sp && sp.coreMesh) {
        sp.coreMesh.material.color.setHex(0x56e9ff);
      }
      if (sp && sp.light) {
        sp.light.color.setHex(0x56e9ff);
        sp.light.intensity = 3.5;
      }
    }

    if (window.SoundEngine) {
      window.SoundEngine.playAltarActivate();
      window.SoundEngine.playBeamConnect();
    }

    const count = this.getActiveSanctumControlsCount();
    if (count === 4) {
      this.activateMiddleSphere();
    } else {
      window.UI.showToast(`⚙️ ${title} ENGAGED! (${count}/4 Spheres Active). Celestial power surging to the Central Gate!`, 'cyan');
    }
  }

  getActiveSanctumControlsCount() {
    if (!this.stageState.mazeDControls) return 0;
    return Object.values(this.stageState.mazeDControls).filter(Boolean).length;
  }

  activateMiddleSphere() {
    this.stageState.mazeDMiddleSphereAwake = true;
    if (this.middleSphereObj) {
      const { coreMesh, light, ring1, ring2 } = this.middleSphereObj;
      coreMesh.material.color.setHex(0x56e9ff);
      coreMesh.scale.set(1.7, 1.7, 1.7);
      light.color.setHex(0x56e9ff);
      light.intensity = 8.5;
      if (ring1) ring1.material.color.setHex(0xffd700);
      if (ring2) ring2.material.color.setHex(0xffd700);
    }
    if (this.truthBeam) {
      this.truthBeam.visible = true;
    }
    if (window.SoundEngine) {
      window.SoundEngine.playGateOpen();
      window.SoundEngine.playVictoryFanfare();
    }
    window.UI.showToast('⚡ ALL 4 SANCTUM SPHERES ACTIVATED! The Central Gate in the middle of the maze has AWAKENED! Return to the middle of the maze to complete the game!', 'gold');
  }

  createCore(x, z, colorType, coreId, isReal) {
    const group = new THREE.Group();
    group.position.set(x, 2.8, z);
    this.scene.add(group);

    let mainColor = 0x8a42e8;
    if (colorType === 'crimson') mainColor = 0x8e263d;
    if (colorType === 'cyan_gold') mainColor = 0x56e9ff;
    if (colorType === 'amber') mainColor = 0xffaa00;
    if (colorType === 'cyan') mainColor = 0x00f0ff;

    const coreMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.7, 1),
      new THREE.MeshBasicMaterial({ color: isReal ? 0x225577 : mainColor, wireframe: false })
    );
    group.add(coreMesh);

    const ringGeo = new THREE.TorusGeometry(1.05, 0.04, 8, 24);
    const ringMat = new THREE.MeshBasicMaterial({ color: isReal ? 0x668899 : mainColor });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    group.add(ring1);
    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.x = Math.PI / 2;
    group.add(ring2);

    const light = new THREE.PointLight(isReal ? 0x226688 : mainColor, isReal ? 1.0 : 1.4, 10);
    group.add(light);

    if (isReal) {
      this.middleSphereObj = { group, coreMesh, ring1, ring2, light, mainColor };
    }

    this.animatedObjects.push({
      realm: 'D',
      update: (delta, time) => {
        const isAwake = isReal && this.stageState.mazeDMiddleSphereAwake;
        const speed = isAwake ? 3.0 : (isReal ? 0.8 : 2.5);
        coreMesh.rotation.y += delta * speed;
        coreMesh.rotation.x += delta * 0.8;
        ring1.rotation.y += delta * (isAwake ? 3.5 : 1.5);
        ring2.rotation.z += delta * (isAwake ? 3.5 : 1.5);
        group.position.y = 2.8 + Math.sin(time * 2.5 + coreId) * (isAwake ? 0.22 : (isReal ? 0.08 : 0.18));
      }
    });

    const sphereTitles = {
      1: 'WEST SANCTUM SPHERE',
      2: 'EAST SANCTUM SPHERE',
      3: 'NORTH SANCTUM SPHERE',
      4: 'SOUTH SANCTUM SPHERE',
      5: 'CENTRAL SANCTUM GATE'
    };
    const sTitle = sphereTitles[coreId] || `SANCTUM SPHERE ${coreId}`;

    window.InteractionManager.register({
      id: `sanctum_core_${coreId}`,
      position: new THREE.Vector3(x, 2.5, z),
      range: 4.2,
      prompt: () => {
        if (this.stageState.finalCoreSolved) return null;
        if (isReal) {
          return this.stageState.mazeDMiddleSphereAwake
            ? 'ENTER ACTIVATED CENTRAL GATE [E]'
            : 'INSPECT CENTRAL GATE [DORMANT]';
        }
        const active = this.stageState.mazeDControls && this.stageState.mazeDControls[coreId];
        return active ? `[ACTIVE] ${sTitle}` : `ACTIVATE ${sTitle} [E]`;
      },
      enabled: true,
      onInteract: () => {
        if (this.stageState.finalCoreSolved) return;
        this.player.triggerInteract();

        if (isReal) {
          if (!this.stageState.mazeDMiddleSphereAwake) {
            const count = this.getActiveSanctumControlsCount();
            window.UI.showToast(`The Central Gate is dormant. Explore the labyrinth to activate all 4 Sanctum Spheres! (${count}/4 Active)`, 'purple');
            if (window.SoundEngine) window.SoundEngine.playIllusionBurst();
            return;
          }
          this.solveFinalCore(group, coreMesh, light);
        } else {
          const ctrlActive = this.stageState.mazeDControls && this.stageState.mazeDControls[coreId];
          if (ctrlActive) {
            window.UI.showToast(`${sTitle} is already energized and channeling celestial power to the Central Gate.`, 'cyan');
          } else {
            this.activateSanctumControl(coreId, sTitle);
          }
        }
      }
    });

    return { group, coreMesh, light, isReal, originalColor: mainColor, coreId };
  }

  solveFinalCore(group, coreMesh, light) {
    if (this.stageState.finalCoreSolved) return;
    this.stageState.finalCoreSolved = true;
    try { window.SoundEngine.playVictoryFanfare(); } catch (e) {}
    try { window.SoundEngine.playGateOpen(); } catch (e) {}

    if (coreMesh) {
      coreMesh.material.color.setHex(0xffffff);
      coreMesh.scale.set(1.9, 1.9, 1.9);
    }
    if (light) {
      light.color.setHex(0x56e9ff);
      light.intensity = 10.0;
    }

    // Dispel decoy illusions
    if (this.cores) {
      this.cores.forEach(c => {
        if (!c.isReal && c.group) c.group.visible = false;
      });
    }

    if (this.truthBeam) this.truthBeam.visible = true;

    window.UI.showToast('🏆 CENTRAL GATE BREACHED! CHAPTER 5 COMPLETE! CONGRATULATIONS!', 'gold');

    // User requirement: Game finish hone ke baad seedha complete.html pe jayega
    setTimeout(() => {
      window.location.href = 'complete.html';
    }, 1200);
  }

  update(delta, time) {
    // 1. Update general animated objects (only for active realm)
    for (let i = 0; i < this.animatedObjects.length; i++) {
      const anim = this.animatedObjects[i];
      if (anim.realm && anim.realm !== this.currentRealm) continue;
      if (typeof anim.update === 'function') {
        anim.update(delta, time);
      }
    }

    // Smoothly elevate Shifting Catwalk Bridges in Realm C when activated
    if (this.shiftingBridges) {
      for (const id in this.shiftingBridges) {
        const b = this.shiftingBridges[id];
        if (b && b.extended && b.currentY < b.targetY) {
          b.currentY = Math.min(b.targetY, b.currentY + delta * 3.5);
          b.group.position.y = b.currentY;
        }
      }
    }

    // Rotate Mirror C4 Energy Barrier & Lock Glyphs
    if (this.c4Barrier && this.c4Barrier.visible) {
      this.c4Barrier.rotation.y += delta * 0.7;
      if (this.c4LockGlyphs) {
        for (let g = 0; g < this.c4LockGlyphs.length; g++) {
          const glyph = this.c4LockGlyphs[g];
          glyph.rotation.x += delta * (1.2 + g * 0.4);
          glyph.rotation.z += delta * (0.9 + g * 0.3);
        }
      }
    }



    // 2. Mirror Glow Logic:
    // User Requirement:
    // JO MIRROR GALAT HAI WO 5 SEC PE GLOW HONGE OR JO RIGHT HAI WO 10 SEC
    // (Trick/Wrong mirrors pulse every 5 seconds; True/Right mirrors pulse every 10 seconds!)

    // All mirrors shimmer with the exact same gentle, natural specular reflection
    const mirrorShimmer = Math.sin(time * 1.5) * 0.04;
    for (let i = 0; i < this.portalLights.length; i++) {
      const p = this.portalLights[i];
      if (p.realm && p.realm !== this.currentRealm) continue;

      if (p.mat) {
        p.mat.emissiveIntensity = 0.18 + mirrorShimmer;
      }
      if (p.light) {
        p.light.intensity = 0.95 + mirrorShimmer * 2.0;
      }
    }

    // 3. Update Truth Vision Timer
    if (this.isTruthVisionActive) {
      this.truthVisionTimer -= delta;
      const pct = this.truthVisionTimer / this.truthVisionDuration;
      window.UI.updateTruthVisionTimer(pct);

      if (this.truthBeam) {
        this.truthBeam.rotation.y = time * 1.5;
      }

      if (this.truthVisionTimer <= 0) {
        this.deactivateTruthVision();
      }
    }

    // 4. Central Gate in Middle of Maze D: When player returns to middle of maze with gate activated, game is over!
    if (this.currentRealm === 'D' && this.stageState.mazeDMiddleSphereAwake && !this.stageState.finalCoreSolved && this.player && this.player.position) {
      const distToMiddle = Math.hypot(this.player.position.x - 0, this.player.position.z - 220);
      if (distToMiddle <= 2.8) {
        if (this.middleSphereObj) {
          this.solveFinalCore(this.middleSphereObj.group, this.middleSphereObj.coreMesh, this.middleSphereObj.light);
        }
      }
    }

    // Physical Exit Gate Trigger fallback in Maze D
    if (this.currentRealm === 'D' && this.stageState.finalCoreSolved && this.player && this.player.position) {
      if (this.player.position.z >= 256.5 && Math.abs(this.player.position.x) <= 6.0) {
        if (!this._finalGateTraversed) {
          this._finalGateTraversed = true;
          window.location.href = 'complete.html';
        }
      }
    }
  }
}

window.StageManager = StageManager;
