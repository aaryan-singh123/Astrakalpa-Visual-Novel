/**
 * WorldBuilder: Constructs Chapter 3: The Vayu Astra.
 * Generates floating stone islands, ancient temples, arches, bridges,
 * shrines, wind slipstreams, ring course, hazards, and the grand Vayu Astra Sanctuary portal.
 */
class WorldBuilder {
  constructor(game, scene) {
    this.game = game;
    this.scene = scene;

    this.colliders = [];
    this.windCurrents = [];
    this.windRings = [];
    this.progressionPlatforms = [];
    this.launchPads = [];
    this.hazards = [];
    this.checkpoints = [];
    this.collectibles = [];
    this.sanctuaryPortal = null;
    this.raisingPlatforms = [];

    this.materials = this.createMaterials();
  }

  createMaterials() {
    return {
      stonePlatform: new THREE.MeshLambertMaterial({
        color: 0x3d4852,
        flatShading: true
      }),
      grassTop: new THREE.MeshLambertMaterial({
        color: 0x2e7d32
      }),
      ancientGold: new THREE.MeshLambertMaterial({
        color: 0xf5b041,
        emissive: 0x784e0e,
        emissiveIntensity: 0.4
      }),
      pillarStone: new THREE.MeshLambertMaterial({
        color: 0x5a6978
      }),
      portalCore: new THREE.MeshLambertMaterial({
        color: 0x00d2ff,
        emissive: 0x00d2ff,
        emissiveIntensity: 1.0,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide
      })
    };
  }

