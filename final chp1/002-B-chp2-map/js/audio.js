/**
 * Ancient Sound Engine - Procedural Web Audio API
 * Generates rich, atmospheric Vedic fantasy soundscapes with zero external audio assets.
 */
class SoundEngine {
    constructor() {
        this.ctx = null;
        this.isMuted = false;
        this.masterGain = null;
        this.droneGain = null;
        this.droneOscillators = [];
        this.initialized = false;
        this.droneActive = false;
    }

    init() {
        if (this.initialized) return;
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
            this.masterGain.connect(this.ctx.destination);

            this.droneGain = this.ctx.createGain();
            this.droneGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
            this.droneGain.connect(this.masterGain);

            this.initialized = true;
            this.startAmbience();
        } catch (e) {
            console.warn("Web Audio not supported or blocked", e);
        }
    }

    resume() {
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.masterGain && this.ctx) {
            this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.7, this.ctx.currentTime);
        }
        return this.isMuted;
    }

    startAmbience() {
        if (!this.initialized || this.droneActive || this.isMuted) return;
        this.droneActive = true;

        // Vedic Tanpura / Mystical Bowl meditative drone
        // Frequencies centered around D2 (73.42Hz), A2 (110Hz), D3 (146.83Hz), F#3 (185Hz)
        const baseFreqs = [73.42, 110.0, 146.83, 220.0];
        
        baseFreqs.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            const filter = this.ctx.createBiquadFilter();

            osc.type = i % 2 === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 0.8, this.ctx.currentTime);

            // Subtle LFO for breathing drone
            const lfo = this.ctx.createOscillator();
            const lfoGain = this.ctx.createGain();
            lfo.frequency.setValueAtTime(0.1 + i * 0.04, this.ctx.currentTime);
            lfoGain.gain.setValueAtTime(freq * 0.015, this.ctx.currentTime);
            lfo.connect(osc.frequency);
            lfo.start();

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(350 + i * 80, this.ctx.currentTime);

            gain.gain.setValueAtTime(0.04 / (i + 1), this.ctx.currentTime);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(this.droneGain);
            osc.start();

            this.droneOscillators.push(osc, lfo);
        });

        // Gentle fade in of drone
        this.droneGain.gain.exponentialRampToValueAtTime(0.35, this.ctx.currentTime + 3);
    }

    playFootstep() {
        if (!this.initialized || this.isMuted) return;
        this.resume();

        // Filtered noise click for stone pavement footsteps
        const now = this.ctx.currentTime;
        const bufferSize = this.ctx.sampleRate * 0.05;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(600 + Math.random() * 300, now);
        filter.Q.setValueAtTime(2.5, now);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        noise.start(now);
    }

    playTransformation() {
        if (!this.initialized || this.isMuted) return;
        this.resume();
        const now = this.ctx.currentTime;

        // 1. Deep stone grinding rumble
        const noiseBufferSize = this.ctx.sampleRate * 1.8;
        const noiseBuffer = this.ctx.createBuffer(1, noiseBufferSize, this.ctx.sampleRate);
        const noiseData = noiseBuffer.getChannelData(0);
        for (let i = 0; i < noiseBufferSize; i++) {
            noiseData[i] = Math.random() * 2 - 1;
        }

        const rumbleSource = this.ctx.createBufferSource();
        rumbleSource.buffer = noiseBuffer;

        const rumbleFilter = this.ctx.createBiquadFilter();
        rumbleFilter.type = 'lowpass';
        rumbleFilter.frequency.setValueAtTime(80, now);
        rumbleFilter.frequency.exponentialRampToValueAtTime(280, now + 0.6);
        rumbleFilter.frequency.exponentialRampToValueAtTime(60, now + 1.8);

        const rumbleGain = this.ctx.createGain();
        rumbleGain.gain.setValueAtTime(0.3, now);
        rumbleGain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);

        rumbleSource.connect(rumbleFilter);
        rumbleFilter.connect(rumbleGain);
        rumbleGain.connect(this.masterGain);
        rumbleSource.start(now);

        // 2. Resonant ancient brass gong / bell
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(116.5, now); // Bb2 ancient bell tone
        osc.frequency.exponentialRampToValueAtTime(110, now + 2.5);

        oscGain.gain.setValueAtTime(0.4, now);
        oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

        // Harmonic overtone
        const overtone = this.ctx.createOscillator();
        const overGain = this.ctx.createGain();
        overtone.type = 'sine';
        overtone.frequency.setValueAtTime(329.63, now); // E4
        overGain.gain.setValueAtTime(0.18, now);
        overGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);

        osc.connect(oscGain);
        oscGain.connect(this.masterGain);
        overtone.connect(overGain);
        overGain.connect(this.masterGain);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + 3.0);
        overtone.stop(now + 2.0);
    }

    playElementNear(elementIndex) {
        if (!this.initialized || this.isMuted) return;
        this.resume();
        const now = this.ctx.currentTime;

        // Frequencies for the 5 sacred elements
        const freqs = [
            [293.66, 440.0],  // Fire (D4, A4) - passionate, warm
            [329.63, 493.88], // Water (E4, B4) - flowing, serene
            [261.63, 392.0],  // Earth (C4, G4) - grounded, solid
            [392.00, 587.33], // Wind (G4, D5) - airy, uplifted
            [523.25, 783.99]  // Sky (C5, G5) - celestial, ethereal
        ];

        const [f1, f2] = freqs[elementIndex % freqs.length];
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(f1, now);
        osc.frequency.exponentialRampToValueAtTime(f2, now + 0.4);

        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.65);
    }

    playElementConnected(elementIndex) {
        if (!this.initialized || this.isMuted) return;
        this.resume();
        const now = this.ctx.currentTime;

        // Sacred ancient raag chimes (ascending triumphant resonance)
        const scale = [
            [293.66, 369.99, 440.00, 587.33], // Fire - D, F#, A, D
            [329.63, 392.00, 493.88, 659.25], // Water - E, G, B, E
            [261.63, 329.63, 392.00, 523.25], // Earth - C, E, G, C
            [392.00, 493.88, 587.33, 783.99], // Wind - G, B, D, G
            [523.25, 659.25, 783.99, 1046.50] // Sky - C, E, G, C(octave)
        ];

        const notes = scale[elementIndex % scale.length];

        notes.forEach((freq, idx) => {
            const time = now + idx * 0.08;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, time);

            gain.gain.setValueAtTime(0, time);
            gain.gain.linearRampToValueAtTime(0.22, time + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.2);

            osc.connect(gain);
            gain.connect(this.masterGain);

            osc.start(time);
            osc.stop(time + 1.3);
        });

        // Golden beam burst whoosh
        const bufferSize = this.ctx.sampleRate * 0.8;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
        }
        const burstSource = this.ctx.createBufferSource();
        burstSource.buffer = buffer;
        const burstFilter = this.ctx.createBiquadFilter();
        burstFilter.type = 'bandpass';
        burstFilter.frequency.setValueAtTime(1200, now);
        burstFilter.frequency.exponentialRampToValueAtTime(3200, now + 0.4);
        burstFilter.Q.setValueAtTime(3.0, now);

        const burstGain = this.ctx.createGain();
        burstGain.gain.setValueAtTime(0.15, now);
        burstGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

        burstSource.connect(burstFilter);
        burstFilter.connect(burstGain);
        burstGain.connect(this.masterGain);

        burstSource.start(now);
    }

    playVictory() {
        if (!this.initialized || this.isMuted) return;
        this.resume();
        const now = this.ctx.currentTime;

        // Majestic ancient temple fanfare (D major pentatonic / Raag Bhupali ascending)
        const notes = [
            293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 739.99, 880.00, 1174.66
        ];

        notes.forEach((freq, idx) => {
            const time = now + idx * 0.14;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq, time);

            gain.gain.setValueAtTime(0, time);
            gain.gain.linearRampToValueAtTime(0.25, time + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, time + 2.5);

            osc.connect(gain);
            gain.connect(this.masterGain);

            osc.start(time);
            osc.stop(time + 2.6);
        });
    }
}

window.soundEngine = new SoundEngine();

