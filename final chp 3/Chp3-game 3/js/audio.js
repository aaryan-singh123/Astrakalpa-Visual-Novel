/**
 * ASTROKALP – Chapter 1: Gravity Map Rotation
 * Audio Engine: Sound effects and audio disabled per user request.
 * All sound effects, music synthesis, and audio controls removed.
 */

(function(window) {
  'use strict';

  class AudioManager {
    constructor() {
      this.ctx = null;
      this.soundEnabled = false;
      this.musicEnabled = false;
      this.masterGain = null;
      this.sfxGain = null;
      this.musicGain = null;
      this.isInitialized = true;
      this.droneOscs = [];
    }

    init() {
      // Audio effects removed per user request
    }

    ensureResumed() {
      // Silent no-op
    }

    setSoundEnabled(enabled) {
      this.soundEnabled = false;
    }

    setMusicEnabled(enabled) {
      this.musicEnabled = false;
    }

    startAmbientDrone() {}
    stopAmbientDrone() {}

    playTileRotate() {}
    playLockedClick() {}
    playGravityFlip() {}
    playPathConnected() {}
    playFootstep(isFlipped = false) {}
    playRelicPickup() {}
    playTeleport() {}
    playTileCrumble() {}
    playLavaBurn() {}
    playBossRumble() {}
    playVictory() {}
    playClick() {}
  }

  // Register in global namespace
  window.Astrokalp = window.Astrokalp || {};
  window.Astrokalp.AudioManager = AudioManager;

})(typeof window !== 'undefined' ? window : this);
