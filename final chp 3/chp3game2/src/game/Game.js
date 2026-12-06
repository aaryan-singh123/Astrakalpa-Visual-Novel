/**
 * Game: Master orchestrator integrating Three.js rendering pipeline,
 * player physics, level geometry, quest progression, audio, and user interfaces.
 */
class Game {
  constructor() {
    this.container = document.getElementById('canvas-container');
    this.clock = new THREE.Clock();
    this.isPaused = false;
    this.hasStarted = false;

    // Collectibles & stats
    this.collectedShards = 0;
    this.totalShards = 5;
    this.ringsTraversed = 0;

    // Three-life system
    this.maxLives = 3;
    this.lives = 3;
    this.isGameOver = false;
    this.isDead = false;

    // Checkpoint
    this.activeCheckpointPos = new THREE.Vector3(0, 1.5, 0); // start island spawn

    // 1. Initialize Audio & UI
    this.sounds = new SoundEffects();
    this.ui = new UIManager(this);

    // 2. Setup Three.js Scene, Camera, Renderer
    this.setupGraphics();

    // 3. Setup Systems
    this.cameraController = new CameraController(this.camera, this.renderer.domElement);
    this.puzzles = new PuzzleManager(this, this.scene);
    this.world = new WorldBuilder(this, this.scene);
    this.effects = new ParticleEffects(this.scene);
    this.player = new PlayerController(this.scene, this.cameraController, this.sounds);
    this.objectives = new ObjectiveManager(this);
    this.progression = new ProgressionManager(this);

    // 4. Build Environment & Progression
    this.world.buildWorld();
    this.progression.setupProgression(
      this.world.progressionPlatforms,
      this.world.sanctuaryPortalCore,
      this.world.sanctuaryPosition
    );
    this.player.respawnAt(this.activeCheckpointPos);

    // 5. Global Event Listeners
    this.setupEvents();

    // Check for previous save
    const save = SaveManager.getSaveData();
    this.ui.showMainMenu(!!save);

    // Start Render Loop
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  setupGraphics() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c1427); // Deep celestial twilight
    this.scene.fog = new THREE.FogExp2(0x0c1427, 0.0035);

    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(60, aspect, 0.1, 1000);
    this.camera.position.set(0, 10, 15);

    // CPU-Optimized WebGL Renderer Configuration
    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      powerPreference: 'default',
      precision: 'mediump',
      stencil: false,
      depth: true,
      alpha: false
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(1.0); // Clamped to 1.0 DPR for smooth CPU execution
    this.renderer.shadowMap.enabled = false; // Disable heavy multi-pass shadow rendering for CPU smoothness
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    this.container.appendChild(this.renderer.domElement);

    // Celestial Lighting Setup
    // Warm golden sunset sun (no shadow map pass for CPU performance)
    const dirLight = new THREE.DirectionalLight(0xffecd2, 1.8);
    dirLight.position.set(60, 100, 40);
    dirLight.castShadow = false;
    this.scene.add(dirLight);

    // Cool celestial ambient sky & ground light
    const hemiLight = new THREE.HemisphereLight(0x74b9ff, 0x2d3436, 0.85);
    this.scene.add(hemiLight);

    this.currentResolutionMode = 'native';

