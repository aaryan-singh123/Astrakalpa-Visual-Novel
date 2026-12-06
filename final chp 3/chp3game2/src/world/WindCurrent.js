/**
 * WindCurrent: dynamic cylindrical/ribbon upward and directional wind slipstreams.
 * Features animated spiraling vortex particles and entry volume triggers.
 */
class WindCurrent {
  constructor(scene, options = {}) {
    this.scene = scene;
    this.position = options.position || new THREE.Vector3(0, 0, 0);
    this.radius = options.radius || 6.0;
    this.height = options.height || 36.0;
    this.direction = (options.direction || new THREE.Vector3(0, 1, 0)).normalize();
    this.liftForce = options.liftForce || 18.0;
    this.pushForce = options.pushForce || 14.0;
    this.id = options.id || 'wind_current_' + Math.random().toString(36).substr(2, 5);

    this.meshGroup = new THREE.Group();
    this.meshGroup.position.copy(this.position);
    this.scene.add(this.meshGroup);

    this.setupVisuals();
  }

  setupVisuals() {
    // Holographic outer cylindrical wind funnel
    const cylGeo = new THREE.CylinderGeometry(this.radius * 1.2, this.radius * 0.8, this.height, 16, 8, true);
    const cylMat = new THREE.MeshBasicMaterial({
      color: 0x00d2ff,
      transparent: true,
      opacity: 0.18,
      wireframe: true,
      side: THREE.DoubleSide
    });
    this.cylinderMesh = new THREE.Mesh(cylGeo, cylMat);
    this.cylinderMesh.position.y = this.height / 2;
    this.meshGroup.add(this.cylinderMesh);

    // Spiraling wind stream particle system
    const particleCount = 80;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    this.particleSpeeds = new Float32Array(particleCount);
    this.particleAngles = new Float32Array(particleCount);
    this.particleHeights = new Float32Array(particleCount);
    this.particleRadii = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      this.particleAngles[i] = Math.random() * Math.PI * 2;
      this.particleHeights[i] = Math.random() * this.height;
      this.particleRadii[i] = (0.2 + Math.random() * 0.8) * this.radius;
      this.particleSpeeds[i] = 12.0 + Math.random() * 10.0;

      positions[i * 3] = Math.cos(this.particleAngles[i]) * this.particleRadii[i];
      positions[i * 3 + 1] = this.particleHeights[i];
      positions[i * 3 + 2] = Math.sin(this.particleAngles[i]) * this.particleRadii[i];
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const pMat = new THREE.PointsMaterial({
      color: 0x38ef7d,
      size: 0.6,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(geometry, pMat);
    this.meshGroup.add(this.particles);

    // Subtle blue glow light inside the current
    this.light = new THREE.PointLight(0x00d2ff, 1.5, this.radius * 3.5);
    this.light.position.y = this.height / 2;
    this.meshGroup.add(this.light);
  }

  update(delta) {
    if (this.cylinderMesh) {
      this.cylinderMesh.rotation.y += delta * 1.2;
    }

    // Animate swirling vortex particles upwards
    if (this.particles) {
      const posAttr = this.particles.geometry.attributes.position;
      const count = posAttr.count;

      for (let i = 0; i < count; i++) {
        this.particleHeights[i] += this.particleSpeeds[i] * delta;
        this.particleAngles[i] += delta * 3.2;

        if (this.particleHeights[i] > this.height) {
          this.particleHeights[i] = 0;
        }

        const r = this.particleRadii[i];
        posAttr.setXYZ(
          i,
          Math.cos(this.particleAngles[i]) * r,
          this.particleHeights[i],
          Math.sin(this.particleAngles[i]) * r
        );
      }
      posAttr.needsUpdate = true;
    }
  }

  contains(point) {
    // Check if point is inside current cylinder volume
    const dx = point.x - this.position.x;
    const dz = point.z - this.position.z;
    const horizontalDistSq = dx * dx + dz * dz;

    const inHorizontal = horizontalDistSq <= this.radius * this.radius;
    const inVertical = point.y >= this.position.y && point.y <= this.position.y + this.height;

    return inHorizontal && inVertical;
  }
}
