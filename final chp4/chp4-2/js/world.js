import * as THREE from '../vendor/three.module.js';

/**
 * WorldBuilder: Constructs the Volcanic Ruined Temple Arena
 * and the 3 Interactive Elemental Puzzle Mechanisms:
 * - Dharti Seal (Earth Monolith)
 * - Agni Seal (Fiery Volcanic Altar)
 * - Balance Seal (Central Balancing Mechanism)
 */
export class WorldBuilder {
  constructor(scene, arenaRadius = 30) {
    this.scene = scene;
    this.arenaRadius = arenaRadius;

    this.dhartiSeal = null;
    this.agniSeal = null;
    this.balanceSeal = null;

    this.particles = null;
    this.energyBeams = [];

    this.buildArena();
    this.buildPuzzleMechanisms();
    this.buildParticleSystem();
  }

  buildArena() {
    // Ancient temple twilight: warm terracotta, dusky saffron sky & volcanic temple haze
    this.scene.background = new THREE.Color(0x522714);
    this.scene.fog = new THREE.FogExp2(0x522714, 0.012);

    // 1. Central Floor: Weathered ancient carved sandstone slab with sacred Agni magma fissures
    const floorGeo = new THREE.CylinderGeometry(this.arenaRadius, this.arenaRadius + 2, 2, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x5c4233,
      roughness: 0.86,
      metalness: 0.10
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -1;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Glowing Sacred Agni Magma Fissure Inlays (Ring of Magma)
    const lavaRingGeo = new THREE.RingGeometry(8, 9.5, 36);
    lavaRingGeo.rotateX(-Math.PI / 2);
    const lavaMat = new THREE.MeshBasicMaterial({
      color: 0xff4a00,
      side: THREE.DoubleSide
    });
    const lavaRing = new THREE.Mesh(lavaRingGeo, lavaMat);
    lavaRing.position.y = 0.02;
    this.scene.add(lavaRing);

    const outerLavaRingGeo = new THREE.RingGeometry(20, 21.8, 48);
    outerLavaRingGeo.rotateX(-Math.PI / 2);
    const outerLavaRing = new THREE.Mesh(outerLavaRingGeo, lavaMat);
    outerLavaRing.position.y = 0.02;
    this.scene.add(outerLavaRing);

    // 2. Perimeter Carved Sandstone Wall & Temple Pillars
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x7a5b46,
      roughness: 0.82
    });

    const pillarCount = 20;
    for (let i = 0; i < pillarCount; i++) {
      const angle = (i / pillarCount) * Math.PI * 2;
      const x = Math.cos(angle) * (this.arenaRadius - 0.5);
      const z = Math.sin(angle) * (this.arenaRadius - 0.5);

      const height = 4.5 + Math.random() * 4.0;
      const pillarGeo = new THREE.CylinderGeometry(1.2, 1.4, height, 8);
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.set(x, height / 2 - 0.5, z);
      pillar.castShadow = true;
      pillar.receiveShadow = true;
      this.scene.add(pillar);

      // Broken capital / rock toppers
      if (Math.random() > 0.4) {
        const topGeo = new THREE.BoxGeometry(2.4, 0.6, 2.4);
        const top = new THREE.Mesh(topGeo, pillarMat);
        top.position.set(x, height - 0.2, z);
        top.rotation.y = Math.random() * Math.PI;
        this.scene.add(top);
      }
    }

