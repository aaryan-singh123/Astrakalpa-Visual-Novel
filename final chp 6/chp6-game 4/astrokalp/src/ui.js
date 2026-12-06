/**
 * ASTROKALP — Awaken the Five Astras
 * User Interface Controller:
 * Main Menu, Settings, Cinematic Letterboxing, Subtitles, HUD, Pause Menu, and Ending
 */

import { audio } from "./audio.js";

export class UIManager {
  constructor(game) {
    this.game = game;

    // Load saved settings or defaults
    this.settings = this._loadSettings();

    this._bindUI();
    this.applySettings();
  }

  _loadSettings() {
    try {
      const saved = localStorage.getItem("astrokalp_settings_v1");
      if (saved) return JSON.parse(saved);
    } catch (e) {}

    return {
      masterVolume: 80,
      musicVolume: 65,
      sfxVolume: 75,
      mouseSensitivity: 5,
      graphicsQuality: "high"
    };
  }

  saveSettings() {
    try {
      localStorage.setItem("astrokalp_settings_v1", JSON.stringify(this.settings));
    } catch (e) {}
    this.applySettings();
  }

  applySettings() {
    audio.setVolumes({
      master: this.settings.masterVolume / 100,
      music: this.settings.musicVolume / 100,
      sfx: this.settings.sfxVolume / 100
    });

    if (this.game && this.game.gameCamera) {
      this.game.gameCamera.mouseSensitivity = 0.001 * this.settings.mouseSensitivity;
    }
  }

  _bindUI() {
    // --- MAIN MENU BUTTONS ---
    const playBtn = document.getElementById("btn-play") || document.getElementById("btn-new-game");
    if (playBtn) {
      playBtn.addEventListener("click", () => {
        audio.unlock();
        this.game.startNewGame();
      });
    }

    const continueBtn = document.getElementById("btn-continue");
    if (continueBtn) {
      continueBtn.addEventListener("click", () => {
        audio.unlock();
        this.game.continueGame();
      });
    }

    const settingsBtn = document.getElementById("btn-settings");
    if (settingsBtn) {
      settingsBtn.addEventListener("click", () => this.openSettings());
    }

    const controlsBtn = document.getElementById("btn-controls");
    if (controlsBtn) {
      controlsBtn.addEventListener("click", () => this.openControls());
    }

    // --- SETTINGS MODAL ---
    const settingsClose = document.getElementById("settings-close-btn");
    if (settingsClose) {
      settingsClose.addEventListener("click", () => this.closeSettings());
    }

    const masterSlider = document.getElementById("slider-master");
    if (masterSlider) {
      masterSlider.value = this.settings.masterVolume;
      masterSlider.addEventListener("input", (e) => {
        this.settings.masterVolume = parseInt(e.target.value);
        this.applySettings();
      });
    }

    const musicSlider = document.getElementById("slider-music");
    if (musicSlider) {
      musicSlider.value = this.settings.musicVolume;
      musicSlider.addEventListener("input", (e) => {
        this.settings.musicVolume = parseInt(e.target.value);
        this.applySettings();
      });
    }

    const sfxSlider = document.getElementById("slider-sfx");
    if (sfxSlider) {
      sfxSlider.value = this.settings.sfxVolume;
      sfxSlider.addEventListener("input", (e) => {
        this.settings.sfxVolume = parseInt(e.target.value);
        this.applySettings();
      });
    }

    const sensSlider = document.getElementById("slider-sensitivity");
    if (sensSlider) {
      sensSlider.value = this.settings.mouseSensitivity;
      sensSlider.addEventListener("input", (e) => {
        this.settings.mouseSensitivity = parseInt(e.target.value);
        this.applySettings();
      });
    }

    const graphicsSelect = document.getElementById("select-graphics");
    if (graphicsSelect) {
      graphicsSelect.value = this.settings.graphicsQuality;
      graphicsSelect.addEventListener("change", (e) => {
        this.settings.graphicsQuality = e.target.value;
        this.saveSettings();
      });
    }

    // --- CONTROLS MODAL ---
    const controlsClose = document.getElementById("controls-close-btn");
    if (controlsClose) {
      controlsClose.addEventListener("click", () => this.closeControls());
    }

    // --- PAUSE MENU ---
    const pauseResume = document.getElementById("pause-btn-resume");
    if (pauseResume) {
      pauseResume.addEventListener("click", () => this.game.togglePause());
    }

    const pauseMenuBtn = document.getElementById("pause-btn-menu");
    if (pauseMenuBtn) {
      pauseMenuBtn.addEventListener("click", () => this.game.returnToMainMenu());
    }

    // --- ENDING RETURN TO MENU ---
    const endingMenuBtn = document.getElementById("ending-menu-btn");
    if (endingMenuBtn) {
      endingMenuBtn.addEventListener("click", () => {
        this.game.returnToMainMenu();
      });
    }
  }

  updateContinueButton(hasSave) {
    const continueBtn = document.getElementById("btn-continue");
    if (continueBtn) {
      continueBtn.disabled = !hasSave;
      continueBtn.classList.toggle("opacity-50", !hasSave);
    }
  }

  showScreen(screenId) {
    const screens = [
      "main-menu-screen",
      "gameplay-screen",
      "hud-container",
      "cinematic-overlay",
      "ending-screen"
    ];

    screens.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        if (id === screenId || (screenId === "gameplay-screen" && id === "hud-container")) {
          el.classList.remove("hidden");
        } else if (id !== "hud-container" || screenId !== "gameplay-screen") {
          el.classList.add("hidden");
        }
      }
    });
  }

  setObjective(text) {
    const objEl = document.getElementById("hud-objective-text");
    if (objEl) {
      objEl.textContent = text;
    }
  }

  showSubtitle(speaker, text, duration = 4.5) {
    const subtitleEl = document.getElementById("hud-subtitle");
    const speakerEl = document.getElementById("subtitle-speaker");
    const textEl = document.getElementById("subtitle-text");

    if (subtitleEl && textEl) {
      if (speakerEl) speakerEl.textContent = speaker ? `${speaker}: ` : "";
      textEl.textContent = `"${text}"`;
      subtitleEl.classList.remove("hidden");

      clearTimeout(this.subtitleTimer);
      this.subtitleTimer = setTimeout(() => {
        subtitleEl.classList.add("hidden");
      }, duration * 1000);
    }
  }

  openSettings() {
    const modal = document.getElementById("settings-modal");
    if (modal) modal.classList.remove("hidden");
  }

  closeSettings() {
    const modal = document.getElementById("settings-modal");
    if (modal) modal.classList.add("hidden");
    this.saveSettings();
  }

  openControls() {
    const modal = document.getElementById("controls-modal");
    if (modal) modal.classList.remove("hidden");
  }

  closeControls() {
    const modal = document.getElementById("controls-modal");
    if (modal) modal.classList.add("hidden");
  }

  togglePause(isPaused) {
    const modal = document.getElementById("pause-modal");
    if (modal) {
      modal.classList.toggle("hidden", !isPaused);
    }
  }
}
