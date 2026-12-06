/**
 * LaunchPad: Interactive celestial launch mechanism positioned on progression platforms.
 * Provides a controlled upward and forward impulse directly aligned with the platform's ring route.
 * Features animated glowing mystic runes, readiness beacons, contact detection, and cooldown protection.
 */
class LaunchPad {
  constructor(scene, options = {}) {
    this.scene = scene;
    this.id = options.id || 'launch_pad_' + Math.random().toString(36).substr(2, 5);
    this.platformId = options.platformId || 1;
    this.position = options.position || new THREE.Vector3(0, 0, 0);
    this.targetDirection = (options.targetDirection || new THREE.Vector3(0, 0, 1)).clone().normalize();
    this.upwardForce = options.upwardForce || 12.0;
    this.forwardForce = options.forwardForce || 13.0;
    this.radius = options.radius || 2.4;
    this.cooldown = options.cooldown || 1.8;
    this.cooldownTimer = 0;
    this.isReady = true;

    this.meshGroup = new THREE.Group();
    this.meshGroup.position.copy(this.position);
    this.scene.add(this.meshGroup);

    this.setupVisuals();
  }

  setupVisuals() {
    // 1. Base stone platform dais
    const baseGeo = new THREE.CylinderGeometry(this.radius * 1.1, this.radius * 1.2, 0.22, 20);
    const baseMat = new THREE.MeshLambertMaterial({
      color: 0x3d4852
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = 0.11;
    this.meshGroup.add(baseMesh);

    // 2. Outer Ancient Gold runic rim
    const rimGeo = new THREE.TorusGeometry(this.radius, 0.16, 8, 28);
    const goldMat = new THREE.MeshLambertMaterial({
      color: 0xf5b041,
      emissive: 0x8a5d12,
      emissiveIntensity: 0.5
    });
    this.rimMesh = new THREE.Mesh(rimGeo, goldMat);
    this.rimMesh.rotation.x = Math.PI / 2;
    this.rimMesh.position.y = 0.22;
    this.meshGroup.add(this.rimMesh);

    // 3. Glowing celestial energy seal
    const sealGeo = new THREE.CircleGeometry(this.radius * 0.92, 24);
    this.sealMat = new THREE.MeshBasicMaterial({
      color: 0x00d2ff,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide
    });
    this.sealMesh = new THREE.Mesh(sealGeo, this.sealMat);
    this.sealMesh.rotation.x = Math.PI / 2;
    this.sealMesh.position.y = 0.23;
    this.meshGroup.add(this.sealMesh);

    // 4. Directional chevron arrow indicating launch trajectory
    const arrowShape = new THREE.Shape();
    arrowShape.moveTo(0, 1.2);
    arrowShape.lineTo(0.8, -0.6);
    arrowShape.lineTo(0.3, -0.4);
    arrowShape.lineTo(0.3, -1.0);
    arrowShape.lineTo(-0.3, -1.0);
    arrowShape.lineTo(-0.3, -0.4);
    arrowShape.lineTo(-0.8, -0.6);
    arrowShape.closePath();

    const arrowGeo = new THREE.ShapeGeometry(arrowShape);
    const arrowMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide
    });
    this.arrowMesh = new THREE.Mesh(arrowGeo, arrowMat);
    this.arrowMesh.rotation.x = Math.PI / 2;
    // Orient arrow along targetDirection in X-Z plane
    const yaw = Math.atan2(this.targetDirection.x, this.targetDirection.z);
    this.arrowMesh.rotation.z = Math.PI - yaw;
    this.arrowMesh.position.y = 0.24;
    this.meshGroup.add(this.arrowMesh);

    // 5. Beacon Point Light
    this.light = new THREE.PointLight(0x00d2ff, 1.6, 12);
    this.light.position.y = 1.0;
    this.meshGroup.add(this.light);

    // 6. Upward rising particle motes
    const pCount = 20;
    const pGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(pCount * 3);
    this.pHeights = new Float32Array(pCount);
    this.pSpeeds = new Float32Array(pCount);
    this.pAngles = new Float32Array(pCount);
    this.pRadii = new Float32Array(pCount);

    for (let i = 0; i < pCount; i++) {
      this.pAngles[i] = Math.random() * Math.PI * 2;
      this.pRadii[i] = (0.2 + Math.random() * 0.7) * this.radius;
      this.pHeights[i] = Math.random() * 2.5;
      this.pSpeeds[i] = 1.5 + Math.random() * 2.0;

      positions[i * 3] = Math.cos(this.pAngles[i]) * this.pRadii[i];
      positions[i * 3 + 1] = this.pHeights[i];
      positions[i * 3 + 2] = Math.sin(this.pAngles[i]) * this.pRadii[i];
    }

    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x38ef7d,
      size: 0.45,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });
    this.particles = new THREE.Points(pGeo, pMat);
    this.meshGroup.add(this.particles);
  }

  update(delta) {
    if (this.cooldownTimer > 0) {
      this.cooldownTimer -= delta;
      if (this.cooldownTimer <= 0) {
        this.isReady = true;
        this.sealMat.color.setHex(0x00d2ff);
        this.light.color.setHex(0x00d2ff);
        this.light.intensity = 1.6;
      }
    }

    // Animate energy seal rotation
    if (this.sealMesh) {
      this.sealMesh.rotation.z += delta * 1.2;
    }

    // Gentle pulsing light
    if (this.isReady && this.light) {
      this.light.intensity = 1.6 + Math.sin(Date.now() * 0.005) * 0.4;
    }

    // Animate upward particles
    if (this.particles) {
      const posAttr = this.particles.geometry.attributes.position;
      const count = posAttr.count;

      for (let i = 0; i < count; i++) {
        this.pHeights[i] += this.pSpeeds[i] * delta;
        if (this.pHeights[i] > 2.8) {
          this.pHeights[i] = 0.2;
        }

        const r = this.pRadii[i];
        posAttr.setXYZ(
          i,
          Math.cos(this.pAngles[i]) * r,
          this.pHeights[i],
          Math.sin(this.pAngles[i]) * r
        );
      }
      posAttr.needsUpdate = true;
    }
  }

  checkContact(playerPos) {
    if (!this.isReady) return false;

    // Contact check in cylinder footprint
    const dx = playerPos.x - this.position.x;
    const dz = playerPos.z - this.position.z;
    const distSq = dx * dx + dz * dz;

    const inHorizontal = distSq <= this.radius * this.radius;
    const inVertical = playerPos.y >= this.position.y - 0.5 && playerPos.y <= this.position.y + 1.8;

    return inHorizontal && inVertical;
  }

  triggerActivation() {
    this.isReady = false;
    this.cooldownTimer = this.cooldown;

    // Visual activation flash
    this.sealMat.color.setHex(0x38ef7d);
    this.light.color.setHex(0x38ef7d);
    this.light.intensity = 4.0;
  }
}
