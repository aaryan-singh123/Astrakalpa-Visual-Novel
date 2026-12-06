import * as THREE from '../vendor/three.module.js';

/**
 * UIManager: Controls HUD updates, boss health bar, ability cooldown overlays,
 * interaction prompts, attack warnings, modals, and chapter transitions.
 */
export class UIManager {
  constructor() {
    // DOM Elements
    this.elPlayerHpFill = document.getElementById('player-hp-fill');
    this.elPlayerHpText = document.getElementById('player-hp-text');
    this.elLives = [
      document.getElementById('life-1'),
      document.getElementById('life-2'),
      document.getElementById('life-3')
    ];

    this.elBossFrame = document.querySelector('.boss-frame');
    this.elPuzzleTracker = document.querySelector('.puzzle-tracker');
    this.elBossHpFill = document.getElementById('boss-hp-fill');
    this.elBossPhaseBadge = document.getElementById('boss-phase-badge');
    this.elBossCoreStatus = document.getElementById('boss-core-status');
    this.elBossHealthTrack = document.getElementById('boss-health-track');

    this.elQuestText = document.getElementById('quest-text');
    this.elQuestSubtext = document.getElementById('quest-subtext');

    this.elWarningBanner = document.getElementById('boss-warning-banner');
    this.elInteractionCue = document.getElementById('interaction-cue');
    this.elInteractionKey = document.getElementById('interaction-key');
    this.elInteractionText = document.getElementById('interaction-text');

    this.elSealDharti = document.getElementById('seal-dharti');
    this.elSealAgni = document.getElementById('seal-agni');
    this.elSealBalance = document.getElementById('seal-balance');

    // 6 Ability slots
    this.abilitySlots = {
      jal: { slot: document.getElementById('slot-jal'), cd: document.getElementById('cd-jal') },
      waterBurst: { slot: document.getElementById('slot-water-burst'), cd: document.getElementById('cd-water-burst') },
      waterTrap: { slot: document.getElementById('slot-water-trap'), cd: document.getElementById('cd-water-trap') },
      vayu: { slot: document.getElementById('slot-vayu'), cd: document.getElementById('cd-vayu') },
      vayuGust: { slot: document.getElementById('slot-vayu-gust'), cd: document.getElementById('cd-vayu-gust') },
      vayuCyclone: { slot: document.getElementById('slot-vayu-cyclone'), cd: document.getElementById('cd-vayu-cyclone') },
    };

    this.elDamageVignette = document.getElementById('damage-vignette');
    this.elTeleportFlash = document.getElementById('teleport-danger-flash');

    // Modals
    this.modalStart = document.getElementById('modal-start');
    this.modalPause = document.getElementById('modal-pause');
    this.modalGameOver = document.getElementById('modal-gameover');
    this.modalVictory = document.getElementById('modal-victory');

    // Stage Announcement & Floating Combat Text
    this.elStageBanner = document.getElementById('stage-announcement-banner');
    this.elStageTitle = document.getElementById('stage-banner-title');
    this.elStageSubtitle = document.getElementById('stage-banner-subtitle');
    this.elFloatingContainer = document.getElementById('floating-text-container');
    this.camera = null;
    this.stageBannerTimeout = null;

    this.notificationTimeout = null;
    this.warningTimeout = null;
  }

  setCamera(camera) {
    this.camera = camera;
  }

  showStageAnnouncement(title, subtitle) {
    if (this.elStageBanner) {
      if (this.elStageTitle) this.elStageTitle.textContent = title;
      if (this.elStageSubtitle) this.elStageSubtitle.textContent = subtitle;
      this.elStageBanner.classList.add('visible');

      clearTimeout(this.stageBannerTimeout);
      this.stageBannerTimeout = setTimeout(() => {
        if (this.elStageBanner) this.elStageBanner.classList.remove('visible');
      }, 3400);
    }
    if (this.elQuestText) {
      this.elQuestText.textContent = title;
    }
    if (this.elQuestSubtext) {
      this.elQuestSubtext.textContent = subtitle;
    }
  }

