/**
 * js/collectibles.js
 * Four Special Ancient Stones System for "Awakening of the Stone Soldiers"
 * Manages procedural 3D relic stones, proximity detection, manual collection (F key),
 * magical Bezier flight to the table, and socket placement.
 *
 * Implements 4 distinct elemental stone identities:
 * 1. Earth (Emerald / Green)
 * 2. Water (Bright Sapphire Blue)
 * 3. Fire (Ruby Red / Orange)
 * 4. Air (White / Cyan / Light Silver)
 */

const THREE = window.THREE;

export const STONE_CONFIGS = [
  {
    index: 0,
    name: 'Earth Stone',
    element: 'EARTH',
    colorHex: 0x10b981,     // Emerald Green
    emissiveHex: 0x047857,
    ringColor: 0x34d399,
    beamColor: 0x10b981,
    lightColor: 0x10b981,
    glowCss: '#10b981',
    description: 'Emerald Earth Relic'
  },
  {
    index: 1,
    name: 'Water Stone',
    element: 'WATER',
    colorHex: 0x00d4ff,     // Bright Blue
    emissiveHex: 0x005588,
    ringColor: 0x38bdf8,
    beamColor: 0x00d4ff,
    lightColor: 0x00d4ff,
    glowCss: '#00d4ff',
    description: 'Sapphire Water Relic'
  },
  {
    index: 2,
    name: 'Fire Stone',
    element: 'FIRE',
    colorHex: 0xff3b30,     // Red / Orange
    emissiveHex: 0x991b1b,
    ringColor: 0xf97316,
    beamColor: 0xff4500,
    lightColor: 0xff4500,
    glowCss: '#ff4500',
    description: 'Ruby Fire Relic'
  },
  {
    index: 3,
    name: 'Air Stone',
    element: 'AIR',
    colorHex: 0xf0fdfa,     // White / Silver / Light Cyan
    emissiveHex: 0xa5f3fc,
    ringColor: 0xe0e7ff,
    beamColor: 0xf8fafc,
    lightColor: 0xe0f2fe,
    glowCss: '#e0f2fe',
    description: 'Silver Air Relic'
  }
];

export class CollectiblesManager {
  constructor(scene, audio, ui, env) {
    this.scene = scene;
    this.audio = audio;
    this.ui = ui;
    this.env = env;

    // Total 4 special stones
    this.totalStones = 4;
    this.stonesPlaced = 0;

    // Track every stone created in the world for clean removal on restart
    this.allStones = [];

    // List of active dropped stones on the ground
    this.droppedStones = [];

    // List of stones currently in magical flight to table
    this.flyingStones = [];

    // Nearest stone in range of Aariv
    this.nearStone = null;

    // Sparkle trail particle pool
    this.trailParticles = [];

    // Missed stone callback & restart guard
    this.onMissedCallback = null;
    this.hasTriggeredRestart = false;
  }