  buildWorld() {
    // 1. AREA A: Starting Island (The Plateau of Awakening)
    this.createFloatingIsland({
      position: new THREE.Vector3(0, 0, 0),
      radius: 18,
      height: 8,
      name: 'Island A: Plateau of Awakening'
    });
    this.createTempleRuins(new THREE.Vector3(0, 0, -6));

    // Chasm stepping stone
    this.createFloatingIsland({
      position: new THREE.Vector3(0, -3, 40),
      radius: 10,
      height: 7,
      name: 'Stepping Stone B1'
    });

    // Launch Pad 1: On Plateau of Awakening launching toward Platform 1 ring route
    const lp1 = new LaunchPad(this.scene, {
      id: 'launch_pad_1',
      platformId: 1,
      position: new THREE.Vector3(6.0, 0.05, 12.0),
      targetDirection: new THREE.Vector3(0.152, 0, 0.988),
      upwardForce: 14.5,
      forwardForce: 16.0,
      radius: 2.4,
      cooldown: 1.8
    });
    this.launchPads.push(lp1);

    // 2. PROGRESSION PLATFORM 1: Sky Perch
    const p1 = this.createProgressionPlatform({
      id: 1,
      name: 'Platform 1: Sky Perch',
      position: new THREE.Vector3(25, 4, 75),
      radius: 15,
      height: 9
    });

    // Launch Pad 2: On Platform 1 launching toward Platform 2 ring route
    const lp2 = new LaunchPad(this.scene, {
      id: 'launch_pad_2',
      platformId: 2,
      position: new THREE.Vector3(23.0, 4.05, 82.0),
      targetDirection: new THREE.Vector3(-0.129, 0, 0.991),
      upwardForce: 16.5,
      forwardForce: 16.5,
      radius: 2.4,
      cooldown: 1.8
    });
    this.launchPads.push(lp2);

    // Platform 1 Rings (3 required rings from Awakening Plateau to Platform 1)
    const p1RingData = [
      { pos: new THREE.Vector3(8, 7, 25), rot: new THREE.Euler(0, 0.1, 0), radius: 4.8 },
      { pos: new THREE.Vector3(15, 13, 50), rot: new THREE.Euler(0, 0.2, 0), radius: 4.5 },
      { pos: new THREE.Vector3(22, 11, 68), rot: new THREE.Euler(0, 0.15, 0), radius: 4.2 }
    ];
    p1RingData.forEach((r, idx) => {
      const ring = new WindRing(this.scene, {
        position: r.pos,
        rotation: r.rot,
        radius: r.radius,
        sequenceIndex: idx
      });
      p1.rings.push(ring);
      this.windRings.push(ring);
    });

    // Wind Shaft 1: Calibrated Rising Gale assisting mid-route elevation toward Ring 2 & 3
    const wc1 = new WindCurrent(this.scene, {
      position: new THREE.Vector3(12, 0, 50),
      radius: 6.5,
      height: 38,
      liftForce: 14.0,
      pushForce: 9.0,
      direction: new THREE.Vector3(0.25, 0.95, 0.25)
    });
    this.windCurrents.push(wc1);

    // 3. PROGRESSION PLATFORM 2: Cloud Spire Terrace
    const p2 = this.createProgressionPlatform({
      id: 2,
      name: 'Platform 2: Cloud Spire Terrace',
      position: new THREE.Vector3(-5, 16, 160),
      radius: 16,
      height: 9
    });

    // Launch Pad 3: On Platform 2 launching toward Platform 3 ring route
    const lp3 = new LaunchPad(this.scene, {
      id: 'launch_pad_3',
      platformId: 3,
      position: new THREE.Vector3(-8.0, 16.05, 168.0),
      targetDirection: new THREE.Vector3(-0.507, 0, 0.862),
      upwardForce: 14.5,
      forwardForce: 16.0,
      radius: 2.4,
      cooldown: 1.8
    });
    this.launchPads.push(lp3);

    // Platform 2 Rings (3 required rings across middle canyon)
    const p2RingData = [
      { pos: new THREE.Vector3(20, 15, 105), rot: new THREE.Euler(0, -0.2, 0), radius: 4.5 },
      { pos: new THREE.Vector3(8, 20, 130), rot: new THREE.Euler(0, -0.3, 0), radius: 4.2 },
      { pos: new THREE.Vector3(-2, 20, 150), rot: new THREE.Euler(0, -0.2, 0), radius: 4.0 }
    ];
    p2RingData.forEach((r, idx) => {
      const ring = new WindRing(this.scene, {
        position: r.pos,
        rotation: r.rot,
        radius: r.radius,
        sequenceIndex: idx + 3
      });
      p2.rings.push(ring);
      this.windRings.push(ring);
    });

    // Wind Shaft 2: Calibrated Mid-Chasm Thermal Updraft
    const wc2 = new WindCurrent(this.scene, {
      position: new THREE.Vector3(6, 8, 135),
      radius: 6.5,
      height: 38,
      liftForce: 15.0,
      pushForce: 9.5,
      direction: new THREE.Vector3(-0.25, 0.95, 0.3)
    });
    this.windCurrents.push(wc2);

    // 4. PROGRESSION PLATFORM 3: Shrine Terrace (Waypoint Checkpoint)
    const p3 = this.createProgressionPlatform({
      id: 3,
      name: 'Platform 3: Shrine Terrace',
      position: new THREE.Vector3(-45, 22, 255),
      radius: 16,
      height: 9
    });

    // Launch Pad 4: On Platform 3 launching toward Platform 4 ring route
    const lp4 = new LaunchPad(this.scene, {
      id: 'launch_pad_4',
      platformId: 4,
      position: new THREE.Vector3(-39.0, 22.05, 262.0),
      targetDirection: new THREE.Vector3(0.732, 0, 0.681),
      upwardForce: 13.5,
      forwardForce: 16.0,
      radius: 2.4,
      cooldown: 1.8
    });
    this.launchPads.push(lp4);

    const checkpoint = new Checkpoint(this.scene, {
      position: new THREE.Vector3(-45, 22.3, 255),
      respawnPosition: new THREE.Vector3(-45, 24.0, 255),
      radius: 14.0,
      name: 'Celestial Waypoint Shrine'
    });
    this.checkpoints.push(checkpoint);

    // Platform 3 Rings (3 required rings approaching Shrine Terrace)
    const p3RingData = [
      { pos: new THREE.Vector3(-18, 23, 185), rot: new THREE.Euler(0, -0.4, 0), radius: 4.2 },
      { pos: new THREE.Vector3(-32, 26, 215), rot: new THREE.Euler(0, -0.3, 0), radius: 4.0 },
      { pos: new THREE.Vector3(-42, 27, 240), rot: new THREE.Euler(0, -0.2, 0), radius: 3.8 }
    ];
    p3RingData.forEach((r, idx) => {
      const ring = new WindRing(this.scene, {
        position: r.pos,
        rotation: r.rot,
        radius: r.radius,
        sequenceIndex: idx + 6
      });
      p3.rings.push(ring);
      this.windRings.push(ring);
    });

    // Wind Shaft 3: Calibrated Western Approach Updraft
    const wc3 = new WindCurrent(this.scene, {
      position: new THREE.Vector3(-25, 14, 210),
      radius: 6.5,
      height: 38,
      liftForce: 15.5,
      pushForce: 9.5,
      direction: new THREE.Vector3(-0.35, 0.95, 0.2)
    });
    this.windCurrents.push(wc3);

    // Dangerous Storm Hazards
    this.createStormHazards();

    // 5. PROGRESSION PLATFORM 4: Puzzle Terrace
    const p4 = this.createProgressionPlatform({
      id: 4,
      name: 'Platform 4: Puzzle Terrace',
      position: new THREE.Vector3(15, 30, 315),
      radius: 20,
      height: 10
    });

    // Launch Pad 5: On Platform 4 launching toward Sanctuary Grand Terrace rings
    const lp5 = new LaunchPad(this.scene, {
      id: 'launch_pad_5',
      platformId: 5,
      position: new THREE.Vector3(13.0, 30.05, 323.0),
      targetDirection: new THREE.Vector3(-0.174, 0, 0.985),
      upwardForce: 16.0,
      forwardForce: 16.5,
      radius: 2.4,
      cooldown: 1.8
    });
    this.launchPads.push(lp5);

    const puzzleCheckpoint = new Checkpoint(this.scene, {
      position: new THREE.Vector3(15, 30.3, 315),
      respawnPosition: new THREE.Vector3(15, 32.0, 310),
      radius: 18.0,
      name: 'Puzzle Terrace Waypoint'
    });
    this.checkpoints.push(puzzleCheckpoint);

    // Platform 4 Rings (3 required rings crossing Storm Ridge to Platform 4)
    const p4RingData = [
      { pos: new THREE.Vector3(-25, 28, 275), rot: new THREE.Euler(0, 0.4, 0), radius: 4.2 },
      { pos: new THREE.Vector3(-5, 32, 292), rot: new THREE.Euler(0, 0.3, 0), radius: 4.0 },
      { pos: new THREE.Vector3(10, 34, 308), rot: new THREE.Euler(0, 0.2, 0), radius: 3.8 }
    ];
    p4RingData.forEach((r, idx) => {
      const ring = new WindRing(this.scene, {
        position: r.pos,
        rotation: r.rot,
        radius: r.radius,
        sequenceIndex: idx + 9
      });
      p4.rings.push(ring);
      this.windRings.push(ring);
    });

    // Wind Shaft 4: Calibrated Storm Ridge Lift
    const wc4 = new WindCurrent(this.scene, {
      position: new THREE.Vector3(-10, 20, 285),
      radius: 6.5,
      height: 38,
      liftForce: 16.0,
      pushForce: 10.0,
      direction: new THREE.Vector3(0.35, 0.95, 0.2)
    });
    this.windCurrents.push(wc4);

    this.setupPuzzleArray(new THREE.Vector3(15, 30.5, 315));
    this.createLevitatingBridgePlatforms();

    // 6. PROGRESSION PLATFORM 5: Vayu Astra Sanctuary Grand Terrace
    const p5 = this.createProgressionPlatform({
      id: 5,
      name: 'Platform 5: Sanctuary Grand Terrace',
      position: new THREE.Vector3(0, 48.5, 410),
      radius: 28,
      height: 14
    });

    // Platform 5 Rings (3 high altitude rings ascending to Sanctuary)
    const p5RingData = [
      { pos: new THREE.Vector3(10, 39, 340), rot: new THREE.Euler(0, -0.15, 0), radius: 4.5 },
      { pos: new THREE.Vector3(5, 47, 370), rot: new THREE.Euler(0, -0.1, 0), radius: 4.2 },
      { pos: new THREE.Vector3(0, 54, 395), rot: new THREE.Euler(0, 0, 0), radius: 4.0 }
    ];
    p5RingData.forEach((r, idx) => {
      const ring = new WindRing(this.scene, {
        position: r.pos,
        rotation: r.rot,
        radius: r.radius,
        sequenceIndex: idx + 12
      });
      p5.rings.push(ring);
      this.windRings.push(ring);
    });

    // Final Soaring Sanctuary Geyser - Calibrated to lift smoothly without overshooting portal
    const wcSanctuary = new WindCurrent(this.scene, {
      position: new THREE.Vector3(5, 28, 360),
      radius: 7.5,
      height: 55,
      liftForce: 18.0,
      pushForce: 11.0,
      direction: new THREE.Vector3(-0.15, 0.95, 0.2)
    });
    this.windCurrents.push(wcSanctuary);

    // Grand Sanctuary Architecture & Celestial Sun Portal
    this.createGrandSanctuaryArchitecture(new THREE.Vector3(0, 48.5, 410));

    // Collectible Wind Shards
    this.createCollectibleShards();
  }