    // Ancient Temple Perimeter Barrier
    const wallGeo = new THREE.TorusGeometry(this.arenaRadius, 1.2, 8, 36);
    wallGeo.rotateX(Math.PI / 2);
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x5e4335,
      roughness: 0.88
    });
    const wall = new THREE.Mesh(wallGeo, wallMat);
    wall.position.y = 0.8;
    this.scene.add(wall);

    // 3. Ancient Sandstone Temple Gateway Arches (Backdrop Ruin)
    const archMat = new THREE.MeshStandardMaterial({ color: 0x6c4e3a, roughness: 0.85 });
    const archL = new THREE.Mesh(new THREE.BoxGeometry(2.2, 12, 2.2), archMat);
    archL.position.set(-8, 5.5, -28);
    this.scene.add(archL);

    const archR = new THREE.Mesh(new THREE.BoxGeometry(2.2, 12, 2.2), archMat);
    archR.position.set(8, 5.5, -28);
    this.scene.add(archR);

    const archTop = new THREE.Mesh(new THREE.BoxGeometry(20, 2.2, 2.4), archMat);
    archTop.position.set(0, 11.5, -28);
    this.scene.add(archTop);

    // 4. Balanced Warm Golden Temple & Volcanic Fire Illumination
    const ambientLight = new THREE.AmbientLight(0xffdfb8, 1.25);
    this.scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xffbe7b, 0x542c16, 1.15);
    this.scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xff9933, 2.0);
    sunLight.position.set(25, 35, -25);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 5;
    sunLight.shadow.camera.far = 80;
    sunLight.shadow.camera.left = -35;
    sunLight.shadow.camera.right = 35;
    sunLight.shadow.camera.top = 35;
    sunLight.shadow.camera.bottom = -35;
    this.scene.add(sunLight);

    // Warm opposite fill light to soften dark shadows across temple architecture
    const fillLight = new THREE.DirectionalLight(0xff7733, 0.85);
    fillLight.position.set(-25, 20, 25);
    this.scene.add(fillLight);

    // Warm golden-amber temple brazier rim lights
    const rimLight1 = new THREE.PointLight(0xff6611, 2.2, 40);
    rimLight1.position.set(-18, 4, 15);
    this.scene.add(rimLight1);

    const rimLight2 = new THREE.PointLight(0xff8822, 2.2, 40);
    rimLight2.position.set(18, 4, 15);
    this.scene.add(rimLight2);
  }

  buildPuzzleMechanisms() {
    // -----------------------------------------------------------------
    // 1. DHARTI ASTRA POLE (East Terrace: x: 18, z: -4)
    // Earth Astra Monolith Pole: Emerald / Jade Green
    // -----------------------------------------------------------------
    const dhartiGroup = new THREE.Group();
    dhartiGroup.position.set(18, 0, -4);
    this.scene.add(dhartiGroup);

    // Stone Base Dais with Earth Runic Ring
    const daisGeo = new THREE.CylinderGeometry(2.6, 3.0, 0.6, 12);
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x785945, roughness: 0.84 });
    const dais = new THREE.Mesh(daisGeo, stoneMat);
    dais.position.y = 0.3;
    dhartiGroup.add(dais);

    // Tall Earth Monolith Pole (Fluted octagonal spire)
    const monolithGeo = new THREE.CylinderGeometry(0.7, 0.9, 4.8, 8);
    const monolith = new THREE.Mesh(monolithGeo, stoneMat);
    monolith.position.y = 2.7;
    dhartiGroup.add(monolith);

    // Runic bands on pole
    const bandMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x15803d,
      emissiveIntensity: 0.5,
      roughness: 0.3
    });
    const band1 = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.06, 6, 16), bandMat);
    band1.rotation.x = Math.PI / 2;
    band1.position.y = 2.0;
    dhartiGroup.add(band1);

    const band2 = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.06, 6, 16), bandMat);
    band2.rotation.x = Math.PI / 2;
    band2.position.y = 3.6;
    dhartiGroup.add(band2);

    // Floating Earth Astra Rune Crystal (Emerald Octahedron)
    const earthRuneGeo = new THREE.OctahedronGeometry(0.55, 0);
    const earthRuneMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x16a34a,
      emissiveIntensity: 0.65,
      roughness: 0.2
    });
    const earthRune = new THREE.Mesh(earthRuneGeo, earthRuneMat);
    earthRune.position.y = 5.6;
    dhartiGroup.add(earthRune);

    // Earth Light
    const dhartiLight = new THREE.PointLight(0x22c55e, 1.8, 14);
    dhartiLight.position.y = 5.6;
    dhartiGroup.add(dhartiLight);

    // Vertical Ascending Light Beacon (Activated State)
    const beaconGeo = new THREE.CylinderGeometry(0.3, 0.5, 28, 12);
    const dhartiBeaconMat = new THREE.MeshBasicMaterial({
      color: 0x22c55e,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    const dhartiBeacon = new THREE.Mesh(beaconGeo, dhartiBeaconMat);
    dhartiBeacon.position.y = 16;
    dhartiBeacon.visible = false;
    dhartiGroup.add(dhartiBeacon);

    this.dhartiSeal = {
      group: dhartiGroup,
      runeMesh: earthRune,
      light: dhartiLight,
      beaconMesh: dhartiBeacon,
      position: dhartiGroup.position,
      isActivated: false
    };

    // -----------------------------------------------------------------
    // 2. AGNI ASTRA POLE (West Terrace: x: -18, z: -4)
    // Fire Astra Brazier Pole: Scorching Ruby / Crimson Orange
    // -----------------------------------------------------------------
    const agniGroup = new THREE.Group();
    agniGroup.position.set(-18, 0, -4);
    this.scene.add(agniGroup);

    const agniDais = new THREE.Mesh(daisGeo, stoneMat);
    agniDais.position.y = 0.3;
    agniGroup.add(agniDais);

    // Tall Volcanic Brazier Spire Pole
    const agniBrazier = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.1, 4.8, 8), stoneMat);
    agniBrazier.position.y = 2.7;
    agniGroup.add(agniBrazier);

    // Magma Crevice Bands
    const magmaBandMat = new THREE.MeshStandardMaterial({
      color: 0xff4400,
      emissive: 0xff2200,
      emissiveIntensity: 0.8,
      roughness: 0.4
    });
    const agniBand1 = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.07, 6, 16), magmaBandMat);
    agniBand1.rotation.x = Math.PI / 2;
    agniBand1.position.y = 2.0;
    agniGroup.add(agniBand1);

    const agniBand2 = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.07, 6, 16), magmaBandMat);
    agniBand2.rotation.x = Math.PI / 2;
    agniBand2.position.y = 3.6;
    agniGroup.add(agniBand2);

    // Scorching Fire Flames
    const fireFlamesGeo = new THREE.ConeGeometry(0.9, 2.2, 8);
    const fireFlamesMat = new THREE.MeshBasicMaterial({
      color: 0xff4400,
      transparent: true,
      opacity: 0.95
    });
    const fireFlames = new THREE.Mesh(fireFlamesGeo, fireFlamesMat);
    fireFlames.position.y = 5.4;
    agniGroup.add(fireFlames);

    // Fire Light
    const agniLight = new THREE.PointLight(0xff5500, 2.5, 14);
    agniLight.position.y = 5.6;
    agniGroup.add(agniLight);

    // Floating Agni Astra Rune Core
    const agniRuneGeo = new THREE.OctahedronGeometry(0.55, 0);
    const agniRuneMat = new THREE.MeshStandardMaterial({
      color: 0xff5500,
      emissive: 0xff3300,
      emissiveIntensity: 0.75,
      roughness: 0.2
    });
    const agniRune = new THREE.Mesh(agniRuneGeo, agniRuneMat);
    agniRune.position.y = 5.6;
    agniGroup.add(agniRune);

    // Vertical Ascending Fire Light Beacon (Activated State)
    const agniBeaconMat = new THREE.MeshBasicMaterial({
      color: 0xff5500,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    const agniBeacon = new THREE.Mesh(beaconGeo, agniBeaconMat);
    agniBeacon.position.y = 16;
    agniBeacon.visible = false;
    agniGroup.add(agniBeacon);

    this.agniSeal = {
      group: agniGroup,
      flamesMesh: fireFlames,
      light: agniLight,
      runeMesh: agniRune,
      beaconMesh: agniBeacon,
      position: agniGroup.position,
      isCooled: false,
      isActivated: false
    };

    // -----------------------------------------------------------------
    // 3. BALANCE / CELESTIAL ASTRA POLE (North Dais: x: 0, z: 16)
    // Celestial Balance Pole: Radiant Cyan / Azure Harmony
    // -----------------------------------------------------------------
    const balGroup = new THREE.Group();
    balGroup.position.set(0, 0, 16);
    this.scene.add(balGroup);

    const balDaisGeo = new THREE.CylinderGeometry(3.0, 3.5, 0.8, 12);
    const balDais = new THREE.Mesh(balDaisGeo, stoneMat);
    balDais.position.y = 0.4;
    balGroup.add(balDais);

    // Tall Celestial Balance Pillar Spire
    const balPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.2, 5.0, 12), stoneMat);
    balPedestal.position.y = 2.9;
    balGroup.add(balPedestal);

    // Celestial Runic Bands
    const celestialBandMat = new THREE.MeshStandardMaterial({
      color: 0x00d2ff,
      emissive: 0x0088cc,
      emissiveIntensity: 0.6,
      roughness: 0.25
    });
    const balBand1 = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.07, 6, 20), celestialBandMat);
    balBand1.rotation.x = Math.PI / 2;
    balBand1.position.y = 2.2;
    balGroup.add(balBand1);

    const balBand2 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.07, 6, 20), celestialBandMat);
    balBand2.rotation.x = Math.PI / 2;
    balBand2.position.y = 3.9;
    balGroup.add(balBand2);

    // Balance Celestial Crystal Core (Dodecahedron)
    const balCoreGeo = new THREE.DodecahedronGeometry(0.70, 0);
    const balCoreMat = new THREE.MeshStandardMaterial({
      color: 0x00d2ff,
      emissive: 0x0055aa,
      emissiveIntensity: 0.5,
      roughness: 0.2,
      metalness: 0.7
    });
    const balCore = new THREE.Mesh(balCoreGeo, balCoreMat);
    balCore.position.y = 5.8;
    balGroup.add(balCore);

    // Dual Orbiting Celestial Rings
    const balRingGeo = new THREE.TorusGeometry(1.3, 0.07, 6, 24);
    balRingGeo.rotateX(Math.PI / 2);
    const balRingMat = new THREE.MeshBasicMaterial({ color: 0x00ffff, transparent: true, opacity: 0.5 });
    const balRing = new THREE.Mesh(balRingGeo, balRingMat);
    balRing.position.y = 5.8;
    balGroup.add(balRing);

    const balRing2Geo = new THREE.TorusGeometry(1.0, 0.05, 6, 24);
    balRing2Geo.rotateZ(Math.PI / 3);
    const balRing2 = new THREE.Mesh(balRing2Geo, balRingMat);
    balRing2.position.y = 5.8;
    balGroup.add(balRing2);

    // Balance Light
    const balLight = new THREE.PointLight(0x00d2ff, 2.0, 14);
    balLight.position.y = 5.8;
    balGroup.add(balLight);

    // Vertical Ascending Celestial Light Beacon (Activated State)
    const balBeaconMat = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    const balBeacon = new THREE.Mesh(beaconGeo, balBeaconMat);
    balBeacon.position.y = 16;
    balBeacon.visible = false;
    balGroup.add(balBeacon);

    this.balanceSeal = {
      group: balGroup,
      coreMesh: balCore,
      ringMesh: balRing,
      ringMesh2: balRing2,
      light: balLight,
      beaconMesh: balBeacon,
      position: balGroup.position,
      isActivated: false
    };
  }

  buildParticleSystem() {
    // Drifting Embers & Ash Particles
    const count = 350;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * (this.arenaRadius * 2);
      positions[i * 3 + 1] = Math.random() * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * (this.arenaRadius * 2);

      velocities.push({
        y: Math.random() * 1.5 + 0.5,
        x: (Math.random() - 0.5) * 0.8,
        z: (Math.random() - 0.5) * 0.8
      });
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: 0xff6600,
      size: 0.25,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(geo, mat);
    this.particleVelocities = velocities;
    this.scene.add(this.particles);
  }

  createEnergyBeam(fromPos, toPos, colorHex) {
    const dir = new THREE.Vector3().subVectors(toPos, fromPos);
    const len = dir.length();
    const beamGeo = new THREE.CylinderGeometry(0.12, 0.12, len, 8);
    const beamMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);

    // Orient cylinder along vector
    beam.position.copy(fromPos).addScaledVector(dir, 0.5);
    beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());

    this.scene.add(beam);
    this.energyBeams.push(beam);
    return beam;
  }

  clearEnergyBeams() {
    this.energyBeams.forEach(b => {
      this.scene.remove(b);
      b.geometry.dispose();
      b.material.dispose();
    });
    this.energyBeams = [];
  }

  update(delta) {
    // 1. Animate Embers & Ash
    if (this.particles) {
      const positions = this.particles.geometry.attributes.position.array;
      for (let i = 0; i < this.particleVelocities.length; i++) {
        const v = this.particleVelocities[i];
        positions[i * 3 + 1] += v.y * delta;
        positions[i * 3] += v.x * delta;
        positions[i * 3 + 2] += v.z * delta;

        // Reset if reached ceiling
        if (positions[i * 3 + 1] > 18) {
          positions[i * 3 + 1] = 0.2;
          positions[i * 3] = (Math.random() - 0.5) * (this.arenaRadius * 1.8);
          positions[i * 3 + 2] = (Math.random() - 0.5) * (this.arenaRadius * 1.8);
        }
      }
      this.particles.geometry.attributes.position.needsUpdate = true;
    }

    // 2. Animate Dharti Seal
    if (this.dhartiSeal && this.dhartiSeal.runeMesh) {
      this.dhartiSeal.runeMesh.rotation.y += delta * 1.2;
    }

    // 3. Animate Agni Seal
    if (this.agniSeal) {
      if (!this.agniSeal.isCooled && this.agniSeal.flamesMesh) {
        // Flicker flames
        const s = 1.0 + Math.sin(Date.now() * 0.01) * 0.15;
        this.agniSeal.flamesMesh.scale.set(s, 1.0 + Math.cos(Date.now() * 0.012) * 0.2, s);
      }
      if (this.agniSeal.runeMesh) {
        this.agniSeal.runeMesh.rotation.y += delta * 1.2;
      }
    }

    // 4. Animate Balance Seal
    if (this.balanceSeal && this.balanceSeal.coreMesh) {
      this.balanceSeal.coreMesh.rotation.y += delta * 0.8;
      this.balanceSeal.coreMesh.rotation.x += delta * 0.5;
      if (this.balanceSeal.ringMesh) {
        this.balanceSeal.ringMesh.rotation.z -= delta * 1.2;
      }
      if (this.balanceSeal.ringMesh2) {
        this.balanceSeal.ringMesh2.rotation.x += delta * 1.0;
        this.balanceSeal.ringMesh2.rotation.y -= delta * 0.7;
      }
    }
  }

  reset() {
    this.clearEnergyBeams();

    // Reset Dharti Astra Pole
    if (this.dhartiSeal) {
      this.dhartiSeal.isActivated = false;
      this.dhartiSeal.runeMesh.material.color.setHex(0x22c55e);
      this.dhartiSeal.runeMesh.material.emissive.setHex(0x16a34a);
      this.dhartiSeal.runeMesh.material.emissiveIntensity = 0.65;
      if (this.dhartiSeal.beaconMesh) this.dhartiSeal.beaconMesh.visible = false;
      if (this.dhartiSeal.light) this.dhartiSeal.light.intensity = 1.8;
    }

    // Reset Agni Astra Pole
    if (this.agniSeal) {
      this.agniSeal.isCooled = false;
      this.agniSeal.isActivated = false;
      if (this.agniSeal.flamesMesh) this.agniSeal.flamesMesh.visible = true;
      if (this.agniSeal.light) {
        this.agniSeal.light.intensity = 2.5;
        this.agniSeal.light.color.setHex(0xff5500);
      }
      this.agniSeal.runeMesh.material.color.setHex(0xff5500);
      this.agniSeal.runeMesh.material.emissive.setHex(0xff3300);
      this.agniSeal.runeMesh.material.emissiveIntensity = 0.75;
      if (this.agniSeal.beaconMesh) this.agniSeal.beaconMesh.visible = false;
    }

    // Reset Balance Astra Pole
    if (this.balanceSeal) {
      this.balanceSeal.isActivated = false;
      this.balanceSeal.coreMesh.material.color.setHex(0x00d2ff);
      this.balanceSeal.coreMesh.material.emissive.setHex(0x0055aa);
      this.balanceSeal.coreMesh.material.emissiveIntensity = 0.5;
      if (this.balanceSeal.ringMesh) this.balanceSeal.ringMesh.material.opacity = 0.5;
      if (this.balanceSeal.beaconMesh) this.balanceSeal.beaconMesh.visible = false;
      if (this.balanceSeal.light) this.balanceSeal.light.intensity = 2.0;
    }
  }

  hidePuzzleMechanisms() {
    if (this.dhartiSeal && this.dhartiSeal.group) this.dhartiSeal.group.visible = false;
    if (this.agniSeal && this.agniSeal.group) this.agniSeal.group.visible = false;
    if (this.balanceSeal && this.balanceSeal.group) this.balanceSeal.group.visible = false;
  }

  showPuzzleMechanisms() {
    if (this.dhartiSeal && this.dhartiSeal.group) this.dhartiSeal.group.visible = true;
    if (this.agniSeal && this.agniSeal.group) this.agniSeal.group.visible = true;
    if (this.balanceSeal && this.balanceSeal.group) this.balanceSeal.group.visible = true;
  }

  isPuzzleVisible() {
    return Boolean(this.dhartiSeal && this.dhartiSeal.group && this.dhartiSeal.group.visible);
  }
}

