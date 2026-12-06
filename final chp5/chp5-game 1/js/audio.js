/**
 * ASTROKALP: CHAPTER 5 — KAALDHAR'S ILLUSION MAZE
 * Audio System — Audio Completely Removed / Disabled
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = true;
    this.settings = {
      master: 0,
      sfx: 0,
      ambient: 0
    };
  }

  init() {
    // Audio completely removed
  }

  setVolumes(volumes) {}

  toggleMute() {
    return true;
  }

  startAmbient() {}

  stopAmbient() {}

  playFootstep() {}

  playJump() {}

  playMirrorRotate() {}

  playRuneHum() {}

  playTrueMirrorPulse() {}

  playTrickMirrorPulse() {}

  playBeamConnect() {}

  playAltarActivate() {}

  playIllusionBurst() {}

  playGateOpen() {}

  playVictoryFanfare() {}

  playTypewriterBlip() {}

  playPortalWarp() {}

  playCheckpoint() {}

  playButtonClick() {}
}

window.SoundEngine = new SoundEngine();
