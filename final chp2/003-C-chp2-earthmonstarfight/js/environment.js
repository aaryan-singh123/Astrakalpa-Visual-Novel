/**
 * js/environment.js
 * Ancient Mountain Ruins & Stone Table Environment for "Awakening of the Stone Soldiers"
 * Builds the 3D ruins arena, mountain mist, pillars, and the interactive Ancient Stone Table.
 */

const THREE = window.THREE;

export class Environment {
  constructor(scene) {
    this.scene = scene;
    this.arenaRadius = 45; // Playable boundary radius
    
    // Table components
    this.tableGroup = new THREE.Group();
    this.sockets = [];
    this.socketRings = [];
    this.socketBeacons = [];
    this.channelLines = [];
    this.centralCrystal = null;
    this.centralLight = null;
    this.isTableFullyActive = false;

    // Atmospheric particles
    this.particles = null;

    this.init();
  }

  init() {
    this.setupLighting();
    this.buildTerrain();
    this.buildRuinArchitecture();
    this.buildAncientTable();
    this.setupAtmosphere();
  }

  setupLighting() {
    // Ambient soft twilight
    const ambientLight = new THREE.AmbientLight(0x5a7088, 0.7);
    this.scene.add(ambientLight);

    // Hemisphere light (sky blue to warm sandstone ground)
    const hemiLight = new THREE.HemisphereLight(0x7fb3d5, 0x4a3b2c, 0.6);
    hemiLight.position.set(0, 50, 0);
    this.scene.add(hemiLight);

    // Main directional sunlight (dramatic mountain shadow)
    const sunLight = new THREE.DirectionalLight(0xfff1cf, 1.3);
    sunLight.position.set(35, 60, 25);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 160;
    const d = 55;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.001;
    this.scene.add(sunLight);

    // Fill blue light from mountain valley
    const valleyLight = new THREE.DirectionalLight(0x0077be, 0.4);
    valleyLight.position.set(-40, 20, -30);
    this.scene.add(valleyLight);
  }

  buildTerrain() {
    // Main Arena Floor (Engraved Stone Slabs)
    const floorGeo = new THREE.CylinderGeometry(52, 54, 2, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x222a36,
      roughness: 0.85,
      metalness: 0.15,
      flatShading: true
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -1;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Decorative inner flagstone rings & carved mandala pattern
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x364353,
      roughness: 0.7,
      metalness: 0.25
    });

    const innerRings = [
      { rIn: 12, rOut: 13 },
      { rIn: 24, rOut: 25.5 },
      { rIn: 38, rOut: 40 }
    ];

    innerRings.forEach(r => {
      const ringGeo = new THREE.RingGeometry(r.rIn, r.rOut, 48);
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.y = 0.02;
      ringMesh.receiveShadow = true;
      this.scene.add(ringMesh);
    });

