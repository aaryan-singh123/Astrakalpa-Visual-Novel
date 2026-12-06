/**
 * ASTROKALP: CHAPTER 5 — KAALDHAR'S ILLUSION MAZE
 * Pure Third-Person Orbit & Collision-Aware Follow Camera
 * Strictly Enforces Third-Person View (Never enters First-Person)
 */

class ThirdPersonCamera {
  constructor(camera, domElement) {
    this.camera = camera;
    this.domElement = domElement;

    // Spherical angles (radians)
    this.theta = 0; // Horizontal yaw
    this.phi = 0.35; // Downward pitch looking over Aariv's shoulder
    this.distance = 4.8;
    this.targetDistance = 4.8;
    this.minDistance = 3.2; // 🚀 STRICT THIRD-PERSON LOCK: Never zoom closer than 3.2m
    this.maxDistance = 6.8;

    // Follow offsets: centered cleanly above Aariv's head
    this.targetOffset = new THREE.Vector3(0, 1.85, 0);
    this.currentLookAt = new THREE.Vector3();

    // Sensitivity
    this.mouseSensitivity = 0.0024;
    this.isPointerLocked = false;
    this.isMouseDown = false;
    this.lastMouseX = 0;
    this.lastMouseY = 0;

    // Cinematic focus override
    this.isCinematic = false;
    this.cinematicTarget = null;
    this.cinematicPos = null;

    this.setupListeners();
  }

  setupListeners() {
    // Pointer lock toggle
    this.domElement.addEventListener('click', () => {
      if (!this.isPointerLocked && window.Game && window.Game.state === 'PLAYING') {
        try {
          const p = this.domElement.requestPointerLock?.();
          if (p && typeof p.catch === 'function') {
            p.catch(() => {});
          }
        } catch (e) {}
      }
    });

    document.addEventListener('pointerlockchange', () => {
      this.isPointerLocked = (document.pointerLockElement === this.domElement);
    });

    // Mouse movement
    window.addEventListener('mousemove', (e) => {
      if (this.isPointerLocked) {
        this.rotate(e.movementX, e.movementY);
      } else if (this.isMouseDown) {
        const dx = e.clientX - this.lastMouseX;
        const dy = e.clientY - this.lastMouseY;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
        this.rotate(dx, dy);
      }
    });

    this.domElement.addEventListener('mousedown', (e) => {
      if (e.button === 0) {
        this.isMouseDown = true;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
      }
    });

    window.addEventListener('mouseup', () => {
      this.isMouseDown = false;
    });

    // Zoom: Strictly clamped between 3.2m and 6.8m (Impossible to zoom into 1st person)
    this.domElement.addEventListener('wheel', (e) => {
      this.targetDistance = THREE.MathUtils.clamp(
        this.targetDistance + e.deltaY * 0.003,
        this.minDistance,
        this.maxDistance
      );
    }, { passive: true });
  }

  rotate(deltaX, deltaY) {
    if (this.isCinematic) return;
    if (this._cachedSens === undefined) {
      try {
        this._cachedSens = (window.SaveSystem ? window.SaveSystem.loadSettings().mouseSensitivity : 1.0) || 1.0;
      } catch (e) {
        this._cachedSens = 1.0;
      }
    }
    const sens = this.mouseSensitivity * this._cachedSens;
    this.theta -= deltaX * sens;
    this.phi += deltaY * sens;

    // Pitch limits: Keep camera comfortably behind Aariv
    this.phi = THREE.MathUtils.clamp(this.phi, 0.12, 1.35);
  }

  startCinematic(targetPos, cameraPos, duration = 2.5) {
    this.isCinematic = true;
    this.cinematicTarget = targetPos.clone();
    this.cinematicPos = cameraPos.clone();
    setTimeout(() => {
      this.isCinematic = false;
    }, duration * 1000);
  }