  showFloatingText(worldPos, text, color = '#ffffff') {
    if (!this.elFloatingContainer || !this.camera || !worldPos) return;

    try {
      const pos = worldPos.clone().add(new THREE.Vector3(0, 1.8, 0)).project(this.camera);

      // Check if within visible frustum
      if (pos.z > 1 || pos.z < -1) return;

      const x = (pos.x * 0.5 + 0.5) * window.innerWidth;
      const y = (-(pos.y * 0.5) + 0.5) * window.innerHeight;

      const elem = document.createElement('div');
      elem.className = 'floating-damage-number';
      elem.textContent = text;
      elem.style.left = `${Math.round(x)}px`;
      elem.style.top = `${Math.round(y)}px`;
      elem.style.color = color;
      if (color === '#00e5ff' || color === '#ffd700' || color === '#ff9900') {
        elem.style.textShadow = `0 0 12px ${color}, 0 2px 4px #000`;
        elem.style.fontSize = '21px';
      }

      this.elFloatingContainer.appendChild(elem);

      setTimeout(() => {
        if (elem.parentNode) {
          elem.parentNode.removeChild(elem);
        }
      }, 850);
    } catch (err) {}
  }

  updatePlayerStats(lives, health) {
    if (this.elPlayerHpFill) {
      this.elPlayerHpFill.style.width = `${Math.max(0, health)}%`;
    }
    if (this.elPlayerHpText) {
      this.elPlayerHpText.textContent = `${Math.max(0, health)}%`;
    }

    this.elLives.forEach((el, idx) => {
      if (el) {
        if (idx < lives) {
          el.classList.remove('lost');
        } else {
          el.classList.add('lost');
        }
      }
    });
  }

  updateBossHealth(currentHealth, maxHealth, phase, isCoreExposed, round = 1) {
    const pct = Math.max(0, (currentHealth / maxHealth) * 100);
    if (this.elBossHpFill) {
      this.elBossHpFill.style.width = `${pct}%`;
    }

    if (this.elBossPhaseBadge) {
      if (round === 2) {
        if (phase === 3) {
          this.elBossPhaseBadge.textContent = 'ROUND 2: UNSTABLE FURY';
        } else {
          this.elBossPhaseBadge.textContent = 'ROUND 2: AWAKENED ELEMENTAL FURY';
        }
      } else {
        if (phase === 1) {
          this.elBossPhaseBadge.textContent = 'ROUND 1: STONE DEFENSE';
        } else if (phase === 2) {
          this.elBossPhaseBadge.textContent = 'ROUND 1: FIRE OVERLOAD';
        } else {
          this.elBossPhaseBadge.textContent = 'ROUND 1: UNSTABLE CORE';
        }
      }
    }

    if (this.elBossCoreStatus) {
      if (isCoreExposed) {
        this.elBossCoreStatus.textContent = '⚡ CORE EXPOSED — ATTACK NOW! ⚡';
        this.elBossHealthTrack.classList.add('vulnerable');
      } else {
        this.elBossCoreStatus.textContent = (round === 1)
          ? `ELEMENTAL ARMOR ACTIVE — ${Math.round(pct)}%`
          : `HEALTH: ${Math.round(pct)}%`;
        this.elBossHealthTrack.classList.remove('vulnerable');
      }
    }
  }

  hideBossHealth() {
    if (this.elBossFrame) {
      this.elBossFrame.style.display = 'none';
    }
  }

  showBossHealth() {
    if (this.elBossFrame) {
      this.elBossFrame.style.display = 'flex';
    }
  }

  hidePuzzleTracker() {
    if (this.elPuzzleTracker) {
      this.elPuzzleTracker.style.display = 'none';
    }
  }

  showPuzzleTracker() {
    if (this.elPuzzleTracker) {
      this.elPuzzleTracker.style.display = 'block';
    }
  }

