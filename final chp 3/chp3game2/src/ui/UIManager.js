/**
 * UIManager: Manages HUD rendering, meters, overlays, modals, and user interactions
 * adhering to The Vayu Astra full-game fantasy UI/UX design system.
 */
class UIManager {
  constructor(game) {
    this.game = game;

    // --- HUD Elements ---
    this.healthValue = document.getElementById('health-value');
    this.healthFill = document.getElementById('health-fill');
    this.energyValue = document.getElementById('energy-value');
    this.energyFill = document.getElementById('energy-fill');
    this.livesValue = document.getElementById('lives-value');
    this.flightStateBadge = document.getElementById('flight-state');

    // Compact Objective HUD
    this.questTitle = document.getElementById('quest-title');
    this.questDesc = document.getElementById('quest-desc');
    this.ringsTracker = document.getElementById('rings-tracker');
    this.ringsCount = document.getElementById('rings-count');
    this.nextStepText = document.getElementById('next-step-text');
    this.ringDots = [
      document.getElementById('ring-dot-0'),
      document.getElementById('ring-dot-1'),
      document.getElementById('ring-dot-2')
    ];

    // Interaction & Alerts
    this.interactPrompt = document.getElementById('interact-prompt');
    this.interactText = document.getElementById('interact-text');
    this.announcementBanner = document.getElementById('announcement-banner');
    this.checkpointToast = document.getElementById('checkpoint-toast');

    // Radar & Counters
    this.radarCanvas = document.getElementById('radar-canvas');
    this.radarCtx = this.radarCanvas?.getContext('2d');
    this.sanctuaryDistance = document.getElementById('sanctuary-distance');
    this.collectiblesTracker = document.getElementById('collectibles-tracker');

    // --- Screens & Modals ---
    this.mainMenu = document.getElementById('main-menu');
    this.loadingScreen = document.getElementById('loading-screen');
    this.loadingBarFill = document.getElementById('loading-bar-fill');
    this.loadingPercent = document.getElementById('loading-percent');

    this.pauseMenu = document.getElementById('pause-menu');
    this.controlsModal = document.getElementById('controls-modal');
    this.settingsModal = document.getElementById('settings-modal');
    this.creditsModal = document.getElementById('credits-modal');

    this.deathScreen = document.getElementById('death-screen');
    this.deathHearts = document.getElementById('death-hearts');
    this.deathReason = document.getElementById('death-reason');
    this.deathLivesNotice = document.getElementById('death-lives-notice');

    this.gameOverScreen = document.getElementById('game-over-screen');
    this.victoryScreen = document.getElementById('victory-screen');
    this.victoryStats = document.getElementById('victory-stats');

    // --- Buttons ---
    this.btnStart = document.getElementById('btn-start');
    this.btnContinue = document.getElementById('btn-continue');
    this.btnControlsInfo = document.getElementById('btn-controls-info');
    this.btnCloseControls = document.getElementById('btn-close-controls');

    this.btnSettingsMain = document.getElementById('btn-settings-main');
    this.btnSettingsPause = document.getElementById('btn-settings-pause');
    this.btnSettingsClose = document.getElementById('btn-settings-close');
    this.btnSettingsApply = document.getElementById('btn-settings-apply');
    this.btnSettingsReset = document.getElementById('btn-settings-reset');

    this.btnCreditsMain = document.getElementById('btn-credits-main');
    this.btnCloseCredits = document.getElementById('btn-close-credits');
    this.btnExitMain = document.getElementById('btn-exit-main');

    this.btnResume = document.getElementById('btn-resume');
    this.btnRespawnCheckpoint = document.getElementById('btn-checkpoint-respawn');
    this.btnRestartAll = document.getElementById('btn-restart-all');
    this.btnQuitMenu = document.getElementById('btn-quit-menu');

    this.btnRespawnNow = document.getElementById('btn-respawn-now');
    this.btnDeathMainMenu = document.getElementById('btn-death-main-menu');
    this.btnGameOverRestart = document.getElementById('btn-game-over-restart');
    this.btnGameOverMenu = document.getElementById('btn-game-over-menu');
    this.btnPlayAgain = document.getElementById('btn-play-again');
    this.btnVictoryMenu = document.getElementById('btn-victory-menu');
    this.soundBtn = document.getElementById('sound-btn');

    // Settings Controls
    this.settingSensitivity = document.getElementById('setting-sensitivity');
    this.settingSensitivityVal = document.getElementById('setting-sensitivity-val');
    this.settingInvertCam = document.getElementById('setting-invert-cam');
    this.settingVolume = document.getElementById('setting-volume');
    this.settingVolumeVal = document.getElementById('setting-volume-val');
    this.settingSfx = document.getElementById('setting-sfx');
    this.settingBrightness = document.getElementById('setting-brightness');
    this.settingBrightnessVal = document.getElementById('setting-brightness-val');
    this.settingFullscreen = document.getElementById('setting-fullscreen');
    this.settingResolution = document.getElementById('setting-resolution');

    // Skip Stage Elements & Timer State
    this.skipStageContainer = document.getElementById('skip-stage-container');
    this.btnSkipStage = document.getElementById('btn-skip-stage');
    this.skipStageIcon = this.btnSkipStage ? this.btnSkipStage.querySelector('.skip-stage-icon') : null;
    this.skipStageLabel = this.btnSkipStage ? this.btnSkipStage.querySelector('.skip-stage-label') : null;
    this.skipStageTimer = document.getElementById('skip-stage-timer');
    this.nextChapterScreen = document.getElementById('next-chapter-screen');
    this.btnNextChapterMenu = document.getElementById('btn-next-chapter-menu');

    this.stageDuration = 900; // exactly 15 minutes = 900 seconds
    this.stageTimerActive = false;
    this.skipUnlocked = false;
    this.stageStartTime = 0;
    this.stagePausedTime = 0;
    this.pauseStartTimestamp = null;
    this.isSkipping = false;
    this.currentStageId = null;

    this.announcementTimeout = null;
    this.checkpointToastTimeout = null;
    this.currentPlatformId = 1;
    this.currentRingsCleared = 0;

    this.setupListeners();
    this.setupModalTabs();
    this.initSettingsValues();
  }

