/**
 * ASTROKALP: CHAPTER 5 — KAALDHAR'S ILLUSION MAZE
 * LocalStorage Save and Progression Manager
 */

class SaveSystem {
  constructor() {
    this.SAVE_KEY = 'astrokalp_ch5_save';
    this.SETTINGS_KEY = 'astrokalp_ch5_settings';
  }

  getDefaultSave() {
    return {
      currentStage: 1,
      currentRealm: 'A',
      visitedRealms: { A: true, B: false, C: false, D: false },
      completedStages: [],
      stage1Solved: false,
      stage2Solved: false,
      stage3Solved: false,
      stage4Solved: false,
      stage5Solved: false,
      checkpoints: {
        stage4_mid: false
      },
      discoveredClues: [],
      lastPosition: null,
      updatedAt: Date.now()
    };
  }

  getDefaultSettings() {
    return {
      masterVolume: 0.8,
      sfxVolume: 0.85,
      ambientVolume: 0.65,
      mouseSensitivity: 1.0,
      graphicsQuality: 'high', // 'high', 'medium', 'low'
      reducedMotion: false
    };
  }

  hasSave() {
    try {
      const data = localStorage.getItem(this.SAVE_KEY);
      if (!data) return false;
      const parsed = JSON.parse(data);
      return parsed && (typeof parsed.currentStage === 'number' || typeof parsed.currentRealm === 'string');
    } catch (e) {
      return false;
    }
  }

  loadProgress() {
    try {
      const raw = localStorage.getItem(this.SAVE_KEY);
      if (!raw) return this.getDefaultSave();
      const parsed = JSON.parse(raw);
      return Object.assign(this.getDefaultSave(), parsed);
    } catch (e) {
      console.warn('Corrupted save data found, resetting:', e);
      return this.getDefaultSave();
    }
  }

  saveProgress(data) {
    try {
      const current = this.loadProgress();
      const updated = Object.assign(current, data, { updatedAt: Date.now() });
      localStorage.setItem(this.SAVE_KEY, JSON.stringify(updated));
      return true;
    } catch (e) {
      console.error('Failed to save game progress:', e);
      return false;
    }
  }

  clearProgress() {
    try {
      localStorage.removeItem(this.SAVE_KEY);
      return true;
    } catch (e) {
      return false;
    }
  }

  loadSettings() {
    try {
      const raw = localStorage.getItem(this.SETTINGS_KEY);
      if (!raw) return this.getDefaultSettings();
      const parsed = JSON.parse(raw);
      return Object.assign(this.getDefaultSettings(), parsed);
    } catch (e) {
      return this.getDefaultSettings();
    }
  }

  saveSettings(settings) {
    try {
      const current = this.loadSettings();
      const updated = Object.assign(current, settings);
      localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(updated));
      return true;
    } catch (e) {
      return false;
    }
  }
}

window.SaveSystem = new SaveSystem();