    // Window Resize Handling
    window.addEventListener('resize', () => {
      this.applyResolution(this.currentResolutionMode);
    });
  }

  applyResolution(mode = 'native') {
    this.currentResolutionMode = mode;
    const width = window.innerWidth;
    const height = window.innerHeight;
    let dpr = 1.0;

    if (mode === '720') {
      const scale = Math.min(1.0, 1280 / width);
      dpr = Math.max(0.65, scale);
    } else if (mode === 'adaptive') {
      dpr = 0.85;
    } else {
      dpr = 1.0;
    }

    if (this.renderer) {
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(width, height);
    }
    if (this.camera) {
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
    }
  }

  setupEvents() {
    window.addEventListener('player-died', (e) => {
      this.handlePlayerDeath(e.detail?.reason);
    });

    window.addEventListener('player-request-respawn', () => {
      if (!this.isGameOver) {
        this.respawnPlayer('Voluntary Checkpoint Recall');
      }
    });

    window.addEventListener('toggle-pause-menu', () => {
      if (this.hasStarted && !this.isGameOver) {
        this.togglePause(!this.isPaused);
      }
    });

    window.addEventListener('wind-current-entered', () => {
      this.ui.showAnnouncement('Entering Mystic Wind Stream!', 1500);
      this.objectives.completeObjective('obj_first_current');
    });

    window.addEventListener('launch-pad-activated', (e) => {
      const pad = e.detail;
      const targetPlatform = pad?.platformId || 1;
      this.ui.showAnnouncement(`Celestial Launch Pad Attuned! [Hold SPACE to Glide toward Route ${targetPlatform}]`, 2200);
    });
  }

  startNewJourney() {
    SaveManager.clearSave();
    this.hasStarted = true;
    this.isPaused = false;
    this.isGameOver = false;
    this.isDead = false;
    this.lives = this.maxLives;
    this.collectedShards = 0;
    this.ringsTraversed = 0;
    this.activeCheckpointPos.set(0, 1.5, 0);

    this.sounds.init();
    this.player.respawnAt(this.activeCheckpointPos);
    this.cameraController.resetOrientation(this.player.mesh.position, Math.PI);
    this.cameraController.alignWithDirection(new THREE.Vector3(0.152, 0, 0.988), true);
    this.progression.reset();
    this.objectives.resetProgress();
    this.ui.updateCollectibles(this.collectedShards, this.totalShards);
    this.ui.updatePlayerHUD(this.player.health, this.player.maxHealth, this.player.energy, this.player.maxEnergy, this.player.state, this.lives);
    this.ui.stopStageTimer();
    this.ui.startStageTimer('chapter_3');
    this.ui.showAnnouncement('Awaken, Glider of Vayu Astra!', 3000);
  }

  continueJourney() {
    const save = SaveManager.getSaveData();
    if (!save) {
      this.startNewJourney();
      return;
    }

    this.hasStarted = true;
    this.isPaused = false;
    this.isGameOver = false;
    this.isDead = false;
    this.lives = this.maxLives; // restore full lives on continue
    this.sounds.init();
    this.progression.reset();

    if (save.checkpointPos && Number.isFinite(save.checkpointPos.x)) {
      this.activeCheckpointPos.set(save.checkpointPos.x, save.checkpointPos.y, save.checkpointPos.z);
    } else {
      this.activeCheckpointPos.set(0, 1.5, 0);
    }

    this.player.respawnAt(this.activeCheckpointPos);
    this.alignCameraWithActiveCheckpoint();

    this.collectedShards = save.collectedShards || 0;
    this.ringsTraversed = save.ringsTraversed || 0;

    this.objectives.loadProgress(save.currentObjectiveIndex, save.completedObjectives);
    this.ui.updateCollectibles(this.collectedShards, this.totalShards);
    this.ui.updatePlayerHUD(this.player.health, this.player.maxHealth, this.player.energy, this.player.maxEnergy, this.player.state, this.lives);
    
    this.ui.stopStageTimer();
    if (!this.progression.isGameWon) {
      this.ui.startStageTimer('chapter_3');
    }

    this.ui.showAnnouncement('Welcome back to the Celestial Realm!', 2500);
  }

  togglePause(paused) {
    if (this.isGameOver) return;
    this.isPaused = paused;
    if (this.isPaused) {
      this.ui.pauseStageTimer();
      this.ui.showPauseMenu();
      if (document.exitPointerLock) document.exitPointerLock();
    } else {
      this.ui.resumeStageTimer();
      this.ui.hidePauseMenu();
      this.renderer.domElement.requestPointerLock?.();
    }
  }

  handlePlayerDeath(reason = 'Fell into the boundless abyss') {
    if (this.isGameOver || this.isDead) return;
    this.isDead = true;

    // Deduct exactly one life
    this.lives = Math.max(0, this.lives - 1);
    this.ui.updatePlayerHUD(0, this.player.maxHealth, this.player.energy, this.player.maxEnergy, 'Dead', this.lives);

    if (document.exitPointerLock) {
      document.exitPointerLock();
    }

    if (this.lives <= 0) {
      // Game Over: all 3 lives lost
      this.isGameOver = true;
      this.ui.stopStageTimer();
      this.ui.hideDeathScreen();
      this.ui.showGameOverScreen();
      this.sounds?.playDamage();
    } else {
      // Lives remain: show death screen with remaining lives
      this.ui.pauseStageTimer();
      this.ui.showDeathScreen(reason, this.lives);
    }
  }

  respawnPlayer(reason = '') {
    if (this.isGameOver) return;
    this.isDead = false;
    this.ui.resumeStageTimer();
    this.ui.hideDeathScreen();
    this.player.respawnAt(this.activeCheckpointPos);
    this.alignCameraWithActiveCheckpoint();
    if (reason) {
      this.ui.showAnnouncement(reason, 2000);
    } else {
      this.ui.showAnnouncement(`Respawned at Shrine (${this.lives} ${this.lives === 1 ? 'life' : 'lives'} remaining)`, 2000);
    }
    this.ui.updatePlayerHUD(this.player.health, this.player.maxHealth, this.player.energy, this.player.maxEnergy, this.player.state, this.lives);
  }

  alignCameraWithActiveCheckpoint() {
    let dir = new THREE.Vector3(0.152, 0, 0.988);
    // If at Platform 3 Shrine Terrace checkpoint
    if (this.activeCheckpointPos.z > 230 && this.activeCheckpointPos.z < 280) {
      dir = new THREE.Vector3(0.732, 0, 0.681);
    } else if (this.activeCheckpointPos.z >= 280) {
      // If at Platform 4 Puzzle Terrace checkpoint
      dir = new THREE.Vector3(-0.174, 0, 0.985);
    }
    this.cameraController.resetOrientation(this.player.mesh.position);
    this.cameraController.alignWithDirection(dir, true);
  }

  saveProgress() {
    SaveManager.saveGame({
      checkpointPos: this.activeCheckpointPos,
      collectedShards: this.collectedShards,
      ringsTraversed: this.ringsTraversed,
      currentObjectiveIndex: this.objectives.currentIndex,
      completedObjectives: this.objectives.objectives.filter(o => o.state === 'COMPLETED').map(o => o.id),
      chapter3Completed: this.progression?.isGameWon || false,
      nextChapter: 'chapter_4'
    });
  }

  triggerVictory() {
    if (this.progression) {
      this.progression.triggerVictory();
    }
  }

  animate() {
    requestAnimationFrame(this.animate);

    const delta = Math.min(this.clock.getDelta(), 0.1); // clamp delta against hitching

    if (!this.hasStarted || this.isPaused || this.isGameOver || this.progression?.isGameWon) {
      this.renderer.render(this.scene, this.camera);
      return;
    }

    // Update active stage skip countdown timer
    this.ui.updateStageTimer();

    const prevPlayerPos = this.player.mesh.position.clone();

    // 1. Update Player Physics & Flight
    this.player.update(delta, this.world.colliders, this.world.windCurrents, this.world.hazards, this.world.launchPads);

    const currentPlayerPos = this.player.mesh.position.clone();

    // 2. Update Third-Person Camera
    const horizontalSpeed = Math.sqrt(this.player.velocity.x * this.player.velocity.x + this.player.velocity.z * this.player.velocity.z);
    this.cameraController.update(
      delta,
      currentPlayerPos,
      this.player.state === 'Gliding' || this.player.state === 'Wind Boosted',
      horizontalSpeed / this.player.glideMaxSpeed,
      this.player.velocity
    );

    // 3. Update World Elements, Rings, Hazards, Checkpoints
    this.world.update(delta);
    this.effects.update(delta);

    // 4. Five-Platform & 15-Ring Progression Checking
    this.progression.update(delta, prevPlayerPos, currentPlayerPos);

    // 5. Checkpoint Activation & Updating
    for (const cp of this.world.checkpoints) {
      if (cp.contains(currentPlayerPos)) {
        if (!cp.isActivated) {
          cp.activate();
          this.activeCheckpointPos.copy(cp.respawnPosition);
          this.sounds?.playCheckpoint();
          this.ui.showAnnouncement(`Celestial Checkpoint Attuned: ${cp.name}!`);
          this.ui.showCheckpointToast(cp.name);
          if (cp.name.includes('Shrine')) {
            this.objectives.completeObjective('obj_checkpoint_shrine');
          }
          this.saveProgress();
        } else if (this.activeCheckpointPos.distanceTo(cp.respawnPosition) > 1.0) {
          this.activeCheckpointPos.copy(cp.respawnPosition);
        }
        break;
      }
    }

    // 6. Collectible Shards
    for (const c of this.world.collectibles) {
      if (!c.isCollected && c.position.distanceTo(currentPlayerPos) <= c.radius) {
        c.isCollected = true;
        c.mesh.visible = false;
        this.collectedShards++;
        this.sounds.playRingPass();
        this.ui.updateCollectibles(this.collectedShards, this.totalShards);
        this.ui.showAnnouncement(`Wind Shard Discovered! (${this.collectedShards}/${this.totalShards})`);
        break;
      }
    }

    // 7. Environmental Puzzle Interactivity & Prompts
    const interactablePuzzle = this.puzzles.update(delta, currentPlayerPos);
    if (interactablePuzzle) {
      this.ui.showInteractPrompt(`Press E to activate ${interactablePuzzle.name}`);
      if (this.player.keys.interact) {
        this.puzzles.solvePuzzle(interactablePuzzle);
        this.player.keys.interact = false;
      }
    } else {
      this.ui.hideInteractPrompt();
    }

    // 8. Storm Zone Progress Detection
    if (currentPlayerPos.z > 270 && this.objectives.getCurrentObjective()?.id === 'obj_storm_zone') {
      this.objectives.completeObjective('obj_storm_zone');
    }

    // 9. Sanctuary Proximity & Beacon
    const distToSanctuary = this.world.sanctuaryPosition ? currentPlayerPos.distanceTo(this.world.sanctuaryPosition) : 0;
    this.ui.updateSanctuaryDistance(distToSanctuary);

    // Update Celestial Radar with player position, heading, and sanctuary position
    if (this.world.sanctuaryPosition) {
      this.ui.updateRadar(currentPlayerPos, this.player.mesh.rotation.y, this.world.sanctuaryPosition);
    }

    if (distToSanctuary < 6.5 && this.progression.finalPortalActive) {
      this.progression.triggerVictory();
    }

    // 10. Update Player HUD
    this.ui.updatePlayerHUD(
      this.player.health,
      this.player.maxHealth,
      this.player.energy,
      this.player.maxEnergy,
      this.player.state,
      this.lives
    );

    // 11. Render Scene
    this.renderer.render(this.scene, this.camera);
  }
}
