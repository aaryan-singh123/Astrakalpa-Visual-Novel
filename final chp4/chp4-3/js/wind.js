/**
 * THE LOST ASTRAS — CHAPTER 5: THE LOST PATH OF AAKASH
 * Wind Current System: Physical Updrafts, Lateral Jet Streams & Particle Ribbons
 */

import * as THREE from 'three';

export class WindSystem {
  constructor(scene) {
    this.scene = scene;

    // Define 3 Physical Wind Zones positioned across the inter-platform sky chasms
    this.zones = [
      // Zone 1: Vertical Lift Updraft (Lower Chasm Gap: Z = 135 -> 155)
      {
        id: 1,
        name: "Aakash Updraft",
        center: new THREE.Vector3(0, 15.5, 145),
        size: new THREE.Vector3(16, 20, 20),
        force: new THREE.Vector3(0, 22.0, 5.0),
        color: 0x38bdf8,
        particles: null
      },
      // Zone 2: Sideways Crosswind Stream (Mid Chasm towards East Cones: Z = 157 -> 181)
      {
        id: 2,
        name: "Purva Vayu Stream",
        center: new THREE.Vector3(11, 20.5, 169),
        size: new THREE.Vector3(18, 18, 24),
        force: new THREE.Vector3(6.5, 12.0, 10.0),
        color: 0xa855f7,
        particles: null
      },
      // Zone 3: Counter Jet Stream (Upper Chasm back West: Z = 185 -> 207)
      {
        id: 3,
        name: "Pashchima Vayu Stream",
        center: new THREE.Vector3(6, 25.0, 196),
        size: new THREE.Vector3(18, 18, 22),
        force: new THREE.Vector3(-6.0, 12.0, 12.0),
        color: 0x22d3ee,
        particles: null
      }
    ];

    this.windRings = [];
    this.buildVisuals();
  }

  buildVisuals() {
    this.zones.forEach((zone) => {
      // 1. Streaming Wind Particles
      const particleCount = 200;
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const velocities = [];

      const half = zone.size.clone().multiplyScalar(0.5);
      const forceNorm = zone.force.clone().normalize();

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = zone.center.x + (Math.random() - 0.5) * zone.size.x;
        positions[i * 3 + 1] = zone.center.y + (Math.random() - 0.5) * zone.size.y;
        positions[i * 3 + 2] = zone.center.z + (Math.random() - 0.5) * zone.size.z;

        velocities.push(
          forceNorm.clone().multiplyScalar(12 + Math.random() * 14)
        );
      }

      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const mat = new THREE.PointsMaterial({
        color: zone.color,
        size: 0.45,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });

      const pSystem = new THREE.Points(geo, mat);
      this.scene.add(pSystem);

      zone.particles = {
        mesh: pSystem,
        positions: positions,
        velocities: velocities,
        half: half
      };

      // 2. Floating Wind Vortex Guide Rings
      const ringGeo = new THREE.TorusGeometry(3.5, 0.12, 8, 24);
      const ringMat = new THREE.MeshStandardMaterial({
        color: zone.color,
        emissive: zone.color,
        emissiveIntensity: 2.0,
        transparent: true,
        opacity: 0.8
      });

      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(zone.center);
      // Align ring normal with wind force direction
      ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), forceNorm);
      this.scene.add(ring);
      this.windRings.push({ mesh: ring, baseScale: 1.0, speed: 2.5 + Math.random() });
    });
  }

  // Check and apply physical wind force to Aariv
  applyWindForces(player, dt) {
    let inAnyWind = false;

    for (const zone of this.zones) {
      const p = player.mesh.position;
      const halfX = zone.size.x / 2;
      const halfY = zone.size.y / 2;
      const halfZ = zone.size.z / 2;

      // Inside zone AABB?
      if (
        p.x >= zone.center.x - halfX && p.x <= zone.center.x + halfX &&
        p.y >= zone.center.y - halfY && p.y <= zone.center.y + halfY &&
        p.z >= zone.center.z - halfZ && p.z <= zone.center.z + halfZ
      ) {
        inAnyWind = true;

        // Apply physical acceleration to player external forces
        player.externalForce.add(zone.force);

        // If falling rapidly, cancel downward velocity for smooth glide
        if (player.velocity.y < -2.0) {
          player.velocity.y = THREE.MathUtils.lerp(player.velocity.y, 4.0, 0.15);
        }
      }
    }

    return inAnyWind;
  }

  update(dt, elapsedTime) {
    // Animate streaming particles
    this.zones.forEach(zone => {
      if (!zone.particles) return;

      const pos = zone.particles.positions;
      const vels = zone.particles.velocities;
      const half = zone.particles.half;

      for (let i = 0; i < vels.length; i++) {
        pos[i * 3] += vels[i].x * dt;
        pos[i * 3 + 1] += vels[i].y * dt;
        pos[i * 3 + 2] += vels[i].z * dt;

        // Check boundary & wrap around
        const dx = pos[i * 3] - zone.center.x;
        const dy = pos[i * 3 + 1] - zone.center.y;
        const dz = pos[i * 3 + 2] - zone.center.z;

        if (Math.abs(dx) > half.x || Math.abs(dy) > half.y || Math.abs(dz) > half.z) {
          // Reset to entrance of wind stream
          const invForce = zone.force.clone().normalize().negate();
          pos[i * 3] = zone.center.x + invForce.x * (half.x * 0.9) + (Math.random() - 0.5) * (half.x * 0.6);
          pos[i * 3 + 1] = zone.center.y + invForce.y * (half.y * 0.9) + (Math.random() - 0.5) * (half.y * 0.6);
          pos[i * 3 + 2] = zone.center.z + invForce.z * (half.z * 0.9) + (Math.random() - 0.5) * (half.z * 0.6);
        }
      }

      zone.particles.mesh.geometry.attributes.position.needsUpdate = true;
    });

    // Pulse and rotate guide rings
    this.windRings.forEach(wr => {
      wr.mesh.rotation.z += 1.5 * dt;
      const pulse = 1.0 + Math.sin(elapsedTime * wr.speed) * 0.12;
      wr.mesh.scale.set(pulse, pulse, pulse);
    });
  }
}

