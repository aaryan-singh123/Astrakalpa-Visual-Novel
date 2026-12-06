/**
 * ASTROKALP — Awaken the Five Astras
 * Web Audio API Sound Engine
 * Procedural synthesis + audio asset loader for 100% reliable, rich soundscapes.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.isUnlocked = false;

    // Volume settings [0.0 - 1.0]
    this.settings = {
      master: 0.8,
      music: 0.6,
      sfx: 0.7
    };

    // Ambient loop nodes
    this.ambientNodes = [];
    this.currentAmbience = null;
  }

  init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.settings.master;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.settings.music;
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.settings.sfx;
      this.sfxGain.connect(this.masterGain);

      this.isUnlocked = true;
    } catch (e) {
      console.warn("Web Audio API not supported or blocked:", e);
    }
  }

  unlock() {
    if (!this.ctx) {
      this.init();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().then(() => {
        this.isUnlocked = true;
      });
    }
  }

  setVolumes(settings) {
    if (settings.master !== undefined) this.settings.master = settings.master;
    if (settings.music !== undefined) this.settings.music = settings.music;
    if (settings.sfx !== undefined) this.settings.sfx = settings.sfx;

    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.settings.master, this.ctx.currentTime);
    }
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setValueAtTime(this.settings.music, this.ctx.currentTime);
    }
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setValueAtTime(this.settings.sfx, this.ctx.currentTime);
    }
  }

  // --- SOUND EFFECTS ---

  /**
   * Footstep sound on stone or grass
   */
  playFootstep(surface = "stone") {
    if (!this.ctx || !this.isUnlocked) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    if (surface === "stone") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(110 + Math.random() * 25, now);
      osc.frequency.exponentialRampToValueAtTime(35, now + 0.08);

      filter.type = "lowpass";
      filter.frequency.value = 450;

      gain.gain.setValueAtTime(0.25 * this.settings.sfx, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    } else {
      // Grass / earth
      osc.type = "triangle";
      osc.frequency.setValueAtTime(90 + Math.random() * 20, now);
      osc.frequency.exponentialRampToValueAtTime(25, now + 0.1);

      filter.type = "lowpass";
      filter.frequency.value = 280;

      gain.gain.setValueAtTime(0.18 * this.settings.sfx, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    }

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.12);
  }

  /**
   * Crisp stone puzzle piece magnetic snap click
   */
  playPieceSnap() {
    if (!this.ctx || !this.isUnlocked) return;
    const now = this.ctx.currentTime;

    // High snap click
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1200, now);
    osc.frequency.exponentialRampToValueAtTime(200, now + 0.04);
    gain.gain.setValueAtTime(0.4 * this.settings.sfx, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.05);

    // Stone thud base
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(240, now);
    osc2.frequency.exponentialRampToValueAtTime(60, now + 0.12);
    gain2.gain.setValueAtTime(0.35 * this.settings.sfx, now);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc2.connect(gain2);
    gain2.connect(this.sfxGain);
    osc2.start(now);
    osc2.stop(now + 0.13);

    // Subtle celestial resonance
    const osc3 = this.ctx.createOscillator();
    const gain3 = this.ctx.createGain();
    osc3.type = "sine";
    osc3.frequency.setValueAtTime(880, now + 0.02);
    osc3.frequency.exponentialRampToValueAtTime(1760, now + 0.35);
    gain3.gain.setValueAtTime(0.08 * this.settings.sfx, now + 0.02);
    gain3.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    osc3.connect(gain3);
    gain3.connect(this.sfxGain);
    osc3.start(now + 0.02);
    osc3.stop(now + 0.45);
  }

  /**
   * Ancient stone mechanism rumble (door opening)
   */
  playStoneRumble(duration = 3.5) {
    if (!this.ctx || !this.isUnlocked) return;
    const now = this.ctx.currentTime;

    // Pinkish noise buffer
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      data[i] = (b0 + b1 + b2) * 0.3;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(80, now);
    filter.frequency.linearRampToValueAtTime(220, now + 1.5);
    filter.frequency.linearRampToValueAtTime(70, now + duration);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.6 * this.settings.sfx, now + 0.8);
    gain.gain.linearRampToValueAtTime(0.4 * this.settings.sfx, now + duration - 0.8);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    noise.start(now);
    noise.stop(now + duration);
  }

  /**
   * Sound effect for the Five Astras departing / awakening
   */
  playAstraDepart(astraType = "dharti") {
    if (!this.ctx || !this.isUnlocked) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    switch (astraType) {
      case "dharti": // Earth: deep resonant pulse
        osc.type = "triangle";
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 1.2);
        gain.gain.setValueAtTime(0.4 * this.settings.sfx, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.3);
        break;
      case "jal": // Water: flowing harmonic
        osc.type = "sine";
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 1.2);
        gain.gain.setValueAtTime(0.3 * this.settings.sfx, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
        break;
      case "vayu": // Wind: whispering ascending whistle
        osc.type = "sine";
        osc.frequency.setValueAtTime(450, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 1.0);
        gain.gain.setValueAtTime(0.25 * this.settings.sfx, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
        break;
      case "agni": // Fire: crackling burst
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.9);
        gain.gain.setValueAtTime(0.3 * this.settings.sfx, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
        break;
      case "aakash": // Celestial Sky: pure high harmonic
      default:
        osc.type = "sine";
        osc.frequency.setValueAtTime(587.33, now); // D5
        osc.frequency.exponentialRampToValueAtTime(1174.66, now + 1.5);
        gain.gain.setValueAtTime(0.35 * this.settings.sfx, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
        break;
    }

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 1.6);
  }

  /**
   * Victory celestial chord upon puzzle completion
   */
  playVictoryChime() {
    if (!this.ctx || !this.isUnlocked) return;
    const notes = [293.66, 369.99, 440.00, 587.33, 880.00]; // D, F#, A, D, A
    notes.forEach((freq, idx) => {
      const now = this.ctx.currentTime + idx * 0.12;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22 * this.settings.sfx, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + 2.6);
    });
  }

  // --- AMBIENCE & MUSIC ---

  /**
   * Set ambient background soundscape
   * @param {'sanctuary'|'peaceful'|'village'|'none'} type
   */
  setAmbience(type) {
    if (this.currentAmbience === type) return;
    this.stopAmbience();
    this.currentAmbience = type;
    if (!this.ctx || !this.isUnlocked || type === "none") return;

    if (type === "sanctuary") {
      this._startSanctuaryAmbience();
    } else if (type === "peaceful") {
      this._startPeacefulAmbience();
    } else if (type === "village") {
      this._startVillageAmbience();
    }
  }

  _startSanctuaryAmbience() {
    const now = this.ctx.currentTime;

    // Deep temple drone (A1, 55Hz)
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(55, now);

    // Subtle 5th harmonic (E2, 82.4Hz)
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(82.4, now);

    // LFO for breathing drone
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(0.12, now);
    lfoGain.gain.setValueAtTime(0.08, now);
    lfo.connect(lfoGain);

    gain1.gain.setValueAtTime(0.2 * this.settings.music, now);
    lfoGain.connect(gain1.gain);

    gain2.gain.setValueAtTime(0.12 * this.settings.music, now);

    osc1.connect(gain1);
    osc2.connect(gain2);

    gain1.connect(this.musicGain);
    gain2.connect(this.musicGain);

    osc1.start(now);
    osc2.start(now);
    lfo.start(now);

    this.ambientNodes.push(osc1, osc2, lfo, gain1, gain2, lfoGain);
  }

  _startPeacefulAmbience() {
    const now = this.ctx.currentTime;

    // Gentle mountain breeze & harmonic chord
    const chord = [220, 277.18, 329.63, 440]; // A major
    chord.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.05 * this.settings.music, now);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(now);
      this.ambientNodes.push(osc, gain);
    });
  }

  _startVillageAmbience() {
    const now = this.ctx.currentTime;

    // Warm sunset harmonic resonance
    const chord = [146.83, 220, 293.66, 369.99]; // D major 9
    chord.forEach((freq) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.06 * this.settings.music, now);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(now);
      this.ambientNodes.push(osc, gain);
    });
  }

  stopAmbience() {
    this.ambientNodes.forEach(node => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (e) {}
    });
    this.ambientNodes = [];
    this.currentAmbience = null;
  }
}

export const audio = new SoundEngine();