  updateStageObjective(stage, title, remaining, total, wave = 0, maxWaves = 0) {
    if (this.elQuestText) {
      this.elQuestText.textContent = title;
    }
    if (this.elQuestSubtext) {
      if (stage === 1) {
        const wavePrefix = (wave > 0 && maxWaves > 0) ? `Wave ${wave}/${maxWaves} — ` : '';
        this.elQuestSubtext.textContent = `${wavePrefix}Dharti Soldiers remaining: ${Math.max(0, remaining)}`;
      } else if (stage === 2) {
        const wavePrefix = (wave > 0 && maxWaves > 0) ? `Wave ${wave}/${maxWaves} — ` : '';
        this.elQuestSubtext.textContent = `${wavePrefix}Elite Vanguard remaining: ${Math.max(0, remaining)}`;
      } else {
        if (remaining > 0 && remaining <= 3) {
          this.elQuestSubtext.textContent = `Astra Seal ${remaining}/3: Activate elemental mechanism to expose core.`;
        } else {
          this.elQuestSubtext.textContent = 'Harmonize the 3 elemental seals to expose the core.';
        }
      }
    }
  }

  updateAbilities(controller) {
    if (!controller) return;

    const updateSlot = (item, timer) => {
      if (!item || !item.slot || !item.cd) return;
      if (timer > 0) {
        item.slot.classList.add('cooling');
        item.cd.textContent = timer.toFixed(1) + 's';
      } else {
        item.slot.classList.remove('cooling');
        item.cd.textContent = '';
      }
    };

    updateSlot(this.abilitySlots.jal, controller.jalTimer);
    updateSlot(this.abilitySlots.waterBurst, controller.waterBurstTimer);
    updateSlot(this.abilitySlots.waterTrap, controller.waterTrapTimer);
    updateSlot(this.abilitySlots.vayu, controller.vayuTimer);
    updateSlot(this.abilitySlots.vayuGust, controller.vayuGustTimer);
    updateSlot(this.abilitySlots.vayuCyclone, controller.vayuCycloneTimer);
  }

  updatePuzzleStatus(earthActive, fireActive, balanceActive, count = null) {
    if (this.elSealDharti) {
      earthActive ? this.elSealDharti.classList.add('active') : this.elSealDharti.classList.remove('active');
    }
    if (this.elSealAgni) {
      fireActive ? this.elSealAgni.classList.add('active') : this.elSealAgni.classList.remove('active');
    }
    if (this.elSealBalance) {
      balanceActive ? this.elSealBalance.classList.add('active') : this.elSealBalance.classList.remove('active');
    }

    const activeCount = (typeof count === 'number') ? count : ((earthActive ? 1 : 0) + (fireActive ? 1 : 0) + (balanceActive ? 1 : 0));
    
    const trackerTitle = document.querySelector('.tracker-title');
    if (trackerTitle) {
      trackerTitle.textContent = `ASTRA POLES (${activeCount}/3)`;
    }

    // Dynamic quest guidance and counter display
    if (activeCount === 3) {
      if (this.elQuestText) this.elQuestText.textContent = 'CORE EXPOSED! Strike the warrior\'s chest! (3/3)';
      if (this.elQuestSubtext) this.elQuestSubtext.textContent = 'All 3 Astra poles active! Golem is staggered and vulnerable. Attack now!';
    } else if (activeCount === 2) {
      if (this.elQuestText) this.elQuestText.textContent = 'ASTRA POLES (2/3) — HARMONIZE FINAL POLE';
      if (this.elQuestSubtext) this.elQuestSubtext.textContent = '2 poles active. Activate the final Astra pole with [F] to shatter armor!';
    } else if (activeCount === 1) {
      if (this.elQuestText) this.elQuestText.textContent = 'ASTRA POLES (1/3) — HARMONIZE REMAINING POLES';
      if (this.elQuestSubtext) this.elQuestSubtext.textContent = '1 pole active. Approach the remaining 2 Astra poles and press [F].';
    } else {
      if (this.elQuestText) this.elQuestText.textContent = 'ASTRA POLES (0/3) — AWAKEN THE 3 POLES';
      if (this.elQuestSubtext) this.elQuestSubtext.textContent = 'Harmonize Dharti (East), Agni (West), and Balance (North) with [F].';
    }
  }

  showInteractionCue(text, key = 'F') {
    if (this.elInteractionCue) {
      this.elInteractionKey.textContent = key;
      this.elInteractionText.textContent = text;
      this.elInteractionCue.classList.add('visible');
    }
  }

