/**
 * THE LOST ASTRAS — CHAPTER 5: THE LOST PATH OF AAKASH
 * UI Manager: HUD, Progress Tracker, Dialogue, Menus & Cinematics
 */

import { soundEngine } from './audio.js';

export class UIManager {
  constructor() {
    // Top HUD
    this.stageLabel = document.getElementById('current-stage-label');
    this.objectiveBanner = document.getElementById('objective-banner');
    this.objectiveText = document.getElementById('objective-text');

    // Reticle & Interaction
    this.reticle = document.getElementById('center-reticle');
    this.interactionPrompt = document.getElementById('interaction-prompt');
    this.interactionLabel = document.getElementById('interaction-label');
    this.interactionSubtext = document.getElementById('interaction-subtext');

    // Clue Card
    this.clueCard = document.getElementById('puzzle-clue-card');
    this.clueTitle = document.getElementById('puzzle-clue-title');
    this.clueVerse = document.getElementById('puzzle-clue-verse');
    this.clueHint = document.getElementById('puzzle-clue-hint');

    // Toast
    this.toast = document.getElementById('notification-toast');
    this.toastHeader = document.getElementById('toast-header');
    this.toastBody = document.getElementById('toast-body');
    this.toastTimeout = null;

    // Progress Panel
    this.progressPanel = document.getElementById('progress-panel');
    this.progressList = document.getElementById('progress-list');
    this.btnProgress = document.getElementById('btn-progress');
    this.btnCloseProgress = document.getElementById('btn-close-progress');

    // Pause Modal
    this.pauseModal = document.getElementById('pause-modal');
    this.guideModal = document.getElementById('guide-modal');
    this.btnMenu = document.getElementById('btn-menu');
    this.btnResume = document.getElementById('btn-resume');
    this.btnRestartCheckpoint = document.getElementById('btn-restart-checkpoint');
    this.btnHowToPlay = document.getElementById('btn-how-to-play');
    this.btnCloseGuide = document.getElementById('btn-close-guide');
    this.btnSound = document.getElementById('btn-sound');
    this.settingQuality = document.getElementById('setting-quality');
    this.settingVolume = document.getElementById('setting-volume');
    this.settingSensitivity = document.getElementById('setting-sensitivity');
    this.settingSoundToggle = document.getElementById('setting-sound-toggle');

    // Cinematics & Ending
    this.cinematicBars = document.getElementById('cinematic-bars');
    this.subtitlesBox = document.getElementById('subtitles-box');
    this.completionScreen = document.getElementById('chapter-complete-screen');
    this.btnNextChapter = document.getElementById('btn-next-chapter');
    this.btnFreeRoam = document.getElementById('btn-free-roam');
    this.btnRestartGame = document.getElementById('btn-restart-game');

    // Welcome Start Game Screen
    this.startScreenModal = document.getElementById('start-screen-modal');
    this.btnStartGame = document.getElementById('btn-start-game');
    this.btnStartHowToPlay = document.getElementById('btn-start-how-to-play');
    this.btnStartGameFromGuide = document.getElementById('btn-start-game-from-guide');

    // Skip Game (Available after 20 minutes)
    this.btnSkipGame = document.getElementById('btn-skip-game');
    this.skipGameText = document.getElementById('skip-game-text');
    this.skipGameModal = document.getElementById('skip-game-modal');
    this.btnConfirmSkipGame = document.getElementById('btn-confirm-skip-game');
    this.btnCancelSkipGame = document.getElementById('btn-cancel-skip-game');

    this.skipGameUnlockTime = 20 * 60; // 20 minutes (1200 seconds)
    const savedTime = parseFloat(localStorage.getItem('aakash_play_time') || '0');
    this.playTime = isNaN(savedTime) ? 0 : savedTime;
    this.isSkipGameUnlocked = this.playTime >= this.skipGameUnlockTime;
    this.lastTimerTextUpdate = -1;
    this.onSkipGameConfirmed = null;

    if (window.hasAlreadySkipped && window.hasAlreadySkipped()) {
      if (this.btnSkipGame) this.btnSkipGame.style.setProperty('display', 'none', 'important');
    } else if (this.isSkipGameUnlocked) {
      this.unlockSkipGameNow();
    }

    // Hint & Skip Systems Elements
    this.btnHint = document.getElementById('btn-hint');
    this.btnSkipStage = document.getElementById('btn-skip-stage');
    this.hintModal = document.getElementById('hint-modal');
    this.hintPuzzleTitle = document.getElementById('hint-puzzle-title');
    this.hintStepBadge = document.getElementById('hint-step-badge');
    this.hintModalText = document.getElementById('hint-modal-text');
    this.btnNextHint = document.getElementById('btn-next-hint');
    this.btnCloseHint = document.getElementById('btn-close-hint');
    this.hintTabs = document.querySelectorAll('.hint-tab');

    this.skipModal = document.getElementById('skip-confirm-modal');
    this.skipModalStageName = document.getElementById('skip-modal-stagename');
    this.btnConfirmSkip = document.getElementById('btn-confirm-skip');
    this.btnCancelSkip = document.getElementById('btn-cancel-skip');

    // Stage Help & Guidance Modal Elements
    this.btnStageHelp = document.getElementById('btn-stage-help');
    this.stageHelpModal = document.getElementById('stage-help-modal');
    this.helpStageBadge = document.getElementById('help-stage-badge');
    this.helpStageTitle = document.getElementById('help-stage-title');
    this.helpStageObjective = document.getElementById('help-stage-objective');
    this.helpStageMechanics = document.getElementById('help-stage-mechanics');
    this.helpStageTips = document.getElementById('help-stage-tips');
    this.btnCloseStageHelp = document.getElementById('btn-close-stage-help');
    this.btnDismissStageHelp = document.getElementById('btn-dismiss-stage-help');

    // Jump Indicator Elements
    this.jumpPip1 = document.getElementById('jump-pip-1');
    this.jumpPip2 = document.getElementById('jump-pip-2');
    this.jumpStatusSubtext = document.getElementById('jump-status-subtext');

    // Callbacks to game
    this.onRestartCheckpoint = null;
    this.onQualityChange = null;
    this.onSensitivityChange = null;
    this.onSkipStage = null;
    this.onRequestHint = null;

    this.pendingSkipStage = 1;
    this.currentStageNum = 1;
    this.currentStageTitle = "The Broken Sky Bridge";

    this.isPaused = false;
    this.bindEvents();
  }