  update(delta, playerPosition, colliders) {
    if (this.isCinematic && this.cinematicPos && this.cinematicTarget) {
      this.camera.position.lerp(this.cinematicPos, delta * 3.5);
      this.currentLookAt.lerp(this.cinematicTarget, delta * 3.5);
      this.camera.lookAt(this.currentLookAt);
      return;
    }

    const focusPoint = playerPosition.clone().add(this.targetOffset);
    this.currentLookAt.lerp(focusPoint, Math.min(1.0, delta * 14.0));

    // Ideal camera position based on angles
    const hDist = this.targetDistance * Math.cos(this.phi);
    const vDist = this.targetDistance * Math.sin(this.phi);

    let desiredPos = new THREE.Vector3(
      focusPoint.x - Math.sin(this.theta) * hDist,
      focusPoint.y + vDist,
      focusPoint.z - Math.cos(this.theta) * hDist
    );

    // Collision check from focusPoint to desiredPos to prevent wall clipping
    if (colliders && colliders.length > 0) {
      const rayDir = desiredPos.clone().sub(focusPoint);
      const rayLen = rayDir.length();
      if (rayLen > 0.001) {
        rayDir.normalize();
        const minHitDist = this.checkRayCollision(focusPoint, rayDir, rayLen, colliders);
        if (minHitDist < rayLen) {
          // 🚀 ZERO FIRST-PERSON GUARANTEE:
          // Never push closer than 3.0m to Aariv. If a wall is close behind,
          // smoothly elevate camera pitch to maintain an over-the-shoulder third-person angle.
          const safeDist = Math.max(3.0, minHitDist - 0.35);
          desiredPos = focusPoint.clone().add(rayDir.multiplyScalar(safeDist));
          if (minHitDist < 3.8) {
            desiredPos.y += (3.8 - minHitDist) * 0.45;
          }
        }
      }
    }

    // Guard against NaN
    if (isNaN(desiredPos.x) || isNaN(desiredPos.y) || isNaN(desiredPos.z)) {
      desiredPos.set(focusPoint.x, focusPoint.y + 2.5, focusPoint.z + 4.8);
    }

    // Snap on first frame to avoid lerp from 0,0,0
    if (this.camera.position.lengthSq() < 0.001) {
      this.camera.position.copy(desiredPos);
      this.currentLookAt.copy(focusPoint);
    } else {
      this.camera.position.lerp(desiredPos, Math.min(1.0, delta * 15.0));
    }
    this.camera.lookAt(this.currentLookAt);
  }

  checkRayCollision(origin, dir, maxDist, colliders) {
    if (!this._tempRay) {
      this._tempRay = new THREE.Ray();
      this._tempBox = new THREE.Box3();
      this._tempHit = new THREE.Vector3();
    }
    this._tempRay.set(origin, dir);

    let minHitDist = maxDist;
    const pruneDist = maxDist + 5.0;

    for (let i = 0; i < colliders.length; i++) {
      const col = colliders[i];
      // 🚀 Skip disabled colliders, non-boxes, AND platform/floor colliders
      if (!col.enabled || col.type !== 'box' || col.isPlatform) continue;

      // Fast CPU prune: skip boxes further than maximum camera ray reach
      const midX = (col.minX + col.maxX) * 0.5;
      const midZ = (col.minZ + col.maxZ) * 0.5;
      if (Math.abs(origin.x - midX) > pruneDist || Math.abs(origin.z - midZ) > pruneDist) {
        continue;
      }

      this._tempBox.min.set(col.minX, col.minY, col.minZ);
      this._tempBox.max.set(col.maxX, col.maxY, col.maxZ);

      const hit = this._tempRay.intersectBox(this._tempBox, this._tempHit);
      if (hit) {
        const d = origin.distanceTo(hit);
        if (d > 0.5 && d < minHitDist) {
          minHitDist = d;
        }
      }
    }
    return minHitDist;
  }
}

window.ThirdPersonCamera = ThirdPersonCamera;
