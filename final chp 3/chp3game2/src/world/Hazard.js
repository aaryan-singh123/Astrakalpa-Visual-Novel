const HazardType = {
  LIGHTNING_ORB: 'LIGHTNING_ORB',
  STORM_VORTEX: 'STORM_VORTEX',
  FALLING_DEBRIS: 'FALLING_DEBRIS'
};

/**
 * Hazard: dynamic atmospheric threats in the Storm Zone.
 * Includes pulsating lightning orbs, erratic turbulent cross-winds, and moving debris.
 */
class Hazard {
  constructor(scene, options = {}) {
    this.scene = scene;
    this.type = options.type || HazardType.LIGHTNING_ORB;
    this.position = options.position ? options.position.clone() : new THREE.Vector3(0, 0, 0);
    this.radius = options.radius || 3.2;
    this.damage = options.damage || 25;
    this.name = options.name || 'Lightning Surge';
    this.patrolRange = options.patrolRange || new THREE.Vector3(0, 4, 0);
    this.speed = options.speed || 1.8;
    this.initialPos = this.position.clone();
    this.time = Math.random() * 10;

    this.meshGroup = new THREE.Group();
    this.meshGroup.position.copy(this.position);
    this.scene.add(this.meshGroup);

    this.setupVisuals();
  }

  setupVisuals() {
    if (this.type === HazardType.LIGHTNING_ORB) {
      // Core glowing plasma orb
      const coreGeo = new THREE.DodecahedronGeometry(this.radius * 0.45, 1);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0x9b51e0,
        wireframe: false
      });
      this.coreMesh = new THREE.Mesh(coreGeo, coreMat);
      this.meshGroup.add(this.coreMesh);

      // Outer crackling energy shell
      const shellGeo = new THREE.IcosahedronGeometry(this.radius * 0.85, 1);
      const shellMat = new THREE.MeshBasicMaterial({
        color: 0xff4757,
        wireframe: true,
        transparent: true,
        opacity: 0.65
      });
      this.shellMesh = new THREE.Mesh(shellGeo, shellMat);
      this.meshGroup.add(this.shellMesh);

      // Hazard light
      this.light = new THREE.PointLight(0xff4757, 2.0, this.radius * 3.5);
      this.meshGroup.add(this.light);
    } else if (this.type === HazardType.STORM_VORTEX) {
      // Turbulent storm dust cloud
      const cloudGeo = new THREE.SphereGeometry(this.radius, 10, 10);
      const cloudMat = new THREE.MeshBasicMaterial({
        color: 0x2f3542,
        transparent: true,
        opacity: 0.45,
        wireframe: true
      });
      this.cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
      this.meshGroup.add(this.cloudMesh);

      this.light = new THREE.PointLight(0xa55eea, 1.2, this.radius * 2.0);
      this.meshGroup.add(this.light);
    }
  }

  update(delta) {
    this.time += delta * this.speed;

    // Patrol movement (e.g., hovering or swaying)
    this.position.x = this.initialPos.x + Math.sin(this.time) * this.patrolRange.x;
    this.position.y = this.initialPos.y + Math.sin(this.time * 1.5) * this.patrolRange.y;
    this.position.z = this.initialPos.z + Math.cos(this.time) * this.patrolRange.z;
    this.meshGroup.position.copy(this.position);

    // Spin meshes
    if (this.shellMesh) {
      this.shellMesh.rotation.x += delta * 3.0;
      this.shellMesh.rotation.y += delta * 2.0;
    }
    if (this.coreMesh) {
      const pulse = 1.0 + Math.sin(this.time * 6.0) * 0.15;
      this.coreMesh.scale.set(pulse, pulse, pulse);
    }
  }

  contains(point) {
    const distSq = this.position.distanceToSquared(point);
    return distSq <= this.radius * this.radius;
  }
}
