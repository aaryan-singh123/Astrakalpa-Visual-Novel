const PuzzleType = {
  WIND_DIRECTION: 'WIND_DIRECTION',
  PLATFORM_SEQUENCE: 'PLATFORM_SEQUENCE',
  ENERGY_RING_NETWORK: 'ENERGY_RING_NETWORK'
};

/**
 * Base Puzzle Monolith: supports E key interaction, glowing runes, sound feedback,
 * and completion state propagation.
 */
class PuzzleObject {
  constructor(scene, options = {}) {
    this.scene = scene;
    this.type = options.type || PuzzleType.WIND_DIRECTION;
    this.position = options.position || new THREE.Vector3(0, 0, 0);
    this.name = options.name || 'Ancient Puzzle';
    this.radius = options.radius || 3.2; // interaction distance
    this.isSolved = false;

    this.meshGroup = new THREE.Group();
    this.meshGroup.position.copy(this.position);
    this.scene.add(this.meshGroup);

    this.setupVisuals();
  }

  setupVisuals() {
    // Pedestal
    const baseGeo = new THREE.CylinderGeometry(1.0, 1.4, 1.2, 8);
    const stoneMat = new THREE.MeshLambertMaterial({
      color: 0x2c3e50
    });
    const base = new THREE.Mesh(baseGeo, stoneMat);
    base.position.y = 0.6;
    this.meshGroup.add(base);

    // Interactive Elemental Core
    const coreGeo = new THREE.DodecahedronGeometry(0.55, 0);
    this.coreMat = new THREE.MeshLambertMaterial({
      color: 0xf5b041,
      emissive: 0x8a5d12,
      emissiveIntensity: 0.6
    });
    this.coreMesh = new THREE.Mesh(coreGeo, this.coreMat);
    this.coreMesh.position.y = 1.6;
    this.meshGroup.add(this.coreMesh);

    // Runes or symbols
    const torusGeo = new THREE.TorusGeometry(0.8, 0.08, 6, 16);
    this.torusMat = new THREE.MeshBasicMaterial({
      color: 0xf5b041,
      transparent: true,
      opacity: 0.8
    });
    this.torusMesh = new THREE.Mesh(torusGeo, this.torusMat);
    this.torusMesh.rotation.x = Math.PI / 2;
    this.torusMesh.position.y = 1.6;
    this.meshGroup.add(this.torusMesh);

    // Dynamic light
    this.light = new THREE.PointLight(0xf5b041, 1.2, 8);
    this.light.position.y = 1.6;
    this.meshGroup.add(this.light);
  }

  update(delta) {
    if (this.coreMesh) {
      this.coreMesh.rotation.y += delta * (this.isSolved ? 0.8 : 1.6);
      this.coreMesh.rotation.x += delta * 0.5;
    }
    if (this.torusMesh) {
      this.torusMesh.rotation.z += delta * 1.2;
    }
  }

  canInteract(playerPos) {
    return !this.isSolved && this.position.distanceTo(playerPos) <= this.radius;
  }

  interact() {
    if (this.isSolved) return false;
    this.isSolved = true;

    // Glowing solved visual transition
    this.coreMat.color.setHex(0x38ef7d);
    this.coreMat.emissive.setHex(0x1dd1a1);
    this.coreMat.emissiveIntensity = 1.5;
    this.torusMat.color.setHex(0x38ef7d);
    this.light.color.setHex(0x38ef7d);
    this.light.intensity = 2.5;

    return true;
  }
}

/**
 * PuzzleManager: Coordinates the 3 puzzles:
 * 1. Wind Redirection Mechanism (unlocks rising wind lift to higher tier)
 * 2. Ancient Platform Sequence (raises levitating sky bridges)
 * 3. Energy Network Node (powers up sanctuary portal gate)
 */
class PuzzleManager {
  constructor(game, scene) {
    this.game = game;
    this.scene = scene;
    this.puzzles = [];
    this.solvedCount = 0;
  }

  registerPuzzle(puzzle) {
    this.puzzles.push(puzzle);
  }

  update(delta, playerPos) {
    let nearestInteractable = null;

    for (const puzzle of this.puzzles) {
      puzzle.update(delta);
      if (puzzle.canInteract(playerPos)) {
        nearestInteractable = puzzle;
      }
    }

    return nearestInteractable;
  }

  solvePuzzle(puzzle) {
    if (puzzle.interact()) {
      this.solvedCount++;
      this.game.sounds?.playPuzzleInteract();
      this.game.ui.showAnnouncement(`Puzzle Solved: ${puzzle.name}!`);
      this.game.objectives.updateProgress('obj_solve_puzzles', 1);

      // Perform puzzle-specific world triggers
      if (puzzle.onSolved) {
        puzzle.onSolved();
      }
    }
  }
}