  bindEvents() {
    // Hint Button
    if (this.btnHint) {
      this.btnHint.addEventListener('click', () => {
        if (this.onRequestHint) this.onRequestHint();
      });
    }
    if (this.btnCloseHint) {
      this.btnCloseHint.addEventListener('click', () => {
        this.closeHintModal();
      });
    }

    // Skip Stage Button
    if (this.btnSkipStage) {
      this.btnSkipStage.addEventListener('click', () => {
        this.showSkipConfirm(this.currentStageNum, this.currentStageTitle);
      });
    }
    if (this.btnConfirmSkip) {
      this.btnConfirmSkip.addEventListener('click', () => {
        this.closeSkipModal();
        if (this.onSkipStage) this.onSkipStage(this.pendingSkipStage);
      });
    }
    if (this.btnCancelSkip) {
      this.btnCancelSkip.addEventListener('click', () => {
        this.closeSkipModal();
      });
    }

    // Skip Game (Available after 20 minutes) Button
    if (this.btnSkipGame) {
      this.btnSkipGame.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.hasAlreadySkipped && window.hasAlreadySkipped()) {
          this.btnSkipGame.style.setProperty('display', 'none', 'important');
          return;
        }
        if (!this.isSkipGameUnlocked) {
          const remaining = Math.max(0, Math.ceil(this.skipGameUnlockTime - this.playTime));
          const mins = Math.floor(remaining / 60);
          const secs = remaining % 60;
          this.showToast('SKIP GAME LOCKED', `Available after 20 minutes of gameplay! (Remaining: ${mins}m ${secs < 10 ? '0' : ''}${secs}s)`);
          soundEngine.playError?.();
          return;
        }

        // Release pointer lock so confirmation modal buttons are clickable
        if (document.pointerLockElement && document.exitPointerLock) {
          try { document.exitPointerLock(); } catch (err) {}
        }

        // Unlocked! Show confirmation dialog
        if (this.skipGameModal) {
          this.skipGameModal.classList.add('open');
        } else if (this.onSkipGameConfirmed) {
          this.onSkipGameConfirmed();
        }
      });
    }

    if (this.btnConfirmSkipGame) {
      this.btnConfirmSkipGame.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.skipGameModal) {
          this.skipGameModal.classList.remove('open');
        }
        if (this.onSkipGameConfirmed) {
          this.onSkipGameConfirmed();
        }
      });
    }

    if (this.btnCancelSkipGame) {
      this.btnCancelSkipGame.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.skipGameModal) {
          this.skipGameModal.classList.remove('open');
        }
      });
    }

    // Sound Button
    if (this.btnSound) {
      this.btnSound.addEventListener('click', () => {
        const muted = soundEngine.toggleMute();
        this.btnSound.style.opacity = muted ? '0.4' : '1.0';
        if (this.settingSoundToggle) this.settingSoundToggle.checked = !muted;
      });
    }

    // Progress Button
    if (this.btnProgress) {
      this.btnProgress.addEventListener('click', () => {
        this.toggleProgressPanel();
      });
    }
    if (this.btnCloseProgress) {
      this.btnCloseProgress.addEventListener('click', () => {
        this.progressPanel.classList.remove('open');
      });
    }

    // Stage Help Button
    if (this.btnStageHelp) {
      this.btnStageHelp.addEventListener('click', () => {
        this.toggleStageHelp();
      });
    }
    if (this.btnCloseStageHelp) {
      this.btnCloseStageHelp.addEventListener('click', () => {
        this.toggleStageHelp(false);
      });
    }
    if (this.btnDismissStageHelp) {
      this.btnDismissStageHelp.addEventListener('click', () => {
        this.toggleStageHelp(false);
      });
    }

    // Pause Menu
    if (this.btnMenu) {
      this.btnMenu.addEventListener('click', () => {
        this.togglePauseMenu(true);
      });
    }
    if (this.btnResume) {
      this.btnResume.addEventListener('click', () => {
        this.togglePauseMenu(false);
      });
    }
    if (this.btnRestartCheckpoint) {
      this.btnRestartCheckpoint.addEventListener('click', () => {
        this.togglePauseMenu(false);
        if (this.onRestartCheckpoint) this.onRestartCheckpoint();
      });
    }

    if (this.btnHowToPlay) {
      this.btnHowToPlay.addEventListener('click', () => {
        this.toggleGuideModal(true);
      });
    }
    if (this.btnCloseGuide) {
      this.btnCloseGuide.addEventListener('click', () => {
        this.toggleGuideModal(false);
      });
    }

    // Start Screen Welcome Modal Actions
    if (this.btnStartGame) {
      this.btnStartGame.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleGuideModal(false);
        this.hideStartScreen();
        soundEngine.playDoorOpen();
        const canvas = document.getElementById('game-canvas');
        if (canvas && !document.pointerLockElement) {
          try {
            const p = canvas.requestPointerLock?.();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } catch (err) {}
        }
      });
    }
    if (this.btnStartHowToPlay) {
      this.btnStartHowToPlay.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleGuideModal(true);
        soundEngine.playInteract();
      });
    }
    if (this.btnStartGameFromGuide) {
      this.btnStartGameFromGuide.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleGuideModal(false);
        this.hideStartScreen();
        soundEngine.playDoorOpen();
        const canvas = document.getElementById('game-canvas');
        if (canvas && !document.pointerLockElement) {
          try {
            const p = canvas.requestPointerLock?.();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } catch (err) {}
        }
      });
    }

    // Settings
    if (this.settingVolume) {
      this.settingVolume.addEventListener('input', (e) => {
        soundEngine.setVolume(parseFloat(e.target.value));
      });
    }
    if (this.settingSoundToggle) {
      this.settingSoundToggle.addEventListener('change', (e) => {
        if (!e.target.checked && !soundEngine.isMuted) soundEngine.toggleMute();
        else if (e.target.checked && soundEngine.isMuted) soundEngine.toggleMute();
      });
    }
    if (this.settingSensitivity) {
      this.settingSensitivity.addEventListener('input', (e) => {
        if (this.onSensitivityChange) {
          this.onSensitivityChange(parseFloat(e.target.value));
        }
      });
    }
    if (this.settingQuality) {
      this.settingQuality.addEventListener('change', (e) => {
        if (this.onQualityChange) {
          this.onQualityChange(e.target.value);
        }
      });
    }
  }

  setStage(stageNum, title, objective, stageStatuses = null) {
    this.currentStageNum = stageNum;
    this.currentStageTitle = title;

    if (this.stageLabel) {
      this.stageLabel.textContent = `Stage ${stageNum}: ${title}`;
    }
    if (this.objectiveText) {
      this.objectiveText.textContent = objective;
    }

    // Skip button permanently removed across all stages per user request
    if (this.btnSkipStage) {
      this.btnSkipStage.style.display = 'none';
    }

    // Update hint button visibility / pulse if in puzzle stage
    if (this.btnHint) {
      if (stageNum >= 5 && stageNum <= 8) {
        this.btnHint.style.borderColor = 'var(--color-cyan)';
        this.btnHint.style.color = 'var(--color-cyan)';
        this.btnHint.title = `Get Contextual Hint for Puzzle ${stageNum - 4} (H)`;
      } else {
        this.btnHint.style.borderColor = 'var(--color-border)';
        this.btnHint.style.color = '#f1f5f9';
        this.btnHint.title = `Hints available on Puzzles 1-4 (H)`;
      }
    }

    this.updateProgressList(stageNum, stageStatuses);
  }

  updateProgressList(currentStage, stageStatuses = null) {
    if (!this.progressList) return;
    const items = this.progressList.querySelectorAll('.progress-item');
    items.forEach(item => {
      const stage = parseInt(item.getAttribute('data-stage'), 10);
      item.classList.remove('current', 'completed');

      const status = stageStatuses ? stageStatuses[stage] : (stage < currentStage ? 'COMPLETED' : (stage === currentStage ? 'ACTIVE' : 'LOCKED'));

      // Check if item already has inner containers
      let left = item.querySelector('.progress-item-left');
      if (!left) {
        const textSpan = item.querySelector('span:nth-child(2)');
        const nameText = textSpan ? textSpan.textContent : `Stage ${stage}`;
        item.innerHTML = `
          <div class="progress-item-left">
            <span class="progress-icon">${stage}</span>
            <span class="progress-name">${nameText}</span>
          </div>
          <div class="progress-item-right"></div>
        `;
        left = item.querySelector('.progress-item-left');
      }

      const icon = left.querySelector('.progress-icon');
      const right = item.querySelector('.progress-item-right');

      if (status === 'COMPLETED') {
        item.classList.add('completed');
        icon.innerHTML = '&#10003;';
        right.innerHTML = `<span class="stage-status-badge badge-completed">DONE ✓</span>`;
      } else if (status === 'SKIPPED') {
        item.classList.add('completed');
        icon.innerHTML = '⏭';
        right.innerHTML = `<span class="stage-status-badge badge-skipped">SKIPPED</span>`;
      } else if (status === 'ACTIVE' || stage === currentStage) {
        item.classList.add('current');
        icon.textContent = stage;
        right.innerHTML = `
          <span class="stage-status-badge badge-active">ACTIVE</span>
        `;
      } else {
        icon.textContent = stage;
        right.innerHTML = `
          <span class="stage-status-badge badge-locked">LOCKED</span>
        `;
      }
    });
  }

  updateJumpIndicator(jumpCount, maxJumps = 2) {
    if (!this.jumpPip1 || !this.jumpPip2 || !this.jumpStatusSubtext) return;

    if (jumpCount === 0) {
      // Grounded: 2 jumps ready
      this.jumpPip1.classList.add('active');
      this.jumpPip2.classList.add('active');
      this.jumpStatusSubtext.textContent = 'DOUBLE JUMP READY';
      this.jumpStatusSubtext.style.color = 'var(--color-cyan)';
    } else if (jumpCount === 1) {
      // In air after 1st jump: 1 jump left (Double jump ready)
      this.jumpPip1.classList.remove('active');
      this.jumpPip2.classList.add('active');
      this.jumpStatusSubtext.textContent = 'AIR JUMP AVAILABLE';
      this.jumpStatusSubtext.style.color = 'var(--color-gold)';
    } else {
      // Spent both jumps: 0 left
      this.jumpPip1.classList.remove('active');
      this.jumpPip2.classList.remove('active');
      this.jumpStatusSubtext.textContent = 'IN AIR (SPENT)';
      this.jumpStatusSubtext.style.color = '#94a3b8';
    }
  }

  showHintModal(puzzleTitle, hintType, hintText, hintLevel, onNext) {
    if (!this.hintModal) return;
    this.hintPuzzleTitle.textContent = puzzleTitle;
    this.hintStepBadge.textContent = `HINT ${hintLevel} / 3: ${hintType}`;
    this.hintModalText.textContent = hintText;

    if (this.hintTabs) {
      this.hintTabs.forEach(tab => {
        const step = parseInt(tab.getAttribute('data-step'), 10);
        if (step === hintLevel) tab.classList.add('active');
        else tab.classList.remove('active');
      });
    }

    if (this.btnNextHint) {
      this.btnNextHint.textContent = hintLevel < 3 ? `Next Hint (${hintLevel + 1}/3)` : `Cycle to Hint 1`;
      this.btnNextHint.onclick = onNext;
    }

    this.hintModal.classList.add('open');
  }

  closeHintModal() {
    if (this.hintModal) {
      this.hintModal.classList.remove('open');
    }
  }

  showSkipConfirm(stageNum, stageName) {
    if (!this.skipModal) return;
    this.pendingSkipStage = stageNum;
    if (this.skipModalStageName) {
      this.skipModalStageName.textContent = `Stage ${stageNum}: ${stageName}`;
    }
    this.skipModal.classList.add('open');
  }

  closeSkipModal() {
    if (this.skipModal) {
      this.skipModal.classList.remove('open');
    }
  }

  showInteractionPrompt(label, subtext = 'Press E to interact') {
    if (this.interactionPrompt) {
      this.interactionLabel.textContent = label;
      this.interactionSubtext.textContent = subtext;
      this.interactionPrompt.classList.add('visible');
    }
    if (this.reticle) {
      this.reticle.classList.add('active');
    }
  }

  hideInteractionPrompt() {
    if (this.interactionPrompt) {
      this.interactionPrompt.classList.remove('visible');
    }
    if (this.reticle) {
      this.reticle.classList.remove('active');
    }
  }

  showClueCard(title, verse, hint) {
    // Disabled across all stages per user request
    return;
  }

  hideClueCard() {
    if (this.clueCard) {
      this.clueCard.classList.remove('show', 'visible');
    }
  }

  showToast(header, body) {
    if (!this.toast) return;
    if (this.toastTimeout) clearTimeout(this.toastTimeout);

    this.toastHeader.textContent = header;
    this.toastBody.textContent = body;
    this.toast.classList.add('show');

    this.toastTimeout = setTimeout(() => {
      this.toast.classList.remove('show');
    }, 3500);
  }

  toggleProgressPanel() {
    if (this.progressPanel) {
      this.progressPanel.classList.toggle('open');
    }
  }

  togglePauseMenu(forceState = null) {
    this.isPaused = forceState !== null ? forceState : !this.isPaused;
    if (this.pauseModal) {
      if (this.isPaused) {
        this.pauseModal.classList.add('open');
        if (document.pointerLockElement && document.exitPointerLock) {
          try { document.exitPointerLock(); } catch (err) {}
        }
      } else {
        this.pauseModal.classList.remove('open');
        this.toggleGuideModal(false);
      }
    }
    return this.isPaused;
  }

  toggleGuideModal(show = null) {
    if (!this.guideModal) return;
    const shouldShow = show !== null ? show : !this.guideModal.classList.contains('open');
    if (shouldShow) {
      this.guideModal.classList.add('open');
    } else {
      this.guideModal.classList.remove('open');
    }
  }

  showStartScreen() {
    if (this.startScreenModal) {
      this.startScreenModal.classList.remove('fade-out');
      this.startScreenModal.classList.add('open');
      this.startScreenModal.style.display = 'flex';
    }
  }

  hideStartScreen() {
    if (this.startScreenModal) {
      this.startScreenModal.classList.add('fade-out');
      setTimeout(() => {
        this.startScreenModal.classList.remove('open', 'fade-out');
        this.startScreenModal.style.display = 'none';
      }, 450);
    }
  }

  // --- Skip Game 20-Minute Timer & Unlock Logic ---
  updateSkipGameTimer(dt) {
    if (!this.btnSkipGame) return;
    if (window.hasAlreadySkipped && window.hasAlreadySkipped()) {
      this.btnSkipGame.style.setProperty('display', 'none', 'important');
      return;
    }
    if (this.startScreenModal && this.startScreenModal.style.display !== 'none' && !this.startScreenModal.classList.contains('fade-out')) {
      return;
    }

    if (!this.isSkipGameUnlocked) {
      this.playTime += dt;
      // Persist playtime periodically (every ~5 seconds)
      if (Math.floor(this.playTime) % 5 === 0) {
        localStorage.setItem('aakash_play_time', this.playTime.toString());
      }

      if (this.playTime >= this.skipGameUnlockTime) {
        this.unlockSkipGameNow();
        this.showToast('SKIP GAME UNLOCKED', 'Skip Game is now available! Click to breach the temple.');
      } else {
        const remaining = Math.max(0, Math.ceil(this.skipGameUnlockTime - this.playTime));
        // CPU Optimization: Only update DOM text once per second to prevent render lag / layout thrashing
        if (remaining !== this.lastTimerTextUpdate) {
          this.lastTimerTextUpdate = remaining;
          const mins = Math.floor(remaining / 60);
          const secs = remaining % 60;
          const formatted = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
          if (this.skipGameText) {
            this.skipGameText.textContent = `Skip Game (${formatted})`;
          }
          this.btnSkipGame.title = `Skip Game (Unlocks in ${formatted})`;
        }
      }
    } else {
      if (this.skipGameText && this.skipGameText.textContent !== 'Skip Game') {
        this.skipGameText.textContent = 'Skip Game';
      }
    }
  }

  unlockSkipGameNow() {
    if (window.hasAlreadySkipped && window.hasAlreadySkipped()) {
      if (this.btnSkipGame) this.btnSkipGame.style.setProperty('display', 'none', 'important');
      return;
    }
    this.playTime = this.skipGameUnlockTime;
    this.isSkipGameUnlocked = true;
    if (this.btnSkipGame) {
      this.btnSkipGame.classList.remove('locked');
      this.btnSkipGame.classList.add('unlocked');
      if (this.skipGameText) {
        this.skipGameText.textContent = 'Skip Game';
      }
      this.btnSkipGame.title = 'Skip Game (Ready to Skip to Grand Ending!)';
    }
    localStorage.setItem('aakash_play_time', this.playTime.toString());
  }

  setCinematicMode(enabled) {
    if (this.cinematicBars) {
      if (enabled) {
        document.body.classList.add('in-cinematic');
        this.hideInteractionPrompt();
        this.hideClueCard();
      } else {
        document.body.classList.remove('in-cinematic');
      }
    }
  }

  showSubtitle(text) {
    if (this.subtitlesBox) {
      this.subtitlesBox.textContent = text;
      this.subtitlesBox.classList.add('show');
    }
  }

  hideSubtitle() {
    if (this.subtitlesBox) {
      this.subtitlesBox.classList.remove('show');
    }
  }

  showCompletionScreen(onReplay, onFreeRoam, onNextChapter) {
    if (this.completionScreen) {
      this.completionScreen.classList.add('show');
      if (document.pointerLockElement && document.exitPointerLock) {
        try { document.exitPointerLock(); } catch (err) {}
      }
      if (this.btnNextChapter) {
        this.btnNextChapter.onclick = () => {
          if (onNextChapter) onNextChapter();
          else window.location.href = 'next.html';
        };
      }
      if (this.btnRestartGame && onReplay) {
        this.btnRestartGame.onclick = onReplay;
      }
      if (this.btnFreeRoam && onFreeRoam) {
        this.btnFreeRoam.onclick = () => {
          this.completionScreen.classList.remove('show');
          if (onFreeRoam) onFreeRoam();
        };
      }
    }
  }

  // --- Stage-Specific Help Modal ---
  toggleStageHelp(forceState = null) {
    if (!this.stageHelpModal) return;
    const shouldOpen = forceState !== null ? forceState : !this.stageHelpModal.classList.contains('open');
    if (shouldOpen) {
      this.showStageHelp(this.currentStageNum);
      this.stageHelpModal.classList.add('open');
      soundEngine.playInteract();
    } else {
      this.stageHelpModal.classList.remove('open');
    }
  }

  showStageHelp(stageNum = null) {
    const stage = stageNum || this.currentStageNum || 1;
    const data = STAGE_HELP_DATA[stage] || STAGE_HELP_DATA[1];

    if (this.helpStageBadge) this.helpStageBadge.textContent = `STAGE ${stage}`;
    if (this.helpStageTitle) this.helpStageTitle.textContent = data.title;
    if (this.helpStageObjective) this.helpStageObjective.textContent = data.objective;
    if (this.helpStageTips) this.helpStageTips.textContent = data.tips;

    if (this.helpStageMechanics && data.mechanics) {
      this.helpStageMechanics.innerHTML = data.mechanics.map(m => `
        <div class="stage-help-item">
          <span class="stage-help-item-name">${m.label}</span>
          <span class="stage-help-item-desc">${m.desc}</span>
        </div>
      `).join('');
    }
  }
}

