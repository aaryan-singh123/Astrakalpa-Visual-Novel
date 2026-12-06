/**
 * THE LOST ASTRAS — CHAPTER 5: THE LOST PATH OF AAKASH
 * Third-Person Orbit Camera with Collision Damping & Cinematic Transitions
 */

import * as THREE from 'three';

export class ThirdPersonCamera {
  constructor(camera, domElement, physics) {
    this.camera = camera;
    this.domElement = domElement;
    this.physics = physics;

    // Angles & distance
    this.yaw = 0; // Horizontal rotation
    this.pitch = 0.25; // Vertical pitch (~14 deg down)
    this.distance = 5.8;
    this.minDistance = 2.4;
    this.maxDistance = 8.5;
    this.targetHeight = 1.35; // Aariv head height

    // Sensitivity & smoothness
    this.sensitivity = 1.0;
    this.invertY = false;
    this.followDamping = 12.0;

    // Targets
    this.currentLookAt = new THREE.Vector3();
    this.targetLookAt = new THREE.Vector3();
    this.idealCameraPos = new THREE.Vector3();

    // Raycast for occlusion collision
    this.occlusionRay = new THREE.Raycaster();

    // Pointer Lock & Mouse Drag
    this.isPointerLocked = false;
    this.isDragging = false;
    this.lastMouseX = 0;
    this.lastMouseY = 0;

    // Cinematic mode
    this.isCinematic = false;
    this.cinematicTimer = 0;
    this.cinematicDuration = 0;
    this.cinematicStartPos = new THREE.Vector3();
    this.cinematicEndPos = new THREE.Vector3();
    this.cinematicStartLookAt = new THREE.Vector3();
    this.cinematicEndLookAt = new THREE.Vector3();
    this.onCinematicComplete = null;

    this.bindEvents();
  }

  bindEvents() {
    // Pointer Lock on click
    this.domElement.addEventListener('click', () => {
      const startModal = document.getElementById('start-screen-modal');
      const completeScreen = document.getElementById('chapter-complete-screen');
      if (startModal && getComputedStyle(startModal).display !== 'none') return;
      if (completeScreen && completeScreen.classList.contains('show')) return;
      if (!this.isCinematic && !this.isPointerLocked) {
        try {
          const p = this.domElement.requestPointerLock?.();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch (err) {}
      }
    });

    document.addEventListener('pointerlockchange', () => {
      this.isPointerLocked = (document.pointerLockElement === this.domElement);
    });

    // Mouse movement
    window.addEventListener('mousemove', (e) => {
      if (this.isCinematic) return;

      if (this.isPointerLocked) {
        const dx = e.movementX || 0;
        const dy = e.movementY || 0;
        this.handleMouseDelta(dx, dy);
      } else if (this.isDragging) {
        const dx = e.clientX - this.lastMouseX;
        const dy = e.clientY - this.lastMouseY;
        this.handleMouseDelta(dx, dy);
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
      }
    });

    window.addEventListener('mousedown', (e) => {
      if (e.button === 0 && !this.isPointerLocked) {
        this.isDragging = true;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
      }
    });

    window.addEventListener('mouseup', () => {
      this.isDragging = false;
    });

    // Zoom on wheel
    window.addEventListener('wheel', (e) => {
      if (this.isCinematic) return;
      this.distance += e.deltaY * 0.005;
      this.distance = Math.max(this.minDistance, Math.min(this.maxDistance, this.distance));
    }, { passive: true });
  }

  handleMouseDelta(dx, dy) {
    const scale = 0.0024 * this.sensitivity;
    this.yaw -= dx * scale;

    const yFactor = this.invertY ? -1 : 1;
    this.pitch += dy * scale * yFactor;

    // Clamp pitch between looking slightly up (-0.45 rad) and top-down (+1.25 rad)
    this.pitch = Math.max(-0.45, Math.min(1.25, this.pitch));
  }

  update(dt, playerPos) {
    if (this.isCinematic) {
      this.updateCinematic(dt);
      return;
    }

    if (!playerPos) return;

    // Follow target smoothly
    this.targetLookAt.set(playerPos.x, playerPos.y + this.targetHeight, playerPos.z);
    this.currentLookAt.lerp(this.targetLookAt, Math.min(1.0, this.followDamping * dt));

    // Calculate ideal camera position based on yaw, pitch and distance
    const cosPitch = Math.cos(this.pitch);
    const sinPitch = Math.sin(this.pitch);
    const sinYaw = Math.sin(this.yaw);
    const cosYaw = Math.cos(this.yaw);

    const offsetX = this.distance * cosPitch * sinYaw;
    const offsetY = this.distance * sinPitch;
    const offsetZ = this.distance * cosPitch * cosYaw;

    this.idealCameraPos.set(
      this.currentLookAt.x + offsetX,
      this.currentLookAt.y + offsetY,
      this.currentLookAt.z + offsetZ
    );

    // Prevent camera from clipping through geometry (Occlusion Check)
    const rayDir = new THREE.Vector3().subVectors(this.idealCameraPos, this.currentLookAt);
    const maxDist = rayDir.length();
    rayDir.normalize();

    this.occlusionRay.set(this.currentLookAt, rayDir);
    this.occlusionRay.far = maxDist;

    let actualDistance = maxDist;
    if (this.physics && this.physics.colliders) {
      const hits = this.occlusionRay.intersectObjects(this.physics.colliders, true);
      if (hits.length > 0) {
        // Pull camera forward ahead of the obstacle
        actualDistance = Math.max(this.minDistance * 0.7, hits[0].distance - 0.25);
      }
    }

    // Set actual position
    const actualPos = this.currentLookAt.clone().add(rayDir.multiplyScalar(actualDistance));
    this.camera.position.lerp(actualPos, Math.min(1.0, 16.0 * dt));
    this.camera.lookAt(this.currentLookAt);
  }

  startCinematic(endCameraPos, endLookAt, duration = 3.5, onComplete = null) {
    this.isCinematic = true;
    this.cinematicTimer = 0;
    this.cinematicDuration = duration;

    this.cinematicStartPos.copy(this.camera.position);
    this.cinematicEndPos.copy(endCameraPos);

    this.cinematicStartLookAt.copy(this.currentLookAt);
    this.cinematicEndLookAt.copy(endLookAt);

    this.onCinematicComplete = onComplete;
  }

  updateCinematic(dt) {
    this.cinematicTimer += dt;
    const progress = Math.min(1.0, this.cinematicTimer / this.cinematicDuration);

    // Smooth cubic ease-in-out
    const t = progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    this.camera.position.lerpVectors(this.cinematicStartPos, this.cinematicEndPos, t);
    this.currentLookAt.lerpVectors(this.cinematicStartLookAt, this.cinematicEndLookAt, t);
    this.camera.lookAt(this.currentLookAt);

    if (progress >= 1.0) {
      this.isCinematic = false;

      // Update yaw & pitch to match new camera orientation
      const dir = new THREE.Vector3().subVectors(this.camera.position, this.currentLookAt);
      this.distance = Math.max(this.minDistance, Math.min(this.maxDistance, dir.length()));
      this.yaw = Math.atan2(dir.x, dir.z);
      this.pitch = Math.asin(dir.y / (this.distance || 1));

      if (this.onCinematicComplete) {
        const callback = this.onCinematicComplete;
        this.onCinematicComplete = null;
        callback();
      }
    }
  }
}