  // --- SPAWN DROPPED STONE AT ENEMY DEATH LOCATION ---
  spawnDroppedStone(carrierIndex, position) {
    const stoneIndex = carrierIndex % STONE_CONFIGS.length; // 0, 1, 2, or 3
    const config = STONE_CONFIGS[stoneIndex];
    const groundPos = position.clone();
    groundPos.y = 1.0; // Float slightly above ground

    // Build 3D Stone Mesh
    const group = new THREE.Group();

    // Faceted Gemstone (Octahedron / Crystal geometry)
    const gemGeo = new THREE.OctahedronGeometry(0.55, 1);
    const gemMat = new THREE.MeshStandardMaterial({
      color: config.colorHex,
      emissive: config.emissiveHex,
      emissiveIntensity: 0.95,
      roughness: 0.15,
      metalness: 0.85,
      flatShading: true
    });
    const gemMesh = new THREE.Mesh(gemGeo, gemMat);
    gemMesh.castShadow = true;
    group.add(gemMesh);

    // Glowing Inner Elemental Sanskrit Ring
    const ringGeo = new THREE.TorusGeometry(0.75, 0.045, 6, 20);
    const ringMat = new THREE.MeshBasicMaterial({ color: config.ringColor });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    group.add(ringMesh);

    // Vertical Sky Pillar Beam in corresponding elemental color
    const beamGeo = new THREE.CylinderGeometry(0.14, 0.35, 28, 8, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: config.beamColor,
      transparent: true,
      opacity: 0.5,
      side: THREE.DoubleSide
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.y = 14;
    group.add(beam);

    // Dynamic Point Light in corresponding elemental color
    const light = new THREE.PointLight(config.lightColor, 1.4, 12);
    light.position.y = 0.5;
    group.add(light);

    group.position.copy(groundPos);
    this.scene.add(group);

    const stoneObj = {
      index: stoneIndex,
      config: config,
      mesh: group,
      gemMesh: gemMesh,
      ringMesh: ringMesh,
      beam: beam,
      light: light,
      position: groundPos,
      isCollected: false,
      isPlaced: false,
      baseY: groundPos.y,
      bobTime: Math.random() * 5,
      lifetime: 1.0,         // Blinks for 1 second only; must be collected immediately
      blinkTimer: 0
    };

    this.allStones.push(stoneObj);
    this.droppedStones.push(stoneObj);

    this.audio.playStoneDrop();
    this.ui.showToast(`✦ ${config.name.toUpperCase()} DROPPED! COLLECT IT IMMEDIATELY (1s)!`, 2500);
  }

  // --- MANUAL & PROXIMITY COLLECTION TRIGGER ---
  tryCollectStone(player) {
    if (!this.nearStone || this.nearStone.isCollected) return false;

    const stone = this.nearStone;
    stone.isCollected = true;
    stone.mesh.visible = true;

    // Play chime sound
    this.audio.playStoneCollect();

    // Remove from dropped stones
    const idx = this.droppedStones.indexOf(stone);
    if (idx !== -1) {
      this.droppedStones.splice(idx, 1);
    }

    // Hide sky beam
    if (stone.beam) {
      stone.mesh.remove(stone.beam);
      if (stone.beam.geometry) stone.beam.geometry.dispose();
      if (stone.beam.material) stone.beam.material.dispose();
      stone.beam = null;
    }

    // Start Magical Quadratic Bezier Journey to the Ancient Table
    const startPos = stone.mesh.position.clone();
    const targetSocket = this.env.sockets[stone.index];
    const endPos = targetSocket ? targetSocket.position.clone() : new THREE.Vector3(0, 2, 0);

    // High arch midpoint
    const midPos = startPos.clone().lerp(endPos, 0.5);
    midPos.y += 14.0; // High majestic arc in the sky

    this.flyingStones.push({
      stone: stone,
      startPos: startPos,
      midPos: midPos,
      endPos: endPos,
      progress: 0,
      duration: 1.8 // Seconds of flight
    });

    this.nearStone = null;
    this.ui.setCollectPrompt(false);
    this.ui.showToast(`✦ ${stone.config.name} secured! Traveling to Ancient Table...`, 2500);

    return true;
  }

  // --- UPDATE LOOP ---
  update(dt, player) {
    const pPos = player.position;
    let closestStone = null;
    let closestDist = 999;

    // 1. Update Dropped Stones (Floating, 1-Second Blinking, Immediate Auto/Manual Collect & Despawn)
    for (let i = this.droppedStones.length - 1; i >= 0; i--) {
      const s = this.droppedStones[i];
      if (s.isCollected) continue;

      s.lifetime -= dt;
      s.blinkTimer += dt;
      s.bobTime += dt;

      // 1-second rapid blinking visual
      const isVisible = (Math.floor(s.blinkTimer * 10) % 2 === 0);
      s.mesh.visible = isVisible;

      // Bobbing and rotation
      s.mesh.position.y = s.baseY + Math.sin(s.bobTime * 3.0) * 0.18;
      s.gemMesh.rotation.y += dt * 1.5;
      s.gemMesh.rotation.z += dt * 0.8;
      s.ringMesh.rotation.z += dt * 2.0;

      // Check distance to Aariv
      const dist = pPos.distanceTo(s.mesh.position);

      // Immediate collection when Aariv is within 5.0 units
      if (dist <= 5.0) {
        this.nearStone = s;
        this.tryCollectStone(player);
        continue;
      }

      if (dist <= 6.5 && dist < closestDist) {
        closestDist = dist;
        closestStone = s;
      }

      // If 1-second timer expires without collection: remove stone and trigger game restart!
      if (s.lifetime <= 0) {
        s.mesh.visible = true;
        this.scene.remove(s.mesh);
        this.droppedStones.splice(i, 1);
        if (this.nearStone === s) {
          this.nearStone = null;
          this.ui.setCollectPrompt(false);
        }

        this.handleStoneMissed(s);
        return;
      }
    }

    // Update Proximity Prompt with elemental stone name
    if (closestStone && !closestStone.isCollected) {
      this.nearStone = closestStone;
      this.ui.setCollectPrompt(true, closestStone.config ? closestStone.config.name : `Stone #${closestStone.index + 1}`);
    } else {
      this.nearStone = null;
      this.ui.setCollectPrompt(false);
    }

    // 2. Update Flying Stones (Bezier Trajectory)
    for (let i = this.flyingStones.length - 1; i >= 0; i--) {
      const fly = this.flyingStones[i];
      fly.progress += dt / fly.duration;

      if (fly.progress >= 1.0) {
        // Arrived at socket!
        fly.progress = 1.0;
        this.placeStoneIntoTable(fly.stone);
        this.flyingStones.splice(i, 1);
        continue;
      }

      // Quadratic Bezier Interpolation: B(t) = (1-t)^2 * P0 + 2(1-t)t * P1 + t^2 * P2
      const t = fly.progress;
      const invT = 1.0 - t;

      const currentPos = new THREE.Vector3()
        .addScaledVector(fly.startPos, invT * invT)
        .addScaledVector(fly.midPos, 2 * invT * t)
        .addScaledVector(fly.endPos, t * t);

      fly.stone.mesh.position.copy(currentPos);
      fly.stone.mesh.rotation.y += dt * 8.0;

      // Spawn sparkling trail particles matching stone's elemental color
      this.spawnTrailSparkle(currentPos, fly.stone.config);
    }

    // 3. Update Trail Particles
    for (let i = this.trailParticles.length - 1; i >= 0; i--) {
      const p = this.trailParticles[i];
      p.lifetime -= dt;
      p.mesh.position.addScaledVector(p.velocity, dt);
      p.mesh.material.opacity = Math.max(0, p.lifetime / 0.5);

      if (p.lifetime <= 0) {
        this.scene.remove(p.mesh);
        if (p.mesh.geometry) p.mesh.geometry.dispose();
        if (p.mesh.material) p.mesh.material.dispose();
        this.trailParticles.splice(i, 1);
      }
    }
  }

  // --- PLACE STONE INTO SOCKET ---
  placeStoneIntoTable(stone) {
    stone.isPlaced = true;
    this.stonesPlaced++;

    // Socket illumination and sound
    this.audio.playStoneSocket();
    this.env.activateSocket(stone.index, stone.mesh, stone.config);

    // Update HUD
    this.ui.updateStones(this.stonesPlaced, this.totalStones);
    this.ui.showToast(`✦ Ancient Table accepted the ${stone.config.name}! (${this.stonesPlaced} / 4)`, 3200);
  }

  spawnTrailSparkle(pos, config) {
    const geo = new THREE.SphereGeometry(0.09, 4, 4);
    const color = config ? config.colorHex : 0x00ffff;
    const mat = new THREE.MeshBasicMaterial({
      color: color,
      transparent: true,
      opacity: 0.9
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos).add(new THREE.Vector3(
      (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 0.4
    ));

    const vel = new THREE.Vector3(
      (Math.random() - 0.5) * 1.5,
      Math.random() * 1.0,
      (Math.random() - 0.5) * 1.5
    );

    this.scene.add(mesh);
    this.trailParticles.push({
      mesh,
      velocity: vel,
      lifetime: 0.45
    });
  }

  handleStoneMissed(stone) {
    if (this.hasTriggeredRestart) return;
    this.hasTriggeredRestart = true;

    this.audio.playGameOver();
    this.ui.showToast(`✦ FAILED TO COLLECT ${stone.config.name.toUpperCase()}! Relic disappeared — Restarting battle...`, 3000);

    if (this.onMissedCallback) {
      setTimeout(() => {
        this.onMissedCallback();
      }, 1500);
    }
  }

  // Completely destroy and remove all stones, particles, and states from scene
  reset() {
    this.hasTriggeredRestart = false;
    // 1. Remove all stones ever created during this run from the scene
    for (let i = 0; i < this.allStones.length; i++) {
      const s = this.allStones[i];
      if (s && s.mesh) {
        if (s.mesh.parent) {
          s.mesh.parent.remove(s.mesh);
        } else {
          this.scene.remove(s.mesh);
        }
        s.mesh.traverse(child => {
          if (child.geometry) child.geometry.dispose();
          if (child.material) {
            if (Array.isArray(child.material)) {
              child.material.forEach(m => m.dispose());
            } else {
              child.material.dispose();
            }
          }
        });
      }
    }

    // 2. Remove all trail sparkles
    for (let i = 0; i < this.trailParticles.length; i++) {
      const p = this.trailParticles[i];
      if (p && p.mesh) {
        this.scene.remove(p.mesh);
        if (p.mesh.geometry) p.mesh.geometry.dispose();
        if (p.mesh.material) p.mesh.material.dispose();
      }
    }

    // 3. Clear all references
    this.allStones = [];
    this.droppedStones = [];
    this.flyingStones = [];
    this.trailParticles = [];
    this.nearStone = null;
    this.stonesPlaced = 0;

    this.ui.updateStones(0, this.totalStones);
    this.ui.setCollectPrompt(false);
  }
}
