/**
 * ASTROKALP – Chapter 1: Gravity Map Rotation
 * Core Game Engine: Fixed-timestep game loop, state machine,
 * level orchestration, scoring, persistence, and parallax background rendering.
 */

(function (window) {
  'use strict';

  class Game {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');

      const ak = window.Astrokalp || {};
      this.levels = ak.LEVELS || [];
      this.currentLevelIndex = 0;

      // Subsystems
      this.audio = new ak.AudioManager();
      this.effects = new ak.EffectsManager(canvas);
      this.hud = new ak.HUDManager(this);
      this.input = new ak.InputManager(canvas, this);

      // Game State: 'LOADING', 'MENU', 'INTRO', 'STUDY', 'BUILD', 'RUN', 'RESULT', 'PAUSED'
      this.state = 'LOADING';
      this.prevState = 'MENU';

      // Settings
      this.vibrationEnabled = true;
      this.hintsVisible = true;

      // Gameplay Metrics
      this.stability = 100;
      this.astraForce = 100;
      this.antiGravityMeter = 100;
      this.gravityMode = 'normal';
      this.moves = 0;
      this.timer = 0;
      this.studyTimer = 5;
      this.hintCharges = 3;
      this.collectedReliques = 0;
      this.levelPlayTime = 0;
      this.skipNotificationShown = false;
      this.maxReliques = 1;

      // Boss fight state
      this.isBoss = false;
      this.bossTimer = 10.0;
      this.bossInterval = 10.0;
      this.bossFreezeTimer = 0;
      this.level10Timer = 180.0;
      this.level10VariantIndex = 0;

      // Global 15-Minute Session Skip Timer
      this.sessionStartTime = null;
      this.skipExpiryTime = null;
      this.skipTimerInterval = null;
      this.isTransitioning = false;
      this.chapterCompleted = false;
      this.isSkippingChapter = false;

      // Preloaded Sprites for high production fidelity
      this.sprites = {
        exitArch: new Image(),
        asurBoss: new Image()
      };
      this.sprites.exitArch.src = 'assets/sprites/exit_arch.png';
      this.sprites.asurBoss.src = 'assets/sprites/asur_boss.png';

      // Entities
      this.grid = null;
      this.player = new ak.Player(this.effects, this.audio);
      this.currentPath = null;
      this.pathConnected = false;

      // Game loop timing (Fixed-timestep 60 FPS)
      this.lastTime = 0;
      this.accumulator = 0;
      this.stepSize = 1 / 60;

      this.initProgress();
      this.initSkipTimer();
    }

    initSkipTimer() {
      const DURATION_MS = 20 * 60 * 1000;
      try {
        const isExplicitNewGame = typeof window !== 'undefined' && window.location && window.location.search &&
          (window.location.search.includes('new_game=1') || window.location.search.includes('reset_timer=1'));

        if (isExplicitNewGame) {
          this.startNewGameSession();
          return;
        }

        const isCompleted = localStorage.getItem('astrokalp_session_completed') === 'true' ||
          localStorage.getItem('astrokalp_chapter_completed') === 'true';
        if (isCompleted) {
          this.startNewGameSession();
          return;
        }

        const storedExpiry = localStorage.getItem('astrokalp_skip_expiry');
        const storedStart = localStorage.getItem('astrokalp_session_start');

        if (storedExpiry && storedStart) {
          const expiryNum = parseInt(storedExpiry, 10);
          const startNum = parseInt(storedStart, 10);
          // Auto-upgrade / adjust existing session to 20-minute duration
          if (!isNaN(expiryNum) && !isNaN(startNum) && startNum <= Date.now()) {
            const adjustedExpiry = startNum + DURATION_MS;
            if (adjustedExpiry > Date.now()) {
              this.sessionStartTime = startNum;
              this.skipExpiryTime = adjustedExpiry;
              this.skipNotificationShown = false;
              try {
                localStorage.setItem('astrokalp_skip_expiry', String(adjustedExpiry));
              } catch (e) { }
              return;
            }
          }
        }
        // If no active session or previous session expired/completed, start a fresh 20-minute countdown
        this.startNewGameSession();
      } catch (e) {
        const now = Date.now();
        this.sessionStartTime = now;
        this.skipExpiryTime = now + DURATION_MS;
      }
    }

    startNewGameSession() {
      const DURATION_MS = 20 * 60 * 1000;
      const now = Date.now();
      const expiry = now + DURATION_MS;
      this.sessionStartTime = now;
      this.skipExpiryTime = expiry;
      this.skipNotificationShown = false;
      this.chapterCompleted = false;
      this.isSkippingChapter = false;
      try {
        localStorage.setItem('astrokalp_session_start', String(now));
        localStorage.setItem('astrokalp_skip_expiry', String(expiry));
        localStorage.setItem('astrokalp_session_active', 'true');
        localStorage.removeItem('astrokalp_session_completed');
        localStorage.removeItem('astrokalp_chapter_completed');
      } catch (e) { }
      this.updateSkipTimerUI();
      return expiry;
    }

    getSkipExpiryTimestamp() {
      if (this.skipExpiryTime) return this.skipExpiryTime;
      try {
        const stored = localStorage.getItem('astrokalp_skip_expiry');
        if (stored) {
          const val = parseInt(stored, 10);
          if (!isNaN(val)) {
            this.skipExpiryTime = val;
            return val;
          }
        }
      } catch (e) { }
      return null;
    }

    getRemainingSkipTimeMs() {
      const expiry = this.getSkipExpiryTimestamp();
      if (!expiry) return 20 * 60 * 1000;
      return Math.max(0, expiry - Date.now());
    }

    getRemainingSkipTimeSec() {
      return Math.ceil(this.getRemainingSkipTimeMs() / 1000);
    }

    isSkipUnlocked() {
      if (this.skipUnlocked) return true;
      if (typeof this.levelPlayTime === 'number' && this.levelPlayTime >= 600 && !this.skipExpiryTime) {
        return true;
      }
      return this.getRemainingSkipTimeMs() <= 0;
    }

    updateSkipTimerUI() {
      const remainingSec = this.getRemainingSkipTimeSec();
      const isUnlocked = this.isSkipUnlocked();

      if (isUnlocked && !this.skipNotificationShown && this.state !== 'LOADING' && this.state !== 'MENU') {
        this.skipNotificationShown = true;
        if (this.hud && typeof this.hud.showToast === 'function') {
          this.hud.showToast("Astra Kripa Unlock: Level Skip Available!", 3500);
        }
        if (this.audio && typeof this.audio.playRelicPickup === 'function') {
          this.audio.playRelicPickup();
        }
      }

      if (this.hud && typeof this.hud.updateSkipButtonUI === 'function') {
        this.hud.updateSkipButtonUI(isUnlocked, remainingSec);
      }
    }

    initProgress() {
      try {
        const saved = localStorage.getItem('astrokalp_save');
        if (saved) {
          this.progress = JSON.parse(saved);
        } else {
          this.progress = { unlocked: { 1: true }, stars: {}, bestTime: {} };
        }
      } catch (e) {
        this.progress = { unlocked: { 1: true }, stars: {}, bestTime: {} };
      }
    }

    saveProgress() {
      try {
        localStorage.setItem('astrokalp_save', JSON.stringify(this.progress));
      } catch (e) { }
    }

    getProgress() {
      return this.progress;
    }

    start() {
      const bar = document.getElementById('loading-bar');
      const startBtn = document.getElementById('btn-start-game');
      const statusText = document.getElementById('loading-status-text');
      const loadingScreen = document.getElementById('screen-loading');

      const startGameAction = () => {
        this.audio.init();
        this.audio.playClick();
        this.setState('MENU');
        if (loadingScreen) loadingScreen.removeEventListener('click', startGameAction);
      };

      let p = 0;
      const interval = setInterval(() => {
        p += 25;
        if (bar) bar.style.width = `${p}%`;
        if (p >= 100) {
          clearInterval(interval);
          if (statusText) statusText.textContent = "Sanctum alignment ready.";
          if (startBtn) {
            startBtn.classList.remove('hidden');
            startBtn.addEventListener('click', startGameAction);
          }
          if (loadingScreen) {
            loadingScreen.addEventListener('click', startGameAction);
          }
          const portalContainer = document.getElementById('end-portal-container');
          if (portalContainer) {
            portalContainer.addEventListener('click', (e) => {
              e.stopPropagation();
              if (this.canInteractWithPortal && !this.isTransitioning) {
                this.enterPortal();
              }
            });
          }
        }
      }, 80);

      this.lastTime = performance.now();
      if (this.skipTimerInterval) clearInterval(this.skipTimerInterval);
      this.skipTimerInterval = setInterval(() => {
        this.updateSkipTimerUI();
      }, 1000);
      this.updateSkipTimerUI();
      requestAnimationFrame((t) => this.loop(t));
    }

    setState(newState) {
      this.prevState = this.state;
      this.state = newState;

      if (newState === 'MENU') {
        this.hud.showScreen('menu');
      } else if (newState === 'INTRO') {
        // Direct launch into gameplay - introductory dialogue modal bypassed per request
        this.loadLevel(0);
        this.setState('BUILD');
      } else if (newState === 'STUDY') {
        this.hud.showScreen('none');
        this.studyTimer = 5;
        this.hud.showStudyBanner(this.studyTimer);
      } else if (newState === 'BUILD') {
        this.hud.showScreen('none');
        this.hud.hideStudyBanner();
        this.hud.hideTutorial();
      } else if (newState === 'RUN') {
        this.hud.hideTutorial();
        this.hud.setHudVisible(true);
      } else if (newState === 'RESULT') {
        this.effects.spawnVictoryConfetti();
        this.audio.playVictory();
      } else if (newState === 'PAUSED') {
        this.hud.showScreen('pause');
      }
    }

    startFirstLevel(forceNew = false) {
      const currentExpiry = this.getSkipExpiryTimestamp();
      const hasActiveUnexpiredSession = currentExpiry && (currentExpiry > Date.now()) &&
        (localStorage.getItem('astrokalp_session_completed') !== 'true') &&
        (localStorage.getItem('astrokalp_chapter_completed') !== 'true');

      if (forceNew || !hasActiveUnexpiredSession) {
        this.startNewGameSession();
      }
      this.currentLevelIndex = 0;
      this.loadLevel(0);
      this.setState('BUILD');
    }

    getHintCost() {
      const lvl = this.levels[this.currentLevelIndex];
      const id = lvl ? lvl.id : 1;
      if (id <= 3) return 20;
      if (id <= 7) return 25;
      return 35;
    }

    getFailPenalty() {
      const lvl = this.levels[this.currentLevelIndex];
      const id = lvl ? lvl.id : 1;
      if (id <= 3) return 10;
      if (id <= 7) return 20;
      return 35;
    }

    finishIntro() {
      this.loadLevel(0);
      this.setState('BUILD');
    }

    loadLevelById(id) {
      const idx = this.levels.findIndex(l => l.id === id);
      if (idx !== -1) {
        this.loadLevel(idx);
        this.setState('BUILD');
      }
    }

    isLevelUnlocked(index) {
      if (index === 0) return true;
      const targetLvl = this.levels[index];
      if (!targetLvl) return false;
      return Boolean(this.progress && this.progress.unlocked && this.progress.unlocked[targetLvl.id]);
    }

    loadLevel(index) {
      const safeIndex = Math.max(0, Math.min(index, this.levels.length - 1));
      if (!this.isLevelUnlocked(safeIndex)) {
        if (this.hud && typeof this.hud.showToast === 'function') {
          this.hud.showToast("Sanctum locked! Complete previous levels first.", 2500);
        }
        return;
      }

      this.currentLevelIndex = safeIndex;
      const lvl = this.levels[this.currentLevelIndex];

      this.isTransitioning = false;
      this.chapterCompleted = false;
      this.isSkippingChapter = false;
      this.moves = 0;
      this.timer = 0;
      this.stability = 100;
      this.astraForce = 100;
      this.antiGravityMeter = 100;
      this.gravityMode = 'normal';
      this.hintCharges = 3;
      this.collectedReliques = 0;

      const overlay = document.getElementById('gate-transition-overlay');
      if (overlay) {
        overlay.classList.remove('active');
        overlay.classList.add('hidden');
      }
      const flash = document.getElementById('gate-transition-flash');
      if (flash) {
        flash.classList.remove('flash-active');
      }

      this.isBoss = Boolean(lvl.isBoss);
      this.bossTimer = lvl.autoRotateEvery || 10.0;
      this.bossInterval = lvl.autoRotateEvery || 10.0;
      this.bossFreezeTimer = 0;

      if (lvl.id === 10) {
        this.level10Timer = 180.0;
        if (lvl.mazeVariants && lvl.mazeVariants.length > 0) {
          const v = lvl.mazeVariants[this.level10VariantIndex || 0];
          lvl.grid = v.grid;
          lvl.solution = v.solution;
          lvl.parMoves = v.parMoves;
        }
      }

      let reliqueCount = 0;
      for (let r = 0; r < lvl.size; r++) {
        for (let c = 0; c < lvl.size; c++) {
          if (lvl.grid[r] && lvl.grid[r][c] && lvl.grid[r][c].special === 'relique') {
            reliqueCount++;
          }
        }
      }
      this.maxReliques = Math.max(1, reliqueCount);

      const ak = window.Astrokalp || {};
      this.grid = new ak.Grid(lvl, this.effects, this.audio, this.sprites);
      this.player.resetToStart(this.grid, false);

      this.canInteractWithPortal = false;
      this.queuedPortalEnter = false;
      if (this.player) this.player.alpha = 1.0;

      const portalContainer = document.getElementById('end-portal-container');
      if (portalContainer) {
        portalContainer.classList.remove('ready');
      }
      this.syncPortalPosition();

      this.checkPath(false);

      // Auto-fading top-center floating level banner and immediate HUD sync
      if (this.hud) {
        this.hud.showLevelIntroBanner(lvl, 2500);
        if (this.hud.levelBadge) {
          const pad = (n) => String(n).padStart(2, '0');
          this.hud.levelBadge.textContent = `LEVEL ${pad(lvl.id || (index + 1))}: ${(lvl.name || 'Sanctum').toUpperCase()}`;
        }
      }

      this.updateSkipTimerUI();
    }

    syncPortalPosition() {
      const portalEl = document.getElementById('end-portal-container');
      if (!portalEl || !this.grid) return;

      const bounds = this.grid.getExitArchBounds();
      portalEl.style.left = (bounds.x / 1280 * 100).toFixed(4) + '%';
      portalEl.style.top = (bounds.y / 720 * 100).toFixed(4) + '%';
      portalEl.style.width = (bounds.width / 1280 * 100).toFixed(4) + '%';
      portalEl.style.height = (bounds.height / 720 * 100).toFixed(4) + '%';
      portalEl.classList.remove('hidden');
    }

    skipStudy() {
      if (this.state === 'STUDY') {
        this.setState('BUILD');
      }
    }

    handleTileClick(px, py, dir = 1) {
      if (this.state !== 'BUILD' && this.state !== 'STUDY') return;
      if (this.state === 'STUDY') {
        this.skipStudy();
      }

      const res = this.grid.handleClick(px, py, dir);
      if (res && res.rotated) {
        this.moves++;
        this.checkPath(true);
      }
    }

    rotateSelectedCCW() {
      if (!this.grid) return;
      const curR = this.grid.cursorR;
      const curC = this.grid.cursorC;
      const t = this.grid.getTile(curR, curC);
      if (t) {
        const px = this.grid.boardX + curC * this.grid.tileSize + 10;
        const py = this.grid.boardY + curR * this.grid.tileSize + 10;
        this.handleTileClick(px, py, -1);
      }
    }

    undo() {
      if (this.state !== 'BUILD') return;
      const tile = this.grid.undo();
      if (tile) {
        this.moves = Math.max(0, this.moves - 1);
        this.checkPath(true);
      }
    }

    toggleGravity() {
      if (this.state !== 'BUILD' && this.state !== 'STUDY' && this.state !== 'RUN') return;
      if (this.antiGravityMeter < 30) {
        this.hud.showToast("Anti-Gravity Meter insufficient (Needs 30%)!");
        return;
      }
      if (!this.grid || !this.grid.canFlipGravity()) return;

      // Flipping gravity during RUN phase:
      if (this.state === 'RUN') {
        const curTile = this.player.getCurrentTile();
        const isOnConnector = curTile && (curTile.special === 'antigravity');

        if (!isOnConnector) {
          // Aariv falls into the void!
          this.antiGravityMeter = Math.max(0, this.antiGravityMeter - 30);
          this.stability = Math.max(0, this.stability - 20);
          this.hud.showToast("Aariv Fell into the Void! Stability -20%", 2500);
          this.player.triggerVoidFall(() => {
            this.onRunFailed();
          });
          return;
        }

        // Safe flip on Anti-Gravity connector
        this.antiGravityMeter = Math.max(0, this.antiGravityMeter - 30);
        this.audio.playGravityFlip();
        this.effects.triggerScreenShake(7, 0.35);
        this.effects.triggerChromaticAberration(0.3);
        this.effects.spawnShockwave(this.player.x, this.player.y, '#00f0ff');
        this.grid.triggerGravityFlip(() => {
          this.gravityMode = this.gravityMode === 'normal' ? 'flipped' : 'normal';
          this.player.gravityFlipped = (this.gravityMode === 'flipped');
        });
        return;
      }

      // Standard flip during BUILD / STUDY:
      this.antiGravityMeter = Math.max(0, this.antiGravityMeter - 30);
      this.audio.playGravityFlip();
      this.effects.triggerScreenShake(6, 0.35);
      this.effects.triggerChromaticAberration(0.3);

      const boardCenter = {
        x: this.grid.boardX + (this.grid.cols * this.grid.tileSize) / 2,
        y: this.grid.boardY + (this.grid.rows * this.grid.tileSize) / 2
      };
      this.effects.spawnShockwave(boardCenter.x, boardCenter.y, this.gravityMode === 'normal' ? '#00f0ff' : '#dfa836');

      this.grid.triggerGravityFlip(() => {
        this.gravityMode = this.gravityMode === 'normal' ? 'flipped' : 'normal';
        this.player.gravityFlipped = (this.gravityMode === 'flipped');
        this.checkPath(true);
      });
    }

    checkPath(notifyOnConnect = false) {
      const lvl = this.levels[this.currentLevelIndex];
      const ak = window.Astrokalp || {};
      this.currentPath = ak.Pathfinder.findPath(this.grid, lvl.start, lvl.exit, this.gravityMode);

      const wasConnected = this.pathConnected;
      this.pathConnected = this.currentPath.isConnected;

      if (this.pathConnected && !wasConnected && notifyOnConnect) {
        this.audio.playPathConnected();
        this.hud.showToast("Golden Conduit Connected! Press RUN to traverse.", 2200);
        for (let tile of this.currentPath.pathTiles) {
          const cx = this.grid.boardX + tile.c * this.grid.tileSize + this.grid.tileSize / 2;
          const cy = this.grid.boardY + tile.r * this.grid.tileSize + this.grid.tileSize / 2;
          this.effects.spawnPathGlow(cx, cy);
        }
      }
    }

    triggerRun() {
      if (this.state !== 'BUILD') return;

      const lvl = this.levels[this.currentLevelIndex];

      // Mandatory Gravity Flip check:
      // If level requires Anti-Gravity ceiling bypass and player tries to run in Normal mode:
      if (lvl && lvl.requiresAntiGravity && this.gravityMode === 'normal') {
        this.effects.triggerScreenShake(6, 0.3);
        this.audio.playLockedClick();
        this.hud.showToast("Path Incomplete: Anti-Gravity bridge requires Ceiling Inversion [G]!", 3200);
        this.hud.pulseGravityButton();
        return;
      }

      if (!this.pathConnected) {
        this.hud.showToast("Conduit incomplete! Connect golden light to Exit arch.");
        return;
      }

      this.setState('RUN');
      this.canInteractWithPortal = false;
      this.queuedPortalEnter = false;
      this.player.startRun(
        this.currentPath.waypoints,
        () => this.onReachedPortalPosition(),
        () => this.onRunFailed()
      );
    }

    onReachedPortalPosition() {
      this.canInteractWithPortal = true;
      this.setState('AT_PORTAL');

      const portalEl = document.getElementById('end-portal-container');
      if (portalEl) {
        portalEl.classList.add('ready');
      }

      if (this.hud) {
        this.hud.showToast("Sanctum Portal Open! Press [E] to Enter", 4000);
      }

      if (this.audio) {
        this.audio.playRelicPickup();
      }

      if (this.queuedPortalEnter) {
        this.queuedPortalEnter = false;
        this.enterPortal();
      }
    }

    enterPortal() {
      if (!this.canInteractWithPortal || this.isTransitioning) return;
      this.canInteractWithPortal = false;
      this.isTransitioning = true;

      const portalEl = document.getElementById('end-portal-container');
      if (portalEl) {
        portalEl.classList.remove('ready');
      }

      if (this.hud) {
        this.hud.setHudVisible(false);
      }

      if (this.audio) {
        this.audio.playTeleport();
      }

      const bounds = this.grid ? this.grid.getExitArchBounds() : { centerX: this.player.x, centerY: this.player.y };
      if (this.effects) {
        this.effects.spawnShockwave(bounds.centerX, bounds.centerY, '#00f0ff');
      }

      // Transition sequence: Aariv steps directly into the portal opening
      this.state = 'PORTAL_ENTERING';
      this.portalEnterTimer = 0;
      this.portalEnterDuration = 0.8;
      this.portalStartX = this.player.x;
      this.portalStartY = this.player.y;
      this.portalTargetX = bounds.x + bounds.width * 0.75;
      this.portalTargetY = bounds.centerY;
      this.player.facing = 1;
      this.player.isRunning = false;
      this.player.state = 'SPRINT';
      this.player.alpha = 1.0;
    }

    updatePortalEntering(dt) {
      this.portalEnterTimer += dt;
      const progress = Math.min(1, this.portalEnterTimer / this.portalEnterDuration);

      // Character steps smoothly into the portal opening
      this.player.x = this.portalStartX + (this.portalTargetX - this.portalStartX) * Math.min(1, progress * 1.2);
      this.player.y = this.portalStartY + (this.portalTargetY - this.portalStartY) * Math.min(1, progress * 1.2);

      // Character animation (striding, arm swing, scarf physics)
      this.player.animTimer += dt;
      this.player.frame = Math.floor(this.player.animTimer * 10) % 4;

      const neckX = this.player.x - this.player.facing * 8;
      const neckY = this.player.y - 14;
      if (this.player.scarfNodes && this.player.scarfNodes.length > 0) {
        this.player.scarfNodes[0].x = neckX;
        this.player.scarfNodes[0].y = neckY;
        for (let i = 1; i < this.player.scarfNodes.length; i++) {
          const prev = this.player.scarfNodes[i - 1];
          const curr = this.player.scarfNodes[i];
          const windWave = Math.sin(this.player.animTimer * 12 + i) * 4;
          const targetX = prev.x - this.player.facing * 8;
          const targetY = prev.y - 4 + windWave;
          curr.x += (targetX - curr.x) * Math.min(1, dt * 18);
          curr.y += (targetY - curr.y) * Math.min(1, dt * 18);
        }
      }

      // Fade character out naturally inside the portal
      if (progress > 0.25) {
        const fadeProg = (progress - 0.25) / 0.75;
        this.player.alpha = Math.max(0, 1.0 - fadeProg);
      }

      if (Math.random() < 0.35 && this.effects) {
        this.effects.spawnShockwave(this.player.x, this.player.y, '#ffd700');
      }

      if (progress >= 1.0) {
        this.player.alpha = 0;
        this.player.isRunning = false;
        this.state = 'PORTAL_FLASH';
        this.portalFlashTimer = 0;

        const flash = document.getElementById('gate-transition-flash');
        if (flash) flash.classList.add('flash-active');
        if (this.audio) this.audio.playVictory();
        if (this.effects) {
          this.effects.spawnVictoryConfetti();
        }
      }
    }

    updatePortalFlash(dt) {
      this.portalFlashTimer += dt;
      if (this.portalFlashTimer >= 0.38) {
        const flash = document.getElementById('gate-transition-flash');
        if (flash) flash.classList.remove('flash-active');

        this.player.alpha = 1.0;
        if (this.hud) {
          this.hud.setHudVisible(true);
        }
        this.onRunSuccess();
      }
    }

    onRunSuccess() {
      const lvl = this.levels[this.currentLevelIndex];
      let stars = 1;

      // Progressive 3-Star Rating:
      // Early (L1-3): generous par allowance (+6 leeway)
      // Mid (L4-7): strict par allowance (+2 to +3 leeway)
      // Late (L8-10): near-optimal par (+1 to +2 leeway)
      const leeway = (lvl.id <= 3 ? 6 : (lvl.id <= 7 ? 2 : 1));
      if (this.moves <= lvl.parMoves) {
        stars = 3;
      } else if (this.moves <= lvl.parMoves + leeway) {
        stars = 2;
      }

      const bonus = (stars * 100) + Math.max(0, Math.floor((lvl.parMoves - this.moves) * 25));

      this.progress.unlocked[lvl.id + 1] = true;
      this.progress.stars[lvl.id] = Math.max(this.progress.stars[lvl.id] || 0, stars);
      this.saveProgress();

      const reliquesFound = (this.player.waypoints && this.player.waypoints.filter)
        ? this.player.waypoints.filter(w => w.tile && w.tile.reliqueCollected).length
        : 0;

      const resultData = {
        moves: this.moves,
        parMoves: lvl.parMoves,
        time: this.timer,
        stars: stars,
        bonusPoints: bonus,
        reliques: reliquesFound,
        maxReliques: this.maxReliques
      };

      // All 10 levels: Level 1-9 -> Next Level; Level 10 -> Existing Final Victory Screen
      if (this.currentLevelIndex + 1 < this.levels.length) {
        this.loadLevel(this.currentLevelIndex + 1);
        this.setState('BUILD');
      } else {
        if (typeof this.completeChapter === 'function') {
          this.completeChapter(resultData);
        } else if (typeof Game.prototype.completeChapter === 'function') {
          Game.prototype.completeChapter.call(this, resultData);
        }
      }
    }

    triggerGateTransition(resultData) {
      // Compatibility method: activates the portal transition
      this.canInteractWithPortal = true;
      this.enterPortal();
    }

    onRunFailed() {
      const penalty = this.getFailPenalty();
      this.stability = Math.max(0, this.stability - penalty);
      this.effects.triggerScreenShake(12, 0.4);
      this.audio.playLavaBurn();

      if (this.stability <= 0) {
        this.hud.showToast("Aariv Fell! Stability depleted. Rebuilding map...");
        setTimeout(() => this.restartLevel(), 1200);
      } else {
        this.hud.showToast("Path broken! Stability -" + penalty + "%");
        this.player.resetToStart(this.grid, false);
        this.setState('BUILD');
      }
    }

    useHint() {
      if (this.state !== 'BUILD') return;
      if (this.hintCharges <= 0) {
        this.hud.showToast("No hints remaining in this Sanctum!");
        return;
      }

      const cost = this.getHintCost();
      if (this.astraForce < cost) {
        this.effects.triggerScreenShake(4, 0.2);
        this.hud.showToast("Astra Urja Kam Hai! (Requires " + cost + "%)", 2000);
        return;
      }

      const lvl = this.levels[this.currentLevelIndex];
      const ak = window.Astrokalp || {};
      const hint = ak.Pathfinder.getBottleneckHint(this.grid, lvl, this.gravityMode);

      if (!hint) {
        this.hud.showToast("Solution tiles are aligned! Verify gravity mode.");
        return;
      }

      if (hint.blockedByGravity) {
        this.astraForce = Math.max(0, this.astraForce - cost);
        this.hintCharges--;
        this.hud.pulseGravityButton();
        this.audio.playRelicPickup();
        this.hud.showToast(hint.message || "Flip Gravity to proceed overhead!", 3000);
        return;
      }

      if (hint.alreadyConnected) {
        this.hud.showToast("Conduit is already complete! Press RUN to traverse.", 2200);
        return;
      }

      this.astraForce = Math.max(0, this.astraForce - cost);
      this.hintCharges--;
      hint.tile.triggerHint(hint.targetRot, hint.dir, hint.label, 3.0);
      this.audio.playRelicPickup();
      this.hud.showToast("Sacred mandala reveals bottleneck: " + hint.label, 2600);
    }

    freezeBoss() {
      if (!this.isBoss || (this.state !== 'BUILD' && this.state !== 'STUDY')) return;
      if (this.astraForce < 35) {
        this.effects.triggerScreenShake(4, 0.2);
        this.hud.showToast("Astra Urja Kam Hai! (Requires 35% to Freeze)", 2000);
        return;
      }

      this.astraForce = Math.max(0, this.astraForce - 35);
      this.bossFreezeTimer = 8.0;
      if (this.grid) {
        this.grid.setFrostFreeze(8.0);
      }
      this.audio.playRelicPickup();
      this.effects.triggerScreenShake(5, 0.3);
      this.hud.showToast("❄ Asur Shakti Frozen for 8 Seconds!", 2500);
    }

    handleTimeExpired() {
      const lvl = this.levels[this.currentLevelIndex] || {};
      const limit = lvl.timeLimit || ((this.currentLevelIndex + 1) * 5);
      this.effects.triggerScreenShake(18, 0.7);
      this.hud.showToast(`⏳ TIME EXPIRED (${limit}s)! Map collapsed! Restarting from Chapter 3...`, 3000);

      this.currentLevelIndex = 0;
      this.loadLevel(0);
      this.setState('BUILD');
    }

    restartLevel() {
      if (this.currentLevelIndex === 9) {
        this.level10Timer = 180.0;
      }
      this.loadLevel(this.currentLevelIndex);
      this.setState('BUILD');
      this.updateSkipTimerUI();
    }

    completeChapter(options = {}) {
      if (this.isSkippingChapter || (this.state === 'RESULT' && this.chapterCompleted)) {
        return;
      }
      this.isSkippingChapter = true;
      this.chapterCompleted = true;
      this.isTransitioning = false;

      // Stop player running / timers
      if (this.player) this.player.isRunning = false;

      // Unlock all levels in Chapter 1 (Sanctums 1 to 10) in persistent progression
      const totalLevels = (this.levels && this.levels.length) ? this.levels.length : 10;
      if (!this.progress) {
        this.progress = { unlocked: {}, stars: {}, bestTime: {} };
      }
      if (!this.progress.unlocked) this.progress.unlocked = {};
      if (!this.progress.stars) this.progress.stars = {};

      for (let i = 1; i <= totalLevels; i++) {
        this.progress.unlocked[i] = true;
        if (!this.progress.stars[i]) {
          this.progress.stars[i] = 1;
        }
      }
      this.progress.unlocked[totalLevels + 1] = true;
      if (typeof this.saveProgress === 'function') {
        this.saveProgress();
      }

      try {
        localStorage.setItem('astrokalp_session_completed', 'true');
        localStorage.setItem('astrokalp_chapter_completed', 'true');
      } catch (e) { }
      if (!options.isSkip && typeof window.markGameCompleted === 'function') {
        window.markGameCompleted('chp3-g3');
      }

      // Audio & VFX
      if (this.audio && typeof this.audio.playVictory === 'function') {
        this.audio.playVictory();
      }
      if (this.effects) {
        if (typeof this.effects.spawnVictoryConfetti === 'function') {
          this.effects.spawnVictoryConfetti();
        }
        if (typeof this.effects.spawnShockwave === 'function') {
          this.effects.spawnShockwave(640, 360, '#ffd700');
        }
      }

      // Bypass all remaining levels and display Chapter Winning Page directly
      this.currentLevelIndex = totalLevels - 1; // Sanctum 10 (Final Chapter Level)
      if (typeof this.setState === 'function') {
        this.setState('RESULT');
      } else {
        this.state = 'RESULT';
      }

      const lvl = (this.levels && this.levels[this.currentLevelIndex]) ? this.levels[this.currentLevelIndex] : {};
      const resultData = {
        moves: options.moves !== undefined ? options.moves : (this.moves || lvl.parMoves || 10),
        parMoves: lvl.parMoves || 10,
        time: options.time !== undefined ? options.time : (this.timer || 0),
        stars: options.stars !== undefined ? options.stars : 3,
        bonusPoints: options.bonusPoints !== undefined ? options.bonusPoints : 500,
        reliques: options.reliques !== undefined ? options.reliques : (this.maxReliques || 1),
        maxReliques: this.maxReliques || 1,
        isChapterComplete: true,
        isSkip: Boolean(options.isSkip)
      };

      if (this.hud && typeof this.hud.showResultModal === 'function') {
        this.hud.showResultModal(resultData);
      }

      if (options.isSkip && this.hud && typeof this.hud.showToast === 'function') {
        this.hud.showToast("Astra Kripa: Chapter 3 Trial Completed! Next Scene Unlocked.", 4000);
      }
    }

    emergencySkipLevel() {
      const isUnlocked = typeof this.isSkipUnlocked === 'function' ? this.isSkipUnlocked() : (this.levelPlayTime >= 600);
      if (!isUnlocked) {
        const remaining = typeof this.getRemainingSkipTimeSec === 'function' ? this.getRemainingSkipTimeSec() : Math.ceil(1200 - (this.levelPlayTime || 0));
        const m = Math.floor(remaining / 60);
        const s = Math.floor(remaining % 60);
        const pad = (n) => String(n).padStart(2, '0');
        if (this.hud && typeof this.hud.showToast === 'function') {
          this.hud.showToast(`Skip Chapter available in ${pad(m)}:${pad(s)}! Complete conduits or wait for Astra Kripa.`, 2500);
        }
        if (this.audio && typeof this.audio.playRotate === 'function') {
          this.audio.playRotate();
        }
        return;
      }

      // Prevent repeated skip activation
      if (this.isSkippingChapter || (this.state === 'RESULT' && this.chapterCompleted)) {
        return;
      }

      // Immediately bypass all remaining levels in current chapter & call Chapter Winning Page directly
      if (typeof window.markGameSkipped === 'function') {
        window.markGameSkipped('chp3-g3');
      } else {
        try {
          localStorage.setItem('astrakalp_has_skipped', 'true');
          const list = JSON.parse(localStorage.getItem('astrakalp_games_skipped') || '[]');
          if (!list.includes('chp3-g3')) {
            list.push('chp3-g3');
            localStorage.setItem('astrakalp_games_skipped', JSON.stringify(list));
          }
        } catch (e) {}
      }
      const skipOptions = {
        isSkip: true,
        moves: this.moves,
        time: this.timer,
        stars: 3,
        bonusPoints: 500
      };
      if (typeof this.completeChapter === 'function') {
        this.completeChapter(skipOptions);
      } else if (typeof Game.prototype.completeChapter === 'function') {
        Game.prototype.completeChapter.call(this, skipOptions);
      }
    }

    nextLevel() {
      if (!this.chapterCompleted && this.currentLevelIndex + 1 < this.levels.length) {
        this.loadLevel(this.currentLevelIndex + 1);
        this.setState('BUILD');
      } else {
        try {
          localStorage.setItem('astrokalp_session_completed', 'true');
          localStorage.setItem('astrokalp_chapter_completed', 'true');
        } catch (e) { }
        if (this.hud && typeof this.hud.showToast === 'function') {
          this.hud.showToast("Congratulations! All 10 Sanctums of Astrokalp Completed!", 4000);
        }
        this.setState('MENU');
        // Chapter 1 is completed -> navigate to Next Chapter (next.html)
        if (typeof window !== 'undefined' && window.location && window.location.pathname &&
          !window.location.pathname.includes('verify_') && !window.location.pathname.includes('test_')) {
          window.location.href = 'next.html';
        }
      }
    }

    togglePause() {
      if (this.state === 'PAUSED') {
        this.resumeGame();
      } else if (['BUILD', 'STUDY', 'RUN'].includes(this.state)) {
        this.setState('PAUSED');
      }
    }

    resumeGame() {
      this.hud.hidePause();
      this.state = this.prevState || 'BUILD';
      this.hud.setHudVisible(true);
    }

    toggleMute() {
      // Audio removed per user request
    }

    setSound(val) { }
    setMusic(val) { }
    setVibration(val) { this.vibrationEnabled = val; }
    setHintsVisible(val) { this.hintsVisible = val; }

    update(dt) {
      if (this.state === 'PORTAL_ENTERING') {
        this.updatePortalEntering(dt);
        if (this.grid) this.grid.update(dt);
        this.effects.update(dt, this.gravityMode === 'flipped');
        return;
      }

      if (this.state === 'PORTAL_FLASH') {
        this.updatePortalFlash(dt);
        return;
      }

      if (this.state === 'GATE_TRANSITION') {
        this.updateGateTransition(dt);
        return;
      }

      if (['BUILD', 'STUDY', 'RUN'].includes(this.state)) {
        this.levelPlayTime += dt;
        if (this.isSkipUnlocked() && !this.skipNotificationShown) {
          this.skipNotificationShown = true;
          this.hud.showToast("Astra Kripa Unlock: Level Skip Available!", 3500);
          this.audio.playRelicPickup();
        }
      }

      if (this.state === 'BUILD') {
        this.antiGravityMeter = Math.min(100, this.antiGravityMeter + 5 * dt);
        this.astraForce = Math.min(100, this.astraForce + 1.5 * dt);
        this.timer += dt;
      } else if (this.state === 'RUN') {
        this.timer += dt;
      }

      const lvl = this.levels[this.currentLevelIndex] || {};

      // 3-Minute Sanctum Twist on Level 10: If not completed in 3 minutes, returns to Level 1
      if (lvl.id === 10 && this.state === 'BUILD') {
        if (this.bossFreezeTimer > 0) {
          this.bossFreezeTimer -= dt;
        } else {
          this.level10Timer -= dt;
          if (this.level10Timer <= 0) {
            this.handleLevel10Timeout();
          }
        }
      }

      if (this.grid) this.grid.update(dt);
      if (this.player && this.state !== 'GATE_TRANSITION' && this.state !== 'PORTAL_ENTERING' && this.state !== 'PORTAL_FLASH' && this.state !== 'AT_PORTAL') {
        this.player.update(dt, this.grid);
      }
      this.effects.update(dt, this.gravityMode === 'flipped');

      let reliquesCollected = 0;
      if (this.grid) {
        for (let r = 0; r < this.grid.rows; r++) {
          for (let c = 0; c < this.grid.cols; c++) {
            if (this.grid.tiles[r][c].reliqueCollected) reliquesCollected++;
          }
        }
      }

      this.hud.updateHUD({
        stability: this.stability,
        astraForce: this.astraForce,
        antiGravityMeter: this.antiGravityMeter,
        gravityMode: this.gravityMode,
        moves: this.moves,
        parMoves: lvl.parMoves || 5,
        timer: this.timer,
        timeLimit: null,
        level10TimeRemaining: (lvl.id === 10) ? this.level10Timer : undefined,
        levelPlayTime: this.levelPlayTime,
        skipUnlocked: this.isSkipUnlocked(),
        remainingSkipTime: this.getRemainingSkipTimeSec(),
        levelId: lvl.id || 1,
        levelName: lvl.name || 'Sanctum',
        hintCharges: this.hintCharges,
        collectedReliques: reliquesCollected,
        maxReliques: this.maxReliques,
        canRun: this.pathConnected,
        gameState: this.state,
        isBoss: this.isBoss,
        bossTimer: this.bossTimer,
        bossInterval: this.bossInterval,
        bossFreezeTimer: this.bossFreezeTimer
      });
    }

    handleLevel10Timeout() {
      // Audio & visual feedback for Level 10 failure
      if (this.audio) {
        if (typeof this.audio.playBossRumble === 'function') this.audio.playBossRumble();
        if (typeof this.audio.playVoidFall === 'function') this.audio.playVoidFall();
      }
      if (this.effects) {
        this.effects.triggerScreenShake(20, 0.9);
        this.effects.triggerChromaticAberration(0.7);
        if (this.grid) {
          const cx = this.grid.boardX + (this.grid.cols * this.grid.tileSize) / 2;
          const cy = this.grid.boardY + (this.grid.rows * this.grid.tileSize) / 2;
          this.effects.spawnShockwave(cx, cy, '#ff1744');
          this.effects.spawnShockwave(cx, cy, '#dfa836');
        }
      }

      // Reconfigure Level 10 maze variant so it changes for subsequent attempts
      const lvl10 = this.levels[9];
      if (lvl10 && lvl10.mazeVariants && lvl10.mazeVariants.length > 0) {
        this.level10VariantIndex = ((this.level10VariantIndex || 0) + 1) % lvl10.mazeVariants.length;
        const variant = lvl10.mazeVariants[this.level10VariantIndex];
        lvl10.grid = variant.grid;
        lvl10.solution = variant.solution;
        lvl10.parMoves = variant.parMoves;
      }
      this.level10Timer = 180.0;

      // User Requirement: Automatically return to Level 1
      if (this.hud && typeof this.hud.showToast === 'function') {
        this.hud.showToast("⏳ 3 Minutes Expired! Level 10 Collapsed – Returning to Level 1...", 4000);
      }

      this.currentLevelIndex = 0;
      this.loadLevel(0);
      this.setState('BUILD');
    }

    changeLevel10Maze() {
      const lvl = this.levels[this.currentLevelIndex];
      if (!lvl || !lvl.mazeVariants || lvl.mazeVariants.length === 0) return;

      this.level10VariantIndex = ((this.level10VariantIndex || 0) + 1) % lvl.mazeVariants.length;
      const variant = lvl.mazeVariants[this.level10VariantIndex];

      // Audio & visual feedback for 4-minute Sanctum Shift
      if (this.audio && typeof this.audio.playBossRumble === 'function') {
        this.audio.playBossRumble();
      }
      if (this.effects) {
        this.effects.triggerScreenShake(16, 0.85);
        this.effects.triggerChromaticAberration(0.6);
        if (this.grid) {
          const cx = this.grid.boardX + (this.grid.cols * this.grid.tileSize) / 2;
          const cy = this.grid.boardY + (this.grid.rows * this.grid.tileSize) / 2;
          this.effects.spawnShockwave(cx, cy, '#ff5252');
          this.effects.spawnShockwave(cx, cy, '#dfa836');
        }
      }

      if (this.grid) {
        // Reconfigure tiles to match the new maze layout
        for (let r = 0; r < this.grid.rows; r++) {
          for (let c = 0; c < this.grid.cols; c++) {
            const tData = variant.grid[r][c];
            const tile = this.grid.tiles[r][c];
            tile.type = tData.type;
            tile.baseAngle = (tData.rotation || 0) * Math.PI / 180;
            tile.currentAngle = tile.baseAngle;
            tile.targetAngle = tile.baseAngle;
            tile.rotation = tData.rotation || 0;
            tile.locked = Boolean(tData.locked);
            tile.mode = tData.mode || 'both';
            tile.special = tData.special || 'none';
            tile.shakeTimer = 0.5;
          }
        }
      }

      lvl.grid = variant.grid;
      lvl.solution = variant.solution;
      lvl.parMoves = variant.parMoves;
      this.moves = 0;
      this.level10Timer = 180.0;

      if (this.player && this.grid) {
        this.player.resetToStart(this.grid, false);
      }

      if (this.hud && typeof this.hud.showToast === 'function') {
        this.hud.showToast("⏳ 3 Minutes Expired! Sanctum Reconfigured – A New Maze Has Appeared!", 3500);
      }
      this.checkPath(false);
    }

    triggerBossAutoRotate() {
      this.audio.playBossRumble();
      this.effects.triggerScreenShake(10, 0.5);

      const lvl = this.levels[this.currentLevelIndex] || {};
      const ak = window.Astrokalp || {};
      const pct = ak.Pathfinder.calculatePathFormation(this.grid, lvl);

      if (this.grid) {
        this.grid.triggerBossAutoRotate(pct);
        this.checkPath(true);
      }

      if (pct >= 80) {
        this.hud.showToast("Asur corrupts outer stones! Active path protected (Conduit 80%+ formed)!", 2500);
      } else {
        this.hud.showToast("Asur Shakti shifts the Gravity Map!", 2000);
      }
    }

    render() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, 1280, 720);

      ctx.save();
      ctx.translate(this.effects.shakeOffsetX, this.effects.shakeOffsetY);

      this.renderBackground(ctx);
      this.effects.drawAmbientBackground(this.gravityMode === 'flipped');

      if (this.grid && this.state !== 'MENU' && this.state !== 'LOADING' && this.state !== 'GATE_TRANSITION') {
        this.grid.draw(ctx, this.gravityMode);
      }

      if (this.player && this.state !== 'MENU' && this.state !== 'LOADING' && this.state !== 'GATE_TRANSITION') {
        this.player.draw(ctx);
      }

      if (this.isBoss && this.state !== 'MENU' && this.state !== 'LOADING' && this.state !== 'GATE_TRANSITION') {
        this.renderBossEntity(ctx);
      }

      if (this.state === 'GATE_TRANSITION') {
        const charCanvas = document.getElementById('gate-character-canvas');
        if (charCanvas) {
          const charCtx = charCanvas.getContext('2d');
          charCtx.clearRect(0, 0, 1280, 720);
          if (this.player && this.player.alpha > 0) {
            this.player.draw(charCtx);
          }
        }
      }

      this.effects.drawShockwaves();
      this.effects.drawParticles();
      this.renderVignette(ctx);

      ctx.restore();
    }

    renderBackground(ctx) {
      const isFlipped = this.gravityMode === 'flipped';
      const isBoss = this.isBoss;

      const skyGrad = ctx.createLinearGradient(0, 0, 0, 720);
      if (isBoss) {
        skyGrad.addColorStop(0, '#1a0308');
        skyGrad.addColorStop(0.4, '#2d0610');
        skyGrad.addColorStop(0.75, '#450a16');
        skyGrad.addColorStop(1, '#1f0208');
      } else if (isFlipped) {
        skyGrad.addColorStop(0, '#0c0717');
        skyGrad.addColorStop(0.35, '#1e1038');
        skyGrad.addColorStop(0.7, '#241447');
        skyGrad.addColorStop(1, '#0e061a');
      } else {
        skyGrad.addColorStop(0, '#1a141d');
        skyGrad.addColorStop(0.4, '#2b1f1a');
        skyGrad.addColorStop(0.8, '#422a1d');
        skyGrad.addColorStop(1, '#1b120c');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, 1280, 720);

      if (isFlipped) {
        ctx.save();
        ctx.globalAlpha = 0.25;
        const t = performance.now() * 0.001;
        for (let i = 0; i < 6; i++) {
          const rayX = 180 + i * 180 + Math.sin(t + i) * 30;
          const rayGrad = ctx.createLinearGradient(rayX, 720, rayX, 0);
          rayGrad.addColorStop(0, 'rgba(0, 240, 255, 0.45)');
          rayGrad.addColorStop(0.5, 'rgba(168, 85, 247, 0.25)');
          rayGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          ctx.moveTo(rayX - 35, 720);
          ctx.lineTo(rayX + 35, 720);
          ctx.lineTo(rayX + 70, 0);
          ctx.lineTo(rayX - 70, 0);
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.save();
      ctx.fillStyle = isBoss ? '#120205' : (isFlipped ? '#0a0512' : '#140e0a');
      ctx.beginPath();
      ctx.moveTo(0, 520);
      ctx.lineTo(120, 460);
      ctx.lineTo(150, 480);
      ctx.lineTo(180, 390);
      ctx.lineTo(190, 330);
      ctx.lineTo(200, 390);
      ctx.lineTo(240, 480);
      ctx.lineTo(400, 430);
      ctx.lineTo(480, 490);
      ctx.lineTo(760, 420);
      ctx.lineTo(780, 340);
      ctx.lineTo(800, 420);
      ctx.lineTo(950, 460);
      ctx.lineTo(1050, 370);
      ctx.lineTo(1070, 310);
      ctx.lineTo(1090, 370);
      ctx.lineTo(1280, 480);
      ctx.lineTo(1280, 720);
      ctx.lineTo(0, 720);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      if (this.grid) {
        const padX = this.grid.cols >= 15 ? 18 : 36;
        const padY = this.grid.rows >= 15 ? 14 : 26;
        const bx = this.grid.boardX - padX;
        const by = this.grid.boardY - padY;
        const bw = this.grid.cols * this.grid.tileSize + padX * 2;
        const bh = this.grid.rows * this.grid.tileSize + padY * 2;

        ctx.save();
        ctx.fillStyle = isBoss ? '#150307' : (isFlipped ? '#0d0718' : '#130d08');
        ctx.beginPath();
        ctx.roundRect(bx - 12, by + 18, bw + 24, bh + 24, 18);
        ctx.fill();

        const slabGrad = ctx.createLinearGradient(bx, by, bx, by + bh);
        if (isBoss) {
          slabGrad.addColorStop(0, '#2d0c15');
          slabGrad.addColorStop(1, '#170308');
        } else if (isFlipped) {
          slabGrad.addColorStop(0, '#231538');
          slabGrad.addColorStop(1, '#120820');
        } else {
          slabGrad.addColorStop(0, '#382b1d');
          slabGrad.addColorStop(1, '#1e140d');
        }
        ctx.fillStyle = slabGrad;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 14);
        ctx.fill();

        ctx.strokeStyle = isBoss ? '#ff1744' : (isFlipped ? 'rgba(0, 240, 255, 0.5)' : 'rgba(223, 168, 54, 0.45)');
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.strokeStyle = isBoss ? '#400810' : (isFlipped ? '#181028' : '#22150a');
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let i = 0; i < 7; i++) {
          const rootX = bx + 60 + i * (bw / 7);
          const rootLen = 25 + (i * 17) % 35;
          ctx.moveTo(rootX, by + bh);
          ctx.quadraticCurveTo(rootX + 10, by + bh + rootLen * 0.5, rootX - 5, by + bh + rootLen);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Ancient Indian Temple Columns Framing the Scene
      ctx.save();
      const colW = 75;

      // Left Pillar
      const colGradL = ctx.createLinearGradient(0, 0, colW, 0);
      colGradL.addColorStop(0, '#100a06');
      colGradL.addColorStop(0.35, '#382b1d');
      colGradL.addColorStop(0.7, '#23180f');
      colGradL.addColorStop(1, '#0e0704');
      ctx.fillStyle = colGradL;
      ctx.fillRect(0, 0, colW, 720);

      // Fluting & Golden Filigree Bands
      ctx.strokeStyle = 'rgba(223, 168, 54, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(6, 45, colW - 12, 720 - 120);

      // Lotus Capital Rings
      ctx.fillStyle = '#dfa836';
      ctx.fillRect(4, 90, colW - 8, 8);
      ctx.fillRect(4, 610, colW - 8, 8);

      // Hanging Jungle Vines
      ctx.strokeStyle = '#2d4a22';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(colW - 8, 70);
      ctx.quadraticCurveTo(colW + 12, 140, colW - 4, 210);
      ctx.quadraticCurveTo(colW - 14, 280, colW - 6, 340);
      ctx.stroke();

      // Right Pillar
      const colGradR = ctx.createLinearGradient(1280 - colW, 0, 1280, 0);
      colGradR.addColorStop(0, '#0e0704');
      colGradR.addColorStop(0.3, '#23180f');
      colGradR.addColorStop(0.65, '#382b1d');
      colGradR.addColorStop(1, '#100a06');
      ctx.fillStyle = colGradR;
      ctx.fillRect(1280 - colW, 0, colW, 720);

      ctx.strokeStyle = 'rgba(223, 168, 54, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(1280 - colW + 6, 45, colW - 12, 720 - 120);

      ctx.fillStyle = '#dfa836';
      ctx.fillRect(1280 - colW + 4, 90, colW - 8, 8);
      ctx.fillRect(1280 - colW + 4, 610, colW - 8, 8);

      ctx.strokeStyle = '#2d4a22';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(1280 - colW + 8, 80);
      ctx.quadraticCurveTo(1280 - colW - 10, 160, 1280 - colW + 6, 230);
      ctx.stroke();

      ctx.restore();

      if (!isFlipped) {
        ctx.save();
        const lavaGlow = ctx.createLinearGradient(0, 680, 0, 720);
        lavaGlow.addColorStop(0, 'transparent');
        lavaGlow.addColorStop(1, isBoss ? 'rgba(255, 23, 68, 0.4)' : 'rgba(255, 85, 0, 0.35)');
        ctx.fillStyle = lavaGlow;
        ctx.fillRect(0, 650, 1280, 70);
        ctx.restore();
      }
    }

    renderBossEntity(ctx) {
      ctx.save();
      // Scaled down, proportionate boss entity for Chapter 10
      const bossW = 145;
      const bossH = 245;
      const bossX = 1045;
      const bossY = 230;
      const pulse = Math.sin(performance.now() * 0.003) * 4;
      const centerX = bossX + bossW / 2;
      const centerY = bossY + bossH / 2;

      // Dark Corruptive Shadow Aura
      const aura = ctx.createRadialGradient(centerX, centerY, 20, centerX, centerY, 115);
      aura.addColorStop(0, 'rgba(255, 23, 68, 0.45)');
      aura.addColorStop(0.5, 'rgba(147, 51, 234, 0.35)');
      aura.addColorStop(0.85, 'rgba(88, 28, 135, 0.15)');
      aura.addColorStop(1, 'transparent');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 115, 0, Math.PI * 2);
      ctx.fill();

      // Corruptive dark tendrils sweeping leftwards towards the board
      ctx.strokeStyle = 'rgba(88, 28, 135, 0.65)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      const t = performance.now() * 0.002;
      for (let i = 0; i < 4; i++) {
        const startY = bossY + 45 + i * 45;
        const wave = Math.sin(t + i) * 14;
        ctx.moveTo(bossX + 30, startY);
        ctx.bezierCurveTo(bossX - 50, startY + wave, bossX - 100, startY - wave * 0.8, bossX - 170, startY + wave * 0.5);
      }
      ctx.stroke();

      if (this.sprites && this.sprites.asurBoss && this.sprites.asurBoss.complete && this.sprites.asurBoss.naturalWidth > 0) {
        ctx.shadowColor = '#ff1744';
        ctx.shadowBlur = 14;
        ctx.drawImage(this.sprites.asurBoss, bossX, bossY + pulse, bossW, bossH);
      } else {
        // Fallback demonic silhouette scaled down
        ctx.fillStyle = '#0f0508';
        ctx.beginPath();
        ctx.ellipse(centerX, centerY + 20, 36, 56, 0, 0, Math.PI * 2);
        ctx.arc(centerX, bossY + 55 + pulse, 22, 0, Math.PI * 2);
        ctx.moveTo(centerX - 15, bossY + 45 + pulse);
        ctx.lineTo(centerX - 35, bossY + 12 + pulse);
        ctx.lineTo(centerX - 8, bossY + 36 + pulse);
        ctx.moveTo(centerX + 15, bossY + 45 + pulse);
        ctx.lineTo(centerX + 35, bossY + 12 + pulse);
        ctx.lineTo(centerX + 8, bossY + 36 + pulse);
        ctx.fill();

        ctx.fillStyle = '#ff1744';
        ctx.shadowColor = '#ff1744';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.ellipse(centerX - 7, bossY + 54 + pulse, 3, 1.8, -0.2, 0, Math.PI * 2);
        ctx.ellipse(centerX + 7, bossY + 54 + pulse, 3, 1.8, 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    renderVignette(ctx) {
      const vig = ctx.createRadialGradient(640, 360, 400, 640, 360, 760);
      vig.addColorStop(0, 'transparent');
      vig.addColorStop(1, 'rgba(0, 0, 0, 0.65)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, 1280, 720);
    }

    loop(currentTime) {
      const delta = Math.min((currentTime - this.lastTime) / 1000, 0.1);
      this.lastTime = currentTime;

      if (this.state !== 'PAUSED') {
        this.accumulator += delta;
        while (this.accumulator >= this.stepSize) {
          this.update(this.stepSize);
          this.accumulator -= this.stepSize;
        }
      }

      this.render();
      requestAnimationFrame((t) => this.loop(t));
    }
  }

  // Register in global namespace
  window.Astrokalp = window.Astrokalp || {};
  window.Astrokalp.Game = Game;

})(typeof window !== 'undefined' ? window : this);
