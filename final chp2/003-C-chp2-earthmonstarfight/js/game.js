/**
 * js/game.js
 * Master Game Controller & State Machine for "Awakening of the Stone Soldiers"
 * Coordinates the 3D renderer, camera, environment, player, enemies, combat, collectibles, UI, and audio.
 */

import { AudioManager } from './audio.js';
import { UIManager } from './ui.js';
import { Environment } from './environment.js';
import { Player } from './player.js';
import { CombatSystem } from './combat.js';
import { EnemyManager } from './enemies.js';
import { CollectiblesManager } from './collectibles.js';

const THREE = window.THREE;

export class Game {
  constructor() {
    this.canvas = document.getElementById('canvas-3d');
    this.container = document.getElementById('game-container');

    // States: 'MENU', 'PLAYING', 'PAUSED', 'RESPAWNING', 'GAME_OVER', 'VICTORY'
    this.state = 'MENU';

    // Three.js Core
    this.scene = null;
    this.camera = null;
    this.renderer = null;

    // Subsystems
    this.audio = new AudioManager();
    this.ui = new UIManager();
    this.env = null;
    this.player = null;
    this.combat = null;
    this.enemies = null;
    this.collectibles = null;

    // Time Tracking
    this.clock = new THREE.Clock();
    this.gameStartTime = 0;
    this.elapsedBattleTime = 0;

    // Input States
    this.input = {
      forward: false,
      backward: false,
      left: false,
      right: false,
      sprint: false
    };

    // 15-Minute Skip Game Feature
    this.SKIP_THRESHOLD_SECONDS = 15 * 60; // 900 seconds
    this.playtime = 0;
    this.skipButtonUnlocked = false;

    // Pointer Lock & Interaction Flags
    this.isPointerLocked = false;
    this.justAcquiredPointerLock = false;

    // Central victory flag
    this.isVictoryTriggered = false;

    this.initThree();
    this.initSubsystems();
    this.bindEvents();
    this.setupUIHandlers();

    // Start Main Loop
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  initThree() {
    // 1. Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0e14);

    // 2. Camera
    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(50, aspect, 0.1, 300);
    this.camera.position.set(0, 12, 28);
    this.camera.lookAt(0, 2, 0);

    // 3. WebGL Renderer (CPU-Optimized for seamless rendering on any device)
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: false,
      powerPreference: 'default',
      precision: 'mediump',
      failIfMajorPerformanceCaveat: false
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }

  initSubsystems() {
    // Environment (ruins, pillars, atmosphere, ancient stone table)
    this.env = new Environment(this.scene);

    // Player (Aariv)
    this.player = new Player(this.scene, this.camera, this.audio, this.ui);

    // Combat System (Projectiles, Water Waves, AOE Bursts, Particles)
    this.combat = new CombatSystem(this.scene, this.camera, this.audio, this.ui);

    // Collectibles (4 Special Stones)
    this.collectibles = new CollectiblesManager(this.scene, this.audio, this.ui, this.env);
    this.collectibles.onMissedCallback = () => {
      if (this.state === 'PLAYING') {
        this.restartGame();
      }
    };

    // Enemies (50 Stone Soldiers)
    this.enemies = new EnemyManager(this.scene, this.combat, this.collectibles, this.ui);
  }

  // --- INPUT HANDLING ---

  bindEvents() {
    // Window Resize
    window.addEventListener('resize', () => {
      if (!this.camera || !this.renderer) return;
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Pointer Lock Change / Error Listeners
    document.addEventListener('pointerlockchange', () => {
      this.isPointerLocked = (document.pointerLockElement === this.canvas);
      if (this.isPointerLocked) {
        this.ui.setPointerLockHint(false);
      } else {
        if (this.state === 'PLAYING') {
          this.ui.setPointerLockHint(true);
        }
      }
    });

    document.addEventListener('pointerlockerror', (e) => {
      this.isPointerLocked = false;
      if (this.state === 'PLAYING') {
        this.ui.setPointerLockHint(true);
      }
    });

    // Click canvas to request Pointer Lock
    this.canvas.addEventListener('click', () => {
      if (this.state === 'PLAYING' && document.pointerLockElement !== this.canvas) {
        try {
          this.canvas.requestPointerLock();
          this.justAcquiredPointerLock = true;
          setTimeout(() => { this.justAcquiredPointerLock = false; }, 180);
        } catch (err) {}
      }
    });

    // Window Blur: Clear stuck keys when user switches tabs or windows
    window.addEventListener('blur', () => {
      this.input.forward = false;
      this.input.backward = false;
      this.input.left = false;
      this.input.right = false;
      this.input.sprint = false;
      if (this.player) this.player.isMouseDragging = false;
    });

    // Keyboard Down
    window.addEventListener('keydown', (e) => {
      // Pause Toggle (ESC or P)
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        if (this.state === 'PLAYING') {
          if (document.pointerLockElement) {
            document.exitPointerLock();
          }
          this.pauseGame();
        } else if (this.state === 'PAUSED') {
          this.resumeGame();
        }
        return;
      }

      if (this.state !== 'PLAYING') return;

      // Prevent page scrolling on navigation & action keys during active gameplay
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }

      const code = e.code;
      if (code === 'KeyW' || code === 'ArrowUp') this.input.forward = true;
      if (code === 'KeyS' || code === 'ArrowDown') this.input.backward = true;
      if (code === 'KeyA' || code === 'ArrowLeft') this.input.left = true;
      if (code === 'KeyD' || code === 'ArrowRight') this.input.right = true;
      if (code === 'ShiftLeft' || code === 'ShiftRight') this.input.sprint = true;

      // State protection: do not allow actions if player is dead or game is not playing
      if (this.player.isDead) return;

      // Dodge / Dash (Space) - Fast combat burst in movement direction or camera forward
      if (code === 'Space') {
        const fwdVector = this.player.getCameraForwardXZ();
        const rightVector = this.player.getCameraRightXZ();
        const fwdInput = (this.input.forward ? 1 : 0) - (this.input.backward ? 1 : 0);
        const rightInput = (this.input.right ? 1 : 0) - (this.input.left ? 1 : 0);

        if (fwdInput !== 0 || rightInput !== 0) {
          const dashDir = new THREE.Vector3()
            .addScaledVector(fwdVector, fwdInput)
            .addScaledVector(rightVector, rightInput)
            .normalize();
          this.player.performDash(dashDir);
        } else {
          this.player.performDash(this.player.getCameraForwardXZ());
        }
      }

      // Collect Stone (F)
      if (code === 'KeyF') {
        this.collectibles.tryCollectStone(this.player);
      }

      // Water Spells: Q, E
      if (code === 'KeyQ') {
        this.combat.castWaterProjectile(this.player);
      }
      if (code === 'KeyE') {
        this.combat.castWaterWave(this.player);
      }
    });

    // Keyboard Up
    window.addEventListener('keyup', (e) => {
      const code = e.code;
      if (code === 'KeyW' || code === 'ArrowUp') this.input.forward = false;
      if (code === 'KeyS' || code === 'ArrowDown') this.input.backward = false;
      if (code === 'KeyA' || code === 'ArrowLeft') this.input.left = false;
      if (code === 'KeyD' || code === 'ArrowRight') this.input.right = false;
      if (code === 'ShiftLeft' || code === 'ShiftRight') this.input.sprint = false;
    });

    // Mouse Clicks for Sword Attacks
    window.addEventListener('mousedown', (e) => {
      if (this.state !== 'PLAYING' || this.player.isDead) return;

      // Ignore click if user clicked on any interactive UI buttons, cards, modals
      if (e.target && e.target.closest && e.target.closest('button, .ancient-modal, .ability-card, #compact-control-bar, .hud-top')) {
        return;
      }

      // Ignore the initial click that only acquires pointer lock
      if (this.justAcquiredPointerLock) {
        return;
      }

      // If pointer is not locked, clicking in canvas requests pointer lock first
      if (document.pointerLockElement !== this.canvas) {
        try {
          this.canvas.requestPointerLock();
          this.justAcquiredPointerLock = true;
          setTimeout(() => { this.justAcquiredPointerLock = false; }, 180);
        } catch (err) {}
        return;
      }

      // Left Click -> Light Combo Slash
      if (e.button === 0) {
        const didAttack = this.player.performSwordAttack();
        if (didAttack) {
          this.combat.executeSwordAttack(this.player, this.enemies.activeEnemies);
        }
      }
      // Right Click -> Heavy Spin Cleave
      else if (e.button === 2) {
        const didHeavy = this.player.performHeavyAttack();
        if (didHeavy) {
          this.combat.executeHeavyAttack(this.player, this.enemies.activeEnemies);
        }
      }
    });

    // Collect Prompt Button Click (touch/mouse friendly)
    const collectPrompt = document.getElementById('collect-prompt');
    if (collectPrompt) {
      collectPrompt.addEventListener('click', () => {
        if (this.state === 'PLAYING') {
          this.collectibles.tryCollectStone(this.player);
        }
      });
    }

    // Ability Deck click triggers
    const cardQ = document.getElementById('card-ability-q');
    if (cardQ) cardQ.addEventListener('click', () => {
      if (this.state === 'PLAYING' && !this.player.isDead) this.combat.castWaterProjectile(this.player);
    });

    const cardE = document.getElementById('card-ability-e');
    if (cardE) cardE.addEventListener('click', () => {
      if (this.state === 'PLAYING' && !this.player.isDead) this.combat.castWaterWave(this.player);
    });

    const cardSpc = document.getElementById('card-ability-space');
    if (cardSpc) cardSpc.addEventListener('click', () => {
      if (this.state === 'PLAYING' && !this.player.isDead) this.player.performDash(this.player.getCameraForwardXZ());
    });
  }

  // --- UI BUTTON HANDLERS ---

  setupUIHandlers() {
    // Start Screen Buttons
    document.getElementById('btn-start-game').addEventListener('click', () => {
      this.startGame();
    });

    document.getElementById('btn-how-to-play').addEventListener('click', () => {
      this.ui.showHowToPlay(true);
    });

    document.getElementById('btn-close-htp').addEventListener('click', () => {
      this.ui.showHowToPlay(false);
    });

    document.getElementById('btn-controls').addEventListener('click', () => {
      this.ui.showControls(true);
    });

    document.getElementById('btn-close-controls').addEventListener('click', () => {
      this.ui.showControls(false);
    });

    // Sound Toggle Button
    document.getElementById('btn-audio-toggle').addEventListener('click', () => {
      const isMuted = this.audio.toggleMute();
      this.ui.updateAudioIcon(isMuted);
    });

    // Pause Button on HUD
    document.getElementById('btn-pause-game').addEventListener('click', () => {
      this.pauseGame();
    });

    // Pause Modal Buttons
    document.getElementById('btn-pause-resume').addEventListener('click', () => {
      this.resumeGame();
    });

    document.getElementById('btn-pause-restart').addEventListener('click', () => {
      this.restartGame();
    });

    document.getElementById('btn-pause-menu').addEventListener('click', () => {
      this.returnToMenu();
    });

    // Respawn Modal Buttons
    document.getElementById('btn-respawn').addEventListener('click', () => {
      this.performRespawn();
    });

    document.getElementById('btn-respawn-restart').addEventListener('click', () => {
      this.restartGame();
    });

    // Game Over Modal Buttons
    document.getElementById('btn-game-over-restart').addEventListener('click', () => {
      this.restartGame();
    });

    document.getElementById('btn-game-over-menu').addEventListener('click', () => {
      this.returnToMenu();
    });

    // Victory Modal Buttons
    document.getElementById('btn-victory-continue').addEventListener('click', () => {
      // Normal browser navigation to next.html
      window.location.href = 'next.html';
    });

    document.getElementById('btn-victory-restart').addEventListener('click', () => {
      this.restartGame();
    });

    // Skip Game Button (Unlocks after 15 minutes of gameplay)
    const skipBtn = document.getElementById('skip-game-btn');
    if (skipBtn) {
      const handleSkip = (e) => {
        if (e) {
          e.stopPropagation();
          e.preventDefault();
        }
        if (!this.skipButtonUnlocked && this.playtime < this.SKIP_THRESHOLD_SECONDS) {
          const remaining = Math.max(0, this.SKIP_THRESHOLD_SECONDS - this.playtime);
          const m = Math.floor(remaining / 60);
          const s = Math.floor(remaining % 60);
          this.ui.showToast(`SKIP LOCKED: Available in ${m}:${s < 10 ? '0' : ''}${s}`, 2500);
          return;
        }
        if (this._skipTriggered) return;
        this._skipTriggered = true;
        if (typeof window.markGameSkipped === 'function') window.markGameSkipped('chp2-g3');
        window.location.href = 'next.html';
      };

      skipBtn.addEventListener('click', handleSkip);
      skipBtn.addEventListener('pointerdown', handleSkip);
    }

    // Debug helper to test skip timer if needed in console
    window.setPlaytimeSeconds = (sec) => {
      this.playtime = Math.max(0, parseFloat(sec) || 0);
      this.updateSkipTimerDisplay();
    };
  }

  // --- GAME STATE TRANSITIONS ---

  startGame() {
    this.audio.init(); // Initialize audio context on explicit user gesture
    this.state = 'PLAYING';
    this.ui.setScreenMode('PLAYING');
    this.isVictoryTriggered = false;
    this.gameStartTime = performance.now();
    this.elapsedBattleTime = 0;

    this.player.resetFull();
    this.enemies.reset();
    this.collectibles.reset();
    this.env.resetTable();
    this.combat.clearAll();

    // Show pointer lock hint and attempt lock
    this.ui.setPointerLockHint(true);
    try {
      this.canvas.requestPointerLock();
    } catch (err) {}

    this.ui.showToast('The 100 stone soldiers are awakening! Defend yourself!', 4000);
  }

  pauseGame() {
    if (this.state !== 'PLAYING') return;
    this.state = 'PAUSED';
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    this.ui.setPointerLockHint(false);
    this.ui.showPause(true);
  }

  resumeGame() {
    if (this.state !== 'PAUSED') return;
    this.state = 'PLAYING';
    this.ui.showPause(false);
    this.ui.setPointerLockHint(!document.pointerLockElement);
    if (!document.pointerLockElement) {
      try {
        this.canvas.requestPointerLock();
      } catch (err) {}
    }
  }

  // 3-Life Respawn Flow
  handlePlayerFell() {
    if (this.state !== 'PLAYING') return;

    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    this.ui.setPointerLockHint(false);

    this.player.lives--;
    this.ui.updateLives(this.player.lives);

    if (this.player.lives > 0) {
      // Still has lives remaining -> Show Respawn Screen
      this.state = 'RESPAWNING';
      this.ui.showRespawn(true, this.player.lives);
      this.ui.showToast('Aariv has fallen! Press RESPAWN to rise again.', 4000);
    } else {
      // 0 lives remaining -> Final GAME OVER
      this.state = 'GAME_OVER';
      this.ui.showGameOver(true, this.enemies.defeatedCount, this.collectibles.stonesPlaced);
      this.ui.showToast('All 3 lives lost. You have fallen in the ruins.', 4000);
    }
  }

  performRespawn() {
    if (this.state !== 'RESPAWNING') return;
    this.ui.showRespawn(false);
    this.player.respawn();
    this.state = 'PLAYING';
    this.ui.setPointerLockHint(!document.pointerLockElement);
    try {
      this.canvas.requestPointerLock();
    } catch (err) {}
    this.ui.showToast('Aariv rises with the power of ancient waters!', 3000);
  }

  restartGame() {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    this.ui.hideAllModals();
    this.startGame();
  }

  returnToMenu() {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    this.state = 'MENU';
    this.ui.setScreenMode('MENU');
    this.ui.setPointerLockHint(false);
    this.player.resetFull();
    this.enemies.reset();
    this.collectibles.reset();
    this.env.resetTable();
    this.combat.clearAll();
  }

  // --- CENTRAL VICTORY CHECK ---
  checkVictoryCondition() {
    if (this.isVictoryTriggered || this.state !== 'PLAYING') return;

    const defeatedAll = this.enemies.defeatedCount >= this.enemies.totalSoldiers;
    const placedAllStones = this.collectibles.stonesPlaced >= 4;

    // Table status contextual hints
    if (placedAllStones && !defeatedAll) {
      // Stones placed, but battle continues
    } else if (defeatedAll && !placedAllStones) {
      // All defeated, but stones still on ground
      this.ui.showToast(`All ${this.enemies.totalSoldiers} soldiers defeated! Collect the remaining stones and place them on the table!`, 3500);
    }

    // Both conditions strictly met!
    if (defeatedAll && placedAllStones) {
      this.triggerVictory();
    }
  }

  triggerVictory() {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }
    if (typeof window.markGameCompleted === 'function') window.markGameCompleted('chp2-g3');
    this.isVictoryTriggered = true;
    this.state = 'VICTORY';
    this.ui.setPointerLockHint(false);

    // 1. Awaken Ancient Table
    this.env.activateFullTable();

    // 2. Play Victory Fanfare
    this.audio.playVictory();

    // 3. Format completion duration
    const battleSeconds = Math.floor((performance.now() - this.gameStartTime) / 1000);
    const mins = Math.floor(battleSeconds / 60).toString().padStart(2, '0');
    const secs = (battleSeconds % 60).toString().padStart(2, '0');
    const timeStr = `${mins}:${secs}`;

    // 4. Show Victory Modal with statistics
    setTimeout(() => {
      this.ui.showVictory(true, {
        soldiers: this.enemies.defeatedCount,
        stones: this.collectibles.stonesPlaced,
        lives: this.player.lives,
        timeString: timeStr
      });
    }, 1200);

    this.ui.showToast('VICTORY! The Ancient Stone Table is fully awakened!', 5000);
  }