  createFloatingIsland({ position, radius, height, name }) {
    const group = new THREE.Group();
    group.position.copy(position);

    // Top grassy stone platform (truncated cone)
    const topGeo = new THREE.CylinderGeometry(radius, radius * 0.9, 1.8, 16);
    const topMesh = new THREE.Mesh(topGeo, this.materials.grassTop);
    topMesh.position.y = -0.9;
    group.add(topMesh);

    // Bottom rugged jagged stalactite underbelly
    const bottomGeo = new THREE.ConeGeometry(radius * 0.9, height, 14);
    const bottomMesh = new THREE.Mesh(bottomGeo, this.materials.stonePlatform);
    bottomMesh.position.y = -height / 2 - 1.8;
    bottomMesh.rotation.x = Math.PI; // upside down cone
    group.add(bottomMesh);

    // Ancient golden rim ring
    const rimGeo = new THREE.TorusGeometry(radius, 0.25, 6, 24);
    const rimMesh = new THREE.Mesh(rimGeo, this.materials.ancientGold);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.y = 0;
    group.add(rimMesh);

    this.scene.add(group);

    // Register AABB collision box for feet and walls
    const topSurfaceY = position.y;
    const box = new THREE.Box3(
      new THREE.Vector3(position.x - radius, topSurfaceY - height - 2, position.z - radius),
      new THREE.Vector3(position.x + radius, topSurfaceY, position.z + radius)
    );

    this.colliders.push({
      name,
      box,
      meshGroup: group,
      radius
    });

    return group;
  }