// Stage-by-Stage Gameplay Guide & Objectives
const STAGE_HELP_DATA = {
  1: {
    title: "THE BROKEN SKY BRIDGE",
    objective: "Traverse the wide serpentine sky course across 14 moving, rotating, towering elevator, and cliff turret platforms to reach Checkpoint 1.",
    mechanics: [
      { label: "Wide S-Curve Route", desc: "The bridge branches wide to the West (Left) and East (Right) rather than a straight line. Watch the sweeping turns!" },
      { label: "Amplified Movement Cycles", desc: "Horizontal ferries sway up to 8m, and towering elevators climb over 6m vertically! Time your leaps at the apex of their motion." },
      { label: "Double Jump Mastery", desc: "Gaps are spaced wider (4.5m - 5.5m), requiring a true Double Jump (press SPACE again in mid-air) to cross safely!" },
      { label: "Solid Cliff Turret Piers", desc: "Rest on the high stone turrets on the West and East cliffs to observe moving platform cycles." }
    ],
    tips: "Always perform a Double Jump for platform leaps. Sprint (hold SHIFT) before jumping to gain forward momentum!"
  },
  2: {
    title: "THE WIND CURRENT CHALLENGE",
    objective: "Ride the mystical vertical updrafts and lateral jet streams across the celestial chasm between floating green cone stones.",
    mechanics: [
      { label: "Aakash Updrafts", desc: "Rising azure air currents lift Aariv high into the air. Leap into the vortex rings to ascend." },
      { label: "Lateral Jet Streams", desc: "Purple and cyan cross-winds sweep laterally. Steer in mid-air with WASD to stay aligned with the path." },
      { label: "Green Floating Cone Platforms", desc: "Stepping stones with inverted green stone cones provide solid ground footing shielded from wind forces." }
    ],
    tips: "Wait for airborne wind alignment before leaping. Once your feet touch a green cone stone, you are completely anchored and safe."
  },
  3: {
    title: "THE FALLING SKY STONES",
    objective: "Scale the floating stone staircase over the open sky abyss to reach the elevator sanctuary.",
    mechanics: [
      { label: "Ethereal Phased Stones", desc: "Certain stones glow with celestial light and phase in/out periodically. Leap when they are fully solid." },
      { label: "Open Void Chasm", desc: "The flanking floor has been stripped away. Slipping off the stones plunges into the abyss, resetting you to the lower terrace." },
      { label: "Midway Rest Sanctuary", desc: "A wide circular stone terrace sits halfway up the ascent for a safe breather." }
    ],
    tips: "Maintain forward momentum across crumbling steps. Look up and use Double Jump if you ever mistime an ascent step."
  },
  4: {
    title: "THE CELESTIAL ELEVATOR",
    objective: "Locate and channel all 3 ancient Energy Pedestals on the terrace to power the Celestial Elevator, ascend into the clouds, and leap across the floating Vedic Sky Steps into the Upper Temple Sanctuary.",
    mechanics: [
      { label: "3 Energy Pedestals", desc: "Spread across the west, north, and east edges of the terrace. Approach and press [E] to channel energy into each." },
      { label: "Elevator Core Activation", desc: "When all 3 pedestals glow brilliant cyan, the central circular elevator hums with power and begins its ascent." },
      { label: "Vertical Journey", desc: "Stand in the glowing elevator circle to ride it smoothly up into the high clouds." },
      { label: "Celestial Sky Steps", desc: "At the top of the elevator, leap across the 6 floating Vedic stepping stones bridging the sky chasm to enter the Stage 5 Temple Courtyard." }
    ],
    tips: "At the top of the ascent, look forward for the glowing celestial stepping stones and jump across to enter the Upper Temple!"
  },
  5: {
    title: "THREE CELESTIAL SYMBOLS (PUZZLE 1)",
    objective: "Harmonize the 3 celestial wall emblems in the sacred Vedic cosmic sequence to unseal Door 1.",
    mechanics: [
      { label: "Surya, Chandra & Agni", desc: "Three glowing emblems adorn the temple archway representing Sun, Moon, and Sacred Fire." },
      { label: "Interactive Dials", desc: "Press [E] in front of each dial to cycle or ignite its celestial flame." },
      { label: "Harmonic Lock", desc: "Inputting the sequence correctly unlocks the heavy stone seal blocking the passage." }
    ],
    tips: "The stone pillar at the entrance whispers the sacred order: Sun radiates first, Moon reflects second, Fire purifies third."
  },
  6: {
    title: "BALANCE OF THE SKY (STAGE 6)",
    objective: "Equalize the 3 celestial balance scales (Surya, Soma, and Vayu) until each bears exactly 8 units of divine weight. Beware decoy relics!",
    mechanics: [
      { label: "11 Ancient Relics (Total Weight: 33)", desc: "Relics with distinct weights (1 to 6) are placed across the chamber's shrines. Only 24 total weight is needed across the 3 scales (8 on each). 9 weight units of decoys must remain on the sanctuary floor!" },
      { label: "Surya, Soma & Vayu Scales", desc: "Three floating balance pans shift vertically in real-time. Plat 1 (Surya / Left), Plat 2 (Soma / Center), Plat 3 (Vayu / Right)." },
      { label: "Rune Gauge Pillars", desc: "Behind each scale stands a gauge pillar with 8 level pips. When a scale reaches exactly 8, all pips pulse cyan. If overloaded (> 8), the pillar glows warning amber." },
      { label: "Harmonic Energy Laser Beams", desc: "When all three scales simultaneously reach 8, they fire harmonic laser beams into the central sphere mechanism, unsealing Door 2." }
    ],
    tips: "Inspect the weight of each relic carefully before placing it. Plan three separate groups of relics that each sum to 8: e.g., (6 + 2 = 8), (5 + 3 = 8), and (4 + 4 = 8). Do NOT try to place every relic—leave the 5 decoy relics on the floor!"
  },
  7: {
    title: "REFLECTION OF STARS (PUZZLE 3)",
    objective: "Rotate the 20 ancient celestial mirrors to redirect the beam of cosmic starlight into the central temple core crystal.",
    mechanics: [
      { label: "45-Degree Rotary Mirrors", desc: "Press [E] to turn each mirror by 45 degrees. Light reflects off silvered crystalline faces." },
      { label: "Prism Dividers", desc: "Certain mirrors split or color-shift the beam to activate secondary focus nodes." },
      { label: "Central Core Receptor", desc: "Striking the core activates the celestial bridge leading into the sanctum." }
    ],
    tips: "Trace the beam from where it shoots out of the celestial emitter. Align each mirror step-by-step along the path of light."
  },
  8: {
    title: "THE LOST CONSTELLATION (PUZZLE 4)",
    objective: "Channel the floor star diamonds to trace the 6 sacred cosmic constellations shown on the 3 illuminated wall frescoes.",
    mechanics: [
      { label: "2-Phase Challenge", desc: "Phase 1: Azure Sceptre, Emerald Anchor, Amethyst Ray. Phase 2: Sapphire Nova, Ruby Wing, Radiant Astra." },
      { label: "Wall Fresco Blueprint", desc: "The 3 panels on the temple wall illuminate the exact constellation dot matrices. Replicate the connections." },
      { label: "Decoy Distraction Stars", desc: "Floor is filled with decoy star diamonds to test your focus. Interacting with a decoy causes an energy error flare!" }
    ],
    tips: "Count the dot positions on the 3x3 wall fresco grid. Connect only the diamonds that correspond to the active illuminated constellation pattern."
  },
  9: {
    title: "THE AAKASH TEMPLE ENTRANCE",
    objective: "Cross the celestial bridge of stars and enter the divine portal of the Aakash Shakti Peeth.",
    mechanics: [
      { label: "Temple Portal", desc: "Radiant divine vortex glowing with the concentrated energy of Chapter 4." },
      { label: "Final Step", desc: "Approach the portal to trigger the concluding cinematic and unlock the next chapter." }
    ],
    tips: "Take a moment to enjoy the vista before stepping forward into the portal."
  }
};
