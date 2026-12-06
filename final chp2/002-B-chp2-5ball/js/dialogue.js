/**
 * The Lost Astras — Dialogue & Lore System
 * Handles reading ancient inscriptions and lore tablets with typewriter feedback.
 */
class DialogueManager {
  constructor() {
    this.isOpen = false;
    this.currentData = null;
    this.displayedText = '';
    this.fullText = '';
    this.charIndex = 0;
    this.typeTimer = 0;
    this.typeSpeed = 0.025; // seconds per char

    this.container = document.getElementById('dialogue-box');
    this.speakerEl = document.getElementById('dialogue-speaker');
    this.textEl = document.getElementById('dialogue-text');
  }

  show(speaker, text) {
    this.isOpen = true;
    this.currentData = { speaker, text };
    this.fullText = text;
    this.displayedText = '';
    this.charIndex = 0;
    this.typeTimer = 0;

    if (this.speakerEl) this.speakerEl.textContent = speaker;
    if (this.textEl) this.textEl.textContent = '';
    if (this.container) this.container.classList.remove('hidden');

    if (window.gameInstance) {
      window.gameInstance.state = 'dialogue';
    }
  }

  update(dt, input) {
    if (!this.isOpen) return;

    // Typewriter progression
    if (this.charIndex < this.fullText.length) {
      this.typeTimer += dt;
      if (this.typeTimer >= this.typeSpeed) {
        this.typeTimer = 0;
        this.charIndex++;
        this.displayedText = this.fullText.substring(0, this.charIndex);
        if (this.textEl) this.textEl.textContent = this.displayedText;

        if (this.charIndex % 3 === 0 && window.gameInstance && window.gameInstance.audio) {
          window.gameInstance.audio.playDialogueBlip();
        }
      }
    }

    // Dismiss with E, Space, or Enter
    if (input.wasJustPressed('interact') || input.wasJustPressed('jump')) {
      if (this.charIndex < this.fullText.length) {
        // Fast-forward text to end
        this.charIndex = this.fullText.length;
        this.displayedText = this.fullText;
        if (this.textEl) this.textEl.textContent = this.displayedText;
      } else {
        this.close();
      }
    }
  }

  close() {
    this.isOpen = false;
    if (this.container) this.container.classList.add('hidden');
    if (window.gameInstance) {
      window.gameInstance.state = 'playing';
    }
  }
}

window.DialogueManager = DialogueManager;
