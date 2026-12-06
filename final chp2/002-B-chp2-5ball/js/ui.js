/**
 * The Lost Astras — UI Manager
 * Handles character HUD, quest tracker, interaction prompts, toasts, and victory screen.
 */
class UIManager {
  constructor() {
    this.objectiveEl = document.getElementById('objective');
    this.toastEl = document.getElementById('toast');
    this.toastTimeout = null;

    this.promptEl = document.getElementById('interaction-prompt');
    this.gemSlots = document.querySelectorAll('.gem-slot');

    this.startOverlay = document.getElementById('start-overlay');
    this.pauseOverlay = document.getElementById('pause-overlay');
    this.victoryOverlay = document.getElementById('victory-overlay');
    this.gameOverOverlay = document.getElementById('gameover-overlay');
    this.livesEl = document.getElementById('lives-display');
  }

  updateLives(lives) {
    if (!this.livesEl) return;
    let html = '';
    for (let i = 0; i < 3; i++) {
      if (i < lives) {
        html += `<span class="life-crystal lit" title="Active Life">✦</span>`;
      } else {
        html += `<span class="life-crystal lost" title="Lost Life">✧</span>`;
      }
    }
    this.livesEl.innerHTML = html;
  }

  showToast(text, duration = 2600) {
    if (!this.toastEl) return;
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');

    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      this.toastEl.classList.remove('show');
    }, duration);
  }

  onAstraCollected(astra) {
    const level = window.gameInstance ? window.gameInstance.level : null;
    if (!level) return;

    const count = level.getCollectedAstraCount();
    this.showToast(`✦ ${astra.name} Acquired! (${count}/10)`);

    // Update Gem Slots in HUD (10 slots)
    const gems = document.querySelectorAll('.gem-slot');
    gems.forEach((gem, idx) => {
      if (idx < count) {
        gem.classList.add('lit');
      } else {
        gem.classList.remove('lit');
      }
    });

    // Update Quest Objective
    if (this.objectiveEl) {
        if (count === 10) {
          this.objectiveEl.innerHTML = `<span style="color:#57ffea">All 10 Astras Found!</span> Approach the Great Astral Gate`;
        } else {
          this.objectiveEl.textContent = `Find the ancient symbols (${count}/10)`;
        }
      }
    }

    updateInteractionPrompt(promptText, screenX, screenY) {
      if (!this.promptEl) return;

      if (promptText) {
        this.promptEl.textContent = promptText;
        this.promptEl.style.left = `${screenX}px`;
        this.promptEl.style.top = `${screenY}px`;
        this.promptEl.classList.add('show');
      } else {
        this.promptEl.classList.remove('show');
      }
    }

    showPause(show) {
      if (this.pauseOverlay) {
        if (show) this.pauseOverlay.classList.remove('hidden');
        else this.pauseOverlay.classList.add('hidden');
      }
    }

    showGameOver(show) {
      if (this.gameOverOverlay) {
        if (show) this.gameOverOverlay.classList.remove('hidden');
        else this.gameOverOverlay.classList.add('hidden');
      }
    }

    showVictory(stats) {
      if (this.victoryOverlay) {
        const statsEl = document.getElementById('victory-stats');
        if (statsEl && stats) {
          const astraCount = stats.astrasCollected !== undefined ? stats.astrasCollected : 10;
          statsEl.innerHTML = `
          <div class="stat-row"><span>Astras Collected:</span> <strong>${astraCount} / 10</strong></div>
          <div class="stat-row"><span>Time Elapsed:</span> <strong>${stats.time}s</strong></div>
          <div class="stat-row"><span>Ancient Inscriptions Read:</span> <strong>${stats.loreRead} / 5</strong></div>
        `;
        }
        this.victoryOverlay.classList.remove('hidden');
      }
    }
  }

window.UIManager = UIManager;
