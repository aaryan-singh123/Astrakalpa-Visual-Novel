/**
 * THE LOST ASTRAS — CHAPTER 5: THE LOST PATH OF AAKASH
 * Checkpoint System: Respawning, Stage Unlocking & Progress Persistence
 */

import * as THREE from 'three';
import { soundEngine } from './audio.js';

export class CheckpointManager {
  constructor(scene, player, ui) {
    this.scene = scene;
    this.player = player;
    this.ui = ui;

    // Checkpoints across the entire 8 stages
    this.checkpoints = [
      { id: 0, name: "Sanctum Approach", pos: new THREE.Vector3(0, 10.0, 0), reached: true },
      { id: 1, name: "Broken Sky Bridge", pos: new THREE.Vector3(0, 10.0, 129), reached: false },
      { id: 2, name: "Vayu Current Cliff", pos: new THREE.Vector3(0, 30.5, 215), reached: false },
      { id: 3, name: "Sky Stone Terrace", pos: new THREE.Vector3(0, 63.0, 310), reached: false },
      { id: 4, name: "Upper Temple Elevator", pos: new THREE.Vector3(0, 125.5, 335), reached: false },
      { id: 5, name: "Celestial Gate", pos: new THREE.Vector3(0, 125.5, 445), reached: false },
      { id: 6, name: "Balance Sanctuary", pos: new THREE.Vector3(0, 125.5, 505), reached: false },
      { id: 7, name: "Mirror Observatory", pos: new THREE.Vector3(0, 125.5, 565), reached: false },
      { id: 8, name: "Constellation Sanctum", pos: new THREE.Vector3(0, 125.5, 635), reached: false }
    ];

    this.activeCheckpoint = this.checkpoints[0];
    this.beacons = [];

    this.buildBeaconMeshes();
  }

  buildBeaconMeshes() {
    this.checkpoints.forEach((cp, idx) => {
      if (idx === 0) return; // Skip initial spawn

      const group = new THREE.Group();
      group.position.set(cp.pos.x, cp.pos.y - 0.4, cp.pos.z);

      // Floor mandala disc
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(1.4, 1.4, 0.1, 16),
        new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.4 })
      );
      group.add(disc);

      // Floating crystal beacon
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.4, 0),
        new THREE.MeshStandardMaterial({
          color: 0x475569,
          emissive: 0x000000,
          roughness: 0.2
        })
      );
      crystal.position.y = 1.4;
      group.add(crystal);

      const light = new THREE.PointLight(0x38bdf8, 0, 5);
      light.position.y = 1.4;
      group.add(light);

      this.scene.add(group);
      this.beacons.push({ cp, group, crystal, light });
    });
  }

  update(dt, elapsedTime) {
    const playerPos = this.player.mesh.position;

    // Check proximity to checkpoints
    for (const b of this.beacons) {
      if (!b.cp.reached) {
        const dist = playerPos.distanceTo(b.cp.pos);
        if (dist < 4.0) {
          this.activateCheckpoint(b.cp, b);
        }
      }

      // Rotate beacon crystal
      b.crystal.rotation.y += 1.5 * dt;
      if (b.cp.reached) {
        b.crystal.position.y = 1.4 + Math.sin(elapsedTime * 2.5) * 0.12;
      }
    }

    // Check fall plane (Aariv fell into clouds)
    if (playerPos.y < -10.0) {
      this.respawnPlayer();
    }
  }

  activateCheckpoint(cp, beacon) {
    cp.reached = true;
    this.activeCheckpoint = cp;

    if (beacon) {
      beacon.crystal.material.color.setHex(0x38bdf8);
      beacon.crystal.material.emissive.setHex(0x0284c7);
      beacon.crystal.material.emissiveIntensity = 2.5;
      beacon.light.intensity = 2.0;
    }

    soundEngine.playCheckpoint();
    this.ui.showToast("CHECKPOINT REACHED", cp.name);
  }

  respawnPlayer() {
    this.player.mesh.position.copy(this.activeCheckpoint.pos);
    this.player.resetJumpState();
    soundEngine.playLanding();
    this.ui.showToast("RESPAWNED", this.activeCheckpoint.name);
  }

  recoverFromWater(safePos = new THREE.Vector3(0, 29.5, 216.5)) {
    this.player.mesh.position.copy(safePos);
    this.player.resetJumpState();
    soundEngine.playLanding();
    this.ui.showToast("WATER RECOVERY", "Stepped out of the sacred temple pool");
  }
}
