/**
 * THE LOST ASTRAS — CHAPTER 5: THE LOST PATH OF AAKASH
 * Physics Engine: Collision, Gravity, Moving Platform Parenting & Falling Stones
 */

import * as THREE from 'three';
import { soundEngine } from './audio.js';

export class PhysicsSystem {
  constructor(scene) {
    this.scene = scene;
    this.gravity = -26.0;
    this.terminalVelocity = -45.0;

    // Platform registry for raycasting & AABB checks
    this.colliders = [];
    this.movingPlatforms = [];
    this.fallingPlatforms = [];
    this.interactiveObjects = [];

    // Raycaster for ground detection
    this.downRaycaster = new THREE.Raycaster();
    this.downRaycaster.far = 1.6; // Aariv height ~ 1.8m, feet ground ray
    this.downVector = new THREE.Vector3(0, -1, 0);

    // Lateral collision raycasters
    this.lateralRaycaster = new THREE.Raycaster();
    this.lateralRaycaster.far = 0.65; // Aariv body radius ~0.45m

    // Fall plane threshold
    this.fallPlaneY = -12.0;

    // Track platform standing
    this.currentGround = null;
    this.lastGroundPos = new THREE.Vector3();
  }

  registerCollider(mesh) {
    if (!mesh) return;
    this.colliders.push(mesh);
  }

  registerMovingPlatform(platform) {
    this.movingPlatforms.push(platform);
    if (platform.mesh) {
      this.colliders.push(platform.mesh);
    }
  }

  registerFallingPlatform(platform) {
    this.fallingPlatforms.push(platform);
    if (platform.mesh) {
      this.colliders.push(platform.mesh);
    }
  }

  // Update falling platforms countdown & respawn
  updateFallingPlatforms(dt) {
    for (const fp of this.fallingPlatforms) {
      if (!fp.active) continue;

      if (fp.isTriggered && !fp.hasFallen) {
        fp.timer -= dt;

        // Visual shake & warning pulse
        if (fp.mesh) {
          const shakeIntensity = (1.0 - fp.timer / 3.0) * 0.12;
          fp.mesh.position.x = fp.originalPos.x + (Math.random() - 0.5) * shakeIntensity;
          fp.mesh.position.z = fp.originalPos.z + (Math.random() - 0.5) * shakeIntensity;

          // Pulse material warning color
          if (fp.mesh.material && fp.mesh.material.emissive) {
            const pulse = Math.sin((3.0 - fp.timer) * 12) * 0.5 + 0.5;
            fp.mesh.material.emissive.setRGB(pulse * 0.8, pulse * 0.2, 0.1);
          }
        }

        // Platform collapse at 3 seconds
        if (fp.timer <= 0) {
          fp.hasFallen = true;
          soundEngine.playPlatformCrumble();

          // Temporarily remove from colliders
          const idx = this.colliders.indexOf(fp.mesh);
          if (idx !== -1) {
            this.colliders.splice(idx, 1);
          }
        }
      } else if (fp.hasFallen) {
        // Fall downward
        fp.fallSpeed = (fp.fallSpeed || 0) + 25.0 * dt;
        fp.mesh.position.y -= fp.fallSpeed * dt;
        fp.mesh.rotation.x += 1.2 * dt;
        fp.mesh.rotation.z += 0.8 * dt;

        // Respawn timer
        fp.respawnTimer = (fp.respawnTimer || 5.0) - dt;
        if (fp.respawnTimer <= 0) {
          this.resetFallingPlatform(fp);
        }
      }
    }
  }

  resetFallingPlatform(fp) {
    fp.isTriggered = false;
    fp.hasFallen = false;
    fp.timer = 3.0;
    fp.respawnTimer = 5.0;
    fp.fallSpeed = 0;

    if (fp.mesh) {
      fp.mesh.position.copy(fp.originalPos);
      fp.mesh.rotation.set(0, 0, 0);
      if (fp.mesh.material && fp.mesh.material.emissive) {
        fp.mesh.material.emissive.setRGB(0, 0, 0);
      }
      if (!this.colliders.includes(fp.mesh)) {
        this.colliders.push(fp.mesh);
      }
    }
  }