  setupListeners() {
    // 1. Main Menu Buttons
    this.btnStart?.addEventListener('click', () => {
      this.showLoadingScreen(() => {
        this.hideAllScreens();
        this.game.startNewJourney();
      });
    });

    this.btnContinue?.addEventListener('click', () => {
      this.showLoadingScreen(() => {
        this.hideAllScreens();
        this.game.continueJourney();
      });
    });

    this.btnControlsInfo?.addEventListener('click', () => {
      this.controlsModal?.classList.remove('hidden');
    });

    this.btnCloseControls?.addEventListener('click', () => {
      this.controlsModal?.classList.add('hidden');
    });

    this.btnSettingsMain?.addEventListener('click', () => {
      this.settingsModal?.classList.remove('hidden');
    });

    this.btnSettingsPause?.addEventListener('click', () => {
      this.settingsModal?.classList.remove('hidden');
    });

    this.btnSettingsClose?.addEventListener('click', () => {
      this.settingsModal?.classList.add('hidden');
    });

    this.btnCreditsMain?.addEventListener('click', () => {
      this.creditsModal?.classList.remove('hidden');
    });

    this.btnCloseCredits?.addEventListener('click', () => {
      this.creditsModal?.classList.add('hidden');
    });

    this.btnExitMain?.addEventListener('click', () => {
      this.showAnnouncement('To exit, close this browser tab or press Ctrl+W.', 3000);
    });

    // 2. Pause Menu Buttons
    this.btnResume?.addEventListener('click', () => {
      this.game.togglePause(false);
    });

    this.btnRespawnCheckpoint?.addEventListener('click', () => {
      this.game.togglePause(false);
      this.game.respawnPlayer('Voluntary Checkpoint Recall');
    });

    this.btnRestartAll?.addEventListener('click', () => {
      this.game.togglePause(false);
      this.showLoadingScreen(() => {
        this.game.startNewJourney();
      });
    });

    this.btnQuitMenu?.addEventListener('click', () => {
      this.stopStageTimer();
      this.game.togglePause(false);
      this.game.hasStarted = false;
      this.hideAllScreens();
      this.showMainMenu(true);
    });

    // 3. Death & Game Over Buttons
    this.btnRespawnNow?.addEventListener('click', () => {
      this.hideDeathScreen();
      this.game.respawnPlayer();
    });

    this.btnDeathMainMenu?.addEventListener('click', () => {
      this.stopStageTimer();
      this.hideDeathScreen();
      this.game.hasStarted = false;
      this.showMainMenu(true);
    });

    this.btnGameOverRestart?.addEventListener('click', () => {
      this.hideGameOverScreen();
      this.showLoadingScreen(() => {
        this.game.startNewJourney();
      });
    });

    this.btnGameOverMenu?.addEventListener('click', () => {
      this.stopStageTimer();
      this.hideGameOverScreen();
      this.game.hasStarted = false;
      this.showMainMenu(false);
    });

    // 4. Victory Screen Buttons
    this.btnPlayAgain?.addEventListener('click', (e) => {
      e?.stopPropagation();
      this.handleContinueToNextChapter();
    });

    this.btnVictoryMenu?.addEventListener('click', () => {
      this.stopStageTimer();
      this.hideVictoryScreen();
      this.game.hasStarted = false;
      this.showMainMenu(false);
    });

    // 4b. Next Chapter Placeholder Menu Button
    this.btnNextChapterMenu?.addEventListener('click', (e) => {
      e?.stopPropagation();
      this.isNavigatingToNextChapter = false;
      this.hideNextChapterScreen();
      this.game.hasStarted = false;
      this.showMainMenu(true);
    });

    // 5. Skip Stage Button (Unlocked after 15-Minute Countdown)
    this.btnSkipStage?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.handleSkipStageClick();
    });

    // 6. Sound Toggle Button
    this.soundBtn?.addEventListener('click', () => {
      if (this.game.sounds) {
        const enabled = this.game.sounds.toggleSound();
        this.soundBtn.textContent = enabled ? '🔊' : '🔇';
        if (this.settingSfx) this.settingSfx.checked = enabled;
      }
    });

    // 6. Settings Inputs Live Binding
    this.settingSensitivity?.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      if (this.settingSensitivityVal) this.settingSensitivityVal.textContent = `${val}%`;
      this.applyCameraSensitivity(val);
    });

    this.settingInvertCam?.addEventListener('change', (e) => {
      this.applyInvertCam(e.target.checked);
    });

    this.settingVolume?.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      if (this.settingVolumeVal) this.settingVolumeVal.textContent = `${val}%`;
      this.applyMasterVolume(val);
    });

    this.settingSfx?.addEventListener('change', (e) => {
      if (this.game.sounds) {
        if (this.game.sounds.enabled !== e.target.checked) {
          const enabled = this.game.sounds.toggleSound();
          if (this.soundBtn) this.soundBtn.textContent = enabled ? '🔊' : '🔇';
        }
      }
    });

    this.settingBrightness?.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      if (this.settingBrightnessVal) this.settingBrightnessVal.textContent = `${val}%`;
      this.applyBrightness(val);
    });

    this.settingFullscreen?.addEventListener('change', (e) => {
      if (e.target.checked) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
        }
      }
    });

    this.settingResolution?.addEventListener('change', (e) => {
      this.game.applyResolution(e.target.value);
    });

    this.btnSettingsApply?.addEventListener('click', () => {
      this.settingsModal?.classList.add('hidden');
      this.showAnnouncement('Settings Applied', 1500);
    });

    this.btnSettingsReset?.addEventListener('click', () => {
      this.resetSettingsValues();
      this.showAnnouncement('Settings Reset to Defaults', 1500);
    });
  }

  setupModalTabs() {
    // Flight Guide Tabs
    const guideTabs = document.querySelectorAll('.guide-tab-btn');
    guideTabs.forEach(btn => {
      btn.addEventListener('click', () => {
        guideTabs.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-tab');
        document.querySelectorAll('.guide-tab-panel').forEach(p => p.classList.remove('active'));
        const panel = document.getElementById(targetId);
        if (panel) panel.classList.add('active');
      });
    });

    // Settings Modal Tabs
    const settingsTabs = document.querySelectorAll('.settings-tab-btn');
    settingsTabs.forEach(btn => {
      btn.addEventListener('click', () => {
        settingsTabs.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-tab');
        document.querySelectorAll('.settings-tab-panel').forEach(p => p.classList.remove('active'));
        const panel = document.getElementById(targetId);
        if (panel) panel.classList.add('active');
      });
    });
  }

  initSettingsValues() {
    if (this.settingSensitivity) this.settingSensitivity.value = 40;
    if (this.settingSensitivityVal) this.settingSensitivityVal.textContent = '40%';
    if (this.settingVolume) this.settingVolume.value = 80;
    if (this.settingVolumeVal) this.settingVolumeVal.textContent = '80%';
    if (this.settingBrightness) this.settingBrightness.value = 50;
    if (this.settingBrightnessVal) this.settingBrightnessVal.textContent = '50%';
    if (this.settingSfx) this.settingSfx.checked = true;
    if (this.settingInvertCam) this.settingInvertCam.checked = false;
    if (this.settingResolution) this.settingResolution.value = 'native';
  }

  resetSettingsValues() {
    this.initSettingsValues();
    this.applyCameraSensitivity(40);
    this.applyInvertCam(false);
    this.applyBrightness(50);
    this.applyMasterVolume(80);
    this.game?.applyResolution('native');
  }

  applyCameraSensitivity(percent) {
    if (!this.game?.cameraController) return;
    // Map 10%-100% to 0.00008 - 0.00065
    const factor = percent / 40.0;
    const baseSensitivityX = 0.00026;
    const baseSensitivityY = 0.00022;
    const signY = this.settingInvertCam?.checked ? -1 : 1;
    this.game.cameraController.mouseSensitivityX = baseSensitivityX * factor;
    this.game.cameraController.mouseSensitivityY = baseSensitivityY * factor * signY;
  }

  applyInvertCam(inverted) {
    if (!this.game?.cameraController) return;
    const baseSensitivityY = Math.abs(this.game.cameraController.mouseSensitivityY) || 0.00022;
    this.game.cameraController.mouseSensitivityY = baseSensitivityY * (inverted ? -1 : 1);
  }

  applyBrightness(percent) {
    if (!this.game?.renderer) return;
    // Map 20%-100% to exposure 0.7 - 1.8
    const exposure = 0.6 + (percent / 100.0) * 1.1;
    this.game.renderer.toneMappingExposure = exposure;
  }

  applyMasterVolume(percent) {
    if (!this.game?.sounds?.windGain?.gain) return;
    const vol = (percent / 100.0) * 0.15;
    this.game.sounds.windGain.gain.value = vol;
  }

  showLoadingScreen(onComplete) {
    if (!this.loadingScreen) {
      if (onComplete) onComplete();
      return;
    }

    this.loadingScreen.classList.remove('hidden');
    if (this.loadingBarFill) this.loadingBarFill.style.width = '0%';
    if (this.loadingPercent) this.loadingPercent.textContent = '0%';

    let progress = 0;
    const interval = setInterval(() => {
      progress += 12;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        if (this.loadingBarFill) this.loadingBarFill.style.width = '100%';
        if (this.loadingPercent) this.loadingPercent.textContent = '100%';
        setTimeout(() => {
          this.loadingScreen.classList.add('hidden');
          if (onComplete) onComplete();
        }, 300);
      } else {
        if (this.loadingBarFill) this.loadingBarFill.style.width = `${progress}%`;
        if (this.loadingPercent) this.loadingPercent.textContent = `${progress}%`;
      }
    }, 45);
  }

  showMainMenu(hasSave = false) {
    this.stopStageTimer();
    this.mainMenu?.classList.remove('hidden');
    if (this.btnContinue) {
      this.btnContinue.style.display = hasSave ? 'flex' : 'none';
    }
  }

  hideMainMenu() {
    this.mainMenu?.classList.add('hidden');
  }

  showPauseMenu() {
    this.pauseMenu?.classList.remove('hidden');
  }

  hidePauseMenu() {
    this.pauseMenu?.classList.add('hidden');
    this.settingsModal?.classList.add('hidden');
    this.controlsModal?.classList.add('hidden');
  }

  showDeathScreen(reason = 'Fell into the boundless abyss', livesRemaining = 0) {
    if (this.deathReason) this.deathReason.textContent = reason;
    if (this.deathHearts) {
      let hearts = '';
      for (let i = 0; i < 3; i++) {
        hearts += (i < livesRemaining) ? '❤️ ' : '🖤 ';
      }
      this.deathHearts.textContent = hearts.trim();
    }
    if (this.deathLivesNotice) {
      this.deathLivesNotice.innerHTML = `You have <strong style="color: var(--primary-gold);">${livesRemaining}</strong> celestial ${livesRemaining === 1 ? 'life' : 'lives'} remaining. The winds will restore your spirit at the shrine.`;
    }
    this.deathScreen?.classList.remove('hidden');
  }

  hideDeathScreen() {
    this.deathScreen?.classList.add('hidden');
  }

  showGameOverScreen() {
    this.stopStageTimer();
    this.gameOverScreen?.classList.remove('hidden');
  }

  hideGameOverScreen() {
    this.gameOverScreen?.classList.add('hidden');
  }

  showVictoryScreen(shards, totalShards, rings, platforms = 5, lives = 3) {
    this.stopStageTimer();
    if (this.victoryStats) {
      this.victoryStats.innerHTML = `
        <div style="margin-bottom: 8px; font-size: 15px; font-weight: 700; color: #38ef7d; letter-spacing: 1px;">
          ✦ CHAPTER 3 COMPLETED — VAYU ASTRA RESTORED ✦
        </div>
        Progression Platforms Activated: <strong style="color: var(--primary-gold);">${platforms} / 5</strong><br>
        Aerial Rings Traversed: <strong style="color: var(--wind-blue);">${rings} / 15</strong><br>
        Wind Shards Gathered: <strong style="color: #38ef7d;">${shards} / ${totalShards}</strong><br>
        Celestial Lives Preserved: <strong>${lives} / 3</strong><br>
        Master Rank: <strong style="color: var(--primary-gold);">Grand Celestial Glider</strong>
      `;
    }
    this.victoryScreen?.classList.remove('hidden');
  }

  hideVictoryScreen() {
    this.victoryScreen?.classList.add('hidden');
  }

  hideAllScreens() {
    this.hideMainMenu();
    this.hidePauseMenu();
    this.hideDeathScreen();
    this.hideGameOverScreen();
    this.hideVictoryScreen();
    this.hideNextChapterScreen();
    this.settingsModal?.classList.add('hidden');
    this.controlsModal?.classList.add('hidden');
    this.creditsModal?.classList.add('hidden');
  }

  updatePlayerHUD(health, maxHealth, energy, maxEnergy, state, lives = 3) {
    const healthPercent = Math.max(0, Math.min(100, (health / maxHealth) * 100));
    const energyPercent = Math.max(0, Math.min(100, (energy / maxEnergy) * 100));

    if (this.healthValue) this.healthValue.textContent = `${Math.ceil(health)} / ${maxHealth}`;
    if (this.healthFill) this.healthFill.style.width = `${healthPercent}%`;

    if (this.energyValue) this.energyValue.textContent = `${Math.ceil(energyPercent)}%`;
    if (this.energyFill) this.energyFill.style.width = `${energyPercent}%`;

    if (this.livesValue) {
      let hearts = '';
      for (let i = 0; i < 3; i++) {
        hearts += (i < lives) ? '❤️ ' : '🖤 ';
      }
      this.livesValue.textContent = hearts.trim();
    }

    if (this.flightStateBadge) {
      this.flightStateBadge.textContent = state;
      if (state === 'Gliding') {
        this.flightStateBadge.style.borderColor = 'var(--wind-blue)';
        this.flightStateBadge.style.color = 'var(--wind-blue)';
        this.flightStateBadge.style.boxShadow = '0 0 10px var(--wind-blue-glow)';
      } else if (state === 'Wind Boosted') {
        this.flightStateBadge.style.borderColor = '#38ef7d';
        this.flightStateBadge.style.color = '#38ef7d';
        this.flightStateBadge.style.boxShadow = '0 0 10px rgba(56, 239, 125, 0.4)';
      } else {
        this.flightStateBadge.style.borderColor = 'rgba(255,255,255,0.25)';
        this.flightStateBadge.style.color = 'var(--text-muted)';
        this.flightStateBadge.style.boxShadow = 'none';
      }
    }
  }

  updateQuestUI(objective) {
    if (!objective) return;
    if (this.questTitle) this.questTitle.textContent = objective.title;
    if (this.questDesc) this.questDesc.textContent = objective.desc;

    // Match platform ID from objective ID (e.g. obj_platform_1 -> 1)
    const match = objective.id.match(/\d+/);
    if (match) {
      this.currentPlatformId = parseInt(match[0], 10);
    }

    this.updateRingDotsDisplay();
  }

  updateRingsTracker(current, target = 3, platformId = 1, totalTraversed = 0) {
    this.currentRingsCleared = current;
    this.currentPlatformId = platformId;

    if (this.ringsCount) {
      this.ringsCount.textContent = `Rings Cleared: ${current} / ${target}`;
    }

    this.updateRingDotsDisplay();

    // Update next step hint
    if (this.nextStepText) {
      if (current < target) {
        this.nextStepText.textContent = `Next: Pass through Ring ${current + 1}`;
      } else if (platformId < 5) {
        this.nextStepText.textContent = `Next: Land on Platform ${platformId} Altar`;
      } else {
        this.nextStepText.textContent = `Next: Step into Celestial Sun Portal`;
      }
    }
  }

  updateRingDotsDisplay() {
    if (!this.ringDots) return;
    this.ringDots.forEach((dot, index) => {
      if (dot) {
        if (index < this.currentRingsCleared) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      }
    });
  }

  updateCollectibles(collected, total) {
    if (this.collectiblesTracker) {
      this.collectiblesTracker.textContent = `Wind Shards: ${collected} / ${total}`;
    }
  }

  updateSanctuaryDistance(distMeters) {
    if (this.sanctuaryDistance) {
      this.sanctuaryDistance.textContent = `${Math.round(distMeters)} m`;
    }
  }

  updateRadar(playerPos, playerHeading, sanctuaryPos) {
    if (!this.radarCtx || !this.radarCanvas || !playerPos || !sanctuaryPos) return;
    const ctx = this.radarCtx;
    const w = this.radarCanvas.width;
    const h = this.radarCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const radius = w / 2 - 4;

    ctx.clearRect(0, 0, w, h);

    // 1. Concentric gold radar range rings
    ctx.strokeStyle = 'rgba(245, 176, 65, 0.35)';
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.45, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.85, 0, Math.PI * 2);
    ctx.stroke();

    // 2. Crosshairs
    ctx.beginPath();
    ctx.moveTo(cx, 4);
    ctx.lineTo(cx, h - 4);
    ctx.moveTo(4, cy);
    ctx.lineTo(w - 4, cy);
    ctx.stroke();

    // 3. Direction to sanctuary relative to player heading
    const dx = sanctuaryPos.x - playerPos.x;
    const dz = sanctuaryPos.z - playerPos.z;
    const angleToTarget = Math.atan2(dx, dz);
    const relAngle = angleToTarget - playerHeading;

    // Blip position clamped within radar circle
    const blipDist = radius * 0.75;
    const bx = cx + Math.sin(relAngle) * blipDist;
    const by = cy - Math.cos(relAngle) * blipDist;

    // Draw glowing cyan beacon blip
    ctx.save();
    ctx.fillStyle = '#00d2ff';
    ctx.shadowColor = '#00d2ff';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(bx, by, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4. Center player indicator (golden forward arrow)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = '#f5b041';
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.lineTo(3.5, 4);
    ctx.lineTo(-3.5, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  showCheckpointToast(checkpointName = 'Celestial Shrine') {
    if (!this.checkpointToast) return;
    const titleEl = this.checkpointToast.querySelector('.checkpoint-title');
    const descEl = this.checkpointToast.querySelector('.checkpoint-desc');
    if (titleEl) titleEl.textContent = 'CHECKPOINT ACTIVATED';
    if (descEl) descEl.textContent = `${checkpointName} attuned. You will respawn here if you fall.`;

    this.checkpointToast.classList.add('visible');
    clearTimeout(this.checkpointToastTimeout);
    this.checkpointToastTimeout = setTimeout(() => {
      this.checkpointToast.classList.remove('visible');
    }, 4000);
  }

  showInteractPrompt(text = 'Interact') {
    if (this.interactText) this.interactText.textContent = text;
    this.interactPrompt?.classList.add('visible');
  }

  hideInteractPrompt() {
    this.interactPrompt?.classList.remove('visible');
  }

  showAnnouncement(msg, duration = 3000) {
    if (this.announcementBanner) {
      this.announcementBanner.textContent = msg;
      this.announcementBanner.classList.add('visible');
      clearTimeout(this.announcementTimeout);
      this.announcementTimeout = setTimeout(() => {
        this.announcementBanner.classList.remove('visible');
      }, duration);
    }
  }

  // =========================================================================
  // 15-MINUTE CHAPTER SKIP LOCK & NEXT-CHAPTER FLOW
  // =========================================================================

  startStageTimer(stageId = 'chapter_3') {
    this.currentStageId = stageId;
    this.stageDuration = 900; // exactly 15 minutes = 900 seconds
    this.stageTimerActive = true;
    this.skipUnlocked = false;
    this.isSkipping = false;
    this.stageStartTime = performance.now();
    this.stagePausedTime = 0;
    this.pauseStartTimestamp = null;

    if (this.btnSkipStage) {
      this.btnSkipStage.disabled = true;
      this.btnSkipStage.setAttribute('aria-disabled', 'true');
      this.btnSkipStage.classList.add('locked');
      this.btnSkipStage.classList.remove('unlocked');
      this.btnSkipStage.title = 'Skip Chapter (Locked: requires 15 minutes of active gameplay)';
    }
    if (this.skipStageIcon) {
      this.skipStageIcon.textContent = '🔒';
    }
    if (this.skipStageLabel) {
      this.skipStageLabel.textContent = 'SKIP LOCKED';
    }
    if (this.skipStageTimer) {
      this.skipStageTimer.textContent = '15:00';
    }
    if (this.skipStageContainer) {
      this.skipStageContainer.classList.remove('hidden');
    }
  }

  pauseStageTimer() {
    if (this.stageTimerActive && !this.pauseStartTimestamp) {
      this.pauseStartTimestamp = performance.now();
    }
  }

  resumeStageTimer() {
    if (this.stageTimerActive && this.pauseStartTimestamp) {
      this.stagePausedTime += (performance.now() - this.pauseStartTimestamp);
      this.pauseStartTimestamp = null;
    }
  }

  stopStageTimer() {
    this.stageTimerActive = false;
    this.pauseStartTimestamp = null;
    if (this.btnSkipStage) {
      this.btnSkipStage.disabled = true;
      this.btnSkipStage.setAttribute('aria-disabled', 'true');
    }
    if (this.skipStageContainer) {
      this.skipStageContainer.classList.add('hidden');
    }
  }

  updateStageTimer() {
    // If timer is not active or chapter has finished/stopped, do nothing
    if (!this.stageTimerActive || !this.game.hasStarted || this.game.isGameOver || this.game.progression?.isGameWon) {
      return;
    }

    let pausedDelta = this.stagePausedTime;
    if (this.pauseStartTimestamp) {
      pausedDelta += (performance.now() - this.pauseStartTimestamp);
    }

    const elapsedSec = (performance.now() - this.stageStartTime - pausedDelta) / 1000;
    const remainingSec = Math.max(0, this.stageDuration - elapsedSec);

    const mins = Math.floor(remainingSec / 60);
    const secs = Math.floor(remainingSec % 60);
    const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    if (!this.skipUnlocked) {
      if (this.skipStageTimer && this.skipStageTimer.textContent !== timeStr) {
        this.skipStageTimer.textContent = timeStr;
      }

      // When countdown reaches zero, unlock the button!
      if (remainingSec <= 0) {
        this.skipUnlocked = true;
        this.stageTimerActive = false; // Countdown finished

        if (this.btnSkipStage) {
          this.btnSkipStage.disabled = false;
          this.btnSkipStage.removeAttribute('aria-disabled');
          this.btnSkipStage.classList.remove('locked');
          this.btnSkipStage.classList.add('unlocked');
          this.btnSkipStage.title = 'Click to skip the entire chapter!';
        }
        if (this.skipStageIcon) {
          this.skipStageIcon.textContent = '⚡';
        }
        if (this.skipStageLabel) {
          this.skipStageLabel.textContent = 'SKIP CHAPTER';
        }
        if (this.skipStageTimer) {
          this.skipStageTimer.textContent = 'READY';
        }
        this.showAnnouncement('CHAPTER SKIP UNLOCKED! You may now skip Chapter 3.', 4000);
      }
    }
  }

  handleSkipStageClick() {
    // 1. Validate that chapter is active and skipping is unlocked
    if (!this.skipUnlocked) {
      return;
    }
    if (!this.game.hasStarted || this.game.isPaused || this.game.isGameOver || this.game.progression?.isGameWon) {
      return;
    }
    if (this.isSkipping) {
      return;
    }

    // 2. Prevent duplicate skip requests
    this.isSkipping = true;
    if (this.btnSkipStage) {
      this.btnSkipStage.disabled = true;
      this.btnSkipStage.setAttribute('aria-disabled', 'true');
    }

    // 3. Stop and clean up the countdown
    this.stopStageTimer();

    // 4. Mark all 5 platforms, 15 rings, objectives complete and invoke existing whole-chapter completion pathway
    const skipped = this.game.progression?.skipEntireChapter();
    if (!skipped) {
      this.isSkipping = false;
    }
  }

  handleContinueToNextChapter() {
    // Prevent duplicate navigation from repeated clicks
    if (this.isNavigatingToNextChapter) return;
    this.isNavigatingToNextChapter = true;

    // 1. Validate that chapter is complete
    if (!this.game.progression?.isGameWon) {
      this.isNavigatingToNextChapter = false;
      return;
    }

    // 2. Navigate to Chapter 3 Scene 69
    window.location.href = '../chp3-69.html';
  }

  showNextChapterScreen() {
    if (this.nextChapterScreen) {
      this.nextChapterScreen.classList.remove('hidden');
    }
  }

  hideNextChapterScreen() {
    if (this.nextChapterScreen) {
      this.nextChapterScreen.classList.add('hidden');
    }
  }

  setStageDurationForTesting(seconds) {
    this.stageDuration = seconds;
    this.stageStartTime = performance.now();
    this.stagePausedTime = 0;
    this.pauseStartTimestamp = null;
    this.skipUnlocked = false;
    this.stageTimerActive = true;
    if (this.btnSkipStage) {
      this.btnSkipStage.disabled = true;
      this.btnSkipStage.setAttribute('aria-disabled', 'true');
      this.btnSkipStage.classList.add('locked');
      this.btnSkipStage.classList.remove('unlocked');
    }
    if (this.skipStageIcon) this.skipStageIcon.textContent = '🔒';
    if (this.skipStageLabel) this.skipStageLabel.textContent = 'SKIP LOCKED';
    if (this.skipStageContainer) this.skipStageContainer.classList.remove('hidden');
  }
}