  createProgressionPlatform({ id, name, position, radius, height }) {
    const islandGroup = this.createFloatingIsland({ position, radius, height, name });

    // Ancient activation altar and beacon on platform
    const altarGroup = new THREE.Group();
    altarGroup.position.set(position.x, position.y + 0.6, position.z);

    // Base pedestal
    const pedGeo = new THREE.CylinderGeometry(2.0, 2.5, 1.2, 8);
    const pedMesh = new THREE.Mesh(pedGeo, this.materials.pillarStone);
    altarGroup.add(pedMesh);

    // Floating magical beacon crystal
    const crystalGeo = new THREE.OctahedronGeometry(1.0, 0);
    const crystalMat = new THREE.MeshLambertMaterial({
      color: 0xf5b041,
      emissive: 0x784e0e,
      emissiveIntensity: 0.6
    });
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    crystalMesh.position.y = 1.8;
    altarGroup.add(crystalMesh);

    // Activation Beacon Light
    const beaconLight = new THREE.PointLight(0xf5b041, 0.8, 20);
    beaconLight.position.y = 2.0;
    altarGroup.add(beaconLight);

    // Vertical light beam (transparent cylinder shooting into sky upon activation)
    const beamGeo = new THREE.CylinderGeometry(0.8, 0.8, 45, 16, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x38ef7d,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    const beamMesh = new THREE.Mesh(beamGeo, beamMat);
    beamMesh.position.y = 22.5;
    altarGroup.add(beamMesh);

    this.scene.add(altarGroup);

    const platformObj = {
      id,
      name,
      position,
      radius,
      islandGroup,
      altarGroup,
      crystalMesh,
      beaconLight,
      beamMesh,
      rings: [],
      isActivated: false,
      setVisualActive: (active) => {
        platformObj.isActivated = active;
        if (active) {
          crystalMesh.material.color.setHex(0x38ef7d);
          crystalMesh.material.emissive.setHex(0x1dd1a1);
          crystalMesh.material.emissiveIntensity = 2.5;
          beaconLight.color.setHex(0x38ef7d);
          beaconLight.intensity = 2.8;
          beamMesh.material.opacity = 0.55;
        } else {
          crystalMesh.material.color.setHex(0xf5b041);
          crystalMesh.material.emissive.setHex(0x784e0e);
          crystalMesh.material.emissiveIntensity = 0.6;
          beaconLight.color.setHex(0xf5b041);
          beaconLight.intensity = 0.8;
          beamMesh.material.opacity = 0;
        }
      }
    };

    this.progressionPlatforms.push(platformObj);
    return platformObj;
  }

  createTempleRuins(centerPos) {
    const ruinGroup = new THREE.Group();
    ruinGroup.position.copy(centerPos);

    // Columns
    const colGeo = new THREE.CylinderGeometry(0.5, 0.6, 5.0, 10);
    const colPositions = [
      new THREE.Vector3(-4, 2.5, -4),
      new THREE.Vector3(4, 2.5, -4),
      new THREE.Vector3(-4, 2.5, 4),
      new THREE.Vector3(4, 2.5, 4)
    ];

    colPositions.forEach(p => {
      const col = new THREE.Mesh(colGeo, this.materials.pillarStone);
      col.position.copy(p);
      ruinGroup.add(col);
    });

    // Arch beam
    const beamGeo = new THREE.BoxGeometry(9.5, 0.8, 1.2);
    const beam = new THREE.Mesh(beamGeo, this.materials.pillarStone);
    beam.position.set(0, 5.2, -4);
    ruinGroup.add(beam);

    this.scene.add(ruinGroup);
  }

  createStormHazards() {
    // Dangerous moving lightning orbs patrolling the chasm between Checkpoint and Puzzle island
    const hazardPositions = [
      new THREE.Vector3(-25, 23, 275),
      new THREE.Vector3(-10, 26, 290),
      new THREE.Vector3(5, 25, 280)
    ];

    hazardPositions.forEach((pos, idx) => {
      const hazard = new Hazard(this.scene, {
        type: HazardType.LIGHTNING_ORB,
        position: pos,
        radius: 3.2,
        damage: 28,
        name: `Storm Sphere #${idx + 1}`,
        patrolRange: new THREE.Vector3(5, 2.5, 4),
        speed: 1.5 + idx * 0.4
      });
      this.hazards.push(hazard);
    });
  }

  setupPuzzleArray(origin) {
    // Puzzle 1: Wind Redirection Mechanism
    const p1 = new PuzzleObject(this.scene, {
      type: PuzzleType.WIND_DIRECTION,
      position: origin.clone().add(new THREE.Vector3(-8, 0, -4)),
      name: 'Wind Redirection Focus'
    });
    p1.onSolved = () => {
      // Spawn new lift current directly ahead
      const bonusCurrent = new WindCurrent(this.scene, {
        position: origin.clone().add(new THREE.Vector3(-8, 0, 15)),
        radius: 5.0,
        height: 25,
        liftForce: 18.0,
        pushForce: 10.0
      });
      this.windCurrents.push(bonusCurrent);
    };
    this.game.puzzles.registerPuzzle(p1);

    // Puzzle 2: Ancient Platform Sequence
    const p2 = new PuzzleObject(this.scene, {
      type: PuzzleType.PLATFORM_SEQUENCE,
      position: origin.clone().add(new THREE.Vector3(0, 0, 0)),
      name: 'Platform Resonator'
    });
    p2.onSolved = () => {
      // Raise levitating bridge platforms
      this.raisingPlatforms.forEach(p => {
        p.isRaised = true;
      });
    };
    this.game.puzzles.registerPuzzle(p2);

    // Puzzle 3: Energy Ring Network
    const p3 = new PuzzleObject(this.scene, {
      type: PuzzleType.ENERGY_RING_NETWORK,
      position: origin.clone().add(new THREE.Vector3(8, 0, -4)),
      name: 'Sanctuary Conductor'
    });
    p3.onSolved = () => {
      // Ignite Sanctuary portal
      if (this.sanctuaryPortalCore) {
        this.sanctuaryPortalCore.material.color.setHex(0x38ef7d);
        this.sanctuaryPortalCore.material.emissive.setHex(0x1dd1a1);
      }
    };
    this.game.puzzles.registerPuzzle(p3);
  }

  createLevitatingBridgePlatforms() {
    // 3 Floating bridge stones that elevate when Puzzle 2 is activated
    const bridgePositions = [
      new THREE.Vector3(0, 20, 335),
      new THREE.Vector3(2, 22, 350),
      new THREE.Vector3(4, 25, 365)
    ];

    bridgePositions.forEach((pos, idx) => {
      const geo = new THREE.CylinderGeometry(3.0, 2.5, 1.2, 8);
      const mesh = new THREE.Mesh(geo, this.materials.ancientGold);
      mesh.position.copy(pos);
      this.scene.add(mesh);

      const collider = {
        name: `Levitating Bridge ${idx + 1}`,
        box: new THREE.Box3(
          new THREE.Vector3(pos.x - 3.0, pos.y - 1.2, pos.z - 3.0),
          new THREE.Vector3(pos.x + 3.0, pos.y, pos.z + 3.0)
        ),
        meshGroup: mesh
      };
      this.colliders.push(collider);

      this.raisingPlatforms.push({
        mesh,
        collider,
        baseY: pos.y,
        targetY: pos.y + 7.0,
        isRaised: false
      });
    });
  }

  createGrandSanctuaryArchitecture(sanctuaryPos) {
    const sanctuaryGroup = new THREE.Group();
    sanctuaryGroup.position.copy(sanctuaryPos);

    // Colossal concentric Celestial Sun Portal
    const portalFrameGeo = new THREE.TorusGeometry(8.5, 1.2, 16, 40);
    const portalFrame = new THREE.Mesh(portalFrameGeo, this.materials.ancientGold);
    portalFrame.position.set(0, 9.5, 0);
    sanctuaryGroup.add(portalFrame);

    // Swirling Energy Portal Core
    const portalCoreGeo = new THREE.CircleGeometry(7.5, 32);
    this.sanctuaryPortalCore = new THREE.Mesh(portalCoreGeo, this.materials.portalCore);
    this.sanctuaryPortalCore.position.set(0, 9.5, 0);
    this.sanctuaryPortalCore.rotation.y = Math.PI; // dual facing
    sanctuaryGroup.add(this.sanctuaryPortalCore);

    // Sanctuary Altar Pedestal (Final Objective Trigger)
    const altarGeo = new THREE.CylinderGeometry(2.5, 3.2, 1.4, 8);
    const altar = new THREE.Mesh(altarGeo, this.materials.pillarStone);
    altar.position.set(0, 0.7, -4);
    sanctuaryGroup.add(altar);

    // The Sacred Vayu Astra Orb
    const astraGeo = new THREE.IcosahedronGeometry(1.2, 2);
    const astraMat = new THREE.MeshStandardMaterial({
      color: 0x00d2ff,
      emissive: 0x00a8ff,
      emissiveIntensity: 1.5,
      metalness: 0.9,
      roughness: 0.1
    });
    this.vayuAstraOrb = new THREE.Mesh(astraGeo, astraMat);
    this.vayuAstraOrb.position.set(0, 2.5, -4);
    sanctuaryGroup.add(this.vayuAstraOrb);

    const sanctuaryLight = new THREE.PointLight(0x00d2ff, 3.0, 30);
    sanctuaryLight.position.set(0, 9.5, 0);
    sanctuaryGroup.add(sanctuaryLight);

    this.scene.add(sanctuaryGroup);

    this.sanctuaryPosition = sanctuaryPos.clone().add(new THREE.Vector3(0, 0.7, -4));
  }

  createCollectibleShards() {
    const shardPositions = [
      new THREE.Vector3(0, 1.5, 12),
      new THREE.Vector3(25, 4.0, 75),
      new THREE.Vector3(12, 14.0, 130), // high airborne shard near wind stream
      new THREE.Vector3(-45, 22.5, 255),
      new THREE.Vector3(15, 31.0, 310)
    ];

    const shardGeo = new THREE.OctahedronGeometry(0.6, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0x38ef7d,
      emissive: 0x2ecc71,
      emissiveIntensity: 1.2,
      metalness: 0.8,
      roughness: 0.2
    });

    shardPositions.forEach((pos, idx) => {
      const mesh = new THREE.Mesh(shardGeo, shardMat);
      mesh.position.copy(pos);
      this.scene.add(mesh);

      this.collectibles.push({
        id: `shard_${idx}`,
        mesh,
        position: pos,
        isCollected: false,
        radius: 2.2
      });
    });
  }

