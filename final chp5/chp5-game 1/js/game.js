/**
 * ASTROKALP: CHAPTER 5 — KAALDHAR'S ILLUSION MAZE
 * Master Game Controller, Scene Setup, Loop, State Machine & Input Orchestration
 */

class GameEngine {
  constructor() {
    this.state = 'PLAYING'; // Directly starts in the 3D maze!
    this.clock = new THREE.Clock();

    // Input state
    this.keys = {
      w: false, a: false, s: false, d: false,
      shift: false, space: false
    };

    this.initThree();
    this.initAtmosphere();
    this.initEntities();
    this.initInput();
    this.initMainMenu();

    // 25-Minute Skip Feature:
    this.SKIP_THRESHOLD_SECONDS = 1500; // Strictly 25 minutes in seconds (1500s)
    
    // Purge old test keys if present
    try { 
      localStorage.removeItem('chapter5_playtime'); 
      localStorage.removeItem('astrokalp_chapter5_playtime_v2'); 
    } catch (e) {}

    const savedPlaytime = parseFloat(localStorage.getItem('astrokalp_chapter5_playtime_v3'));
    this.playtime = (Number.isFinite(savedPlaytime) && savedPlaytime >= 0) ? savedPlaytime : 0;
    this.skipButtonUnlocked = false;
    this.initSkipFeature();
    this.initTutorialFlow();

    // Check URL parameters for starting realm (e.g. ?maze=C or ?realm=C)
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const startRealm = (urlParams.get('maze') || urlParams.get('realm') || '').toUpperCase();
      if (startRealm && ['A', 'B', 'C', 'D'].includes(startRealm)) {
        setTimeout(() => {
          this.loadRealm(startRealm);
        }, 120);
      }
    } catch (e) {}

    // Start render loop immediately
    requestAnimationFrame(this.render.bind(this));

