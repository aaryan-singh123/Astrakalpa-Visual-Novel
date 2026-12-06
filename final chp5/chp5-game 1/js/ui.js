/**
 * ASTROKALP: CHAPTER 5 — KAALDHAR'S ILLUSION MAZE
 * HUD, Dialogue System, Realm Tracker, Mini-Map, Modals, Menus & Notifications
 */

class UIManager {
  constructor() {
    // Realm Tracker Elements (Display-only tabs, no click switching)
    this.realmPills = {
      A: document.getElementById('realm-pill-a'),
      B: document.getElementById('realm-pill-b'),
      C: document.getElementById('realm-pill-c'),
      D: document.getElementById('realm-pill-d')
    };

    Object.entries(this.realmPills).forEach(([r, pill]) => {
      if (pill) {
        pill.style.cursor = 'default';
        pill.title = `Maze ${r}`;
      }
    });
    this.objText = document.querySelector('.objective-text');
    this.objSubtext = document.querySelector('.objective-subtext');

    // Dialogue Overlay
    this.dialogueBox = document.getElementById('dialogue-overlay');
    this.speakerEl = document.querySelector('.speaker-name');
    this.contentEl = document.querySelector('.dialogue-content');
    this.advanceBtn = document.querySelector('.dialogue-btn');

    // Toasts
    this.toastContainer = document.getElementById('toast-container');

    // Mini-Map Canvas
    this.minimapCanvas = document.getElementById('minimap-canvas');
    if (this.minimapCanvas) {
      this.minimapCtx = this.minimapCanvas.getContext('2d');
    }

    // Dialogue state
    this.dialogueQueue = [];
    this.isTyping = false;
    this.typewriterInterval = null;
    this.currentDialogueDoneCallback = null;

    this.setupEventListeners();
  }