  update(delta) {
    // Update Wind Currents
    for (const wc of this.windCurrents) {
      wc.update(delta);
    }

    // Update Wind Rings
    for (const wr of this.windRings) {
      wr.update(delta);
    }

    // Update Launch Pads
    for (const lp of this.launchPads) {
      lp.update(delta);
    }

    // Update Hazards
    for (const h of this.hazards) {
      h.update(delta);
    }

    // Update Checkpoints
    for (const cp of this.checkpoints) {
      cp.update(delta);
    }

    // Spin Collectible shards
    for (const c of this.collectibles) {
      if (!c.isCollected) {
        c.mesh.rotation.y += delta * 2.2;
        c.mesh.position.y = c.position.y + Math.sin(Date.now() * 0.004) * 0.2;
      }
    }

    // Animate raising bridge platforms smoothly
    for (const p of this.raisingPlatforms) {
      if (p.isRaised && p.mesh.position.y < p.targetY) {
        p.mesh.position.y = THREE.MathUtils.lerp(p.mesh.position.y, p.targetY, delta * 2.0);
        p.collider.box.set(
          new THREE.Vector3(p.mesh.position.x - 3.0, p.mesh.position.y - 1.2, p.mesh.position.z - 3.0),
          new THREE.Vector3(p.mesh.position.x + 3.0, p.mesh.position.y, p.mesh.position.z + 3.0)
        );
      }
    }

    // Spin Vayu Astra Orb in Sanctuary
    if (this.vayuAstraOrb) {
      this.vayuAstraOrb.rotation.y += delta * 1.5;
      this.vayuAstraOrb.rotation.x += delta * 0.8;
    }

    // Animate Progression Platform crystals & beams
    for (const p of this.progressionPlatforms) {
      if (p.crystalMesh) {
        p.crystalMesh.rotation.y += delta * 1.2;
        p.crystalMesh.position.y = 1.8 + Math.sin(Date.now() * 0.003 + p.id) * 0.2;
      }
      if (p.isActivated && p.beamMesh) {
        p.beamMesh.rotation.y += delta * 0.5;
      }
    }
  }
}