    // Global error listener to prevent silent failures
    window.addEventListener('error', (e) => {
      console.error("Game Runtime Diagnostic:", e.message, e.filename, e.lineno);
    });
  }

  initThree() {
    this.container = document.getElementById('canvas-container');
    const width = window.innerWidth;
    const height = window.innerHeight;

    // CPU Detection: Detect available logical cores and device profile
    const cpuCores = navigator.hardwareConcurrency || 4;
    this.isLowCpu = cpuCores <= 4 || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

    // Load saved settings or default to CPU Eco mode for guaranteed 60 FPS
    const savedSettings = window.SaveSystem ? window.SaveSystem.loadSettings() : {};
    this.cpuMode = savedSettings.cpuMode || (this.isLowCpu ? 'eco' : 'balanced');

    // Scene - Constant uniform illumination across all realms
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0e1424);
    this.scene.fog = null;

    // Camera - Far plane reduced to 140m to prevent CPU vertex processing beyond active maze
    this.camera = new THREE.PerspectiveCamera(65, width / height, 0.1, 140);

    // Renderer - CPU Specific Optimizations (Zero GPU Dependency)
    this.renderer = new THREE.WebGLRenderer({
      canvas: document.getElementById('webgl-canvas'),
      antialias: false, // CPU optimization: No multisample anti-aliasing overhead on CPU rasterizer
      powerPreference: 'low-power', // Request CPU integrated graphics / low-power profile
      precision: 'mediump', // CPU optimization: 16-bit half-precision float math
      stencil: false,
      alpha: false, // No composite readback overhead
      depth: true
    });
    this.renderer.setSize(width, height);
    // 1.0x native rendering: completely eliminates Retina 4x pixel fillrate bottleneck on CPU
    this.targetPixelRatio = 1.0;
    this.renderer.setPixelRatio(1.0);
    this.renderer.shadowMap.enabled = false; // Zero shadow maps

    window.addEventListener('resize', this.onResize.bind(this));
  }

  applyCpuSettings(mode) {
    this.cpuMode = mode;
    this.targetPixelRatio = 1.0;
    this.renderer.setPixelRatio(1.0);
  }

  initAtmosphere() {
    // 1. Natural Hemisphere Light: warm ambient sky & stone ground
    const hemiLight = new THREE.HemisphereLight(0xe8f0ff, 0x5a4832, 0.65);
    hemiLight.position.set(0, 120, 0);
    this.scene.add(hemiLight);

    // 2. Ambient Fill Light: warm diffuse fill without blowing out textures
    const ambientLight = new THREE.AmbientLight(0xffeed8, 0.38);
    this.scene.add(ambientLight);

    // 3. Overhead Directional Sun/Astral Light: angled to cast rich 3D shadows and depth
    this.dirLight = new THREE.DirectionalLight(0xfff5e6, 0.55);
    this.dirLight.position.set(45, 110, 35);
    this.scene.add(this.dirLight);

    // Skydome with mountains and starry nebula
    const skyTex = window.TextureGenerator.createSkyDomeTexture();
    const skyGeo = new THREE.SphereGeometry(300, 24, 12);
    const skyMat = new THREE.MeshBasicMaterial({
      map: skyTex,
      side: THREE.BackSide
    });
    this.skydome = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(this.skydome);

    // Magical Floating Mote Particles (CPU optimized count)
    const pCount = 90;
    const pGeo = new THREE.BufferGeometry();
    const pPositions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 80;
      pPositions[i * 3 + 1] = Math.random() * 20;
      pPositions[i * 3 + 2] = -Math.random() * 280 + 20;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));

    const pMat = new THREE.PointsMaterial({
      color: 0x42e8d0, // Cyan-teal ethereal astral motes / fungal spores
      size: 0.32,
      transparent: true,
      opacity: 0.75
    });
    this.particles = new THREE.Points(pGeo, pMat);
    this.scene.add(this.particles);
  }

  initEntities() {
    // 3D Player Character (Aariv)
    this.player = new window.Player(this.scene);
    this.player.teleport(0, 0, 0); // Spawn point at center of Maze A

    // Third-person collision-aware camera
    this.cameraController = new window.ThirdPersonCamera(this.camera, this.renderer.domElement);

    // Stage Manager (loads the 4-Dimensional Mazes and 20 Mirror Portals)
    this.stageManager = new window.StageManager(this.scene, this.player, this.cameraController);
    window.StageManager = this.stageManager;
  }

  initInput() {
    window.addEventListener('keydown', (e) => {
      const key = e.key.toLowerCase();
      if (key === 'w' || key === 'arrowup') this.keys.w = true;
      if (key === 'a' || key === 'arrowleft') this.keys.a = true;
      if (key === 's' || key === 'arrowdown') this.keys.s = true;
      if (key === 'd' || key === 'arrowright') this.keys.d = true;
      if (e.shiftKey) this.keys.shift = true;

      if (e.code === 'Space') {
        if (this.state === 'PLAYING') {
          this.player.jump();
        }
      }

      if (key === 'e') {
        if (this.state === 'PLAYING') {
          window.InteractionManager.interact();
        }
      }

      if (key === 'escape') {
        if (this.state === 'PLAYING') {
          this.pauseGame();
        } else if (this.state === 'PAUSED') {
          this.resumeGame();
        }
      }

      if (key === 'r') {
        if (this.state === 'PLAYING') {
          this.restartCurrentStage();
        }
      }

      if (key === 'v') {
        if (this.state === 'PLAYING') {
          if (this.stageManager.isTruthVisionActive) {
            this.stageManager.deactivateTruthVision();
            window.UI.showToast('Truth Vision Deactivated', 'purple');
          } else {
            this.stageManager.activateTruthVision(18);
            window.UI.showToast('ASTRAL TRUTH VISION ACTIVATED', 'cyan');
          }
        }
      }

      // Realm warp shortcuts for quick navigation & exploration
      if (key === '1') {
        this.stageManager.warpThroughMirror('DEBUG_A', 'A', 0, 0, true, 'Warped to Maze A: Ancient Ruined Labyrinth');
      } else if (key === '2') {
        this.stageManager.warpThroughMirror('DEBUG_B', 'B', 220, 0, true, 'Warped to Maze B: Crimson Rune Labyrinth');
      } else if (key === '3') {
        this.stageManager.warpThroughMirror('DEBUG_C', 'C', 220, 220, true, 'Warped to Maze C: The Shifting Labyrinth');
      } else if (key === '4') {
        this.stageManager.warpThroughMirror('DEBUG_D', 'D', 0, 220, true, 'Warped to Maze D: Grand Golden Sanctum Colonnade');
      } else if (key === '9') {
        // Instant debug trigger for 30-minute skip button
        this.showSkipButton();
      }
    });

    window.addEventListener('click', (e) => {
      if (this.state === 'PLAYING' && window.InteractionManager && window.InteractionManager.currentFocus) {
        if (!e.target.closest('button, .modal, .modal-content, #menu-overlay')) {
          window.InteractionManager.interact();
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      const key = e.key.toLowerCase();
      if (key === 'w' || key === 'arrowup') this.keys.w = false;
      if (key === 'a' || key === 'arrowleft') this.keys.a = false;
      if (key === 's' || key === 'arrowdown') this.keys.s = false;
      if (key === 'd' || key === 'arrowright') this.keys.d = false;
      if (!e.shiftKey) this.keys.shift = false;
    });

    // Mobile controls setup
    const mUp = document.getElementById('m-btn-up');
    const mDown = document.getElementById('m-btn-down');
    const mLeft = document.getElementById('m-btn-left');
    const mRight = document.getElementById('m-btn-right');
    const mAction = document.getElementById('m-btn-action');
    const mJump = document.getElementById('m-btn-jump');

    const bindTouch = (el, onDown, onUp) => {
      if (!el) return;
      el.addEventListener('touchstart', (e) => { e.preventDefault(); onDown(); });
      el.addEventListener('touchend', (e) => { e.preventDefault(); onUp(); });
    };

    bindTouch(mUp, () => { this.keys.w = true; }, () => { this.keys.w = false; });
    bindTouch(mDown, () => { this.keys.s = true; }, () => { this.keys.s = false; });
    bindTouch(mLeft, () => { this.keys.a = true; }, () => { this.keys.a = false; });
    bindTouch(mRight, () => { this.keys.d = true; }, () => { this.keys.d = false; });
    if (mAction) {
      mAction.addEventListener('touchstart', (e) => {
        e.preventDefault();
        window.InteractionManager.interact();
      });
    }
    if (mJump) {
      mJump.addEventListener('touchstart', (e) => {
        e.preventDefault();
        this.player.jump();
      });
    }
  }

  initSkipFeature() {
    const skipBtn = document.getElementById('skip-game-btn');
    const skipContainer = document.getElementById('skip-btn-container');

    // Button is persistently visible in the top-right
    if (skipContainer) {
      skipContainer.style.display = 'block';
    }

    if (skipBtn) {
      const handleSkip = (e) => {
        if (e) {
          e.stopPropagation();
          e.preventDefault();
        }
        // CRITICAL: Strictly forbidden unless timer has reached 0 / unlocked
        if (!this.skipButtonUnlocked && this.playtime < this.SKIP_THRESHOLD_SECONDS) {
          const rem = Math.ceil(this.SKIP_THRESHOLD_SECONDS - this.playtime);
          const m = Math.floor(rem / 60);
          const s = rem % 60;
          const timeStr = `${m}:${s < 10 ? '0' : ''}${s}`;
          if (window.UI?.showToast) {
            window.UI.showToast(`SKIP LOCKED: Available in ${timeStr}`, 'gold');
          }
          return;
        }
        if (this._skipTriggered) return;
        this._skipTriggered = true;

        // Skip COMPLETE CHAPTER 5: Navigate to chapter completion
        if (typeof window.markGameSkipped === 'function') window.markGameSkipped('chp5-g1');
        window.location.href = 'complete.html';
      };

      skipBtn.addEventListener('click', handleSkip);
      skipBtn.addEventListener('pointerdown', handleSkip);
      skipBtn.addEventListener('touchend', handleSkip);
    }

    // Initial render of timer text and state
    this.updateSkipTimerDisplay();

    // Helper functions for inspection and debug verification
    window.getPlaytime = () => {
      const mins = (this.playtime / 60).toFixed(1);
      const remMins = Math.max(0, (this.SKIP_THRESHOLD_SECONDS - this.playtime) / 60).toFixed(1);
      console.log(`Current Playtime: ${mins} mins | Remaining until Skip Unlocked: ${remMins} mins`);
      return { elapsedSeconds: this.playtime, remainingSeconds: Math.max(0, this.SKIP_THRESHOLD_SECONDS - this.playtime) };
    };

    window.resetPlaytime = () => {
      this.playtime = 0;
      this.skipButtonUnlocked = false;
      try { 
        localStorage.removeItem('astrokalp_chapter5_playtime_v3'); 
        localStorage.removeItem('astrokalp_chapter5_playtime_v2'); 
      } catch (e) {}
      this.updateSkipTimerDisplay();
      console.log("Playtime reset to 0s. Skip button locked for 25 minutes.");
    };

    // Debug fast-forward to verify countdown expiry safely in tests
    window.setPlaytimeSeconds = (sec) => {
      this.playtime = Math.max(0, parseFloat(sec) || 0);
      try { localStorage.setItem('astrokalp_chapter5_playtime_v3', this.playtime.toFixed(1)); } catch (e) {}
      this.updateSkipTimerDisplay();
    };
  }

  updateSkipTimerDisplay() {
    const skipBtn = document.getElementById('skip-game-btn');
    const clockEl = document.getElementById('skip-timer-clock');
    const labelEl = document.querySelector('.skip-timer-label');
    const titleEl = document.querySelector('.skip-title');

    const remaining = Math.max(0, this.SKIP_THRESHOLD_SECONDS - this.playtime);
    const mins = Math.floor(remaining / 60);
    const secs = Math.floor(remaining % 60);
    const timeStr = `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;

    if (clockEl) {
      clockEl.innerText = timeStr;
    }

    if (remaining <= 0) {
      if (!this.skipButtonUnlocked) {
        this.skipButtonUnlocked = true;
        if (skipBtn) {
          skipBtn.disabled = false;
          skipBtn.classList.add('unlocked');
          skipBtn.title = 'Skip Chapter 5 (Unlocked!)';
        }
        if (labelEl) labelEl.innerText = 'STATUS:';
        if (clockEl) clockEl.innerText = 'READY ❯';
        if (window.UI?.showToast) {
          window.UI.showToast('⏭️ SKIP CHAPTER UNLOCKED!', 'gold');
        }
      }
    } else {
      this.skipButtonUnlocked = false;
      if (skipBtn) {
        skipBtn.disabled = true;
        skipBtn.classList.remove('unlocked');
        skipBtn.title = `Skip Chapter (Available in: ${timeStr})`;
      }
      if (labelEl) labelEl.innerText = 'Available in:';
    }
  }

  showSkipButton() {
    // Retained for backwards compatibility: immediately sets playtime to threshold
    this.playtime = this.SKIP_THRESHOLD_SECONDS;
    this.updateSkipTimerDisplay();
    if (document.pointerLockElement) {
      try { document.exitPointerLock(); } catch (e) {}
    }
  }

  initTutorialFlow() {
    // Show HOW TO PLAY screen on session start if first time in session
    const hasSeenSessionTutorial = sessionStorage.getItem('astrokalp_ch5_tutorial_seen');
    const modalHowToPlay = document.getElementById('modal-how-to-play');

    if (!hasSeenSessionTutorial && modalHowToPlay) {
      // Small tick delay to let Three.js canvas initialize smoothly
      setTimeout(() => {
        window.UI.openModal('modal-how-to-play');
        sessionStorage.setItem('astrokalp_ch5_tutorial_seen', 'true');
      }, 100);
    }

    const startBtn = document.getElementById('htp-start-game-btn');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        window.UI.closeModal('modal-how-to-play');
        sessionStorage.setItem('astrokalp_ch5_tutorial_seen', 'true');
        if (window.UI?.showToast) {
          window.UI.showToast('JOURNEY BEGUN: Traverse Maze A ➔ B ➔ C ➔ D', 'cyan');
        }
      });
    }

    const dismissBtn = document.getElementById('htp-dismiss-btn');
    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => {
        sessionStorage.setItem('astrokalp_ch5_tutorial_seen', 'true');
      });
    }
  }

  initMainMenu() {
    const newGameBtn = document.getElementById('menu-new-game');
    const continueBtn = document.getElementById('menu-continue');
    const howToPlayBtn = document.getElementById('menu-how-to-play');

    const hasSave = window.SaveSystem.hasSave();
    if (continueBtn) {
      continueBtn.disabled = !hasSave;
      continueBtn.addEventListener('click', () => this.continueGame());
    }

    if (newGameBtn) {
      newGameBtn.addEventListener('click', () => this.startNewGame());
    }

    if (howToPlayBtn) {
      howToPlayBtn.addEventListener('click', () => window.UI.openModal('modal-how-to-play'));
    }
  }

  startNewGame() {
    window.SoundEngine.init();
    window.SaveSystem.clearProgress();
    this.playtime = 0;
    this.skipButtonUnlocked = false;
    try { 
      localStorage.removeItem('astrokalp_chapter5_playtime_v3'); 
      localStorage.removeItem('astrokalp_chapter5_playtime_v2'); 
    } catch (e) {}
    this.updateSkipTimerDisplay();
    document.getElementById('main-menu-overlay').style.display = 'none';

    this.playIntroCinematic();
  }

  continueGame() {
    window.SoundEngine.init();
    const save = window.SaveSystem.loadProgress();
    const menuEl = document.getElementById('main-menu-overlay');
    if (menuEl) menuEl.style.display = 'none';

    // Apply saved realm progress
    const realm = save.currentRealm || 'A';
    if (save.visitedRealms) {
      this.stageManager.stageState.visitedRealms = Object.assign(this.stageManager.stageState.visitedRealms, save.visitedRealms);
    }

    this.loadRealm(realm);

    if (save.lastPosition) {
      this.player.teleport(save.lastPosition.x, save.lastPosition.y, save.lastPosition.z);
    }
  }

  loadRealm(realm) {
    this.stageManager.currentRealm = realm;
    this.stageManager.stageState.visitedRealms[realm] = true;
    if (typeof this.stageManager.updateRealmVisibility === 'function') {
      this.stageManager.updateRealmVisibility(realm);
    }

    // Teleport player to realm spawn point
    if (this.player) {
      const spawns = {
        'A': [0, 0, 0],
        'B': [220, 0, 20],
        'C': [220, 0.25, 200],
        'D': [0, 0.25, 200]
      };
      const sp = spawns[realm] || spawns['A'];
      this.player.teleport(sp[0], sp[1], sp[2]);
    }

    if (this.cameraController) {
      this.cameraController.theta = 0;
      this.cameraController.phi = 0.35;
      this.cameraController.distance = 4.8;
      this.cameraController.targetDistance = 4.8;
      this.cameraController.update(0.016, this.player.position, this.stageManager.getActiveColliders());
    }

    window.UI.updateRealmTracker(realm);
    this.state = 'PLAYING';
    window.UI.showToast(`Entered Maze ${realm}`, 'cyan');

    // Persist progress
    if (window.SaveSystem) {
      const spawns = { 'A': [0, 0, 0], 'B': [220, 0, 20], 'C': [220, 0.25, 200], 'D': [0, 0.25, 200] };
      const sp = spawns[realm] || spawns['A'];
      window.SaveSystem.saveProgress({
        currentRealm: realm,
        visitedRealms: this.stageManager.stageState.visitedRealms,
        lastPosition: { x: sp[0], y: sp[1], z: sp[2] }
      });
    }
  }

  playIntroCinematic() {
    this.state = 'INTRO_CINEMATIC';

    // Camera initial establishing shot high above Maze A
    this.camera.position.set(0, 18, 28);
    this.camera.lookAt(0, 2, 0);

    const targetPos = new THREE.Vector3(0, 3.2, 6);
    const lookTarget = new THREE.Vector3(0, 1.5, 0);

    let progress = 0;
    const cinematicInterval = setInterval(() => {
      progress += 0.02;
      this.camera.position.lerp(targetPos, 0.06);
      this.camera.lookAt(lookTarget);

      if (progress >= 1.0) {
        clearInterval(cinematicInterval);

        // Opening Dialogue Sequence
        window.UI.startDialogueSequence([
          {
            speaker: 'Aariv',
            text: 'Yeh jagah sach aur dhokhe ke beech ka farq mita rahi hai.'
          },
          {
            speaker: 'Mysterious Voice',
            text: 'Jo aankhon par bharosa karega, woh kabhi sach tak nahi pahunchega. Yahan koi bahar jane ka rasta nahi hai.'
          },
          {
            speaker: 'Aariv',
            text: 'Kaaldhar... tumhari maya chahe jitni bhi gehri ho, aaine hi mujhe tumhare srot tak le jayenge!'
          }
        ], () => {
          // Transition to gameplay - establish standard third-person follow view
          this.state = 'PLAYING';
          this.cameraController.theta = 0;
          this.cameraController.phi = 0.35;
          this.cameraController.distance = 4.8;
          this.cameraController.targetDistance = 4.8;
          this.cameraController.update(0.016, this.player.position, this.stageManager.getActiveColliders());
          window.UI.updateRealmTracker('A');
          window.UI.showToast('REALM A: THE OBSIDIAN LABYRINTH', 'cyan');
        });
      }
    }, 25);
  }

  pauseGame() {
    this.state = 'PAUSED';
    if (document.pointerLockElement) {
      try { document.exitPointerLock(); } catch (e) {}
    }
    window.UI.openModal('modal-pause');
  }

  resumeGame() {
    this.state = 'PLAYING';
    window.UI.closeModal('modal-pause');
  }

  restartCurrentStage() {
    const realm = this.stageManager.currentRealm || 'A';
    const spawns = {
      'A': [0, 0, 0],
      'B': [220, 0, 20],
      'C': [220, 0.25, 200],
      'D': [0, 0.25, 195]
    };
    const sp = spawns[realm] || spawns['A'];
    this.player.teleport(sp[0], sp[1], sp[2]);
    this.resumeGame();
    window.UI.showToast(`Reset to entrance of Maze ${realm}`, 'gold');
  }

  returnToMainMenu() {
    this.state = 'MAIN_MENU';
    if (document.pointerLockElement) {
      try { document.exitPointerLock(); } catch (e) {}
    }
    window.UI.closeModal('modal-pause');
    const menuEl = document.getElementById('main-menu-overlay');
    if (menuEl) menuEl.style.display = 'flex';
  }

  onResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  render() {
    requestAnimationFrame(this.render.bind(this));

    const delta = Math.min(this.clock.getDelta(), 0.1);
    const time = this.clock.getElapsedTime();

    // Floating particle motion
    if (this.particles) {
      this.particles.rotation.y = time * 0.03;
    }

    if (this.state === 'MAIN_MENU') {
      // Gentle cinematic camera orbit around entrance
      const angle = time * 0.12;
      this.camera.position.x = Math.sin(angle) * 22;
      this.camera.position.z = 25 + Math.cos(angle) * 14;
      this.camera.position.y = 8 + Math.sin(time * 0.3) * 1.5;
      this.camera.lookAt(0, 2.5, 0);

      this.renderer.render(this.scene, this.camera);
      return;
    }

    if (this.state === 'PLAYING') {
      // Read directional input
      const inputDir = new THREE.Vector3();
      if (this.keys.w) inputDir.z += 1;
      if (this.keys.s) inputDir.z -= 1;
      if (this.keys.a) inputDir.x -= 1;
      if (this.keys.d) inputDir.x += 1;
      if (inputDir.lengthSq() > 0) inputDir.normalize();

      this.player.isSprinting = this.keys.shift;

      const activeColliders = this.stageManager.getActiveColliders();

      // Update Player with collisions
      this.player.update(delta, inputDir, this.cameraController.theta, activeColliders);

      // Update Camera follow & wall collision avoidance
      this.cameraController.update(delta, this.player.position, activeColliders);

      // Update Interaction queries
      const cameraForward = new THREE.Vector3();
      this.camera.getWorldDirection(cameraForward);
      window.InteractionManager.update(this.player.position, cameraForward);

      // Update Stage logic (animations)
      this.stageManager.update(delta, time);

      // Update Mini-Map
      window.UI.updateMiniMap(this.player.position, this.stageManager.currentRealm, this.player.facingAngle);

      // Accumulate 25-min playtime strictly while playing
      const dt = Math.min(delta, 0.5);
      this.playtime += dt;
      this._playtimeSaveTimer = (this._playtimeSaveTimer || 0) + dt;
      if (this._playtimeSaveTimer >= 1.0) {
        this._playtimeSaveTimer = 0;
        this.updateSkipTimerDisplay();
        try {
          localStorage.setItem('astrokalp_chapter5_playtime_v3', this.playtime.toFixed(1));
        } catch (e) {}
      }
    }

    // Adaptive CPU Performance Guard: monitors FPS to prevent CPU thermal throttling or lag
    this._fpsFrames = (this._fpsFrames || 0) + 1;
    this._fpsTimer = (this._fpsTimer || 0) + delta;
    if (this._fpsTimer >= 1.5) {
      const avgFps = this._fpsFrames / this._fpsTimer;
      this._fpsFrames = 0;
      this._fpsTimer = 0;

      // If CPU struggles (< 40 FPS), automatically lower pixelRatio to maintain 60 FPS fluidity
      if (avgFps < 40 && this.targetPixelRatio > 0.85) {
        this.targetPixelRatio = 0.85;
        this.renderer.setPixelRatio(this.targetPixelRatio);
      }
    }

    this.renderer.render(this.scene, this.camera);
  }
}

window.GameEngine = GameEngine;

function bootGame() {
  if (!window.Game) {
    window.Game = new GameEngine();
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootGame);
} else {
  bootGame();
}