  // --- 15-MINUTE SKIP TIMER DISPLAY ---
  updateSkipTimerDisplay() {
    const skipBtn = document.getElementById('skip-game-btn');
    const clockEl = document.getElementById('skip-timer-clock');
    const labelEl = document.querySelector('.skip-timer-label');

    const remaining = Math.max(0, this.SKIP_THRESHOLD_SECONDS - this.playtime);
    const mins = Math.floor(remaining / 60);
    const secs = Math.floor(remaining % 60);
    const timeStr = `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;

    if (clockEl && !this.skipButtonUnlocked) {
      clockEl.textContent = timeStr;
    }

    if (remaining <= 0 && !this.skipButtonUnlocked) {
      this.skipButtonUnlocked = true;
      if (skipBtn) {
        skipBtn.disabled = false;
        skipBtn.classList.add('unlocked');
        skipBtn.title = 'Skip Game (Unlocked!)';
      }
      if (labelEl) labelEl.textContent = 'STATUS:';
      if (clockEl) clockEl.textContent = 'READY ❯';
      this.ui.showToast('✦ SKIP GAME UNLOCKED! You can now skip to the next scene.', 4000);
    }
  }

  // --- MAIN ANIMATION LOOP ---
  animate() {
    requestAnimationFrame(this.animate);

    const rawDt = this.clock.getDelta();
    const dt = Math.min(rawDt, 0.1); // Capped delta time for stability
    const elapsed = this.clock.getElapsedTime();

    if (this.state === 'MENU') {
      // Slowly orbit camera around ancient table
      const orbitSpeed = 0.2;
      this.camera.position.x = Math.sin(elapsed * orbitSpeed) * 32;
      this.camera.position.z = Math.cos(elapsed * orbitSpeed) * 32;
      this.camera.position.y = 14 + Math.sin(elapsed * 0.4) * 2;
      this.camera.lookAt(0, 2.5, 0);

      this.env.update(dt, elapsed);
    } else if (this.state === 'PLAYING') {
      // Track playtime for 15-minute skip game unlock
      this.playtime += dt;
      this.updateSkipTimerDisplay();

      // 1. Update Player
      this.player.update(dt, this.input, this.env);

      // Check if player died during combat
      if (this.player.isDead) {
        this.handlePlayerFell();
      }

      // 2. Update Enemies AI
      this.enemies.update(dt, this.player, this.env);

      // 3. Update Combat & Spells
      this.combat.update(dt, this.enemies.activeEnemies);

      // 4. Update Collectibles & Stones
      this.collectibles.update(dt, this.player);

      // 5. Update Environment (crystals, particles, light pillars)
      this.env.update(dt, elapsed);

      // 6. Central Victory Check
      this.checkVictoryCondition();
    } else if (this.state === 'VICTORY') {
      // Victory slow camera pan
      this.env.update(dt, elapsed);
      this.collectibles.update(dt, this.player);
      this.combat.update(dt, []);
      this.camera.position.x = Math.sin(elapsed * 0.25) * 16;
      this.camera.position.z = Math.cos(elapsed * 0.25) * 16;
      this.camera.position.y = 6.5;
      this.camera.lookAt(0, 3, 0);
    }

    // Render Scene
    this.renderer.render(this.scene, this.camera);
  }
}