  // Update moving platforms
  updateMovingPlatforms(dt, elapsedTime) {
    for (const mp of this.movingPlatforms) {
      if (mp.update) {
        mp.update(dt, elapsedTime);
      }
    }
  }

  // Check ground below player position using multi-point capsule probe
  checkGrounded(playerPos) {
    // 5-point probe array (center + 4 perimeter offsets around foot capsule)
    // Prevents false airborne flicker when standing on platform edges
    const probeOffsets = [
      new THREE.Vector3(0, 0.8, 0),
      new THREE.Vector3(0.24, 0.8, 0),
      new THREE.Vector3(-0.24, 0.8, 0),
      new THREE.Vector3(0, 0.8, 0.24),
      new THREE.Vector3(0, 0.8, -0.24)
    ];

    let bestHit = null;
    let highestGroundY = -Infinity;

    for (const offset of probeOffsets) {
      const rayOrigin = playerPos.clone().add(offset);
      this.downRaycaster.set(rayOrigin, this.downVector);

      const intersects = this.downRaycaster.intersectObjects(this.colliders, true);

      if (intersects.length > 0) {
        const hit = intersects[0];
        const groundY = hit.point.y;
        const dist = rayOrigin.y - groundY;

        // Grounded if within stepping contact distance (0.8m waist + 0.35m tolerance)
        if (dist <= 1.15 && groundY > highestGroundY) {
          highestGroundY = groundY;
          bestHit = {
            isGrounded: true,
            groundY: groundY,
            object: hit.object,
            point: hit.point
          };
        }
      }
    }

    if (bestHit) {
      return bestHit;
    }

    return { isGrounded: false, groundY: null, object: null };
  }

  // Check if player stepped into water pool basin (Stage 2.5 Amrita Kund)
  checkWaterContact(playerPos) {
    // Water basin zone: X in [-10, 10], Z in [218, 242], Y <= 27.6
    if (
      playerPos.x >= -9.5 && playerPos.x <= 9.5 &&
      playerPos.z >= 218.0 && playerPos.z <= 242.0 &&
      playerPos.y <= 27.4
    ) {
      return true;
    }
    return false;
  }

  // Check lateral wall collisions to prevent walking through geometry
  checkLateralCollision(pos, moveDir, moveDist) {
    if (moveDir.lengthSq() < 0.0001 || moveDist <= 0) return moveDist;

    const dirNormalized = moveDir.clone().normalize();
    const origins = [
      pos.clone().add(new THREE.Vector3(0, 0.3, 0)),
      pos.clone().add(new THREE.Vector3(0, 1.0, 0))
    ];

    for (const origin of origins) {
      this.lateralRaycaster.set(origin, dirNormalized);
      const hits = this.lateralRaycaster.intersectObjects(this.colliders, true);
      if (hits.length > 0 && hits[0].distance < 0.5) {
        // Wall directly ahead! Stop forward progress in this direction
        return 0;
      }
    }

    return moveDist;
  }

  // Handle player being carried by moving platform
  applyPlatformMotion(player, groundObject, dt) {
    if (!groundObject) {
      this.currentGround = null;
      return;
    }

    // Find if the ground object or any ancestor is a registered moving platform
    let movingParent = null;
    for (const mp of this.movingPlatforms) {
      if (mp.mesh === groundObject || (mp.mesh && mp.mesh.contains && mp.mesh.contains(groundObject))) {
        movingParent = mp;
        break;
      }
      // Check object traversal
      let obj = groundObject;
      while (obj) {
        if (obj === mp.mesh) {
          movingParent = mp;
          break;
        }
        obj = obj.parent;
      }
      if (movingParent) break;
    }

    if (movingParent && movingParent.deltaPos) {
      player.position.add(movingParent.deltaPos);
      if (movingParent.deltaRotY) {
        player.rotation.y += movingParent.deltaRotY;
      }
    }

    // Check if player stood on a falling platform
    for (const fp of this.fallingPlatforms) {
      if (fp.mesh === groundObject || (fp.mesh && fp.mesh.getObjectById && fp.mesh.getObjectById(groundObject.id))) {
        if (!fp.isTriggered && !fp.hasFallen) {
          fp.isTriggered = true;
          fp.timer = 3.0; // 3-second countdown
        }
        break;
      }
    }
  }
}
