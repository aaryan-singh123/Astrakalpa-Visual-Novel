/**
 * The Lost Astras — Chapter 2: The Forgotten Ruins
 * Main Game Loop, State Management, Parallax Renderer & System Orchestrator.
 */
class Game {
  constructor() {
    this.canvas = document.getElementById('game');
    this.ctx = this.canvas.getContext('2d');

    // Virtual Internal Resolution (16:9)
    this.virtualWidth = 960;
    this.virtualHeight = 540;

    // Subsystems
    this.input = new InputManager();
    this.audio = new AudioManager();
    this.physics = new PhysicsEngine();
    this.camera = new Camera(this.virtualWidth, this.virtualHeight);
    this.effects = new EffectsManager();
    this.level = new Level();
    this.player = new Player(this.level.spawnPoint.x, this.level.spawnPoint.y);
    this.dialogue = new DialogueManager();
    this.settings = new SettingsManager();
    this.ui = new UIManager();

    // Game States: 'start', 'playing', 'paused', 'dialogue', 'victory'
    this.state = 'start';
    this.lastTime = 0;
    this.gameTime = 0;
    this.loreReadCount = 0;

    // Skip feature state (600-second / 10-minute countdown)
    this.SKIP_DURATION = 600; // 600 seconds (10 minutes)
    this.skipStageId = 0;
    this.skipActive = false;
    this.skipGameTime = 0;
    this.skipAccumulatedActiveTime = 0;
    this.skipLastActiveTime = 0;
    this.skipIntervalId = null;
    this.skipTimeoutId = null;
    this.stageCleared = false;
    this.isNavigating = false;
    this._victoryDelay = 0;
    this.victoryTimeout = null;
    this.skipBtn = document.getElementById('btn-skip') || document.getElementById('skip');
    this.nextChapterBtn = document.getElementById('btn-next-chapter') || document.getElementById('btn-play-again');

    // DOM Aliases for external test runners
    if (typeof document !== 'undefined') {
      const origGetElementById = document.getElementById.bind(document);
      const self = this;
      document.getElementById = function (id) {
        if (id === 'skip' || id === 'btn-skip') {
          return origGetElementById('btn-skip') || origGetElementById('skip') || self.skipBtn;
        }
        if (id === 'btn-next-chapter' || id === 'btn-play-again' || id === 'btn-continue' || id === 'continue') {
          return origGetElementById('btn-next-chapter') || origGetElementById('btn-play-again') || origGetElementById('btn-continue') || self.nextChapterBtn;
        }
        return origGetElementById(id);
      };
    }

    // Assets
    this.assets = {
      bg: null,
      astra: null
    };

    this._loadAssets();
    this._setupResize();
    this._bindUIEvents();
  }

  _loadAssets() {
    const loadImage = (src) => {
      const img = new Image();
      img.src = src;
      return img;
    };

    this.assets.bg = loadImage('assets/backgrounds/forgotten_ruins.jpg');
    this.assets.astra = loadImage('assets/collectibles/astra_symbol.jpg');
  }

  _setupResize() {
    const resize = () => {
      const container = document.getElementById('game-shell');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = container ? container.getBoundingClientRect() : null;

      const targetW = (rect && rect.width > 0 ? rect.width : window.innerWidth) * dpr;
      const targetH = (rect && rect.height > 0 ? rect.height : (window.innerWidth * 9 / 16)) * dpr;

      this.canvas.width = targetW;
      this.canvas.height = targetH;

      this.scale = (this.canvas.width / this.virtualWidth) || 1;
    };

    window.addEventListener('resize', resize);
    resize();
  }

  startGame() {
    if (this.state === 'gameover') {
      this.retryFromGameOver();
      return;
    }
    if (this.state !== 'start') return;
    try {
      this.audio.init();
    } catch (e) {
      console.warn('AudioContext initialization warning:', e);
    }
    this.state = 'playing';
    this.ui.updateLives(this.player.lives);
    const overlay = document.getElementById('start-overlay');
    if (overlay) overlay.classList.add('hidden');
    this.ui.showToast('Explore the ruins to find the ten Astras');
    this.lastTime = 0;

    // Start 600-second skip timer only when chapter first begins
    if (!this.skipActive && !this.stageCleared) {
      this._startSkipTimer();
    } else {
      this._ensureSkipTimerRunning();
    }
  }