    // 8 Radial stone spokes
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const spokeGeo = new THREE.PlaneGeometry(1.2, 44);
      const spoke = new THREE.Mesh(spokeGeo, ringMat);
      spoke.rotation.x = -Math.PI / 2;
      spoke.rotation.z = angle;
      spoke.position.y = 0.025;
      spoke.receiveShadow = true;
      this.scene.add(spoke);
    }

    // Outer rugged mountain terrain skirts
    const outerGeo = new THREE.RingGeometry(52, 95, 32, 6);
    // Randomize vertex heights for jagged mountain cliffs
    const pos = outerGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const dist = Math.sqrt(vx * vx + vy * vy);
      if (dist > 54) {
        pos.setZ(i, (Math.random() * 12 + (dist - 54) * 0.45));
      }
    }
    outerGeo.computeVertexNormals();

    const mountainMat = new THREE.MeshStandardMaterial({
      color: 0x141820,
      roughness: 0.95,
      metalness: 0.05,
      flatShading: true
    });
    const mountains = new THREE.Mesh(outerGeo, mountainMat);
    mountains.rotation.x = -Math.PI / 2;
    mountains.position.y = -1;
    mountains.receiveShadow = true;
    this.scene.add(mountains);
  }

  buildRuinArchitecture() {
    const stonePillarMat = new THREE.MeshStandardMaterial({
      color: 0x2d3748,
      roughness: 0.8,
      metalness: 0.2,
      flatShading: true
    });

    const goldTrimMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.4,
      metalness: 0.8
    });

    // Circle of 16 ancient ruin pillars around the perimeter
    const pillarCount = 16;
    const pillarRadius = 46;

    for (let i = 0; i < pillarCount; i++) {
      const angle = (i / pillarCount) * Math.PI * 2;
      const x = Math.cos(angle) * pillarRadius;
      const z = Math.sin(angle) * pillarRadius;
      const height = 8 + (i % 4) * 3; // Some ruined / broken heights

      const pillarGroup = new THREE.Group();

      // Base
      const baseGeo = new THREE.BoxGeometry(2.4, 1.2, 2.4);
      const base = new THREE.Mesh(baseGeo, stonePillarMat);
      base.position.y = 0.6;
      base.castShadow = true;
      base.receiveShadow = true;
      pillarGroup.add(base);

      // Shaft
      const shaftGeo = new THREE.CylinderGeometry(0.85, 1.0, height, 8);
      const shaft = new THREE.Mesh(shaftGeo, stonePillarMat);
      shaft.position.y = height / 2 + 1.2;
      shaft.castShadow = true;
      shaft.receiveShadow = true;
      pillarGroup.add(shaft);

      // Ornate Capital (Torana style lotus capital)
      if (height > 9) {
        const capGeo = new THREE.BoxGeometry(2.2, 1.0, 2.2);
        const cap = new THREE.Mesh(capGeo, stonePillarMat);
        cap.position.y = height + 1.5;
        cap.castShadow = true;
        pillarGroup.add(cap);

        // Gold band
        const bandGeo = new THREE.CylinderGeometry(0.9, 0.9, 0.4, 8);
        const band = new THREE.Mesh(bandGeo, goldTrimMat);
        band.position.y = height + 0.6;
        pillarGroup.add(band);
      }

      pillarGroup.position.set(x, 0, z);
      pillarGroup.rotation.y = angle;
      this.scene.add(pillarGroup);
    }

    // Four Grand Ruined Archways at cardinal spawn portals
    const portalAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
    portalAngles.forEach((ang) => {
      const x = Math.cos(ang) * 44;
      const z = Math.sin(ang) * 44;
      const arch = this.createAncientArchway(stonePillarMat, goldTrimMat);
      arch.position.set(x, 0, z);
      arch.rotation.y = ang + Math.PI / 2;
      this.scene.add(arch);
    });
  }

  createAncientArchway(stoneMat, goldMat) {
    const archGroup = new THREE.Group();

    // Left & Right columns
    const colGeo = new THREE.BoxGeometry(1.6, 12, 1.6);
    const leftCol = new THREE.Mesh(colGeo, stoneMat);
    leftCol.position.set(-4, 6, 0);
    leftCol.castShadow = true;
    archGroup.add(leftCol);

    const rightCol = new THREE.Mesh(colGeo, stoneMat);
    rightCol.position.set(4, 6, 0);
    rightCol.castShadow = true;
    archGroup.add(rightCol);

    // Crossbeam lintel (Torana curve)
    const lintelGeo = new THREE.BoxGeometry(11, 1.8, 2.2);
    const lintel = new THREE.Mesh(lintelGeo, stoneMat);
    lintel.position.set(0, 12.5, 0);
    lintel.castShadow = true;
    archGroup.add(lintel);

    // Mystical portal rune gem
    const gemGeo = new THREE.OctahedronGeometry(0.7, 0);
    const gemMat = new THREE.MeshStandardMaterial({
      color: 0x00d4ff,
      emissive: 0x0088cc,
      emissiveIntensity: 0.8,
      roughness: 0.2
    });
    const gem = new THREE.Mesh(gemGeo, gemMat);
    gem.position.set(0, 11, 0);
    archGroup.add(gem);

    return archGroup;
  }

  buildAncientTable() {
    // Raised circular dais
    const daisGeo = new THREE.CylinderGeometry(7.2, 7.8, 0.8, 32);
    const daisMat = new THREE.MeshStandardMaterial({
      color: 0x1f2937,
      roughness: 0.75,
      metalness: 0.25,
      flatShading: true
    });
    const dais = new THREE.Mesh(daisGeo, daisMat);
    dais.position.y = 0.4;
    dais.receiveShadow = true;
    dais.castShadow = true;
    this.tableGroup.add(dais);

    // Stepped upper tier
    const upperGeo = new THREE.CylinderGeometry(5.6, 5.8, 0.5, 32);
    const upper = new THREE.Mesh(upperGeo, daisMat);
    upper.position.y = 0.95;
    upper.receiveShadow = true;
    this.tableGroup.add(upper);

    // Central Altar Pedestal
    const altarGeo = new THREE.CylinderGeometry(2.0, 2.4, 1.4, 16);
    const altarMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.6,
      metalness: 0.4
    });
    const altar = new THREE.Mesh(altarGeo, altarMat);
    altar.position.y = 1.8;
    altar.castShadow = true;
    altar.receiveShadow = true;
    this.tableGroup.add(altar);

    // Central Beacon Crystal (Dormant at start, brilliant when fully activated)
    const crystalGeo = new THREE.OctahedronGeometry(1.0, 1);
    this.crystalMat = new THREE.MeshStandardMaterial({
      color: 0x005577,
      emissive: 0x002233,
      emissiveIntensity: 0.3,
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.85
    });
    this.centralCrystal = new THREE.Mesh(crystalGeo, this.crystalMat);
    this.centralCrystal.position.y = 3.2;
    this.tableGroup.add(this.centralCrystal);

    // Central altar point light
    this.centralLight = new THREE.PointLight(0x00d4ff, 0.5, 18);
    this.centralLight.position.set(0, 3.5, 0);
    this.tableGroup.add(this.centralLight);

    // Build the 4 Sockets (North, East, South, West)
    const socketOffsets = [
      { x: 0, z: -3.8, label: 'North' },
      { x: 3.8, z: 0, label: 'East' },
      { x: 0, z: 3.8, label: 'South' },
      { x: -3.8, z: 0, label: 'West' }
    ];

    socketOffsets.forEach((pos, idx) => {
      const socketGroup = new THREE.Group();

      // Stone Pedestal
      const pedGeo = new THREE.CylinderGeometry(0.85, 1.0, 0.9, 12);
      const ped = new THREE.Mesh(pedGeo, daisMat);
      ped.position.y = 1.45;
      ped.castShadow = true;
      ped.receiveShadow = true;
      socketGroup.add(ped);

      // Hollow Cup / Receptacle
      const cupGeo = new THREE.TorusGeometry(0.65, 0.14, 8, 24);
      const cupMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        roughness: 0.35,
        metalness: 0.8
      });
      const cup = new THREE.Mesh(cupGeo, cupMat);
      cup.rotation.x = Math.PI / 2;
      cup.position.y = 1.95;
      socketGroup.add(cup);

      // Glowing Rune Ring in socket
      const runeRingGeo = new THREE.RingGeometry(0.2, 0.55, 16);
      const runeRingMat = new THREE.MeshBasicMaterial({
        color: 0x003344,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.4
      });
      const runeRing = new THREE.Mesh(runeRingGeo, runeRingMat);
      runeRing.rotation.x = -Math.PI / 2;
      runeRing.position.y = 1.96;
      socketGroup.add(runeRing);
      this.socketRings.push(runeRing);

      // Vertical Beacon Light Pillar (hidden until stone is seated)
      const beaconGeo = new THREE.CylinderGeometry(0.2, 0.4, 18, 12, 1, true);
      const beaconMat = new THREE.MeshBasicMaterial({
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide
      });
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.y = 10.5;
      socketGroup.add(beacon);
      this.socketBeacons.push(beacon);

      // Channel line connecting socket to central altar
      const chGeo = new THREE.PlaneGeometry(0.25, 2.8);
      const chMat = new THREE.MeshBasicMaterial({
        color: 0x002233,
        transparent: true,
        opacity: 0.3
      });
      const channel = new THREE.Mesh(chGeo, chMat);
      channel.rotation.x = -Math.PI / 2;
      channel.position.set(pos.x * 0.5, 1.22, pos.z * 0.5);
      const chAngle = Math.atan2(pos.x, pos.z);
      channel.rotation.z = chAngle;
      this.tableGroup.add(channel);
      this.channelLines.push(channel);

      socketGroup.position.set(pos.x, 0, pos.z);
      this.tableGroup.add(socketGroup);

      this.sockets.push({
        index: idx,
        position: new THREE.Vector3(pos.x, 2.05, pos.z),
        isOccupied: false,
        stoneMesh: null
      });
    });

    this.scene.add(this.tableGroup);
  }

  setupAtmosphere() {
    // Fog: Mystic mountain blue haze
    this.scene.fog = new THREE.FogExp2(0x0e141e, 0.013);

    // Drifting atmospheric dust/light particles
    const particleCount = 200;
    const pGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 80;
      positions[i + 1] = Math.random() * 20 + 0.5;
      positions[i + 2] = (Math.random() - 0.5) * 80;
    }

    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const pMat = new THREE.PointsMaterial({
      color: 0x00d4ff,
      size: 0.25,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(pGeo, pMat);
    this.scene.add(this.particles);
  }

  // --- SOCKET ACTIVATION ---

  activateSocket(index, stoneMesh, cfg) {
    if (index < 0 || index >= this.sockets.length) return;
    const socket = this.sockets[index];
    socket.isOccupied = true;
    socket.stoneMesh = stoneMesh;
    socket.config = cfg || null;

    // Attach stone mesh to socket position
    if (stoneMesh) {
      stoneMesh.position.copy(socket.position);
      stoneMesh.scale.set(0.85, 0.85, 0.85);
    }

    const ringColor = cfg ? cfg.ringColor : 0x00d4ff;
    const beamColor = cfg ? cfg.beamColor : 0x00d4ff;

    // Illuminate rune ring in matching elemental color
    const ring = this.socketRings[index];
    if (ring) {
      ring.material.color.setHex(ringColor);
      ring.material.opacity = 0.95;
    }

    // Activate beacon light beam in matching elemental color
    const beacon = this.socketBeacons[index];
    if (beacon) {
      beacon.material.color.setHex(beamColor);
      beacon.material.opacity = 0.65;
    }

    // Light up energy channel line toward central altar
    const ch = this.channelLines[index];
    if (ch) {
      ch.material.color.setHex(ringColor);
      ch.material.opacity = 0.85;
    }

    // Enhance central crystal glow slightly with each stone seated
    if (this.centralCrystal) {
      this.crystalMat.emissive.setHex(0x005577);
      this.crystalMat.emissiveIntensity += 0.35;
    }
  }

  activateFullTable() {
    this.isTableFullyActive = true;

    // Ignite Central Crystal with radiant divine light
    if (this.centralCrystal) {
      this.crystalMat.color.setHex(0x00ffff);
      this.crystalMat.emissive.setHex(0x00d4ff);
      this.crystalMat.emissiveIntensity = 3.2;
    }

    // Brighten central light
    if (this.centralLight) {
      this.centralLight.intensity = 4.0;
      this.centralLight.distance = 45;
    }

    // All beacons shine brightly with their unique elemental colors
    this.sockets.forEach((s, idx) => {
      const beacon = this.socketBeacons[idx];
      if (beacon) {
        if (s.config) {
          beacon.material.color.setHex(s.config.beamColor);
        }
        beacon.material.opacity = 0.85;
      }
      const ring = this.socketRings[idx];
      if (ring) {
        if (s.config) {
          ring.material.color.setHex(s.config.ringColor);
        }
        ring.material.opacity = 1.0;
      }
      const ch = this.channelLines[idx];
      if (ch) {
        if (s.config) {
          ch.material.color.setHex(s.config.ringColor);
        }
        ch.material.opacity = 1.0;
      }
    });
  }

  // Check collision with central altar
  checkTableCollision(pos, radius = 0.8) {
    const tableRadius = 2.5; // Solid core
    const distSq = pos.x * pos.x + pos.z * pos.z;
    const minSafeDist = tableRadius + radius;
    if (distSq < minSafeDist * minSafeDist) {
      const dist = Math.sqrt(distSq) || 0.001;
      const push = (minSafeDist - dist);
      pos.x += (pos.x / dist) * push;
      pos.z += (pos.z / dist) * push;
      return true;
    }
    return false;
  }

  // Keep character/enemy inside arena boundaries
  clampArenaBounds(pos, radius = 0.8) {
    const maxR = this.arenaRadius - radius;
    const distSq = pos.x * pos.x + pos.z * pos.z;
    if (distSq > maxR * maxR) {
      const dist = Math.sqrt(distSq);
      pos.x = (pos.x / dist) * maxR;
      pos.z = (pos.z / dist) * maxR;
      return true;
    }
    return false;
  }

  update(dt, elapsed) {
    // Rotate central crystal gently
    if (this.centralCrystal) {
      this.centralCrystal.rotation.y += 0.8 * dt;
      this.centralCrystal.position.y = 3.2 + Math.sin(elapsed * 2.0) * 0.12;
    }

    // Rotate occupied stones in sockets
    this.sockets.forEach(s => {
      if (s.isOccupied && s.stoneMesh) {
        s.stoneMesh.rotation.y += 1.2 * dt;
      }
    });

    // Drift atmospheric dust
    if (this.particles) {
      const pos = this.particles.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let y = pos.getY(i) - 0.4 * dt;
        if (y < 0.2) y = 18;
        pos.setY(i, y);
      }
      pos.needsUpdate = true;
    }

    // Pulse beacon light if active
    if (this.isTableFullyActive) {
      const pulse = 0.7 + Math.sin(elapsed * 4.0) * 0.3;
      this.socketBeacons.forEach(b => {
        if (b) b.material.opacity = 0.5 * pulse;
      });
    }
  }

  resetTable() {
    this.isTableFullyActive = false;
    this.sockets.forEach((s, idx) => {
      s.isOccupied = false;
      if (s.stoneMesh) {
        if (s.stoneMesh.parent) {
          s.stoneMesh.parent.remove(s.stoneMesh);
        } else {
          this.scene.remove(s.stoneMesh);
        }
        s.stoneMesh.traverse(child => {
          if (child.geometry) child.geometry.dispose();
          if (child.material) {
            if (Array.isArray(child.material)) {
              child.material.forEach(m => m.dispose());
            } else {
              child.material.dispose();
            }
          }
        });
        s.stoneMesh = null;
      }
      s.config = null;

      if (this.socketRings[idx]) {
        this.socketRings[idx].material.color.setHex(0x003344);
        this.socketRings[idx].material.opacity = 0.4;
      }
      if (this.socketBeacons[idx]) {
        this.socketBeacons[idx].material.color.setHex(0x00d4ff);
        this.socketBeacons[idx].material.opacity = 0.0;
      }
      if (this.channelLines[idx]) {
        this.channelLines[idx].material.color.setHex(0x002233);
        this.channelLines[idx].material.opacity = 0.3;
      }
    });

    if (this.centralCrystal) {
      this.crystalMat.color.setHex(0x005577);
      this.crystalMat.emissive.setHex(0x002233);
      this.crystalMat.emissiveIntensity = 0.3;
    }

    if (this.centralLight) {
      this.centralLight.intensity = 0.5;
      this.centralLight.distance = 18;
    }
  }
}
