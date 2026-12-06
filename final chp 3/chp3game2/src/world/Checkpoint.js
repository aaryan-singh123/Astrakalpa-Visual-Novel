/**
 * Checkpoint: Ancient celestial waypoint shrine with glowing crystal beacon.
 * Saves safe player respawn position and provides temporary invulnerability.
 */
class Checkpoint {
  constructor(scene, options = {}) {
    this.scene = scene;
    this.position = options.position || new THREE.Vector3(0, 0, 0);
    this.respawnPosition = options.respawnPosition || this.position.clone().add(new THREE.Vector3(0, 1.2, 0));
    this.name = options.name || 'Shrine Waypoint';
    this.radius = options.radius || 4.5;
    this.isActivated = false;

    this.meshGroup = new THREE.Group();
    this.meshGroup.position.copy(this.position);
    this.scene.add(this.meshGroup);

    this.setupVisuals();
  }

  setupVisuals() {
    // Altar stone base
    const baseGeo = new THREE.CylinderGeometry(1.8, 2.2, 0.6, 8);
    const stoneMat = new THREE.MeshLambertMaterial({
      color: 0x47535e
    });
    const base = new THREE.Mesh(baseGeo, stoneMat);
    base.position.y = 0.3;
    this.meshGroup.add(base);

    // Floating Celestial Shrine Crystal
    const crystalGeo = new THREE.OctahedronGeometry(0.75, 0);
    this.crystalMat = new THREE.MeshLambertMaterial({
      color: 0xf5b041,
      emissive: 0x8a5d12,
      emissiveIntensity: 0.4
    });
    this.crystalMesh = new THREE.Mesh(crystalGeo, this.crystalMat);
    this.crystalMesh.position.y = 2.0;
    this.meshGroup.add(this.crystalMesh);

    // Light pillar / beacon
    this.light = new THREE.PointLight(0xf5b041, 1.0, 10);
    this.light.position.y = 2.0;
    this.meshGroup.add(this.light);

    // Ground Rune Decal Ring
    const ringGeo = new THREE.RingGeometry(1.2, 1.7, 16);
    this.ringMat = new THREE.MeshBasicMaterial({
      color: 0xf5b041,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6
    });
    const runeRing = new THREE.Mesh(ringGeo, this.ringMat);
    runeRing.rotation.x = -Math.PI / 2;
    runeRing.position.y = 0.62;
    this.meshGroup.add(runeRing);
  }

  update(delta) {
    if (this.crystalMesh) {
      this.crystalMesh.rotation.y += delta * 1.5;
      this.crystalMesh.position.y = 2.0 + Math.sin(Date.now() * 0.003) * 0.2;
    }
  }

  contains(point) {
    const distSq = this.position.distanceToSquared(point);
    return distSq <= this.radius * this.radius;
  }

  activate() {
    if (this.isActivated) return false;
    this.isActivated = true;

    // Shift color to celestial cyan/emerald when activated
    this.crystalMat.color.setHex(0x00d2ff);
    this.crystalMat.emissive.setHex(0x00a8ff);
    this.crystalMat.emissiveIntensity = 1.2;
    this.ringMat.color.setHex(0x00d2ff);
    this.light.color.setHex(0x00d2ff);
    this.light.intensity = 3.0;

    return true;
  }
}
