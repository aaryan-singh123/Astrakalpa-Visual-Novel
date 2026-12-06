/**
 * js/ui.js
 * User Interface & HUD Manager for "Awakening of the Stone Soldiers"
 * Manages all HUD elements, floating combat text, contextual messages, and modals.
 */

export class UIManager {
  constructor() {
    // Cache DOM Elements
    this.startScreen = document.getElementById('start-screen');
    this.hudOverlay = document.getElementById('hud-overlay');
    this.damageVignette = document.getElementById('damage-vignette');
    this.waterShieldOverlay = document.getElementById('water-shield-overlay');
    
    // HUD Stats
    this.healthBarFill = document.getElementById('health-bar-fill');
    this.healthText = document.getElementById('health-text');
    this.energyBarFill = document.getElementById('energy-bar-fill');
    this.soldiersCount = document.getElementById('hud-soldiers-count');
    this.stonesCount = document.getElementById('hud-stones-count');
    
    // Lives icons
    this.lifeIcons = [
      document.getElementById('life-1'),
      document.getElementById('life-2'),
      document.getElementById('life-3')
    ];

    // Notification and Prompt
    this.contextToast = document.getElementById('context-toast');
    this.collectPrompt = document.getElementById('collect-prompt');
    this.toastTimeout = null;

    // Ability cooldown cards & overlays (Q, E, Space)
    this.cards = {
      q: document.getElementById('card-ability-q'),
      e: document.getElementById('card-ability-e'),
      space: document.getElementById('card-ability-space')
    };
    this.cdOverlays = {
      q: document.getElementById('cd-q'),
      e: document.getElementById('cd-e'),
      space: document.getElementById('cd-space')
    };

    // Modals
    this.modalHtp = document.getElementById('modal-how-to-play');
    this.modalControls = document.getElementById('modal-controls');
    this.modalRespawn = document.getElementById('modal-respawn');
    this.modalGameOver = document.getElementById('modal-game-over');
    this.modalVictory = document.getElementById('modal-victory');
    this.modalPause = document.getElementById('modal-pause');

    // Modal data fields
    this.respawnLivesCount = document.getElementById('respawn-lives-count');
    this.gameoverSoldiers = document.getElementById('gameover-soldiers');
    this.gameoverStones = document.getElementById('gameover-stones');
    this.victorySoldiers = document.getElementById('victory-soldiers');
    this.victoryStones = document.getElementById('victory-stones');
    this.victoryLives = document.getElementById('victory-lives');
    this.victoryTime = document.getElementById('victory-time');

    // Audio icons
    this.iconSoundOn = document.getElementById('icon-sound-on');
    this.iconSoundOff = document.getElementById('icon-sound-off');

    // Pointer lock hint & compact guide
    this.pointerLockHint = document.getElementById('pointer-lock-hint');
    this.compactControlBar = document.getElementById('compact-control-bar');
    this.btnToggleGuide = document.getElementById('btn-toggle-guide');
    this.isGuideMinimized = false;

    if (this.btnToggleGuide) {
      this.btnToggleGuide.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleControlGuide();
      });
    }

    // Floating text container
    this.floatingContainer = document.getElementById('ui-layer');

    this.prevSoldiers = 0;
    this.prevStones = 0;
  }

  // --- SCREEN SWITCHING ---

  setScreenMode(mode) {
    if (mode === 'MENU') {
      this.startScreen.classList.remove('hidden');
      this.hudOverlay.classList.remove('active');
      this.setPointerLockHint(false);
      this.hideAllModals();
    } else if (mode === 'PLAYING') {
      this.startScreen.classList.add('hidden');
      this.hudOverlay.classList.add('active');
      this.hideAllModals();
    }
  }

  setPointerLockHint(visible) {
    if (this.pointerLockHint) {
      this.pointerLockHint.classList.toggle('active', visible);
    }
  }

  toggleControlGuide(forceState) {
    if (!this.compactControlBar) return;
    if (forceState !== undefined) {
      this.isGuideMinimized = !forceState;
    } else {
      this.isGuideMinimized = !this.isGuideMinimized;
    }
    this.compactControlBar.classList.toggle('minimized', this.isGuideMinimized);
    if (this.btnToggleGuide) {
      this.btnToggleGuide.textContent = this.isGuideMinimized ? 'Controls' : '✕';
    }
  }

  hideAllModals() {
    this.modalHtp.classList.remove('active');
    this.modalControls.classList.remove('active');
    this.modalRespawn.classList.remove('active');
    this.modalGameOver.classList.remove('active');
    this.modalVictory.classList.remove('active');
    this.modalPause.classList.remove('active');
  }

  // --- MODAL CONTROLS ---

  showHowToPlay(show = true) {
    this.modalHtp.classList.toggle('active', show);
  }

  showControls(show = true) {
    this.modalControls.classList.toggle('active', show);
  }

  showPause(show = true) {
    this.modalPause.classList.toggle('active', show);
  }

  showRespawn(show = true, livesRemaining = 2) {
    if (show && this.respawnLivesCount) {
      this.respawnLivesCount.textContent = livesRemaining;
    }
    this.modalRespawn.classList.toggle('active', show);
  }

  showGameOver(show = true, defeated = 0, stones = 0) {
    if (show) {
      if (this.gameoverSoldiers) this.gameoverSoldiers.textContent = `${defeated} / 100`;
      if (this.gameoverStones) this.gameoverStones.textContent = `${stones} / 4`;
    }
    this.modalGameOver.classList.toggle('active', show);
  }

  showVictory(show = true, stats = {}) {
    if (show) {
      if (this.victorySoldiers) this.victorySoldiers.textContent = `${stats.soldiers || 100} / 100`;
      if (this.victoryStones) this.victoryStones.textContent = `${stats.stones || 4} / 4`;
      if (this.victoryLives) this.victoryLives.textContent = `${stats.lives || 3} / 3`;
      if (this.victoryTime) this.victoryTime.textContent = stats.timeString || "00:00";
    }
    this.modalVictory.classList.toggle('active', show);
  }

  // --- HUD UPDATES ---

  updateHealth(current, max = 100) {
    const pct = Math.max(0, Math.min(100, (current / max) * 100));
    if (this.healthBarFill) {
      this.healthBarFill.style.width = `${pct}%`;
      this.healthBarFill.classList.toggle('low', pct <= 25);
    }
    if (this.healthText) {
      this.healthText.textContent = `${Math.ceil(current)} / ${max}`;
    }
  }

  updateLives(livesRemaining) {
    // Total 3 lives
    for (let i = 0; i < 3; i++) {
      if (this.lifeIcons[i]) {
        if (i < livesRemaining) {
          this.lifeIcons[i].classList.remove('lost');
        } else {
          this.lifeIcons[i].classList.add('lost');
        }
      }
    }
  }

  updateEnergy(current, max = 200) {
    const pct = Math.max(0, Math.min(100, (current / max) * 100));
    if (this.energyBarFill) {
      this.energyBarFill.style.width = `${pct}%`;
    }
  }

  updateSoldiers(defeated, total = 100) {
    if (this.soldiersCount) {
      this.soldiersCount.textContent = `${defeated} / ${total}`;
      if (defeated !== this.prevSoldiers) {
        this.soldiersCount.classList.remove('pulse-bump');
        void this.soldiersCount.offsetWidth; // Reflow
        this.soldiersCount.classList.add('pulse-bump');
        this.prevSoldiers = defeated;
      }
    }
  }

  updateStones(placed, total = 4) {
    if (this.stonesCount) {
      this.stonesCount.textContent = `${placed} / ${total}`;
      if (placed !== this.prevStones) {
        this.stonesCount.classList.remove('pulse-bump');
        void this.stonesCount.offsetWidth;
        this.stonesCount.classList.add('pulse-bump');
        this.prevStones = placed;
      }
    }
  }

  updateCooldown(abilityKey, currentCd, maxCd) {
    const card = this.cards[abilityKey];
    const overlay = this.cdOverlays[abilityKey];
    if (!card || !overlay) return;

    if (currentCd > 0) {
      card.classList.remove('ready');
      card.classList.add('on-cooldown');
      overlay.classList.add('active');
      overlay.textContent = currentCd.toFixed(1);
    } else {
      card.classList.add('ready');
      card.classList.remove('on-cooldown');
      overlay.classList.remove('active');
    }
  }

  // Damage screen flash
  flashDamage() {
    if (!this.damageVignette) return;
    this.damageVignette.classList.add('hit');
    setTimeout(() => {
      this.damageVignette.classList.remove('hit');
    }, 180);
  }

  // Water shield / invulnerability visual
  setWaterShield(active) {
    if (!this.waterShieldOverlay) return;
    this.waterShieldOverlay.classList.toggle('active', active);
  }

  // Notification Toast
  showToast(message, duration = 3000) {
    if (!this.contextToast) return;
    this.contextToast.textContent = message;
    this.contextToast.classList.add('active');

    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }

    this.toastTimeout = setTimeout(() => {
      this.contextToast.classList.remove('active');
    }, duration);
  }

  // Proximity Collect Prompt
  setCollectPrompt(visible, stoneLabel = 1) {
    if (!this.collectPrompt) return;
    if (visible) {
      const label = typeof stoneLabel === 'string' ? stoneLabel : `SPECIAL STONE #${stoneLabel}`;
      this.collectPrompt.innerHTML = `<span>💎</span><span>PRESS <strong>[F]</strong> TO COLLECT ${label.toUpperCase()}</span>`;
      this.collectPrompt.style.display = 'flex';
    } else {
      this.collectPrompt.style.display = 'none';
    }
  }

  // Audio Toggle Icon
  updateAudioIcon(isMuted) {
    if (this.iconSoundOn && this.iconSoundOff) {
      this.iconSoundOn.style.display = isMuted ? 'none' : 'block';
      this.iconSoundOff.style.display = isMuted ? 'block' : 'none';
    }
  }

  // Floating Combat Damage Numbers
  showFloatingDamage(amount, screenPos, type = 'enemy-hurt') {
    if (!this.floatingContainer) return;
    const el = document.createElement('div');
    el.className = `floating-damage ${type}`;
    el.textContent = Math.round(amount);
    el.style.left = `${screenPos.x}px`;
    el.style.top = `${screenPos.y}px`;

    this.floatingContainer.appendChild(el);

    setTimeout(() => {
      if (el.parentNode) {
        el.parentNode.removeChild(el);
      }
    }, 850);
  }
}
