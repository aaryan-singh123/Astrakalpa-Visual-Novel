/**
 * ASTROKALP – Chapter 1: Gravity Map Rotation
 * HUD & UI Manager: DOM updates for stability, astra force, gravity badges,
 * timers, moves, reliques, modals, level select cards, and typewriter intro.
 */

(function(window) {
  'use strict';

  class HUDManager {
    constructor(game) {
      this.game = game;
      this.cacheElements();
      this.bindEvents();
      this.typewriterInterval = null;
    }

    cacheElements() {
      this.hudTop = document.getElementById('hud-top');
      this.hudBottom = document.getElementById('hud-bottom');
      this.bossHud = document.getElementById('boss-hud');
      this.studyBanner = document.getElementById('study-banner');
      this.studyCountdown = document.getElementById('study-countdown');
      this.tutorialBubble = document.getElementById('tutorial-bubble');
      this.tutorialTitle = document.getElementById('tutorial-title');
      this.tutorialText = document.getElementById('tutorial-text');
      this.toastBanner = document.getElementById('toast-banner');
      this.toastText = document.getElementById('toast-text');
      this.levelIntroToast = document.getElementById('level-intro-toast');

      this.stabilityBar = document.getElementById('stability-bar');
      this.stabilityVal = document.getElementById('stability-val');
      this.astraBar = document.getElementById('astra-bar');
      this.astraVal = document.getElementById('astra-val');
      this.gravityArcFill = document.getElementById('gravity-arc-fill');
      this.gravityStatusBadge = document.getElementById('gravity-status-badge');
      this.gravityStatusText = document.getElementById('gravity-status-text');

      this.levelBadge = document.getElementById('level-badge');
      this.movesVal = document.getElementById('moves-val');
      this.timerVal = document.getElementById('timer-val');
      this.statBoxTimer = document.getElementById('stat-box-timer');
      this.reliqueSlots = document.getElementById('relique-slots');
      this.reliqueCountText = document.getElementById('relique-count-text');
      this.hintCharges = document.getElementById('hint-charges');

      // Emergency Skip Level button elements
      this.btnHudSkip = document.getElementById('skip-game-btn') || document.getElementById('btn-hud-skip');
      this.skipBtnIcon = document.getElementById('skip-btn-icon');
      this.skipBtnText = document.getElementById('skip-btn-text') || (this.btnHudSkip ? this.btnHudSkip.querySelector('.skip-title') : null);
      this.skipBtnTimer = document.getElementById('skip-timer-clock') || document.getElementById('skip-btn-timer');
      this.skipStatusLabel = document.getElementById('skip-status-label') || (this.btnHudSkip ? this.btnHudSkip.querySelector('.skip-timer-label') : null);

      this.bossTimerVal = document.getElementById('boss-timer-val');
      this.bossMeterBar = document.getElementById('boss-meter-bar');
      this.btnBossFreeze = document.getElementById('btn-boss-freeze');

      this.btnRunAariv = document.getElementById('btn-run-aariv');
      this.btnRunSecondary = document.getElementById('btn-run-secondary');
      this.btnGravityFlip = document.getElementById('btn-gravity-flip');
      this.btnUndo = document.getElementById('btn-undo');
      this.btnRotateCCW = document.getElementById('btn-rotate-ccw');
      this.btnHudHint = document.getElementById('btn-hud-hint');
      this.btnHudPause = document.getElementById('btn-hud-pause');
      this.btnSkipStudy = document.getElementById('btn-skip-study');

      this.screenLoading = document.getElementById('screen-loading');
      this.screenMenu = document.getElementById('screen-menu');
      this.screenLevels = document.getElementById('screen-levels');
      this.screenIntro = document.getElementById('screen-intro');
      this.screenResult = document.getElementById('screen-result');
      this.screenPause = document.getElementById('screen-pause');
      this.screenSettings = document.getElementById('screen-settings');

      this.resultMoves = document.getElementById('result-moves');
      this.resultTime = document.getElementById('result-time');
      this.resultBonus = document.getElementById('result-bonus');
      this.resultReliques = document.getElementById('result-reliques');

      this.levelGrid = document.getElementById('level-grid');
    }

    bindEvents() {
      if (this.btnHudHint) this.btnHudHint.addEventListener('click', () => this.game.useHint());
      if (this.btnHudSkip) this.btnHudSkip.addEventListener('click', () => this.game.emergencySkipLevel());
      if (this.btnHudPause) this.btnHudPause.addEventListener('click', () => this.game.togglePause());

      if (this.btnRunAariv) this.btnRunAariv.addEventListener('click', () => this.game.triggerRun());
      if (this.btnRunSecondary) this.btnRunSecondary.addEventListener('click', () => this.game.triggerRun());
      if (this.btnGravityFlip) this.btnGravityFlip.addEventListener('click', () => this.game.toggleGravity());
      if (this.btnUndo) this.btnUndo.addEventListener('click', () => this.game.undo());
      if (this.btnRotateCCW) this.btnRotateCCW.addEventListener('click', () => this.game.rotateSelectedCCW());
      if (this.btnSkipStudy) this.btnSkipStudy.addEventListener('click', () => this.game.skipStudy());
      if (this.btnBossFreeze) this.btnBossFreeze.addEventListener('click', () => this.game.freezeBoss());

      const bindClick = (id, handler) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', handler);
      };

      bindClick('btn-menu-play', () => this.game.startFirstLevel());
      bindClick('btn-menu-levels', () => this.showScreen('levels'));
      bindClick('btn-menu-settings', () => this.showScreen('settings'));
      bindClick('btn-levels-back', () => this.showScreen('menu'));
      bindClick('btn-settings-close', () => this.hideSettings());

      bindClick('btn-skip-intro', () => this.game.finishIntro());
      bindClick('btn-next-intro', () => this.game.finishIntro());

      bindClick('btn-result-retry', () => this.game.restartLevel());
      bindClick('btn-result-menu', () => this.showScreen('menu'));
      bindClick('btn-result-next', () => this.game.nextLevel());

      bindClick('btn-pause-resume', () => this.game.resumeGame());
      bindClick('btn-pause-restart', () => this.game.restartLevel());
      bindClick('btn-pause-settings', () => this.showScreen('settings'));
      bindClick('btn-pause-menu', () => {
        this.hidePause();
        this.showScreen('menu');
      });

      const settingSound = document.getElementById('setting-sound');
      const settingMusic = document.getElementById('setting-music');
      const settingVibrate = document.getElementById('setting-vibrate');
      const settingHints = document.getElementById('setting-hints');

      if (settingSound) settingSound.addEventListener('change', (e) => this.game.setSound(e.target.checked));
      if (settingMusic) settingMusic.addEventListener('change', (e) => this.game.setMusic(e.target.checked));
      if (settingVibrate) settingVibrate.addEventListener('change', (e) => this.game.setVibration(e.target.checked));
      if (settingHints) settingHints.addEventListener('change', (e) => this.game.setHintsVisible(e.target.checked));
    }

    showScreen(name) {
      const screens = [
        this.screenLoading, this.screenMenu, this.screenLevels,
        this.screenIntro, this.screenResult, this.screenPause, this.screenSettings
      ];
      screens.forEach(s => s && s.classList.add('hidden'));

      if (name === 'menu') {
        if (this.screenMenu) this.screenMenu.classList.remove('hidden');
        this.setHudVisible(false);
      } else if (name === 'levels') {
        if (this.screenLevels) this.screenLevels.classList.remove('hidden');
        this.renderLevelSelectGrid();
      } else if (name === 'intro') {
        // Introductory dialogue modal window removed per request: bypass directly to gameplay
        this.setHudVisible(true);
        if (this.game) {
          this.game.loadLevel(0);
          this.game.setState('BUILD');
        }
      } else if (name === 'result') {
        if (this.screenResult) this.screenResult.classList.remove('hidden');
        this.setHudVisible(false);
      } else if (name === 'pause') {
        if (this.screenPause) this.screenPause.classList.remove('hidden');
      } else if (name === 'settings') {
        if (this.screenSettings) this.screenSettings.classList.remove('hidden');
      } else if (name === 'none') {
        this.setHudVisible(true);
      }
    }

    hideSettings() {
      if (this.screenSettings) this.screenSettings.classList.add('hidden');
      if (this.game.state === 'PAUSED') {
        if (this.screenPause) this.screenPause.classList.remove('hidden');
      } else if (this.game.state === 'MENU') {
        if (this.screenMenu) this.screenMenu.classList.remove('hidden');
      }
    }

    hidePause() {
      if (this.screenPause) this.screenPause.classList.add('hidden');
    }

    setHudVisible(visible) {
      if (visible) {
        if (this.hudTop) this.hudTop.classList.remove('hidden');
        if (this.hudBottom) this.hudBottom.classList.remove('hidden');
      } else {
        if (this.hudTop) this.hudTop.classList.add('hidden');
        if (this.hudBottom) this.hudBottom.classList.add('hidden');
        if (this.bossHud) this.bossHud.classList.add('hidden');
        if (this.tutorialBubble) this.tutorialBubble.classList.add('hidden');
        if (this.studyBanner) this.studyBanner.classList.add('hidden');
      }
    }

    updateHUD(state) {
      if (this.stabilityBar) this.stabilityBar.style.width = `${Math.max(0, state.stability)}%`;
      if (this.stabilityVal) this.stabilityVal.textContent = `${Math.round(state.stability)}%`;

      if (this.astraBar) this.astraBar.style.width = `${Math.max(0, state.astraForce)}%`;
      if (this.astraVal) this.astraVal.textContent = `${Math.round(state.astraForce)}%`;

      const arcCircumference = 339.29;
      const arcOffset = arcCircumference * (1 - state.antiGravityMeter / 100);
      this.gravityArcFill.style.strokeDashoffset = arcOffset;

      if (state.gravityMode === 'flipped') {
        this.gravityStatusBadge.className = 'gravity-badge flipped-gravity';
        this.gravityStatusText.textContent = 'ANTI-GRAVITY: ACTIVE';
      } else {
        this.gravityStatusBadge.className = 'gravity-badge normal-gravity';
        this.gravityStatusText.textContent = 'GRAVITY: NORMAL';
      }

      const pad = (n) => String(n).padStart(2, '0');
      if (this.movesVal) this.movesVal.textContent = `${pad(state.moves)} / ${pad(state.parMoves)} (PAR)`;

      if (this.timerVal) {
        const m = Math.floor(state.timer / 60);
        const s = Math.floor(state.timer % 60);
        this.timerVal.textContent = `${pad(m)}:${pad(s)}`;
      }

      if (this.levelBadge) this.levelBadge.textContent = `LEVEL ${pad(state.levelId)}: ${state.levelName.toUpperCase()}`;
      if (this.hintCharges) this.hintCharges.textContent = `(${state.hintCharges})`;

      let reliqueHtml = '';
      for (let i = 0; i < state.maxReliques; i++) {
        if (i < state.collectedReliques) {
          reliqueHtml += '<span class="relique-gem earned">◆</span>';
        } else {
          reliqueHtml += '<span class="relique-gem empty">◇</span>';
        }
      }
      if (this.reliqueSlots) this.reliqueSlots.innerHTML = reliqueHtml;
      if (this.reliqueCountText) this.reliqueCountText.textContent = `${state.collectedReliques}/${state.maxReliques}`;

      if (state.canRun && (state.gameState === 'BUILD' || state.gameState === 'STUDY')) {
        if (this.btnRunAariv) this.btnRunAariv.classList.remove('disabled');
        if (this.btnRunSecondary) this.btnRunSecondary.classList.remove('disabled');
      } else {
        if (this.btnRunAariv) this.btnRunAariv.classList.add('disabled');
        if (this.btnRunSecondary) this.btnRunSecondary.classList.add('disabled');
      }

      // Emergency Skip Level (15 minutes global countdown)
      if (this.btnHudSkip) {
        const remainingSec = state.remainingSkipTime !== undefined
          ? state.remainingSkipTime
          : Math.max(0, 1800 - (state.levelPlayTime || 0));
        this.updateSkipButtonUI(state.skipUnlocked, remainingSec);
      }

      // 4-Minute Sanctum 10 Countdown Timer
      if (this.statBoxTimer && this.timerVal) {
        if (state.levelId === 10 && state.level10TimeRemaining !== undefined) {
          this.statBoxTimer.classList.remove('hidden');
          const rem = Math.max(0, Math.ceil(state.level10TimeRemaining));
          const m = Math.floor(rem / 60);
          const s = rem % 60;
          this.timerVal.textContent = `${pad(m)}:${pad(s)}`;
          if (rem <= 30) {
            this.statBoxTimer.classList.add('warning');
          } else {
            this.statBoxTimer.classList.remove('warning');
          }
        } else {
          this.statBoxTimer.classList.add('hidden');
        }
      }

      // Boss Hud permanently hidden per user request
      if (this.bossHud) {
        this.bossHud.classList.add('hidden');
      }
    }

    showStudyBanner(countdown) {
      if (this.studyBanner) this.studyBanner.classList.remove('hidden');
      if (this.studyCountdown) this.studyCountdown.textContent = Math.ceil(countdown);
    }

    hideStudyBanner() {
      if (this.studyBanner) this.studyBanner.classList.add('hidden');
    }

    showTutorial(title, text) {
      // User requested dialogue/tutorial popup at the top to be completely removed from all stages
      if (this.tutorialTitle) this.tutorialTitle.textContent = '';
      if (this.tutorialText) this.tutorialText.textContent = '';
      if (this.tutorialBubble) this.tutorialBubble.classList.add('hidden');
    }

    hideTutorial() {
      if (this.tutorialBubble) this.tutorialBubble.classList.add('hidden');
    }

    updateSkipButtonUI(isUnlocked, remainingSec) {
      if (!this.btnHudSkip) return;

      const pad = (n) => String(n).padStart(2, '0');
      const remSec = (typeof remainingSec === 'number' && !isNaN(remainingSec)) ? Math.max(0, Math.ceil(remainingSec)) : 1200;
      const shouldUnlock = (Boolean(isUnlocked) && remSec <= 0);

      if (shouldUnlock) {
        this.btnHudSkip.className = 'skip-chapter-pill hud-pill-btn skip-level-btn unlocked';
        this.btnHudSkip.title = '🌟 Astra Kripa: Skip Chapter & Complete Trial!';
        if (this.skipBtnText) this.skipBtnText.textContent = 'SKIP CHAPTER';
        if (this.skipStatusLabel) this.skipStatusLabel.textContent = 'Status:';
        if (this.skipBtnTimer) this.skipBtnTimer.textContent = 'READY';
      } else {
        this.btnHudSkip.className = 'skip-chapter-pill hud-pill-btn skip-level-btn locked';
        const m = Math.floor(remSec / 60);
        const s = Math.floor(remSec % 60);
        const timeStr = `${pad(m)}:${pad(s)}`;
        this.btnHudSkip.title = `Skip Chapter: Available in ${timeStr}`;
        if (this.skipBtnText) this.skipBtnText.textContent = 'SKIP CHAPTER';
        if (this.skipStatusLabel) this.skipStatusLabel.textContent = 'Available in:';
        if (this.skipBtnTimer) this.skipBtnTimer.textContent = timeStr;
      }
    }

    showLevelIntroBanner(level, duration = 2500) {
      if (!this.levelIntroToast || !level) return;
      this.levelIntroToast.innerHTML = `
        <span style="color: #ffd700; font-weight: 800;">LEVEL ${level.id}: ${level.name.toUpperCase()}</span>
        <span>• ${level.objective}</span>
        <span class="par-tag">• PAR: ${level.parMoves} MOVES</span>
      `;
      this.levelIntroToast.classList.remove('hidden');
      clearTimeout(this.levelIntroTimer);
      this.levelIntroTimer = setTimeout(() => {
        if (this.levelIntroToast) {
          this.levelIntroToast.classList.add('hidden');
        }
      }, duration);
    }

    pulseGravityButton() {
      if (!this.btnGravityFlip) return;
      this.btnGravityFlip.classList.add('pulsing-gravity');
      clearTimeout(this.gravityPulseTimer);
      this.gravityPulseTimer = setTimeout(() => {
        if (this.btnGravityFlip) {
          this.btnGravityFlip.classList.remove('pulsing-gravity');
        }
      }, 2500);
    }

    showToast(message, duration = 2500) {
      if (this.toastText) this.toastText.textContent = message;
      if (this.toastBanner) this.toastBanner.classList.remove('hidden');
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => {
        if (this.toastBanner) this.toastBanner.classList.add('hidden');
      }, duration);
    }

    startIntroTypewriter() {
      const lines = [
        "Pracheen Mandir ki gupt shakti... The sacred ruins of Astrokalp stand in eternal silence.",
        "Underneath the fallen shikharas lies the celestial Gravity Map, waiting for its true guardian.",
        "Aariv raises his hand—the glowing Palm Mark blazes with radiant cosmic light!",
        "As his palm touches the central stone slab, the dormant runic conduits awaken with golden fire!",
        "Turn the sacred stones, invert the heavens, and forge the path to the eternal sanctuary!"
      ];

      const container = document.getElementById('intro-typewriter-text');
      container.innerHTML = '';
      let lineIdx = 0;
      let charIdx = 0;

      clearInterval(this.typewriterInterval);
      this.typewriterInterval = setInterval(() => {
        if (lineIdx >= lines.length) {
          clearInterval(this.typewriterInterval);
          return;
        }

        const currentLine = lines[lineIdx];
        if (charIdx === 0) {
          const p = document.createElement('p');
          p.id = `intro-line-${lineIdx}`;
          p.style.marginBottom = '8px';
          container.appendChild(p);
        }

        const pElem = document.getElementById(`intro-line-${lineIdx}`);
        pElem.textContent = currentLine.substring(0, charIdx + 1);
        charIdx++;

        if (charIdx >= currentLine.length) {
          lineIdx++;
          charIdx = 0;
        }
      }, 25);
    }

    renderLevelSelectGrid() {
      this.levelGrid.innerHTML = '';
      const levels = this.game.levels;
      const progress = this.game.getProgress();

      levels.forEach((lvl, idx) => {
        const card = document.createElement('div');
        const isLocked = idx > 0 && !progress.unlocked[lvl.id];
        const starsEarned = progress.stars[lvl.id] || 0;

        card.className = `level-card ${isLocked ? 'locked' : 'unlocked'} ${lvl.isBoss ? 'boss-card' : ''}`;
        
        let starsHtml = '';
        for (let s = 1; s <= 3; s++) {
          starsHtml += `<span class="star-mini ${s <= starsEarned ? 'earned' : 'empty'}">★</span>`;
        }

        const padId = lvl.id < 10 ? '0' + lvl.id : String(lvl.id);
        card.innerHTML = `
          <div class="card-ornament-corner top-left">✦</div>
          <div class="card-ornament-corner top-right">✦</div>
          <span class="level-num">${padId}</span>
          <span class="level-name-mini">${lvl.name}</span>
          <div class="level-card-footer">
            ${isLocked ? '<span class="lock-indicator">🔒 LOCKED</span>' : `<div class="level-stars-mini">${starsHtml}</div>`}
          </div>
        `;

        if (!isLocked) {
          card.addEventListener('click', () => {
            this.game.loadLevelById(lvl.id);
          });
        }

        this.levelGrid.appendChild(card);
      });
    }

    showResultModal(result) {
      this.showScreen('result');

      const isFinalLevel = (this.game && this.game.currentLevelIndex >= this.game.levels.length - 1) ||
                           (result && (result.isChapterComplete || result.isChapterWin)) ||
                           (this.game && this.game.chapterCompleted);
      const resultTitle = document.querySelector('#screen-result .result-title');
      if (resultTitle) {
        resultTitle.textContent = isFinalLevel ? '✦ VICTORY: ALL SANCTUMS CLEARED ✦' : '✦ TRIAL COMPLETE ✦';
      }
      const nextBtn = document.getElementById('btn-result-next');
      const nextBtnText = document.querySelector('#btn-result-next .gold-btn-text');
      if (nextBtnText) {
        nextBtnText.textContent = isFinalLevel ? 'NEXT CHAPTER' : 'NEXT LEVEL';
      }
      if (nextBtn) {
        nextBtn.title = isFinalLevel ? 'Proceed to Next Chapter' : 'Next Sanctum';
      }

      if (this.resultMoves) this.resultMoves.textContent = `${result.moves} / ${result.parMoves} (PAR)`;
      const m = Math.floor(result.time / 60);
      const s = Math.floor(result.time % 60);
      const pad = (n) => String(n).padStart(2, '0');
      if (this.resultTime) this.resultTime.textContent = `${pad(m)}:${pad(s)}`;
      if (this.resultBonus) this.resultBonus.textContent = `+${result.bonusPoints}`;

      let reliqueStr = '[ ';
      for (let i = 0; i < result.maxReliques; i++) {
        reliqueStr += (i < result.reliques) ? '◆ ' : '◇ ';
      }
      reliqueStr += ']';
      if (this.resultReliques) this.resultReliques.textContent = reliqueStr;

      const starSlots = document.querySelectorAll('#screen-result .star-slot');
      starSlots.forEach((slot, idx) => {
        slot.classList.remove('earned');
        if (idx < result.stars) {
          setTimeout(() => {
            slot.classList.add('earned');
          }, 300 + idx * 280);
        }
      });
    }
  }

  // Register in global namespace
  window.Astrokalp = window.Astrokalp || {};
  window.Astrokalp.HUDManager = HUDManager;

})(typeof window !== 'undefined' ? window : this);
