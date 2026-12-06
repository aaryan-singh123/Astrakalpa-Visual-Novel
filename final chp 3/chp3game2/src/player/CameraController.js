/**
 * CameraController: Third-person follow camera with tuned sensitivity,
 * route-aligned launch framing, smooth pitch clamping, and predictable flight steering.
 */
class CameraController {
  constructor(camera, domElement) {
    this.camera = camera;
    this.domElement = domElement;

    // Spherical coordinates: initial yaw faces +Z (Math.PI) along the platform and ring route
    this.yaw = Math.PI;
    this.pitch = 0.22; // gentle elevated third-person pitch
    this.targetYaw = Math.PI;
    this.targetPitch = 0.22;

    this.distance = 7.2;
    this.targetDistance = 7.2;
    this.minDistance = 2.0;
    this.maxDistance = 14.0;

    // Center player slightly lower in view so target rings are prominently visible ahead
    this.lookOffset = new THREE.Vector3(0, 1.4, 0);
    this.currentLookTarget = new THREE.Vector3();

    // Mouse sensitivity tuned to ~40% of previous values (0.00026 / 0.00022) for smooth, controlled aiming
    this.mouseSensitivityX = 0.00026;
    this.mouseSensitivityY = 0.00022;
    this.isPointerLocked = false;

    this.setupPointerLock();
  }

  setupPointerLock() {
    this.domElement.addEventListener('click', () => {
      if (!this.isPointerLocked) {
        this.domElement.requestPointerLock?.();
      }
    });

    document.addEventListener('pointerlockchange', () => {
      this.isPointerLocked = document.pointerLockElement === this.domElement;
    });

    document.addEventListener('mousemove', (e) => {
      if (this.isPointerLocked) {
        this.targetYaw -= e.movementX * this.mouseSensitivityX;
        this.targetPitch -= e.movementY * this.mouseSensitivityY;

        // Clamp pitch comfortably to avoid flipping or erratic jumps (-12 deg to +38 deg)
        const minPitch = -0.20;
        const maxPitch = 0.65;
        this.targetPitch = Math.max(minPitch, Math.min(maxPitch, this.targetPitch));
      }
    });
  }

  alignWithDirection(dir, immediate = false) {
    if (!dir) return;
    // Calculate camera yaw to view along target flight route direction (dir in X-Z plane)
    const routeYaw = Math.atan2(-dir.x, -dir.z);
    this.targetYaw = routeYaw;
    this.targetPitch = 0.22;

    if (immediate) {
      this.yaw = routeYaw;
      this.pitch = 0.22;
    }
  }

  resetOrientation(playerPos, yaw = null) {
    const resetYaw = yaw !== null ? yaw : Math.PI;
    this.yaw = resetYaw;
    this.targetYaw = resetYaw;
    this.pitch = 0.22;
    this.targetPitch = 0.22;
    if (playerPos) {
      const targetPos = playerPos.clone().add(this.lookOffset);
      this.currentLookTarget.copy(targetPos);
    }
  }

  update(delta, playerPos, isGliding, speedRatio = 0, flightVelocity = null) {
    // Gentle auto-follow behind active flight trajectory when gliding forward
    if (flightVelocity && isGliding) {
      const horizSpeed = Math.hypot(flightVelocity.x, flightVelocity.z);
      if (horizSpeed > 4.0) {
        const velYaw = Math.atan2(-flightVelocity.x, -flightVelocity.z);
        let velDiff = (velYaw - this.targetYaw) % (Math.PI * 2);
        if (velDiff < -Math.PI) velDiff += Math.PI * 2;
        if (velDiff > Math.PI) velDiff -= Math.PI * 2;
        this.targetYaw += velDiff * Math.min(1, delta * 1.8);
      }
    }

    // Shortest-path angle interpolation to prevent sudden 360-degree rotations
    let diff = (this.targetYaw - this.yaw) % (Math.PI * 2);
    if (diff < -Math.PI) diff += Math.PI * 2;
    if (diff > Math.PI) diff -= Math.PI * 2;
    this.yaw += diff * Math.min(1, delta * 7.5);

    this.pitch += (this.targetPitch - this.pitch) * Math.min(1, delta * 8.0);

    // Adjust camera distance for gliding speed
    const desiredDistance = isGliding ? 8.2 + speedRatio * 2.2 : 7.0;
    this.distance += (desiredDistance - this.distance) * Math.min(1, delta * 5.0);

    // Calculate camera offset in world space
    const horizontalDist = this.distance * Math.cos(this.pitch);
    const camY = this.distance * Math.sin(this.pitch);
    const camX = horizontalDist * Math.sin(this.yaw);
    const camZ = horizontalDist * Math.cos(this.yaw);

    const targetPos = playerPos.clone().add(this.lookOffset);
    this.currentLookTarget.lerp(targetPos, Math.min(1, delta * 12.0));

    this.camera.position.set(
      this.currentLookTarget.x + camX,
      this.currentLookTarget.y + camY,
      this.currentLookTarget.z + camZ
    );

    this.camera.lookAt(this.currentLookTarget);

    // Dynamic FOV for flight sensation
    const baseFov = 60;
    const targetFov = isGliding ? baseFov + speedRatio * 12 : baseFov;
    this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, delta * 6.0);
    this.camera.updateProjectionMatrix();
  }

  getForwardDirection() {
    // Forward vector projected on horizontal plane
    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    dir.y = 0;
    return dir.normalize();
  }

  getRightDirection() {
    // Standard orthogonal right vector: (dir.z, 0, -dir.x)
    const forward = this.getForwardDirection();
    return new THREE.Vector3(forward.z, 0, -forward.x).normalize();
  }
}
