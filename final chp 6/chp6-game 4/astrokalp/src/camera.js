/**
 * ASTROKALP — Awaken the Five Astras
 * Cinematic 3rd-Person & Scripted Camera System
 */

export class GameCamera {
  constructor(aspect = window.innerWidth / window.innerHeight) {
    this.camera = new THREE.PerspectiveCamera(60, aspect, 0.1, 1000);
    
    // Follow settings
    this.distance = 6.8;
    this.height = 3.2;
    this.targetOffset = new THREE.Vector3(0, 1.6, 0);

    // Orbit angles (radians)
    this.yaw = 0;
    this.pitch = 0.25; // slight downward angle
    this.minPitch = -0.15;
    this.maxPitch = 1.1;

    // Current smooth positions
    this.currentPos = new THREE.Vector3(0, 5, 10);
    this.currentLookAt = new THREE.Vector3(0, 1.5, 0);

    // Cinematic state
    this.isCinematic = false;
    this.cinematicTarget = new THREE.Vector3();
    this.cinematicPos = new THREE.Vector3();
    this.cinematicLookAt = new THREE.Vector3();
    this.cinematicLerpSpeed = 0.05;

    // Mouse control sensitivity
    this.mouseSensitivity = 0.003;
    this.isMouseDown = false;
    this.lastMouseX = 0;
    this.lastMouseY = 0;

    this._bindEvents();
  }

  _bindEvents() {
    window.addEventListener("resize", () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
    });

    // Right-click or drag to orbit camera
    window.addEventListener("mousedown", (e) => {
      if (e.button === 0 || e.button === 2) {
        this.isMouseDown = true;
        this.lastMouseX = e.clientX;
        this.lastMouseY = e.clientY;
      }
    });

    window.addEventListener("mouseup", () => {
      this.isMouseDown = false;
    });

    window.addEventListener("mousemove", (e) => {
      if (!this.isMouseDown || this.isCinematic) return;
      const dx = e.clientX - this.lastMouseX;
      const dy = e.clientY - this.lastMouseY;
      this.lastMouseX = e.clientX;
      this.lastMouseY = e.clientY;

      this.yaw -= dx * this.mouseSensitivity;
      this.pitch += dy * this.mouseSensitivity;
      this.pitch = Math.max(this.minPitch, Math.min(this.maxPitch, this.pitch));
    });

    // Touch controls for mobile / tablet
    let touchStartX = 0, touchStartY = 0;
    window.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });

    window.addEventListener("touchmove", (e) => {
      if (this.isCinematic || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;

      // Only orbit if touch is outside UI buttons
      this.yaw -= dx * this.mouseSensitivity * 1.5;
      this.pitch += dy * this.mouseSensitivity * 1.5;
      this.pitch = Math.max(this.minPitch, Math.min(this.maxPitch, this.pitch));
    }, { passive: true });
  }

  update(playerPos, dt = 0.016) {
    if (this.isCinematic) {
      this.currentPos.lerp(this.cinematicPos, this.cinematicLerpSpeed);
      this.currentLookAt.lerp(this.cinematicLookAt, this.cinematicLerpSpeed);
      this.camera.position.copy(this.currentPos);
      this.camera.lookAt(this.currentLookAt);
      return;
    }

    if (!playerPos) return;

    // Desired camera target (Aariv torso/head)
    const target = playerPos.clone().add(this.targetOffset);

    // Calculate spherical offset from yaw & pitch
    const hDist = this.distance * Math.cos(this.pitch);
    const vDist = this.distance * Math.sin(this.pitch) + this.height * 0.4;

    const offsetX = hDist * Math.sin(this.yaw);
    const offsetZ = hDist * Math.cos(this.yaw);
    const offsetY = vDist;

    const desiredPos = new THREE.Vector3(
      playerPos.x + offsetX,
      playerPos.y + offsetY,
      playerPos.z + offsetZ
    );

    // Strict collision boundary clamping inside the fixed box room:
    desiredPos.x = Math.max(-6.4, Math.min(6.4, desiredPos.x));
    desiredPos.y = Math.max(1.1, Math.min(9.8, desiredPos.y));
    desiredPos.z = Math.max(-22.8, Math.min(14.5, desiredPos.z));

    // Smooth lerp follow
    const smoothFactor = Math.min(1.0, dt * 6.5);
    this.currentPos.lerp(desiredPos, smoothFactor);
    this.currentLookAt.lerp(target, smoothFactor);

    this.camera.position.copy(this.currentPos);
    this.camera.lookAt(this.currentLookAt);
  }

  /**
   * Set scripted cinematic view
   */
  setCinematic(camPos, lookAtPos, lerpSpeed = 0.04) {
    this.isCinematic = true;
    this.cinematicPos.copy(camPos);
    this.cinematicLookAt.copy(lookAtPos);
    this.cinematicLerpSpeed = lerpSpeed;
  }

  setThirdPerson() {
    this.isCinematic = false;
  }
}
