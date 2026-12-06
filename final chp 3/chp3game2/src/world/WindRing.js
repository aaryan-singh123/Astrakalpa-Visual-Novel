/**
 * WindRing: Celestial aerial rings positioned across island chasms.
 * Validates traversal direction and crossing through the open portal aperture.
 */
class WindRing {
  constructor(scene, options = {}) {
    this.scene = scene;
    this.position = options.position || new THREE.Vector3(0, 0, 0);
    this.radius = options.radius || 4.2;
    this.rotation = options.rotation || new THREE.Euler(0, 0, 0);
    this.sequenceIndex = options.sequenceIndex || 0;
    this.isTriggered = false;

    this.meshGroup = new THREE.Group();
    this.meshGroup.position.copy(this.position);
    this.meshGroup.rotation.copy(this.rotation);
    this.scene.add(this.meshGroup);

    // Normal vector pointing along ring forward facing
    this.normal = new THREE.Vector3(0, 0, 1).applyEuler(this.rotation).normalize();

    this.setupVisuals();
  }

  setupVisuals() {
    // Outer golden stone ring
    const torusGeo = new THREE.TorusGeometry(this.radius, 0.45, 12, 32);
    const ringMat = new THREE.MeshLambertMaterial({
      color: 0xf5b041,
      emissive: 0x8a5d12,
      emissiveIntensity: 0.6
    });
    this.ringMesh = new THREE.Mesh(torusGeo, ringMat);
    this.meshGroup.add(this.ringMesh);

    // Inner glowing wind portal ring
    const innerGeo = new THREE.TorusGeometry(this.radius * 0.9, 0.12, 8, 28);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x00d2ff,
      transparent: true,
      opacity: 0.8
    });
    this.innerMesh = new THREE.Mesh(innerGeo, innerMat);
    this.meshGroup.add(this.innerMesh);

    // Subtle beacon light (only active on current target ring for CPU optimization)
    this.light = new THREE.PointLight(0x00d2ff, 1.8, this.radius * 2.5);
    this.light.visible = (this.sequenceIndex === 0);
    this.meshGroup.add(this.light);
  }

  update(delta) {
    if (!this.isTriggered) {
      this.innerMesh.rotation.z += delta * 1.5;
    }
  }

  setTargetHighlight(isTarget) {
    if (this.isTriggered) return;
    this.light.visible = isTarget;
    if (isTarget) {
      this.ringMesh.material.color.setHex(0xf5b041);
      this.ringMesh.material.emissive.setHex(0xd68910);
      this.ringMesh.material.emissiveIntensity = 0.9;
      this.innerMesh.material.color.setHex(0x00d2ff);
      this.light.color.setHex(0x00d2ff);
      this.light.intensity = 2.4;
    } else {
      this.ringMesh.material.color.setHex(0xb7950b);
      this.ringMesh.material.emissive.setHex(0x7d6608);
      this.ringMesh.material.emissiveIntensity = 0.3;
      this.innerMesh.material.color.setHex(0x5dade2);
      this.light.color.setHex(0x5dade2);
      this.light.intensity = 0.8;
    }
  }

  setEmeraldState() {
    this.isTriggered = true;
    this.ringMesh.material.color.setHex(0x38ef7d);
    this.ringMesh.material.emissive.setHex(0x1dd1a1);
    this.ringMesh.material.emissiveIntensity = 1.2;
    this.innerMesh.material.color.setHex(0x38ef7d);
    this.light.visible = false;
  }

  checkTraversal(prevPos, currentPos) {
    if (this.isTriggered) return false;

    // Plane intersection test: did player segment pass from front to back of ring plane?
    const p1 = prevPos.clone().sub(this.position);
    const p2 = currentPos.clone().sub(this.position);

    const dot1 = p1.dot(this.normal);
    const dot2 = p2.dot(this.normal);

    let passed = false;

    // If points are on opposite sides of the plane
    if (dot1 * dot2 <= 0) {
      const denom = (dot1 - dot2);
      const t = Math.abs(denom) > 0.0001 ? dot1 / denom : 0.5;
      const intersection = p1.clone().lerp(p2, t);

      // Verify intersection is inside inner ring aperture
      if (intersection.length() <= this.radius * 1.05) {
        passed = true;
      }
    } else {
      // Proximity check in case of fast delta or near-parallel flight
      const distToCenter = currentPos.distanceTo(this.position);
      if (distToCenter <= this.radius * 0.85 && Math.abs(dot2) < 2.5) {
        passed = true;
      }
    }

    if (passed) {
      this.trigger();
      return true;
    }
    return false;
  }

  trigger() {
    this.setEmeraldState();
  }

  reset() {
    this.isTriggered = false;
    this.ringMesh.material.color.setHex(0xf5b041);
    this.ringMesh.material.emissive.setHex(0x8a5d12);
    this.ringMesh.material.emissiveIntensity = 0.6;
    this.innerMesh.material.color.setHex(0x00d2ff);
    this.light.color.setHex(0x00d2ff);
    this.light.intensity = 1.2;
  }
}