  setupEventListeners() {
    if (this.advanceBtn) {
      this.advanceBtn.addEventListener('click', () => this.advanceDialogue());
    }

    const soundBtn = document.getElementById('hud-btn-sound');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        const isMuted = window.SoundEngine.toggleMute();
        soundBtn.innerHTML = isMuted ? '🔇 Muted' : '🔊 Sound';
        this.showToast(isMuted ? 'Audio Muted' : 'Audio Enabled', 'cyan');
      });
    }

    const rulesBtn = document.getElementById('hud-btn-rules');
    if (rulesBtn) {
      rulesBtn.addEventListener('click', () => this.openModal('modal-rules'));
    }

    const settingsBtn = document.getElementById('hud-btn-settings');
    if (settingsBtn) {
      settingsBtn.addEventListener('click', () => this.openModal('modal-settings'));
    }

    const pauseBtn = document.getElementById('hud-btn-pause');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        if (window.Game && window.Game.state === 'PLAYING') {
          window.Game.pauseGame();
        }
      });
    }

    document.querySelectorAll('.close-btn, .modal-close').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const modal = e.target.closest('.modal-overlay');
        if (modal) modal.style.display = 'none';
        if (window.Game && window.Game.state === 'PAUSED' && modal.id === 'modal-pause') {
          window.Game.resumeGame();
        }
      });
    });

    const masterSlider = document.getElementById('setting-master-vol');
    const sfxSlider = document.getElementById('setting-sfx-vol');
    const ambSlider = document.getElementById('setting-amb-vol');
    const sensSlider = document.getElementById('setting-mouse-sens');

    if (masterSlider) {
      masterSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        window.SoundEngine.setVolumes({ master: val });
        window.SaveSystem.saveSettings({ masterVolume: val });
      });
    }

    if (sfxSlider) {
      sfxSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        window.SoundEngine.setVolumes({ sfx: val });
        window.SaveSystem.saveSettings({ sfxVolume: val });
      });
    }

    if (ambSlider) {
      ambSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        window.SoundEngine.setVolumes({ ambient: val });
        window.SaveSystem.saveSettings({ ambientVolume: val });
      });
    }

    if (sensSlider) {
      sensSlider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        window.SaveSystem.saveSettings({ mouseSensitivity: val });
        if (window.Game && window.Game.cameraController) {
          window.Game.cameraController._cachedSens = val;
        }
      });
    }

    const cpuSelect = document.getElementById('setting-cpu-profile');
    if (cpuSelect) {
      const currentCpuMode = (window.Game && window.Game.cpuMode) || 'eco';
      cpuSelect.value = currentCpuMode;
      cpuSelect.addEventListener('change', (e) => {
        const mode = e.target.value;
        if (window.Game && window.Game.applyCpuSettings) {
          window.Game.applyCpuSettings(mode);
        }
        window.SaveSystem.saveSettings({ cpuMode: mode });
        this.showToast(`Switched to ${mode.toUpperCase()} CPU Profile`, 'cyan');
      });
    }

    const resumeBtn = document.getElementById('pause-resume-btn');
    if (resumeBtn) resumeBtn.addEventListener('click', () => window.Game.resumeGame());

    const restartBtn = document.getElementById('pause-restart-btn');
    if (restartBtn) restartBtn.addEventListener('click', () => window.Game.restartCurrentStage());

    const menuBtn = document.getElementById('pause-menu-btn');
    if (menuBtn) menuBtn.addEventListener('click', () => window.Game.returnToMainMenu());
  }

  setObjective(title, subtext) {
    if (this.objText) this.objText.innerText = title;
    if (this.objSubtext) this.objSubtext.innerText = subtext || '';
  }

  // Update Realm Tracker (A, B, C, D)
  updateRealmTracker(currentRealm) {
    const realms = ['A', 'B', 'C', 'D'];
    const currentIdx = realms.indexOf(currentRealm);

    realms.forEach((r, idx) => {
      const el = this.realmPills[r];
      if (!el) return;
      el.classList.remove('active', 'completed');
      if (idx < currentIdx) {
        el.classList.add('completed');
      } else if (r === currentRealm) {
        el.classList.add('active');
      }
    });

    // Update Objectives per realm
    if (currentRealm === 'A') {
      this.setObjective('EXPLORE MAZE A: OBSIDIAN REALM', 'Maze A has no physical exits! Find the true mirror portal to warp to the next dimension.');
    } else if (currentRealm === 'B') {
      this.setObjective('NAVIGATE MAZE B: VIOLET REALM', 'Watch out for trick mirrors that bounce you back. Find Mirror B3 to reach the Crystal Realm.');
    } else if (currentRealm === 'C') {
      this.setObjective('TRAVERSE MAZE C: CRYSTAL REALM', 'Navigate the crystal corridors to locate the portal into Kaaldhar\'s Inner Sanctum.');
    } else if (currentRealm === 'D') {
      this.setObjective('DEACTIVATE THE TRUE ILLUSION CORE', 'Inspect the Truth Observation Mirror on the east wall and destroy Kaaldhar\'s true anchor!');
    }
  }

  // Stage-to-Realm compatibility shim
  updateStageTracker(stage) {
    const realms = ['A', 'B', 'C', 'D'];
    const r = realms[(stage || 1) - 1] || 'A';
    this.updateRealmTracker(r);
  }

  // Astral Truth Vision Overlay & Countdown Bar Controller
  setTruthVisionActive(active) {
    const overlay = document.getElementById('truth-vision-overlay');
    if (overlay) {
      if (active) overlay.classList.add('active');
      else overlay.classList.remove('active');
    }
    const timerBar = document.getElementById('truth-timer-bar-container');
    if (timerBar) {
      if (active) timerBar.classList.add('active');
      else timerBar.classList.remove('active');
    }
  }

  updateTruthVisionTimer(pct) {
    const fill = document.getElementById('truth-timer-fill');
    if (fill) {
      fill.style.width = `${Math.max(0, Math.min(100, pct * 100))}%`;
    }
  }

  // Draw Detailed Real-time Mini-Map of Current Dense Maze (Removed from all mazes)
  updateMiniMap(playerPos, currentRealm, facingAngle = 0) {
    return;
  }

  showToast(message, type = 'gold') {
    if (!this.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerText = message;
    this.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(60px)';
      toast.style.transition = 'all 0.4s ease';
      setTimeout(() => toast.remove(), 400);
    }, 4200);
  }

  startDialogueSequence(dialogueList, onComplete) {
    this.dialogueQueue = [...dialogueList];
    this.currentDialogueDoneCallback = onComplete;
    this.dialogueBox.style.display = 'flex';
    this.advanceDialogue();
  }

  showDialogue(speaker, text, onComplete) {
    this.startDialogueSequence([{ speaker, text }], onComplete);
  }

  advanceDialogue() {
    if (this.isTyping) {
      clearInterval(this.typewriterInterval);
      this.isTyping = false;
      this.contentEl.innerText = this.currentFullText;
      return;
    }

    if (this.dialogueQueue.length === 0) {
      this.dialogueBox.style.display = 'none';
      if (typeof this.currentDialogueDoneCallback === 'function') {
        this.currentDialogueDoneCallback();
      }
      return;
    }

    const current = this.dialogueQueue.shift();
    this.speakerEl.innerText = current.speaker;
    this.speakerEl.className = 'speaker-name' + (current.speaker === 'Mysterious Voice' ? ' voice' : '');
    this.contentEl.innerText = '';
    this.currentFullText = current.text;
    this.isTyping = true;

    let charIndex = 0;
    this.typewriterInterval = setInterval(() => {
      if (charIndex < this.currentFullText.length) {
        this.contentEl.innerText += this.currentFullText.charAt(charIndex);
        if (charIndex % 3 === 0) {
          window.SoundEngine.playTypewriterBlip();
        }
        charIndex++;
      } else {
        clearInterval(this.typewriterInterval);
        this.isTyping = false;
      }
    }, 28);
  }

  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.style.display = 'flex';
      window.SoundEngine.playButtonClick();
    }
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'none';
  }

  openHintModal() {
    // Hint feature removed as requested
  }

  showVictoryScreen() {
    if (typeof window.markGameCompleted === 'function') window.markGameCompleted('chp5-g1');
    try {
      window.SoundEngine.playVictoryFanfare();
    } catch (e) {}
    // User requirement: Game finish hone ke baad seedha blank HTML page (complete.html) pe navigate hoga
    window.location.href = 'complete.html';
  }
}

window.UI = new UIManager();