  hideInteractionCue() {
    if (this.elInteractionCue) {
      this.elInteractionCue.classList.remove('visible');
    }
  }

  showAttackWarning(text) {
    if (this.elWarningBanner) {
      this.elWarningBanner.textContent = `⚠ ${text} ⚠`;
      this.elWarningBanner.classList.add('visible');

      clearTimeout(this.warningTimeout);
      this.warningTimeout = setTimeout(() => {
        this.elWarningBanner.classList.remove('visible');
      }, 1800);
    }
  }

  showNotification(text) {
    if (this.elWarningBanner) {
      this.elWarningBanner.textContent = text;
      this.elWarningBanner.classList.add('visible');

      clearTimeout(this.notificationTimeout);
      this.notificationTimeout = setTimeout(() => {
        this.elWarningBanner.classList.remove('visible');
      }, 2200);
    }
  }

  showCoreExposedBanner(show) {
    if (show) {
      this.showAttackWarning('CORE EXPOSED — ATTACK NOW!');
    }
  }

  triggerDamageVignette() {
    if (this.elDamageVignette) {
      this.elDamageVignette.classList.add('hit');
      setTimeout(() => {
        this.elDamageVignette.classList.remove('hit');
      }, 250);
    }
  }

  triggerTeleportDangerFlash() {
    if (this.elTeleportFlash) {
      this.elTeleportFlash.classList.add('active');
      setTimeout(() => {
        this.elTeleportFlash.classList.remove('active');
      }, 400);
    }
  }

  showStartScreen(onStart) {
    this.modalStart.classList.add('active');
    this.initGuideTabs();
    const startBtn = document.getElementById('btn-start-battle');
    if (startBtn) {
      startBtn.onclick = () => {
        this.modalStart.classList.remove('active');
        if (onStart) onStart();
      };
    }
  }

  initGuideTabs() {
    const tabBtns = document.querySelectorAll('.modal-tab-btn');
    tabBtns.forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-target');
        document.querySelectorAll('.guide-panel').forEach(p => p.classList.remove('active'));
        const targetPanel = document.getElementById(targetId);
        if (targetPanel) targetPanel.classList.add('active');
      };
    });
  }

  showPauseScreen(onResume, onMute, onRestart) {
    this.modalPause.classList.add('active');
    document.getElementById('btn-resume').onclick = () => {
      this.modalPause.classList.remove('active');
      if (onResume) onResume();
    };
    document.getElementById('btn-mute-pause').onclick = () => {
      if (onMute) onMute();
    };
    document.getElementById('btn-restart-pause').onclick = () => {
      this.modalPause.classList.remove('active');
      if (onRestart) onRestart();
    };
  }

  hidePauseScreen() {
    this.modalPause.classList.remove('active');
  }

  showGameOverScreen(onRetry, onReturnChapter) {
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    this.modalGameOver.classList.add('active');

    // 600ms interaction debounce guard prevents in-flight dodge clicks / keypresses from accidentally triggering buttons
    let canInteract = false;
    setTimeout(() => { canInteract = true; }, 600);

    const btnRetry = document.getElementById('btn-retry-gameover');
    if (btnRetry) {
      btnRetry.onclick = () => {
        if (!canInteract) return;
        this.modalGameOver.classList.remove('active');
        if (onRetry) onRetry();
      };
    }

    const btnReturn = document.getElementById('btn-return-gameover');
    if (btnReturn) {
      btnReturn.onclick = () => {
        if (!canInteract) return;
        if (onReturnChapter) onReturnChapter();
      };
    }
  }

  hideGameOverScreen() {
    this.modalGameOver.classList.remove('active');
  }

  showVictoryScreen(onNextChapter) {
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    this.modalVictory.classList.add('active');

    let canInteract = false;
    setTimeout(() => { canInteract = true; }, 600);

    const btnNext = document.getElementById('btn-next-chapter');
    if (btnNext) {
      btnNext.onclick = () => {
        if (!canInteract) return;
        if (onNextChapter) onNextChapter();
      };
    }
  }
}