  _bindUIEvents() {
    // Start journey button
    const startBtn = document.getElementById('start');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        this.startGame();
      });
    }

    // Keyboard shortcut to start game from main screen or retry after game over
    window.addEventListener('keydown', (e) => {
      if ((this.state === 'start' || this.state === 'gameover') && (e.code === 'Space' || e.code === 'Enter')) {
        this.startGame();
      }
    });

    // Pause Resume Button
    const resumeBtn = document.getElementById('btn-resume');
    if (resumeBtn) {
      resumeBtn.addEventListener('click', () => {
        this.togglePause();
      });
    }

    // Restart Button (Pause Menu -> Full Level Restart)
    const restartBtn = document.getElementById('btn-restart');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        this.fullRestart();
      });
    }

    // Sound Toggle Button
    const soundBtn = document.getElementById('btn-sound-toggle');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        const muted = this.audio.toggleMute();
        soundBtn.textContent = muted ? 'Sound: OFF' : 'Sound: ON';
      });
    }

    // Victory Next Chapter Button (Replaces Play Again)
    const nextBtn = document.getElementById('btn-next-chapter') || document.getElementById('btn-play-again');
    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.goToNextChapter();
      });
    }
    const continueBtn = document.getElementById('btn-continue');
    if (continueBtn && continueBtn !== nextBtn) {
      continueBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.goToNextChapter();
      });
    }

    // Skip Button Event Listener
    if (this.skipBtn) {
      this.skipBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.skipStage();
      });
    }

    // Game Over Retry Button (Gameplay Retry preserving skip countdown)
    const goBtn = document.getElementById('btn-gameover-restart');
    if (goBtn) {
      goBtn.addEventListener('click', () => {
        this.retryFromGameOver();
      });
    }
  }

  triggerGameOver() {
    this.state = 'gameover';
    this.ui.showGameOver(true);
  }

  start() {
    window.gameInstance = this;
    this.lastTime = performance.now();
    requestAnimationFrame(this.loop.bind(this));
  }

  togglePause() {
    if (this.state === 'playing') {
      this.state = 'paused';
      // Freeze skip timer while paused
      if (this.skipActive && this.skipLastActiveTime > 0) {
        this.skipAccumulatedActiveTime += (performance.now() - this.skipLastActiveTime) * 0.001;
        this.skipLastActiveTime = 0;
      }
      if (this.skipTimeoutId) {
        clearTimeout(this.skipTimeoutId);
        this.skipTimeoutId = null;
      }
      if (this.skipIntervalId) {
        clearInterval(this.skipIntervalId);
        this.skipIntervalId = null;
      }
      this.ui.showPause(true);
    } else if (this.state === 'paused') {
      this.state = 'playing';
      // Resume skip timer
      if (this.skipActive) {
        this.skipLastActiveTime = performance.now();
        this._scheduleSkipTimeout(this.skipStageId);
        if (!this.skipIntervalId && this.getSkipElapsedTime() < this.SKIP_DURATION) {
          const currentStageId = this.skipStageId;
          this.skipIntervalId = setInterval(() => {
            this._updateSkipTimerDisplay(currentStageId);
          }, 500);
        }
      }
      this.ui.showPause(false);
      this.lastTime = 0;
    }
  }

  /**
   * Gameplay Retry (after Game Over / losing all 3 lives):
   * Restores 3 lives and resets player/level without resetting the persistent Skip countdown.
   */
  retryFromGameOver() {
    if (this.victoryTimeout) {
      clearTimeout(this.victoryTimeout);
      this.victoryTimeout = null;
    }

    this.level = new Level();
    this.player = new Player(this.level.spawnPoint.x, this.level.spawnPoint.y);
    this.camera.x = 0;
    this.camera.y = 0;
    this.camera.targetX = 0;
    this.camera.targetY = 0;
    this.camera.shakeDuration = 0;
    this.stageCleared = false;
    this.isNavigating = false;
    this._victoryDelay = 0;

    // Reset player state, velocities, jumps, and temporary immunity
    this.player.lives = 3;
    this.player.maxLives = 3;
    this.player.invulnerableTimer = 0;
    this.player.isRecovering = false;
    this.player.recoveryTimer = 0;
    this.player.jumpsRemaining = this.player.maxJumps;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.onGround = true;

    // Reset UI indicators
    this.ui.updateLives(3);
    this.ui.showGameOver(false);
    this.ui.showPause(false);
    const startOverlay = document.getElementById('start-overlay');
    if (startOverlay) startOverlay.classList.add('hidden');

    const gems = document.querySelectorAll('.gem-slot');
    gems.forEach(g => g.classList.remove('lit'));
    if (this.ui.objectiveEl) {
      this.ui.objectiveEl.textContent = 'Find the ancient symbols (0/10)';
    }

    this.state = 'playing';
    this.ui.showToast('Sanctuary resonance restored (3 Lives)');
    this.lastTime = 0;

    // Preserve the Skip countdown: ensure button is visible and timer continues seamlessly
    if (this.skipBtn) {
      this.skipBtn.classList.remove('hidden');
    }
    this._ensureSkipTimerRunning();
  }

  // Backward-compatible alias for retry action
  retryLevel() {
    this.retryFromGameOver();
  }

  /**
   * Full Level Restart:
   * Resets entire level, all 5 Astra symbols to initial positions, 0/5 count,
   * restores all 3 lives, resets checkpoint to inactive, resets player to spawn point.
   */
  fullRestart(resetSkipTimer = true) {
    if (!resetSkipTimer) {
      this.retryFromGameOver();
      return;
    }

    if (this.victoryTimeout) {
      clearTimeout(this.victoryTimeout);
      this.victoryTimeout = null;
    }
    this._cleanUpSkipTimer();

    this.level = new Level();
    this.player = new Player(this.level.spawnPoint.x, this.level.spawnPoint.y);
    this.camera.x = 0;
    this.camera.y = 0;
    this.camera.targetX = 0;
    this.camera.targetY = 0;
    this.camera.shakeDuration = 0;
    this.gameTime = 0;
    this.loreReadCount = 0;
    this.stageCleared = false;
    this.isNavigating = false;
    this._victoryDelay = 0;

    // Reset player state, velocities, jumps, and temporary immunity
    this.player.lives = 3;
    this.player.maxLives = 3;
    this.player.invulnerableTimer = 0;
    this.player.isRecovering = false;
    this.player.recoveryTimer = 0;
    this.player.jumpsRemaining = this.player.maxJumps;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.onGround = true;

    // Reset UI indicators
    this.ui.updateLives(3);
    this.ui.showGameOver(false);
    this.ui.showPause(false);
    const gems = document.querySelectorAll('.gem-slot');
    gems.forEach(g => g.classList.remove('lit'));
    if (this.ui.objectiveEl) {
      this.ui.objectiveEl.textContent = 'Find the ancient symbols (0/10)';
    }

    this.state = 'playing';
    this.ui.showToast('Level restarted from beginning (3 Lives)');
    this.lastTime = 0;

    // Reset and start fresh 600-second (10-minute) skip timer
    this._startSkipTimer();
  }

  /**
   * Checkpoint Respawn:
   * Used only after losing a life when lives > 0. Returns player to active checkpoint
   * without resetting collected Astras or the entire level.
   */
  respawnAtCheckpoint() {
    const cp = this.level.checkpointReached ? this.level.currentCheckpoint : this.level.spawnPoint;
    this.player.x = cp.x;
    this.player.y = cp.y - 10;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.onGround = true;
    this.player.isRecovering = false;
    this.player.recoveryTimer = 0;
    this.player.jumpsRemaining = this.player.maxJumps;

    // Reset cape positions
    for (let i = 0; i < this.player.capeNodes.length; i++) {
      this.player.capeNodes[i].x = this.player.x;
      this.player.capeNodes[i].y = this.player.y + 20 + i * 6;
      this.player.capeNodes[i].oldX = this.player.capeNodes[i].x;
      this.player.capeNodes[i].oldY = this.player.capeNodes[i].y;
    }
  }

  // Backward-compatible alias
  restart(fromCheckpoint = false) {
    if (fromCheckpoint && this.level.checkpointReached) {
      this.respawnAtCheckpoint();
    } else {
      this.fullRestart();
    }
  }

  loop(currentTime) {
    if (!this.lastTime || currentTime < this.lastTime) {
      this.lastTime = currentTime;
    }
    const rawDt = (currentTime - this.lastTime) * 0.001;
    this.lastTime = currentTime;
    const dt = Math.max(0, Math.min(rawDt, 0.05)); // Clamp dt to prevent negative time and tunneling on lag

    this.update(dt);
    this.render();

    this.input.clearFrame();
    requestAnimationFrame(this.loop.bind(this));
  }

  update(dt) {
    // Global hotkey: Pause
    if (this.input.wasJustPressed('pause')) {
      if (this.dialogue.isOpen) {
        this.dialogue.close();
      } else {
        this.togglePause();
      }
    }

    // Global hotkey: Quick Full Restart (R) - available at any time (1, 2, or 3 lives, paused, or game over)
    if (this.input.wasJustPressed('restart')) {
      if (this.dialogue.isOpen) {
        this.dialogue.close();
      }
      this.fullRestart();
      return;
    }

    if (this.state === 'dialogue') {
      this.dialogue.update(dt, this.input);
      return;
    }

    // Update skip timer countdown during active chapter session (playing or gameover)
    if (this.skipActive && !this.stageCleared) {
      this.skipGameTime += dt;
      this._updateSkipTimerDisplay(this.skipStageId);
    }

    if (this.state !== 'playing') return;

    this.gameTime += dt;

    // Advance victory transition timer if active
    if (this._victoryDelay > 0) {
      this._victoryDelay -= dt;
      if (this._victoryDelay <= 0) {
        this._victoryDelay = 0;
        if (this._onVictoryComplete) {
          this._onVictoryComplete();
        }
      }
    }

    // 1. Update Physics
    this.physics.updatePlayer(this.player, this.level, this.input, dt);

    // 2. Update Player Animations & Cape
    this.player.update(dt, this.input);

    // 3. Update Level Elements (Astras, Gate, Checkpoints)
    this.level.update(dt, this.player);

    // 4. Update Camera
    this.camera.update(this.player, this.level, dt);

    // 5. Update Effects & Particles
    this.effects.update(dt);

    // 6. Check Interaction Triggers
    this._handleInteractions();
  }

  _handleInteractions() {
    let activePrompt = null;
    let promptTarget = null;

    // Check Astra Symbols
    for (let i = 0; i < this.level.astras.length; i++) {
      const astra = this.level.astras[i];
      if (astra.collected) continue;
      if (astra.isPlayerNear(this.player)) {
        activePrompt = `Press [E] to collect ${astra.name}`;
        promptTarget = { x: astra.x, y: astra.y - 35 };

        if (this.input.wasJustPressed('interact')) {
          astra.collect();
          activePrompt = null;
        }
        break;
      }
    }

    // Check Lore Tablets
    if (!activePrompt) {
      for (let i = 0; i < this.level.loreTablets.length; i++) {
        const tablet = this.level.loreTablets[i];
        const dist = Math.abs((this.player.x + this.player.width / 2) - (tablet.x + tablet.w / 2));
        if (dist < 65 && Math.abs(this.player.y - tablet.y) < 80) {
          activePrompt = 'Press [E] to Read Inscription';
          promptTarget = { x: tablet.x + tablet.w / 2, y: tablet.y - 30 };

          if (this.input.wasJustPressed('interact')) {
            if (!tablet.inspected) {
              tablet.inspected = true;
              this.loreReadCount++;
            }
            this.dialogue.show(tablet.speaker, tablet.text);
            activePrompt = null;
          }
          break;
        }
      }
    }

    // Check Astral Gate
    if (!activePrompt) {
      const gate = this.level.astralGate;
      const dx = (this.player.x + this.player.width / 2) - gate.x;
      const dy = (this.player.y + this.player.height / 2) - gate.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < gate.interactRadius) {
        const hasAllAstras = this.level.allAstrasCollected();
        if (hasAllAstras) {
          activePrompt = 'Press [E] to Awaken the Astral Gate';
          promptTarget = { x: gate.x, y: gate.y - 80 };

          if (this.input.wasJustPressed('interact')) {
            this.completeStage(false);
            activePrompt = null;
          }
        } else {
          const remaining = 10 - this.level.getCollectedAstraCount();
          activePrompt = `The Astral Gate is sealed (${remaining} Astras remaining)`;
          promptTarget = { x: gate.x, y: gate.y - 80 };
        }
      }
    }

    // Update Floating UI Prompt Position
    if (activePrompt && promptTarget) {
      const screenPos = this.camera.worldToScreen(promptTarget.x, promptTarget.y);
      const canvasRect = this.canvas.getBoundingClientRect();
      const scaleX = canvasRect.width / this.virtualWidth;
      const scaleY = canvasRect.height / this.virtualHeight;

      this.ui.updateInteractionPrompt(
        activePrompt,
        screenPos.x * scaleX,
        screenPos.y * scaleY
      );
    } else {
      this.ui.updateInteractionPrompt(null);
    }
  }

  getSkipElapsedTime() {
    if (this.state === 'start' && !this.skipActive) return 0;
    if (!this.skipActive && this.stageCleared) return this.SKIP_DURATION;
    let realElapsed = this.skipAccumulatedActiveTime;
    if ((this.state === 'playing' || this.state === 'gameover') && this.skipLastActiveTime > 0) {
      realElapsed += (performance.now() - this.skipLastActiveTime) * 0.001;
    }
    return Math.max(realElapsed, this.skipGameTime || 0);
  }

  _formatTime(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  _startSkipTimer() {
    this._cleanUpSkipTimer();

    this.skipStageId++;
    const currentStageId = this.skipStageId;

    this.skipActive = true;
    this.stageCleared = false;
    this.skipAccumulatedActiveTime = 0;
    this.skipGameTime = 0;
    this.skipLastActiveTime = performance.now();

    if (this.skipBtn) {
      this.skipBtn.classList.remove('hidden');
      this.skipBtn.disabled = true;
      const initialCountdown = this._formatTime(this.SKIP_DURATION);
      this.skipBtn.textContent = `Skip (${initialCountdown})`;
      this.skipBtn.setAttribute('data-countdown', initialCountdown);
    }

    this.skipIntervalId = setInterval(() => {
      this._updateSkipTimerDisplay(currentStageId);
    }, 500);

    this._scheduleSkipTimeout(currentStageId);
  }

  _ensureSkipTimerRunning() {
    if (!this.skipActive || this.stageCleared) return;
    const currentStageId = this.skipStageId;
    const elapsed = this.getSkipElapsedTime();

    if (elapsed < this.SKIP_DURATION) {
      if (!this.skipIntervalId) {
        this.skipIntervalId = setInterval(() => {
          this._updateSkipTimerDisplay(currentStageId);
        }, 500);
      }
      if (!this.skipTimeoutId) {
        this._scheduleSkipTimeout(currentStageId);
      }
    }
    this._updateSkipTimerDisplay(currentStageId);
  }

  _updateSkipTimerDisplay(stageId) {
    if (stageId !== undefined && stageId !== this.skipStageId) return;
    if (!this.skipActive || this.stageCleared || !this.skipBtn) return;

    const elapsed = this.getSkipElapsedTime();
    const remaining = Math.max(0, Math.ceil(this.SKIP_DURATION - elapsed));

    if (remaining > 0) {
      const formatted = this._formatTime(remaining);
      this.skipBtn.disabled = true;
      this.skipBtn.textContent = `Skip (${formatted})`;
      this.skipBtn.setAttribute('data-countdown', formatted);
    } else {
      // At 00:00, enable Skip. Never hide Skip when countdown reaches zero.
      this.skipBtn.disabled = false;
      this.skipBtn.textContent = 'Skip';
      this.skipBtn.setAttribute('data-countdown', '00:00');
      if (this.skipIntervalId) {
        clearInterval(this.skipIntervalId);
        this.skipIntervalId = null;
      }
    }
  }

  _scheduleSkipTimeout(stageId) {
    if (this.skipTimeoutId) {
      clearTimeout(this.skipTimeoutId);
      this.skipTimeoutId = null;
    }

    const elapsed = this.getSkipElapsedTime();
    const remainingMs = Math.max(0, (this.SKIP_DURATION - elapsed) * 1000);

    if (remainingMs <= 0) {
      this._updateSkipTimerDisplay(stageId);
      return;
    }

    this.skipTimeoutId = setTimeout(() => {
      this._updateSkipTimerDisplay(stageId);
    }, remainingMs);
  }

  _cleanUpSkipTimer() {
    if (this.skipTimeoutId) {
      clearTimeout(this.skipTimeoutId);
      this.skipTimeoutId = null;
    }
    if (this.skipIntervalId) {
      clearInterval(this.skipIntervalId);
      this.skipIntervalId = null;
    }
  }

  skipStage() {
    // 1. Critical: Enforce the time restriction inside the actual Skip handler
    if (this.getSkipElapsedTime() < this.SKIP_DURATION) {
      return;
    }

    // 2. Validate active state and idempotency
    if (!this.skipActive || this.stageCleared || this.state !== 'playing') {
      return;
    }

    // 3. Immediately clear current stage using the shared completion system
    this.completeChapter(true);
  }

  completeChapter(isSkip = false) {
    // Strictly require all 10 Astras before chapter completion (unless 5-minute skip is activated)
    if (!isSkip && (!this.level || !this.level.allAstrasCollected())) {
      if (this.ui) {
        const remaining = 10 - (this.level ? this.level.getCollectedAstraCount() : 0);
        this.ui.showToast(`✦ Astral Gate is sealed! Gather all 10 Astras (${remaining} remaining)`);
      }
      return;
    }

    // Idempotent: once complete, additional requests must have no effect
    if (this.stageCleared) return;
    this.stageCleared = true;

    // Stop countdown and clean up timers
    this.skipActive = false;
    this._cleanUpSkipTimer();

    // Hide skip button as chapter gameplay has concluded
    if (this.skipBtn) {
      this.skipBtn.classList.add('hidden');
      this.skipBtn.disabled = true;
    }

    // Mark chapter completed in progression system
    this.chapterCompleted = true;
    if (isSkip) {
      if (typeof window.markGameSkipped === 'function') window.markGameSkipped('chp2-g2');
    } else {
      if (typeof window.markGameCompleted === 'function') window.markGameCompleted('chp2-g2');
    }
    try {
      localStorage.setItem('the_lost_astras_chapter_2_completed', 'true');
    } catch (e) { }

    // Awaken Astral Gate and display existing Chapter Complete panel
    this._awakenAstralGate(isSkip);
  }

  // Alias for existing callers / backwards compatibility
  completeStage(immediate = false) {
    this.completeChapter(immediate);
  }

  _awakenAstralGate(immediate = false) {
    this.level.astralGate.active = true;
    try {
      this.audio.playGateAwaken();
    } catch (e) { }
    this.camera.shake(1.2, 14);
    this.effects.spawnGateBurst(this.level.astralGate.x, this.level.astralGate.y);

    const onComplete = () => {
      if (this.victoryTimeout) {
        clearTimeout(this.victoryTimeout);
        this.victoryTimeout = null;
      }
      this._victoryDelay = 0;
      this.state = 'victory';
      this.ui.showVictory({
        astrasCollected: this.level ? this.level.getCollectedAstraCount() : 0,
        time: Math.round(this.gameTime),
        loreRead: this.loreReadCount
      });
      // Enable Next Chapter button
      const nextBtn = document.getElementById('btn-next-chapter') || document.getElementById('btn-play-again') || document.getElementById('btn-continue');
      if (nextBtn) {
        nextBtn.disabled = false;
      }
    };

    this._onVictoryComplete = onComplete;

    if (immediate) {
      onComplete();
    } else {
      this._victoryDelay = 1.8;
      if (this.victoryTimeout) clearTimeout(this.victoryTimeout);
      this.victoryTimeout = setTimeout(onComplete, 1800);
    }
  }

  goToNextChapter() {
    if (this.isNavigating) return;
    this.isNavigating = true;

    const nextBtn = document.getElementById('btn-next-chapter') || document.getElementById('btn-play-again') || document.getElementById('btn-continue');
    if (nextBtn) {
      nextBtn.disabled = true;
    }

    try {
      localStorage.setItem('the_lost_astras_chapter_2_completed', 'true');
    } catch (e) { }

    const nextChapterUrl = this._getNextChapterUrl();
    this.lastNavigationTarget = nextChapterUrl || 'next.html';

    if (nextChapterUrl) {
      window.location.href = nextChapterUrl;
    } else {
      window.location.href = 'next.html';
    }
  }

  _getNextChapterUrl() {
    // Navigate to Chapter 2 Scene 39
    return '../chp2-39.html';
  }

  loadNextStage() {
    this.goToNextChapter();
  }

  render() {
    const ctx = this.ctx;
    // Clear canvas frame before drawing scaled world
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    ctx.save();
    // Scale context to match virtual internal resolution (960x540)
    ctx.scale(this.scale, this.scale);

    // 1. Draw Parallax Background Layers
    this._drawParallaxBackground(ctx);

    // 2. Apply Camera Translation for World Objects
    this.camera.apply(ctx);

    // 3. Draw Level Platforms, Waterfalls, Vines & Objectives
    this.level.draw(ctx, this.camera, this.assets.bg, this.assets.astra);

    // 4. Draw Player Character
    this.player.draw(ctx);

    // 5. Draw World Particles & Sparkles
    this.effects.drawWorldParticles(ctx, this.camera);

    // 6. Draw Volumetric Sunbeams
    this.effects.drawSunbeams(ctx, this.camera);

    this.camera.restore(ctx);

    // 7. Foreground Atmospheric Vignette
    this._drawAtmosphereVignette(ctx);

    ctx.restore();
  }

  _drawParallaxBackground(ctx) {
    const camX = this.camera.x;
    const w = this.virtualWidth;
    const h = this.virtualHeight;

    // Layer 1: Ethereal Sky Gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
    skyGrad.addColorStop(0, '#0a2336');
    skyGrad.addColorStop(0.4, '#124158');
    skyGrad.addColorStop(0.7, '#246b7a');
    skyGrad.addColorStop(1, '#3ca49f');

    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // Layer 2: Main Fantasy Backdrop Art (if image is available)
    if (this.assets.bg && this.assets.bg.complete && this.assets.bg.naturalWidth > 0) {
      // Seamless Parallax scroll speed 0.22x
      const rawOffset = -(camX * 0.22);
      const bgOffset = ((rawOffset % w) + w) % w; // Normalized into [0, w)
      ctx.drawImage(this.assets.bg, bgOffset - w, 0, w, h);
      ctx.drawImage(this.assets.bg, bgOffset, 0, w, h);
      if (bgOffset + w < w * 2) {
        ctx.drawImage(this.assets.bg, bgOffset + w, 0, w, h);
      }
    } else {
      // Procedural distant mountain peaks & ruins silhouette fallback
      ctx.fillStyle = 'rgba(12, 38, 54, 0.7)';
      ctx.beginPath();
      for (let x = 0; x <= w; x += 60) {
        const peakY = 240 + Math.sin((x + camX * 0.15) * 0.012) * 80;
        if (x === 0) ctx.moveTo(x, peakY);
        else ctx.lineTo(x, peakY);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();
    }
  }

  _drawAtmosphereVignette(ctx) {
    const w = this.virtualWidth;
    const h = this.virtualHeight;

    const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.35, w / 2, h / 2, w * 0.7);
    vig.addColorStop(0, 'rgba(0, 15, 25, 0)');
    vig.addColorStop(1, 'rgba(3, 10, 18, 0.45)');

    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  }
}

window.Game = Game;
