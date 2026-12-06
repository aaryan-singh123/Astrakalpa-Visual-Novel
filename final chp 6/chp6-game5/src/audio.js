// Procedural sound design with the Web Audio API — no audio files required.
// Environment ambience beds cross-fade between chambers; SFX are synthesised.
export class AudioEngine {
  constructor() { this.ctx = null; this.vol = 0.8; this.music = 0.6; this.beds = {}; this.curBed = null; }
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const c = this.ctx = new AC();
    this.master = c.createGain(); this.master.gain.value = this.vol; this.master.connect(c.destination);
    this.sfxBus = c.createGain(); this.sfxBus.connect(this.master);
    this.ambBus = c.createGain(); this.ambBus.gain.value = 0.9; this.ambBus.connect(this.master);
    this.musBus = c.createGain(); this.musBus.gain.value = this.music * 0.35; this.musBus.connect(this.master);
    // noise buffers
    const n = c.sampleRate * 2; this.noise = c.createBuffer(1, n, c.sampleRate);
    const d = this.noise.getChannelData(0); let b = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; b = (b + 0.02 * w) / 1.02; d[i] = w * 0.5 + b * 3; }
    this.buildBeds();
    this.buildMusic();
  }
  setVolume(v) { this.vol = v; if (this.master) this.master.gain.value = v; }
  noiseSrc(loop = true) { const s = this.ctx.createBufferSource(); s.buffer = this.noise; s.loop = loop; return s; }
  // --------------------------------------------------------------- ambience
  buildBeds() {
    const c = this.ctx;
    const mk = (name, build) => { const g = c.createGain(); g.gain.value = 0; g.connect(this.ambBus); build(g); this.beds[name] = g; };
    const filtNoise = (out, type, f, q, gain, lfoRate = 0, lfoAmt = 0) => {
      const s = this.noiseSrc(); const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
      const g = c.createGain(); g.gain.value = gain; s.connect(fl); fl.connect(g); g.connect(out); s.start();
      if (lfoRate) { const l = c.createOscillator(); l.frequency.value = lfoRate; const lg = c.createGain(); lg.gain.value = lfoAmt; l.connect(lg); lg.connect(fl.frequency); l.start(); }
    };
    const drone = (out, f, gain, type = 'sine') => { const o = c.createOscillator(); o.type = type; o.frequency.value = f; const g = c.createGain(); g.gain.value = gain; o.connect(g); g.connect(out); o.start(); return o; };
    mk('stone', g => { filtNoise(g, 'lowpass', 120, 0.7, 0.9, 0.15, 60); drone(g, 41, 0.15); });
    mk('water', g => { filtNoise(g, 'bandpass', 900, 0.6, 0.6, 0.3, 300); filtNoise(g, 'lowpass', 300, 0.5, 0.7); });
    mk('fire', g => { filtNoise(g, 'lowpass', 200, 1, 0.8, 0.5, 80); drone(g, 55, 0.12, 'sawtooth'); });
    mk('rope', g => { filtNoise(g, 'bandpass', 400, 2, 0.25, 0.08, 200); drone(g, 65, 0.06); });
    mk('wind', g => { filtNoise(g, 'bandpass', 600, 1.4, 0.8, 0.25, 450); drone(g, 49, 0.08, 'triangle'); });
    mk('crystal', g => { drone(g, 220, 0.04); drone(g, 331, 0.03); drone(g, 442.5, 0.02); filtNoise(g, 'highpass', 5000, 0.5, 0.05, 0.2, 2000); });
    mk('intro', g => { drone(g, 55, 0.08); drone(g, 82.4, 0.05); filtNoise(g, 'lowpass', 400, 0.5, 0.15); });
    this.bubbleTimer = 0;
  }
  setBed(name, fade = 2.5) {
    if (!this.ctx || name === this.curBed) return;
    const t = this.ctx.currentTime;
    for (const [k, g] of Object.entries(this.beds)) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(k === name ? 1 : 0, t, fade / 3); }
    this.curBed = name;
  }
  // tension music: simple modal arpeggio + percussion, speed follows gameplay
  buildMusic() {
    this.musicOn = false; this.step = 0; this.nextNote = 0; this.tempo = 120;
    this.scale = [0, 1, 4, 5, 7, 8, 10, 12]; // bhairav-like flavour
  }
  startMusic() { if (this.ctx) { this.musicOn = true; this.nextNote = this.ctx.currentTime + 0.1; } }
  stopMusic() { this.musicOn = false; }
  tick(env) {
    if (!this.ctx || !this.musicOn) return;
    const c = this.ctx, root = [110, 98, 92.5, 104, 116.5, 123.5][env] || 110;
    while (this.nextNote < c.currentTime + 0.15) {
      const t = this.nextNote, s = this.step++;
      const beat = 60 / this.tempo / 2;
      if (s % 4 === 0) this.drum(t, 60, 0.5); if (s % 8 === 6) this.drum(t, 90, 0.25);
      if (s % 2 === 0) { const deg = this.scale[[0, 2, 4, 3, 5, 4, 2, 1][(s / 2) % 8 | 0]]; this.pluck(t, root * 2 * Math.pow(2, deg / 12), 0.12); }
      if (s % 16 === 0) this.pad(t, root, beat * 16);
      this.nextNote += beat;
    }
  }
  drum(t, f, g) { const c = this.ctx, o = c.createOscillator(), e = c.createGain(); o.frequency.setValueAtTime(f * 2, t); o.frequency.exponentialRampToValueAtTime(f * 0.5, t + 0.2); e.gain.setValueAtTime(g, t); e.gain.exponentialRampToValueAtTime(0.001, t + 0.3); o.connect(e); e.connect(this.musBus); o.start(t); o.stop(t + 0.32); }
  pluck(t, f, g) { const c = this.ctx, o = c.createOscillator(), e = c.createGain(), fl = c.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.setValueAtTime(3000, t); fl.frequency.exponentialRampToValueAtTime(300, t + 0.3); e.gain.setValueAtTime(g, t); e.gain.exponentialRampToValueAtTime(0.001, t + 0.4); o.connect(fl); fl.connect(e); e.connect(this.musBus); o.start(t); o.stop(t + 0.42); }
  pad(t, f, dur) { const c = this.ctx; for (const m of [1, 1.5, 2]) { const o = c.createOscillator(), e = c.createGain(); o.type = 'triangle'; o.frequency.value = f * m; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(0.05, t + 1); e.gain.linearRampToValueAtTime(0, t + dur); o.connect(e); e.connect(this.musBus); o.start(t); o.stop(t + dur + 0.1); } }

  // --------------------------------------------------------------- SFX
  env(g, t, a, d, peak) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  nz(t, type, f, q, a, d, peak, fEnd) {
    const c = this.ctx, s = this.noiseSrc(false), fl = c.createBiquadFilter(), g = c.createGain();
    fl.type = type; fl.frequency.setValueAtTime(f, t); if (fEnd) fl.frequency.exponentialRampToValueAtTime(fEnd, t + a + d); fl.Q.value = q;
    s.connect(fl); fl.connect(g); g.connect(this.sfxBus); this.env(g, t, a, d, peak); s.start(t, Math.random()); s.stop(t + a + d + 0.05);
  }
  tone(t, type, f, a, d, peak, fEnd) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    if (fEnd) o.frequency.exponentialRampToValueAtTime(fEnd, t + a + d);
    o.connect(g); g.connect(this.sfxBus); this.env(g, t, a, d, peak); o.start(t); o.stop(t + a + d + 0.05);
  }
  play(name, opt = {}) {
    if (!this.ctx) return; const t = this.ctx.currentTime;
    switch (name) {
      case 'step': this.nz(t, 'bandpass', opt.water ? 1400 : opt.wood ? 700 : 300 + Math.random() * 100, 1.2, 0.005, 0.07, opt.water ? 0.25 : 0.35); if (opt.water) this.nz(t, 'highpass', 3000, 0.5, 0.01, 0.12, 0.08); break;
      case 'jump': this.nz(t, 'bandpass', 600, 0.8, 0.02, 0.2, 0.25, 1600); break;
      case 'land': this.nz(t, 'lowpass', 400, 0.7, 0.005, 0.18, 0.7); this.tone(t, 'sine', 90, 0.005, 0.15, 0.4, 50); break;
      case 'slide': this.nz(t, 'bandpass', 1200, 0.5, 0.03, 0.45, 0.22, 400); break;
      case 'hit': this.tone(t, 'sine', 110, 0.005, 0.25, 0.8, 40); this.nz(t, 'lowpass', 1200, 0.5, 0.005, 0.25, 0.7, 200); break;
      case 'stone': this.tone(t, 'sine', 60, 0.01, 0.5, 0.7, 30); this.nz(t, 'lowpass', 600, 0.6, 0.01, 0.5, 0.6, 100); break;
      case 'crack': this.nz(t, 'highpass', 2000, 0.6, 0.002, 0.08, 0.5); this.nz(t + 0.07, 'bandpass', 900, 2, 0.002, 0.2, 0.35); break;
      case 'rumble': this.nz(t, 'lowpass', 90, 0.6, 0.4, 2.2, 1.0, 50); break;
      case 'pillar': this.nz(t, 'lowpass', 300, 0.7, 0.05, 1.6, 0.9, 60); this.tone(t, 'sine', 45, 0.05, 1.4, 0.8, 25); break;
      case 'splash': this.nz(t, 'bandpass', 1500, 0.4, 0.01, 0.5, 0.45, 500); break;
      case 'dive': this.nz(t, 'lowpass', 800, 0.4, 0.01, 0.6, 0.6, 150); this.tone(t, 'sine', 300, 0.01, 0.3, 0.2, 120); break;
      case 'bubble': this.tone(t, 'sine', 400 + Math.random() * 500, 0.005, 0.08, 0.08, 900); break;
      case 'fire': this.nz(t, 'bandpass', 500, 0.5, 0.05, 0.6, 0.4, 1500); break;
      case 'rope': this.tone(t, 'triangle', 180, 0.01, 0.25, 0.25, 140); this.nz(t, 'bandpass', 900, 3, 0.01, 0.2, 0.2); break;
      case 'creak': { const f = 140 + Math.random() * 40; this.tone(t, 'sawtooth', f, 0.05, 0.35, 0.05, f * 1.3); break; }
      case 'snap': this.nz(t, 'highpass', 1500, 1, 0.001, 0.12, 0.8); this.tone(t, 'square', 220, 0.001, 0.1, 0.2, 60); break;
      case 'whoosh': this.nz(t, 'bandpass', 500, 1, 0.08, 0.35, 0.3, 2000); break;
      case 'gust': this.nz(t, 'bandpass', 400, 1.2, 0.3, 1.0, 0.5, 1200); break;
      case 'gear': this.tone(t, 'square', 70, 0.01, 0.08, 0.1, 60); break;
      case 'magic': [0, 4, 7].forEach((s, i) => this.tone(t + i * 0.05, 'sine', 660 * Math.pow(2, s / 12), 0.01, 0.6, 0.12)); break;
      case 'pickup': [0, 4, 7, 12, 16].forEach((s, i) => this.tone(t + i * 0.06, 'triangle', 523 * Math.pow(2, s / 12), 0.01, 0.3, 0.2)); break;
      case 'activate': this.tone(t, 'sawtooth', 200, 0.05, 0.6, 0.15, 1200); this.nz(t, 'bandpass', 1000, 2, 0.05, 0.6, 0.2, 4000); break;
      case 'shieldBreak': this.tone(t, 'triangle', 1200, 0.005, 0.5, 0.3, 200); this.nz(t, 'highpass', 3000, 0.5, 0.005, 0.4, 0.3); break;
      case 'warn': this.tone(t, 'square', 880, 0.005, 0.08, 0.08); this.tone(t + 0.12, 'square', 880, 0.005, 0.08, 0.08); break;
      case 'fail': [0, -3, -7].forEach((s, i) => this.tone(t + i * 0.18, 'triangle', 330 * Math.pow(2, s / 12), 0.02, 0.5, 0.25)); break;
      case 'victory': [0, 4, 7, 12, 7, 12, 16, 19].forEach((s, i) => this.tone(t + i * 0.14, 'triangle', 392 * Math.pow(2, s / 12), 0.02, 0.6, 0.22)); this.pad(t, 196, 4); break;
      case 'ui': this.tone(t, 'sine', 880, 0.005, 0.07, 0.1, 660); break;
    }
  }
}
