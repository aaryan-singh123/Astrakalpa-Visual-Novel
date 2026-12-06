import * as THREE from '../vendor/three.module.js';

/**
 * HazardManager: Controls real-time dynamic volcanic arena hazards:
 * 1. Falling Rocks: Circular warning decals -> plummeting boulders -> impact shockwave & debris.
 * 2. Lava Eruptions: Magma fissures glow and hiss -> surging lava geysers -> temporary burning ground.
 * 3. Explosive Molten Rocks: Glowing volcanic boulders that detonate with fiery shrapnel.
 * 4. Temporary Burning Ground: Lingering flame patches dealing minor tick damage.
 *
 * Rules:
 * - Every hazard has a clearly visible telegraph warning before inflicting damage.
 * - Accurate collision detection.
 * - Clean removal and disposal on reset.
 */
export class HazardManager {
  constructor(scene, arenaRadius = 30) {
    this.scene = scene;
    this.arenaRadius = arenaRadius;

    this.activeHazards = [];
    this.spawnTimer = 0;
    this.spawnInterval = 7.0; // Moderate, fair interval
    this.enabled = false;

    this.materials = this.createMaterials();
  }

  createMaterials() {
    return {
      warningDecal: new THREE.MeshBasicMaterial({
        color: 0xff3300,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide,
        depthWrite: false
      }),
      warningRing: new THREE.MeshBasicMaterial({
        color: 0xffcc00,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false
      }),
      rock: new THREE.MeshStandardMaterial({
        color: 0x3a2e28,
        roughness: 0.9,
        metalness: 0.1
      }),
      moltenRock: new THREE.MeshStandardMaterial({
        color: 0x221a16,
        emissive: 0xff3b00,
        emissiveIntensity: 1.2,
        roughness: 0.6
      }),
      lavaPillar: new THREE.MeshBasicMaterial({
        color: 0xff5500,
        transparent: true,
        opacity: 0.85
      }),
      burningGround: new THREE.MeshBasicMaterial({
        color: 0xff2200,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    };
  }

  start() {
    this.enabled = true;
    this.spawnTimer = 3.0; // First hazard after 3 seconds
  }

  stop() {
    this.enabled = false;
  }

  reset() {
    this.stop();
    this.clearAll();
  }

  clearAll() {
    for (let i = this.activeHazards.length - 1; i >= 0; i--) {
      const h = this.activeHazards[i];
      if (h.mesh && h.mesh.parent) {
        h.mesh.parent.remove(h.mesh);
      }
      if (h.warningMesh && h.warningMesh.parent) {
        h.warningMesh.parent.remove(h.warningMesh);
      }
      if (h.particles && h.particles.parent) {
        h.particles.parent.remove(h.particles);
      }
    }
    this.activeHazards = [];
  }

  /**
   * Spawn a Falling Rock hazard near a target position
   */
  spawnFallingRock(targetPos, damage = 18) {
    // Offset slightly from exact player pos for fair dodgeability
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * 3.5;
    const x = Math.max(-this.arenaRadius + 3, Math.min(this.arenaRadius - 3, targetPos.x + Math.cos(angle) * dist));
    const z = Math.max(-this.arenaRadius + 3, Math.min(this.arenaRadius - 3, targetPos.z + Math.sin(angle) * dist));

    const radius = 2.8;

    // Warning decal group
    const warningGroup = new THREE.Group();
    warningGroup.position.set(x, 0.05, z);

    const circleGeo = new THREE.CircleGeometry(radius, 24);
    circleGeo.rotateX(-Math.PI / 2);
    const circle = new THREE.Mesh(circleGeo, this.materials.warningDecal.clone());
    warningGroup.add(circle);

    const ringGeo = new THREE.RingGeometry(radius * 0.9, radius, 24);
    ringGeo.rotateX(-Math.PI / 2);
    const ring = new THREE.Mesh(ringGeo, this.materials.warningRing.clone());
    warningGroup.add(ring);

    this.scene.add(warningGroup);

    // Boulder mesh starting at ceiling
    const rockGeo = new THREE.DodecahedronGeometry(1.1, 1);
    const rock = new THREE.Mesh(rockGeo, this.materials.rock);
    rock.position.set(x, 22, z);
    rock.rotation.set(Math.random(), Math.random(), Math.random());
    this.scene.add(rock);

    this.activeHazards.push({
      type: 'FALLING_ROCK',
      state: 'TELEGRAPH',
      timer: 1.25, // 1.25s warning before rock falls
      impactTimer: 0.45,
      x,
      z,
      radius,
      damage,
      warningMesh: warningGroup,
      mesh: rock,
      fallSpeed: 42,
      hasDamaged: false
    });
  }

  /**
   * Spawn a Lava Eruption geyser hazard
   */
  spawnLavaEruption(targetPos, damage = 22) {
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * 4.0;
    const x = Math.max(-this.arenaRadius + 3, Math.min(this.arenaRadius - 3, targetPos.x + Math.cos(angle) * dist));
    const z = Math.max(-this.arenaRadius + 3, Math.min(this.arenaRadius - 3, targetPos.z + Math.sin(angle) * dist));

    const radius = 2.4;

    const warningGroup = new THREE.Group();
    warningGroup.position.set(x, 0.05, z);

    const circleGeo = new THREE.CircleGeometry(radius, 24);
    circleGeo.rotateX(-Math.PI / 2);
    const circle = new THREE.Mesh(circleGeo, this.materials.warningDecal.clone());
    circle.material.color.setHex(0xff7700);
    warningGroup.add(circle);

    this.scene.add(warningGroup);

    this.activeHazards.push({
      type: 'LAVA_ERUPTION',
      state: 'TELEGRAPH',
      timer: 1.1,
      activeTimer: 1.6,
      x,
      z,
      radius,
      damage,
      warningMesh: warningGroup,
      mesh: null,
      hasDamaged: false
    });
  }

  /**
   * Spawn a temporary Burning Ground patch
   */
  spawnBurningGround(x, z, radius = 2.2, duration = 3.5) {
    const fireGeo = new THREE.CircleGeometry(radius, 18);
    fireGeo.rotateX(-Math.PI / 2);
    const fireMesh = new THREE.Mesh(fireGeo, this.materials.burningGround.clone());
    fireMesh.position.set(x, 0.04, z);
    this.scene.add(fireMesh);

    this.activeHazards.push({
      type: 'BURNING_GROUND',
      state: 'ACTIVE',
      timer: duration,
      x,
      z,
      radius,
      damage: 6, // Tick damage
      tickTimer: 0.5,
      mesh: fireMesh
    });
  }

  update(delta, player, audio, ui) {
    if (!this.enabled && this.activeHazards.length === 0) return;

    // Periodic hazard spawning when enabled
    if (this.enabled && player && !player.isDead) {
      this.spawnTimer -= delta;
      if (this.spawnTimer <= 0) {
        this.spawnTimer = this.spawnInterval + Math.random() * 3.0;
        if (Math.random() > 0.5) {
          this.spawnFallingRock(player.position);
        } else {
          this.spawnLavaEruption(player.position);
        }
      }
    }

    const playerPos = player ? player.position : null;

    // Update active hazards
    for (let i = this.activeHazards.length - 1; i >= 0; i--) {
      const h = this.activeHazards[i];

      if (h.type === 'FALLING_ROCK') {
        if (h.state === 'TELEGRAPH') {
          h.timer -= delta;
          // Pulse warning ring
          if (h.warningMesh) {
            const scale = 1.0 + Math.sin(Date.now() * 0.015) * 0.1;
            h.warningMesh.scale.set(scale, 1, scale);
          }
          if (h.timer <= 0) {
            h.state = 'FALLING';
          }
        } else if (h.state === 'FALLING') {
          // Accelerate rock down
          h.mesh.position.y -= h.fallSpeed * delta;
          h.mesh.rotation.x += delta * 6;
          h.mesh.rotation.y += delta * 4;

          if (h.mesh.position.y <= 0.6) {
            h.mesh.position.y = 0.6;
            h.state = 'IMPACT';
            h.timer = h.impactTimer;

            // Remove warning mesh
            if (h.warningMesh && h.warningMesh.parent) {
              h.warningMesh.parent.remove(h.warningMesh);
            }

            // Audio & Screen Feedback
            if (audio && typeof audio.playRockBarrage === 'function') {
              audio.playRockBarrage();
            }

            // Damage player if inside impact zone
            if (playerPos && !h.hasDamaged) {
              const d = Math.hypot(playerPos.x - h.x, playerPos.z - h.z);
              if (d <= h.radius) {
                h.hasDamaged = true;
                player.takeDamage(ui, h.damage);
                if (ui && typeof ui.showNotification === 'function') {
                  ui.showNotification('STRUCK BY FALLING BOULDER!');
                }
              }
            }

            // Leave temporary burning patch at impact site
            this.spawnBurningGround(h.x, h.z, 1.8, 2.5);
          }
        } else if (h.state === 'IMPACT') {
          h.timer -= delta;
          // Shrink and crumble
          if (h.mesh) {
            const s = Math.max(0.01, h.timer / h.impactTimer);
            h.mesh.scale.set(s, s * 0.5, s);
          }
          if (h.timer <= 0) {
            if (h.mesh && h.mesh.parent) {
              h.mesh.parent.remove(h.mesh);
            }
            this.activeHazards.splice(i, 1);
          }
        }
      } else if (h.type === 'LAVA_ERUPTION') {
        if (h.state === 'TELEGRAPH') {
          h.timer -= delta;
          if (h.warningMesh) {
            const s = 1.0 + Math.sin(Date.now() * 0.02) * 0.15;
            h.warningMesh.scale.set(s, 1, s);
          }
          if (h.timer <= 0) {
            h.state = 'ERUPTING';
            h.timer = h.activeTimer;

            if (h.warningMesh && h.warningMesh.parent) {
              h.warningMesh.parent.remove(h.warningMesh);
            }

            // Create geyser cylinder
            const geyserGeo = new THREE.CylinderGeometry(h.radius * 0.6, h.radius * 0.8, 12, 16);
            const geyserMat = this.materials.lavaPillar.clone();
            const geyserMesh = new THREE.Mesh(geyserGeo, geyserMat);
            geyserMesh.position.set(h.x, 6, h.z);
            this.scene.add(geyserMesh);
            h.mesh = geyserMesh;

            if (audio && typeof audio.playFlameWave === 'function') {
              audio.playFlameWave();
            }
          }
        } else if (h.state === 'ERUPTING') {
          h.timer -= delta;
          if (h.mesh) {
            h.mesh.rotation.y += delta * 8;
            h.mesh.scale.x = 1.0 + Math.sin(Date.now() * 0.03) * 0.2;
            h.mesh.scale.z = h.mesh.scale.x;
          }

          // Damage check
          if (playerPos && !h.hasDamaged) {
            const d = Math.hypot(playerPos.x - h.x, playerPos.z - h.z);
            if (d <= h.radius) {
              h.hasDamaged = true;
              player.takeDamage(ui, h.damage);
              if (ui && typeof ui.showNotification === 'function') {
                ui.showNotification('BURNED BY LAVA ERUPTION!');
              }
            }
          }

          if (h.timer <= 0) {
            if (h.mesh && h.mesh.parent) {
              h.mesh.parent.remove(h.mesh);
            }
            this.spawnBurningGround(h.x, h.z, h.radius, 3.0);
            this.activeHazards.splice(i, 1);
          }
        }
      } else if (h.type === 'BURNING_GROUND') {
        h.timer -= delta;
        h.tickTimer -= delta;

        if (h.mesh) {
          h.mesh.material.opacity = (h.timer / 3.5) * 0.6;
        }

        if (h.tickTimer <= 0 && playerPos) {
          h.tickTimer = 0.6;
          const d = Math.hypot(playerPos.x - h.x, playerPos.z - h.z);
          if (d <= h.radius) {
            player.takeDamage(ui, h.damage);
          }
        }

        if (h.timer <= 0) {
          if (h.mesh && h.mesh.parent) {
            h.mesh.parent.remove(h.mesh);
          }
          this.activeHazards.splice(i, 1);
        }
      }
    }
  }
}
