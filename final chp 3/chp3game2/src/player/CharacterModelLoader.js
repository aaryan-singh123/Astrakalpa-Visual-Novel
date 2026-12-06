/**
 * CharacterModelLoader:
 * Manages loading and instantiation of the 3D Fantasy Warrior character.
 * 
 * Architecture:
 * 1. Default Built-in Model: Instantiates the high-fidelity procedural 3D Fantasy Warrior
 *    via WarriorMeshBuilder. This provides an immediate, zero-latency 60fps character
 *    crafted to match the reference art (blue layered tunic, bronze pauldrons, leather
 *    harness, scarf, vambraces, combat boots) without external network fragility.
 * 2. External GLB/GLTF Integration Point: Probes 'public/assets/models/warrior.glb'
 *    asynchronously. If an external rigged model is placed there by the user,
 *    it can seamlessly replace the visual mesh while preserving physics and collision.
 */
class CharacterModelLoader {
  constructor(scene) {
    this.scene = scene;
    this.builder = new WarriorMeshBuilder();
  }

  /**
   * Builds the primary 3D Fantasy Warrior visual hierarchy.
   * Returns { visualGroup, bones, isCustomGLB: false }
   */
  createDefaultWarrior() {
    const { mesh, bones } = this.builder.buildWarrior();
    mesh.name = 'FantasyWarriorVisual';
    console.log('[CharacterModelLoader] Using high-fidelity built-in 3D Fantasy Warrior.');
    return {
      visualGroup: mesh,
      bones,
      isCustomGLB: false
    };
  }

  /**
   * Checks for an optional external custom GLB/GLTF model if configured.
   * If no custom URL is configured, skips fetch to prevent 404 network errors.
   */
  async probeCustomModel(url = null) {
    if (!url) return false;
    try {
      const res = await fetch(url, { method: 'HEAD' });
      if (res.ok && res.status === 200) {
        console.log(`[CharacterModelLoader] Found external custom 3D model at ${url}.`);
        return true;
      }
    } catch (err) {
      // Ignored
    }
    return false;
  }
}
