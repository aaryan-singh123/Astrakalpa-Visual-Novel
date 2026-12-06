/*  ============================================================
    THE LOST ASTRAS — GLASS BRIDGE CHALLENGE
    Cinematic 3D WebGL Implementation
    - 25 Rows (Full Long-Bridge Journey)
    - Natural & Fluid Single-Timeline Athletic Jump Physics
      (Continuous timeline: spring anticipation -> ballistic hurdle arc -> foot-plant knee cushion)
    - Screen-Aligned Smooth Lateral Banking (Jitter-free sprite billboarding)
    - 15-Minute Skip Challenge Button (Pops up on Bottom-Right)
    - Permanent / Fixed Safe Pattern Across All Retries
    - Canonical Aariv Back-View Sprite & Reference-Matched UI
    ============================================================ */

(function () {
  'use strict';

  // ═════════════════════ CONFIG ═════════════════════
  const ROWS = 25;             // 25 Rows of Glass Tiles
  const COLS = 4;              // 4 Tiles per Row
  const ROW_Z = 5.0;            // Distance between rows (Total bridge length = 125 units)
  const TILE_W = 2.0;            // Glass tile width
  const TILE_D = 2.8;            // Glass tile depth
  const TILE_H = 0.14;           // Glass tile thickness
  const GAP = 0.35;           // Gap between tiles in row
  const BRIDGE_Y = 2.5;            // Top surface of the bridge
  const PLAYER_BASE_Y = BRIDGE_Y + 0.14; // Surface contact level for character boots
  const START_Z = 0;              // Row 0 Z position

  // ═════════════════════ FIXED MASTER BRIDGE PATTERN (NEVER CHANGES) ═════════════════════
  // Pattern is 100% constant and never randomized on any retry or restart!
  const FIXED_SAFE_PATH = [
    1, 2, 0, 3, 2, 1, 0, 2, 3, 1, 0, 2, 1, 3, 0, 2, 3, 1, 0, 2, 1, 3, 2, 0, 1
  ];

  // Camera settings (pulled back and elevated so Aariv is completely visible from head to toe)
  const CAM_OFFSET_Y = 6.4;        // Elevated vantage point
  const CAM_OFFSET_Z = -12.5;      // Pulled back so character is fully framed
  const CAM_LOOK_FWD = 18.0;       // Forward focus
  const CAM_LOOK_Y = BRIDGE_Y + 1.8; // Looks slightly above bridge to center character

  // State machine
  const S = { PLAY: 'PLAY', JUMP: 'JUMP', FALL: 'FALL', DEAD: 'DEAD', WIN: 'WIN' };

  // ═════════════════════ AUDIO SYNTHESIZER ═════════════════════
  class SoundFX {
    constructor() { this.ctx = null; }
    _init() {
      if (!this.ctx) {
        const A = window.AudioContext || window.webkitAudioContext;
        if (A) this.ctx = new A();
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    }
    _tone(type, fStart, fEnd, dur, vol = 0.2) {
      this._init(); if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(fStart, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(Math.max(fEnd, 20), this.ctx.currentTime + dur);
      gain.gain.setValueAtTime(vol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + dur);
    }
    jump() {
      // Natural aerodynamic swoosh leap sound
      this._tone('sine', 180, 520, 0.28, 0.22);
    }
    landSuccess() {
      // Harmonious crystal resonance on foot-plant
      this._tone('triangle', 660, 1320, 0.22, 0.28);
      setTimeout(() => this._tone('sine', 1320, 1980, 0.2, 0.16), 50);
    }
    shatter() {
      this._init(); if (!this.ctx) return;
      const sr = this.ctx.sampleRate;
      const dur = 0.55;
      const buf = this.ctx.createBuffer(1, Math.floor(sr * dur), sr);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const flt = this.ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(1600, this.ctx.currentTime);
      flt.frequency.exponentialRampToValueAtTime(180, this.ctx.currentTime + dur);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.5, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + dur);
      src.connect(flt);
      flt.connect(gain);
      gain.connect(this.ctx.destination);
      src.start();
    }
    victory() {
      const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
      notes.forEach((freq, idx) => {
        setTimeout(() => this._tone('triangle', freq, freq * 1.02, 0.85, 0.22), idx * 105);
      });
    }
  }

  // ═════════════════════ MAIN GAME ENGINE ═════════════════════
  class GlassBridgeGame {
    constructor() {
      this.state = S.PLAY;
      this.row = 0;

      // Safe path is strictly fixed and will NEVER change on restart!
      this.safePath = FIXED_SAFE_PATH.slice(0, ROWS);
      this.sound = new SoundFX();

      // Screen-aligned character banking angle
      this._charTiltZ = 0;

      // ── Playtime Accumulator for 15-Minute Skip Button ──
      // Starts strictly at 0 so it NEVER appears at the start.
      // Keeps counting across all deaths and game restarts.
      this.playTime = 0;
      this.skipUnlocked = false;

      // Clear any stale test values from previous sessions
      try {
        localStorage.removeItem('the_lost_astras_playtime');
        sessionStorage.removeItem('the_lost_astras_playtime');
      } catch (e) { }

      // Three.js Core
      this.canvas = document.getElementById('c');
      this.scene = new THREE.Scene();
      this.clock = new THREE.Clock();
      this.camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 800);
      this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.setClearColor(0x000000, 0);

      this.raycaster = new THREE.Raycaster();
      this.mouse = new THREE.Vector2();

      // Data structures
      this.tiles = [];           // this.tiles[r][c] = { mesh, edge, data }
      this.shards = [];           // Glass fracture fragments
      this.rings = [];           // Energy landing rings

      // DOM Elements
      this.$ = {
        rowNum: document.getElementById('row-num'),
        rowProgressFill: document.getElementById('row-progress-fill'),
        rowProgressText: document.getElementById('row-progress-text'),
        feedbackCard: document.getElementById('feedback-card'),
        fbIcon: document.getElementById('fb-icon'),
        fbTitle: document.getElementById('fb-title'),
        fbSub: document.getElementById('fb-sub'),
        ovDead: document.getElementById('ov-dead'),
        ovWin: document.getElementById('ov-win'),
        ovRules: document.getElementById('ov-rules'),
        ovDiary: document.getElementById('ov-diary'),
        btnDiary: document.getElementById('btn-diary'),
        btnCloseDiary: document.getElementById('btn-close-diary'),
        diaryTilesText: document.getElementById('diary-tiles-text'),
        diaryNotesText: document.getElementById('diary-notes-text'),
        btnDiarySave: document.getElementById('btn-diary-save'),
        btnDiaryClear: document.getElementById('btn-diary-clear'),
        diaryStatusMsg: document.getElementById('diary-status-msg'),
        skipContainer: document.getElementById('skip-container'),
        btnSkip: document.getElementById('btn-skip'),
        skipTimerLbl: document.getElementById('skip-timer-lbl'),
        bgHallway: document.getElementById('bg-hallway'),
      };

      // Ensure skip container starts completely hidden
      if (this.$.skipContainer) {
        this.$.skipContainer.classList.remove('visible');
        this.$.skipContainer.classList.add('hidden');
      }

      this._buildEnvironment();
      this._buildCharacter();
      this._initDiary();
      this._setupEventListeners();

      // Initialize run (with permanent fixed pattern)
      this._resetRun();

      // Start main loop
      this._loop();
    }

    // ──────────────── BUILD 3D ENVIRONMENT ────────────────
    _buildEnvironment() {
      // Clean transparent scene letting the cinematic temple background show through
      this.scene.background = null;

      // ─── Dynamic 3D Temple Lighting ───
      this.scene.add(new THREE.AmbientLight(0xffffff, 1.3));

      // Temple Sanctum golden beacon at the end of the 25 rows
      const templeZ = START_Z + ROWS * ROW_Z + 8;
      this.templePointLight = new THREE.PointLight(0x00f0ff, 4.5, 120);
      this.templePointLight.position.set(0, 10, templeZ + 6);
      this.scene.add(this.templePointLight);

      // Warm torch point lights along both sides
      for (let z = -2; z <= templeZ + 4; z += 12) {
        for (const x of [-7.5, 7.5]) {
          const torch = new THREE.PointLight(0xff8822, 1.8, 18);
          torch.position.set(x, 6.2, z);
          this.scene.add(torch);
        }
      }

      // ─── Glass Tiles Setup (4 per row × 25 rows = 100 tiles) ───
      const totalWidth = COLS * TILE_W + (COLS - 1) * GAP;
      this.tiles = [];
      this.colX = [];
      const startX = -totalWidth / 2 + TILE_W / 2;
      for (let c = 0; c < COLS; c++) {
        this.colX.push(startX + c * (TILE_W + GAP));
      }

      for (let r = 0; r < ROWS; r++) {
        this.tiles[r] = [];
        const zPos = START_Z + r * ROW_Z;
        for (let c = 0; c < COLS; c++) {
          const xPos = this.colX[c];

          // Photorealistic translucent neon-cyan glass
          const glassMat = new THREE.MeshPhysicalMaterial({
            color: 0x072236,
            emissive: 0x003e5c,
            emissiveIntensity: 0.65,
            roughness: 0.08,
            metalness: 0.2,
            transparent: true,
            opacity: 0.85,
            transmission: 0.72
          });

          const mesh = new THREE.Mesh(new THREE.BoxGeometry(TILE_W, TILE_H, TILE_D), glassMat);
          mesh.position.set(xPos, BRIDGE_Y, zPos);

          // Glowing cyan neon edge wireframe
          const edge = new THREE.LineSegments(
            new THREE.EdgesGeometry(mesh.geometry),
            new THREE.LineBasicMaterial({ color: 0x00f0ff, linewidth: 2 })
          );
          edge.position.copy(mesh.position);

          this.scene.add(mesh);
          this.scene.add(edge);

          const tileNumber = r * COLS + c + 1; // Unique, permanent sequential number 1..100
          const data = { row: r, col: c, tileNumber: tileNumber, safe: false, broken: false };
          mesh.userData = data;

          // 3D Canvas-rendered Tile Number Label Decal (Crisp & Readable)
          const numCanvas = document.createElement('canvas');
          numCanvas.width = 128;
          numCanvas.height = 128;
          const nCtx = numCanvas.getContext('2d');
          nCtx.clearRect(0, 0, 128, 128);
          // Subtle circular backdrop
          nCtx.beginPath();
          nCtx.arc(64, 64, 46, 0, Math.PI * 2);
          nCtx.fillStyle = 'rgba(7, 22, 36, 0.72)';
          nCtx.fill();
          nCtx.strokeStyle = 'rgba(0, 240, 255, 0.45)';
          nCtx.lineWidth = 3;
          nCtx.stroke();
          // Number typography
          nCtx.fillStyle = '#00f0ff';
          nCtx.font = 'bold 44px sans-serif';
          nCtx.textAlign = 'center';
          nCtx.textBaseline = 'middle';
          nCtx.fillText(tileNumber.toString(), 64, 64);

          const numTex = new THREE.CanvasTexture(numCanvas);
          numTex.minFilter = THREE.LinearFilter;
          const numMat = new THREE.MeshBasicMaterial({
            map: numTex,
            transparent: true,
            opacity: 0.88,
            depthWrite: false
          });
          const numMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.85), numMat);
          numMesh.rotation.x = -Math.PI / 2;
          numMesh.position.set(xPos, BRIDGE_Y + TILE_H / 2 + 0.005, zPos);
          this.scene.add(numMesh);

          this.tiles[r][c] = { mesh, edge, numMesh, data, originalY: BRIDGE_Y };
        }
      }

      // ─── Floating Magical Embers (Cyan & Gold motes matching reference image) ───
      const emberCount = 650;
      const emberGeo = new THREE.BufferGeometry();
      const emberPos = new Float32Array(emberCount * 3);
      const emberColors = new Float32Array(emberCount * 3);
      for (let i = 0; i < emberCount; i++) {
        emberPos[i * 3] = (Math.random() - 0.5) * 55;
        emberPos[i * 3 + 1] = Math.random() * 22 - 4;
        emberPos[i * 3 + 2] = Math.random() * 160 - 10;

        // 70% glowing cyan motes, 30% golden embers
        if (Math.random() < 0.7) {
          emberColors[i * 3] = 0.0;
          emberColors[i * 3 + 1] = 0.94;
          emberColors[i * 3 + 2] = 1.0;
        } else {
          emberColors[i * 3] = 1.0;
          emberColors[i * 3 + 1] = 0.82;
          emberColors[i * 3 + 2] = 0.35;
        }
      }
      emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
      emberGeo.setAttribute('color', new THREE.BufferAttribute(emberColors, 3));
      this.embers = new THREE.Points(
        emberGeo,
        new THREE.PointsMaterial({
          vertexColors: true,
          size: 0.28,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending
        })
      );
      this.scene.add(this.embers);
    }

    _createBox(w, h, d, x, y, z, mat) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      return m;
    }

    // ──────────────── BUILD CHARACTER (NATURAL RIGGING) ────────────────
    _buildCharacter() {
      this.player = new THREE.Group();

      // Main body container (handles realistic jump squash, stretch, pitch & roll)
      this.charBody = new THREE.Group();

      // Soft contact shadow circle beneath Aariv (tracks ground floor)
      const shadowCanvas = document.createElement('canvas');
      shadowCanvas.width = shadowCanvas.height = 128;
      const shCtx = shadowCanvas.getContext('2d');
      const shGrad = shCtx.createRadialGradient(64, 64, 10, 64, 64, 60);
      shGrad.addColorStop(0, 'rgba(0, 0, 0, 0.78)');
      shGrad.addColorStop(0.6, 'rgba(0, 0, 0, 0.35)');
      shGrad.addColorStop(1, 'transparent');
      shCtx.fillStyle = shGrad;
      shCtx.fillRect(0, 0, 128, 128);
      const shadowMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.9, 1.9),
        new THREE.MeshBasicMaterial({
          map: new THREE.CanvasTexture(shadowCanvas),
          transparent: true,
          depthWrite: false
        })
      );
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.position.set(0, BRIDGE_Y + 0.02, -3.2);
      this.scene.add(shadowMesh);
      this.charShadow = shadowMesh;

      // Load canonical back-view Aariv sprite (Professional cleaned & defringed)
      const textureLoader = new THREE.TextureLoader();
      textureLoader.load('assets/aariv_back.png?v=2', texture => {
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;

        // Bounding box: 623 x 1139 -> ratio 0.547
        const spriteHeight = 3.8;
        const spriteWidth = spriteHeight * (623 / 1139);

        const spriteMat = new THREE.MeshBasicMaterial({
          map: texture,
          transparent: true,
          alphaTest: 0.01,
          side: THREE.DoubleSide,
          depthWrite: false
        });

        this.charSprite = new THREE.Mesh(new THREE.PlaneGeometry(spriteWidth, spriteHeight), spriteMat);
        this.charSprite.position.y = spriteHeight / 2;
        this.charBody.add(this.charSprite);
      });

      // Energy Landing Shockwave Ring (reusable)
      const ringGeo = new THREE.RingGeometry(0.1, 0.35, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending
      });
      this.shockwave = new THREE.Mesh(ringGeo, ringMat);
      this.shockwave.rotation.x = -Math.PI / 2;
      this.shockwave.position.y = BRIDGE_Y + 0.16;
      this.scene.add(this.shockwave);

      this.player.add(this.charBody);
      this.player.position.set(0, PLAYER_BASE_Y, -3.2);
      this.scene.add(this.player);
    }

    // ──────────────── RESET RUN (PATTERN NEVER CHANGES) ────────────────
    _resetRun() {
      this.state = S.PLAY;
      this.row = 0;
      this._charTiltZ = 0;

      // Clean fragments
      this.shards.forEach(s => this.scene.remove(s));
      this.shards = [];

      // Safe pattern is STRICTLY CONSTANT (never re-generated)
      this.safePath = FIXED_SAFE_PATH.slice(0, ROWS);

      // Reset all tiles
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const t = this.tiles[r][c];
          t.data.safe = (this.safePath[r] === c);
          t.data.broken = false;
          t.mesh.visible = true;
          t.edge.visible = true;
          if (t.numMesh) t.numMesh.visible = true;
          t.mesh.position.y = t.originalY;
          t.edge.position.y = t.originalY;
          if (t.numMesh) t.numMesh.position.y = t.originalY + TILE_H / 2 + 0.005;

          // Default cool cyan-glass state
          t.mesh.material.color.setHex(0x092238);
          t.mesh.material.emissive.setHex(0x004466);
          t.mesh.material.emissiveIntensity = 0.45;
          t.edge.material.color.setHex(0x00f0ff);
        }
      }

      // Reset Aariv position to center of start platform
      this.player.position.set(0, PLAYER_BASE_Y, -3.2);
      this.player.rotation.set(0, 0, 0);
      this.player.visible = true;
      if (this.charBody) {
        this.charBody.scale.set(1, 1, 1);
        this.charBody.rotation.set(0, 0, 0);
      }
      if (this.charShadow) {
        this.charShadow.position.set(0, BRIDGE_Y + 0.02, -3.2);
        this.charShadow.scale.set(1, 1, 1);
        this.charShadow.visible = true;
      }

      // Reset camera (pulled back framing Aariv completely)
      this._positionCamera(true);

      // Hide modals & notifications
      this.$.ovDead.classList.remove('on');
      this.$.ovWin.classList.remove('on');
      this.$.ovRules.classList.remove('on');
      this._hideFeedback();

      // Ensure skip button is hidden on restart unless 15 minutes reached
      if (!this.skipUnlocked && this.$.skipContainer) {
        this.$.skipContainer.classList.remove('visible');
        this.$.skipContainer.classList.add('hidden');
      }

      // Update UI row tracker
      this._updateHUD();
    }

    _updateHUD() {
      this.$.rowNum.textContent = Math.min(this.row + 1, ROWS);
      const pct = Math.min(100, (this.row / ROWS) * 100);
      if (this.$.rowProgressFill) this.$.rowProgressFill.style.width = `${pct}%`;
      if (this.$.rowProgressText) this.$.rowProgressText.textContent = `${this.row} / ${ROWS} Cleared`;
      this._updateBridgeVisuals();
    }

    _updateBridgeVisuals() {
      for (let r = 0; r < ROWS; r++) {
        const isPast = r < this.row;
        const isCurrent = r === this.row;
        for (let c = 0; c < COLS; c++) {
          const t = this.tiles[r][c];
          if (!t || t.data.broken) continue;

          if (isPast) {
            if (t.data.safe) {
              t.mesh.material.opacity = 0.88;
              t.mesh.material.color.setHex(0x00f0ff);
              t.mesh.material.emissive.setHex(0x00b4d8);
              t.mesh.material.emissiveIntensity = 1.0;
              t.edge.material.color.setHex(0x00f0ff);
              t.edge.material.opacity = 0.8;
              if (t.numMesh) {
                t.numMesh.visible = true;
                t.numMesh.material.opacity = 0.95;
              }
            } else {
              t.mesh.material.opacity = 0.22;
              t.mesh.material.color.setHex(0x051522);
              t.mesh.material.emissive.setHex(0x000000);
              t.mesh.material.emissiveIntensity = 0.05;
              t.edge.material.color.setHex(0x004455);
              t.edge.material.opacity = 0.25;
              if (t.numMesh) {
                t.numMesh.visible = true;
                t.numMesh.material.opacity = 0.20;
              }
            }
          } else if (isCurrent) {
            t.mesh.material.opacity = 0.95;
            t.mesh.material.color.setHex(0x0a324d);
            t.mesh.material.emissive.setHex(0x007799);
            t.mesh.material.emissiveIntensity = 0.85;
            t.edge.material.color.setHex(0x00f0ff);
            t.edge.material.opacity = 1.0;
            if (t.numMesh) {
              t.numMesh.visible = true;
              t.numMesh.material.opacity = 1.0;
            }
          } else {
            t.mesh.material.opacity = 0.80;
            t.mesh.material.color.setHex(0x092238);
            t.mesh.material.emissive.setHex(0x004466);
            t.mesh.material.emissiveIntensity = 0.45;
            t.edge.material.color.setHex(0x00aacc);
            t.edge.material.opacity = 0.8;
            if (t.numMesh) {
              t.numMesh.visible = true;
              t.numMesh.material.opacity = 0.80;
            }
          }
        }
      }
    }

    _showFeedback(isCorrect) {
      const card = this.$.feedbackCard;
      if (isCorrect) {
        card.className = 'correct';
        this.$.fbIcon.textContent = '✓';
        this.$.fbTitle.textContent = 'Correct Jump!';
        this.$.fbSub.textContent = 'Keep going...';
      } else {
        card.className = 'wrong';
        this.$.fbIcon.textContent = '✕';
        this.$.fbTitle.textContent = 'Wrong Tile!';
        this.$.fbSub.textContent = 'You fell into the lava...';
      }
      clearTimeout(this._fbTimer);
      this._fbTimer = setTimeout(() => this._hideFeedback(), 2000);
    }

    _hideFeedback() {
      this.$.feedbackCard.className = '';
    }

    // ──────────────── CAMERA TRACKING (FRAMING FULL CHARACTER) ────────────────
    _positionCamera(instant, targetRow = this.row) {
      const safeRow = Math.min(targetRow, ROWS);
      const targetZ = START_Z + safeRow * ROW_Z;
      const camX = 0;
      const camY = BRIDGE_Y + CAM_OFFSET_Y;
      const camZ = targetZ + CAM_OFFSET_Z;
      const lookZ = targetZ + CAM_LOOK_FWD;
      const lookY = CAM_LOOK_Y;

      if (instant) {
        this.camera.position.set(camX, camY, camZ);
        this.camera.lookAt(camX, lookY, lookZ);
        this._camAnim = null;
        if (this.$.bgHallway) {
          const initialCamZ = START_Z + CAM_OFFSET_Z;
          const totalTravel = ROWS * ROW_Z;
          const travelRatio = Math.max(0, Math.min(1.0, (camZ - initialCamZ) / totalTravel));
          const curved = Math.pow(travelRatio, 0.68);
          const bgScale = (1.0 + curved * 2.50).toFixed(4);
          const bgY = (curved * 85).toFixed(2);
          const brightness = (1.0 + curved * 0.40).toFixed(3);
          const contrast = (1.0 + curved * 0.20).toFixed(3);
          this.$.bgHallway.style.transform = `scale(${bgScale}) translateY(${bgY}px)`;
          this.$.bgHallway.style.filter = `brightness(${brightness}) contrast(${contrast})`;
        }
      } else {
        this._camAnim = {
          sx: this.camera.position.x,
          sy: this.camera.position.y,
          sz: this.camera.position.z,
          tx: camX, ty: camY, tz: camZ,
          lookZ, lookY,
          progress: 0
        };
      }
    }

    // ──────────────── 15-MINUTE SKIP CHALLENGE SYSTEM ────────────────
    _showSkipButton(instant = false) {
      if (typeof window.hasAlreadySkipped === 'function' && window.hasAlreadySkipped()) return;
      if (!this.$.skipContainer) return;
      this.$.skipContainer.classList.remove('hidden');
      this.$.skipContainer.classList.add('visible');

      if (!instant) {
        this.sound.victory();
        this._showFeedback(true);
        this.$.fbTitle.textContent = '⚡ Skip Challenge Unlocked!';
        this.$.fbSub.textContent = '15 minutes reached! Click bottom-right to skip.';
      }
    }

    _executeSkip() {
      if (this.state === S.WIN) return;
      if (typeof window.hasAlreadySkipped === 'function' && window.hasAlreadySkipped()) return;
      if (typeof window.markGameSkipped === 'function') window.markGameSkipped('chp4-g1');
      this.state = S.JUMP;
      this.sound.victory();

      if (this.$.btnSkip) this.$.btnSkip.style.pointerEvents = 'none';

      this._showFeedback(true);
      this.$.fbTitle.textContent = '⚡ Challenge Skipped!';
      this.$.fbSub.textContent = 'Opening Next Chapter...';

      // Grand leap across all remaining rows straight into the Temple Sanctum
      const from = this.player.position.clone();
      const sanctumZ = START_Z + ROWS * ROW_Z + 2.5;
      const to = new THREE.Vector3(0, BRIDGE_Y + 0.3, sanctumZ);

      this.templePointLight.intensity = 15;

      const t0 = performance.now();
      const dur = 600;
      const peakY = 3.0;

      const step = now => {
        const u = Math.min(1, (now - t0) / dur);
        const tH = u * u * (3 - 2 * u);
        this.player.position.x = from.x + (to.x - from.x) * tH;
        this.player.position.z = from.z + (to.z - from.z) * tH;
        this.player.position.y = from.y + (to.y - from.y) * u + 4 * peakY * u * (1 - u);

        const stretch = Math.sin(u * Math.PI);
        this.charBody.scale.set(1 - 0.1 * stretch, 1 + 0.25 * stretch, 1);

        if (u < 1) {
          requestAnimationFrame(step);
        } else {
          this.player.position.copy(to);
          window.location.href = 'next.html';
        }
      };
      requestAnimationFrame(step);
    }

    // ──────────────── NATURAL & FLUID CONTINUOUS ATHLETIC JUMP SYSTEM ────────────────
    _selectTile(colIndex) {
      if (this.state !== S.PLAY) return;
      if (colIndex < 0 || colIndex >= COLS || this.row >= ROWS) return;

      const targetTile = this.tiles[this.row][colIndex];
      if (targetTile.data.broken) return;

      this.state = S.JUMP;

      const fromPos = this.player.position.clone();
      const endX = this.colX[colIndex];
      const endZ = START_Z + this.row * ROW_Z;
      const endY = PLAYER_BASE_Y;
      const toPos = new THREE.Vector3(endX, endY, endZ);

      const dx = toPos.x - fromPos.x;
      const dz = toPos.z - fromPos.z;
      const dist = Math.hypot(dx, dz);

      // Realistic timing breakdown:
      // 1. Takeoff windup/crouch: 90ms
      // 2. Parabolic hurdle arc: ~440ms (up to 520ms on wide crosses)
      // 3. Impact knee absorption cushion: ~150ms
      const tWindup = 90;
      const tFlight = 430 + Math.min(90, dist * 8);
      const tCushion = 150;
      const totalTime = tWindup + tFlight + tCushion;

      // Realistic hurdle height (~1.15m to 1.35m)
      const peakY = 1.15 + Math.min(0.22, dist * 0.03);

      const t0 = performance.now();
      let soundPlayed = false;
      let impactHandled = false;

      // Smoothly dolly camera forward with the player during the jump
      this._positionCamera(false, this.row + 1);

      const step = now => {
        const elapsed = now - t0;

        if (elapsed < tWindup) {
          // ── PHASE 1: TAKEOFF ANTICIPATION (Knee Compression) ──
          // Boots remain firmly planted on the floor; hips and torso drop downward
          const p = elapsed / tWindup; // 0 -> 1.0
          const squash = Math.sin(p * Math.PI * 0.5); // 0 -> 1.0

          this.player.position.x = fromPos.x;
          this.player.position.z = fromPos.z;
          this.player.position.y = fromPos.y; // Never sink feet into the floor!

          this.charBody.scale.set(1.0 + 0.12 * squash, 1.0 - 0.20 * squash, 1.0);
          this._charTiltZ = -Math.max(-0.08, Math.min(0.08, dx * 0.012)) * squash;

        } else if (elapsed < tWindup + tFlight) {
          // ── PHASE 2: BALLISTIC HURDLE FLIGHT (Airborne Arc) ──
          if (!soundPlayed) {
            this.sound.jump();
            soundPlayed = true;
          }

          const tAir = (elapsed - tWindup) / tFlight; // 0 -> 1.0

          // Smooth horizontal translation (cubic Hermite for continuous velocity)
          const h = tAir * tAir * (3 - 2 * tAir);
          this.player.position.x = fromPos.x + dx * h;
          this.player.position.z = fromPos.z + dz * h;

          // Parabolic ballistic trajectory
          const arc = 4 * peakY * tAir * (1 - tAir);
          this.player.position.y = fromPos.y + (toPos.y - fromPos.y) * tAir + arc;

          // Athletic extension & tuck dynamics
          let bodyScaleY = 1.0;
          let bodyScaleX = 1.0;
          if (tAir < 0.22) {
            // Explosive takeoff stretch from crouched (0.80) to extended (1.14)
            const k = tAir / 0.22;
            bodyScaleY = 0.80 + 0.34 * k;
            bodyScaleX = 1.12 - 0.20 * k;
          } else if (tAir < 0.72) {
            // Apex glide: relaxed athletic airborne posture
            const k = (tAir - 0.22) / 0.50;
            bodyScaleY = 1.14 - 0.14 * Math.sin(k * Math.PI * 0.5);
            bodyScaleX = 0.92 + 0.08 * Math.sin(k * Math.PI * 0.5);
          } else {
            // Descent: legs reach down anticipating touchdown
            const k = (tAir - 0.72) / 0.28;
            bodyScaleY = 1.0 + 0.05 * Math.sin(k * Math.PI);
            bodyScaleX = 1.0 - 0.03 * Math.sin(k * Math.PI);
          }
          this.charBody.scale.set(bodyScaleX, bodyScaleY, 1.0);

          // Lateral banking tilt into the jump direction (subtly clamped)
          const maxBank = 0.12;
          const targetTilt = -Math.max(-maxBank, Math.min(maxBank, dx * 0.022));
          this._charTiltZ = targetTilt * Math.sin(tAir * Math.PI);

          // Secondary cape sway
          if (this.charSprite) {
            this.charSprite.position.x = Math.sin(tAir * Math.PI * 3) * 0.015;
          }

        } else {
          // ── PHASE 3: IMPACT TOUCHDOWN & KNEE FLEXION CUSHION ──
          const tLand = Math.min(1, (elapsed - (tWindup + tFlight)) / tCushion); // 0 -> 1.0

          // Impact effects fire on the exact frame boots touch the tile
          if (!impactHandled) {
            impactHandled = true;
            this.player.position.copy(toPos);
            this._charTiltZ = 0;
            if (this.charSprite) this.charSprite.position.x = 0;

            if (targetTile.data.safe) {
              this.sound.landSuccess();
              targetTile.mesh.material.color.setHex(0x00f0ff);
              targetTile.mesh.material.emissive.setHex(0x00d0ff);
              targetTile.mesh.material.emissiveIntensity = 1.6;
              targetTile.edge.material.color.setHex(0xffffff);
              this._triggerShockwave(toPos);
              this._showFeedback(true);
            } else {
              targetTile.mesh.material.color.setHex(0xff1e46);
              targetTile.mesh.material.emissive.setHex(0xff0033);
              targetTile.mesh.material.emissiveIntensity = 1.8;
              targetTile.edge.material.color.setHex(0xff2244);
              this.sound.shatter();
              this._shatterGlassTile(targetTile);
              this._showFeedback(false);
              this._animFallDeath();
              return; // Halt step loop, enter abyss fall
            }
          }

          // Damped harmonic knee flexion: boots stay fixed on tile, knees absorb momentum
          const cushion = Math.sin(tLand * Math.PI) * Math.exp(-tLand * 2.2);
          this.player.position.copy(toPos);
          this.charBody.scale.set(1.0 + 0.14 * cushion, 1.0 - 0.20 * cushion, 1.0);
          this._charTiltZ = 0;
          if (this.charSprite) this.charSprite.position.x = 0;
        }

        if (elapsed < totalTime) {
          requestAnimationFrame(step);
        } else {
          // Jump completed: return to neutral upright idle
          this.player.position.copy(toPos);
          this.charBody.scale.set(1, 1, 1);
          this._charTiltZ = 0;
          if (this.charSprite) this.charSprite.position.x = 0;

          if (targetTile.data.safe) {
            this.row++;
            this._updateHUD();

            if (this.row >= ROWS) {
              this._triggerVictory();
            } else {
              this.state = S.PLAY;
            }
          }
        }
      };

      requestAnimationFrame(step);
    }

    // ── Trigger cyan energy shockwave on tile ──
    _triggerShockwave(pos) {
      this.shockwave.position.set(pos.x, BRIDGE_Y + 0.16, pos.z);
      this.shockwave.scale.set(1, 1, 1);
      this.shockwave.material.opacity = 0.95;
      this._shockwaveActive = true;
      this._shockwaveT = 0;
    }

    // ── Shatter glass tile into 16 physics fragments ──
    _shatterGlassTile(tileObj) {
      tileObj.data.broken = true;
      tileObj.mesh.visible = false;
      tileObj.edge.visible = false;
      if (tileObj.numMesh) tileObj.numMesh.visible = false;

      const pos = tileObj.mesh.position;
      for (let i = 0; i < 16; i++) {
        const shard = new THREE.Mesh(
          new THREE.TetrahedronGeometry(Math.random() * 0.35 + 0.12),
          new THREE.MeshPhysicalMaterial({
            color: 0xff1e46,
            emissive: 0xff0033,
            emissiveIntensity: 1.4,
            roughness: 0.1
          })
        );
        shard.position.set(
          pos.x + (Math.random() - 0.5) * TILE_W * 0.8,
          pos.y,
          pos.z + (Math.random() - 0.5) * TILE_D * 0.8
        );
        shard.userData.velocity = new THREE.Vector3(
          (Math.random() - 0.5) * 0.15,
          Math.random() * 0.08 + 0.03,
          (Math.random() - 0.5) * 0.15
        );
        this.scene.add(shard);
        this.shards.push(shard);
      }
    }

    // ── Aariv falling death animation ──
    _animFallDeath() {
      this.state = S.FALL;
      if (this.charShadow) this.charShadow.visible = false;

      const startY = this.player.position.y;
      const t0 = performance.now();

      const step = now => {
        const p = Math.min(1, (now - t0) / 1050);

        // Accelerated drop into the abyss
        this.player.position.y = startY - 24 * p * p;
        this._charTiltZ = Math.sin(p * Math.PI * 4) * 0.22;
        this.charBody.scale.set(1 - 0.25 * p, 1 + 0.2 * p, 1);

        if (p < 1) requestAnimationFrame(step);
        else {
          this.state = S.DEAD;
          this.$.ovDead.classList.add('on');
        }
      };
      requestAnimationFrame(step);
    }

    // ── Victory Sequence ──
    _triggerVictory() {
      this.state = S.WIN;
      this.sound.victory();

      const from = this.player.position.clone();
      const sanctumZ = START_Z + ROWS * ROW_Z + 2.5;
      const to = new THREE.Vector3(0, BRIDGE_Y + 0.3, sanctumZ);

      const t0 = performance.now();
      const dur = 750;
      const peakY = 2.4;

      this.templePointLight.intensity = 10;
      this._showFeedback(true);
      this.$.fbTitle.textContent = 'All 25 Rows Mastered!';
      this.$.fbSub.textContent = 'Ascending to the Temple Astra...';

      const step = now => {
        const u = Math.min(1, (now - t0) / dur);
        const tH = u * u * (3 - 2 * u);
        this.player.position.x = from.x + (to.x - from.x) * tH;
        this.player.position.z = from.z + (to.z - from.z) * tH;
        this.player.position.y = from.y + (to.y - from.y) * u + 4 * peakY * u * (1 - u);

        if (u < 1) {
          requestAnimationFrame(step);
        } else {
          this.player.position.copy(to);
          this.charBody.scale.set(1, 1, 1);
          if (typeof window.markGameCompleted === 'function') window.markGameCompleted('chp4-g1');
          setTimeout(() => this.$.ovWin.classList.add('on'), 500);
        }
      };
      requestAnimationFrame(step);
    }

    // ──────────────── INPUT & EVENT LISTENERS ────────────────
    _setupEventListeners() {
      // 3D Viewport Raycasting (Direct click on glass tiles)
      this.canvas.addEventListener('click', event => {
        if (this.state !== S.PLAY) return;
        const rect = this.canvas.getBoundingClientRect();
        this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.mouse, this.camera);

        if (this.row < ROWS) {
          const rowMeshes = [];
          for (let c = 0; c < COLS; c++) rowMeshes.push(this.tiles[this.row][c].mesh);
          const intersects = this.raycaster.intersectObjects(rowMeshes);
          if (intersects.length && intersects[0].object.userData.col !== undefined) {
            this._selectTile(intersects[0].object.userData.col);
          }
        }
      });

      // Bottom 4-Tile Buttons
      document.querySelectorAll('.tbtn').forEach(btn => {
        btn.addEventListener('click', () => {
          this._selectTile(parseInt(btn.dataset.t));
        });
      });

      // Keyboard Controls (1-4 for tiles, R ONLY works if player died on wrong tile, D for Diary, Shift+S for test skip)
      window.addEventListener('keydown', event => {
        // If player is typing in diary inputs or textarea, don't trigger game shortcuts
        if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) return;

        if (event.repeat) return;
        const k = event.key.toUpperCase();
        if (k === 'D') {
          // Toggle Memory Diary
          if (this.$.ovDiary && this.$.ovDiary.classList.contains('on')) {
            this._closeDiary();
          } else {
            this._openDiary();
          }
        } else if (k >= '1' && k <= '4') {
          this._selectTile(parseInt(k) - 1);
        } else if (k === 'R') {
          // Restart ONLY happens when player stepped on a wrong tile and died!
          if (this.state === S.DEAD || this.state === S.WIN) {
            this._resetRun();
          }
        } else if (event.shiftKey && k === 'S') {
          if (typeof window.hasAlreadySkipped === 'function' && window.hasAlreadySkipped()) return;
          // Developer/Testing shortcut: immediately unlock 15-minute skip button
          this.playTime = 900;
          this.skipUnlocked = true;
          this._showSkipButton(false);
        }
      });

      // Skip Challenge Button (Bottom-Right)
      if (this.$.btnSkip) {
        this.$.btnSkip.addEventListener('click', () => this._executeSkip());
      }

      // Rules Action Button
      const rulesBtn = document.getElementById('btn-rules');
      if (rulesBtn) {
        rulesBtn.addEventListener('click', () => {
          this.$.ovRules.classList.add('on');
        });
      }
      const closeRulesBtn = document.getElementById('btn-close-rules');
      if (closeRulesBtn) {
        closeRulesBtn.addEventListener('click', () => {
          this.$.ovRules.classList.remove('on');
        });
      }

      // Memory Diary Action Button & Overlay
      if (this.$.btnDiary) {
        this.$.btnDiary.addEventListener('click', () => {
          this._openDiary();
        });
      }
      if (this.$.btnCloseDiary) {
        this.$.btnCloseDiary.addEventListener('click', () => {
          this._closeDiary();
        });
      }
      if (this.$.btnDiarySave) {
        this.$.btnDiarySave.addEventListener('click', () => {
          this._saveDiary(true);
        });
      }
      if (this.$.btnDiaryClear) {
        this.$.btnDiaryClear.addEventListener('click', () => {
          if (confirm('Are you sure you want to clear your saved Diary notes and records?')) {
            this._clearDiary();
          }
        });
      }

      // Modal Buttons
      document.getElementById('btn-retry').addEventListener('click', () => this._resetRun());
      document.getElementById('btn-continue').addEventListener('click', () => {
        if (typeof window.markGameCompleted === 'function') window.markGameCompleted('chp4-g1');
        window.location.href = 'next.html';
      });
      document.getElementById('btn-win-replay').addEventListener('click', () => this._resetRun());

      // Window resize
      window.addEventListener('resize', () => {
        const w = window.innerWidth, h = window.innerHeight;
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
      });
    }

    // ──────────────── TILE MEMORY DIARY SYSTEM ────────────────
    _initDiary() {
      this.diaryStorageKey = 'the_lost_astras_diary_c4_g1';
      this.diaryTileNumbers = '';
      this.diaryNotes = '';

      // Load saved entries from localStorage
      this._loadDiary();

      if (this.$.diaryTilesText) {
        this.$.diaryTilesText.value = this.diaryTileNumbers;
        this.$.diaryTilesText.addEventListener('input', () => {
          this.diaryTileNumbers = this.$.diaryTilesText.value;
          this._saveDiary(false); // auto-persist quietly on input
        });
      }

      if (this.$.diaryNotesText) {
        this.$.diaryNotesText.value = this.diaryNotes;
        this.$.diaryNotesText.addEventListener('input', () => {
          this.diaryNotes = this.$.diaryNotesText.value;
          this._saveDiary(false); // auto-persist quietly on input
        });
      }
    }

    _loadDiary() {
      try {
        const raw = localStorage.getItem(this.diaryStorageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (typeof parsed.tileNumbers === 'string') {
            this.diaryTileNumbers = parsed.tileNumbers;
          } else if (parsed.records && typeof parsed.records === 'object') {
            // Backward compatibility: format old records object into readable numbers list
            const sortedKeys = Object.keys(parsed.records).map(k => parseInt(k)).sort((a, b) => a - b);
            const vals = sortedKeys.map(k => parsed.records[k]).filter(v => v !== undefined && v !== null);
            if (vals.length > 0) {
              this.diaryTileNumbers = vals.join(', ');
            }
          }
          if (typeof parsed.notes === 'string') {
            this.diaryNotes = parsed.notes;
          }
        }
      } catch (e) {
        console.warn('Could not read diary from localStorage:', e);
      }
    }

    _saveDiary(showFeedback = true) {
      try {
        const data = {
          chapter: 'chapter_4',
          game: 'game_1_glass_bridge',
          tileNumbers: this.diaryTileNumbers,
          notes: this.diaryNotes,
          updatedAt: new Date().toISOString()
        };
        localStorage.setItem(this.diaryStorageKey, JSON.stringify(data));

        if (showFeedback && this.$.diaryStatusMsg) {
          this.$.diaryStatusMsg.textContent = '✓ Diary Saved!';
          this.$.diaryStatusMsg.style.opacity = '1';
          clearTimeout(this._diaryMsgTimer);
          this._diaryMsgTimer = setTimeout(() => {
            if (this.$.diaryStatusMsg) this.$.diaryStatusMsg.style.opacity = '0';
          }, 2400);
        }
      } catch (e) {
        console.warn('Could not save diary to localStorage:', e);
      }
    }

    _clearDiary() {
      this.diaryTileNumbers = '';
      this.diaryNotes = '';
      try {
        localStorage.removeItem(this.diaryStorageKey);
      } catch (e) { }

      if (this.$.diaryTilesText) {
        this.$.diaryTilesText.value = '';
      }
      if (this.$.diaryNotesText) {
        this.$.diaryNotesText.value = '';
      }
      if (this.$.diaryStatusMsg) {
        this.$.diaryStatusMsg.textContent = 'Cleared!';
        this.$.diaryStatusMsg.style.opacity = '1';
        clearTimeout(this._diaryMsgTimer);
        this._diaryMsgTimer = setTimeout(() => {
          if (this.$.diaryStatusMsg) this.$.diaryStatusMsg.style.opacity = '0';
        }, 2000);
      }
    }

    _openDiary() {
      if (this.$.ovDiary) {
        this.$.ovDiary.classList.add('on');
      }
    }

    _closeDiary() {
      if (this.$.ovDiary) {
        this.$.ovDiary.classList.remove('on');
      }
    }

    // ──────────────── ANIMATION & RENDER LOOP ────────────────
    _loop() {
      requestAnimationFrame(() => this._loop());

      const dt = this.clock.getDelta();
      const elapsed = this.clock.getElapsedTime();

      // ── Playtime Accumulator for 15-Minute Skip Button ──
      // Strictly appears ONLY after 15 minutes (900 seconds) of playing.
      // Continues counting across any number of game restarts/deaths.
      if (!this.skipUnlocked && !(typeof window.hasAlreadySkipped === 'function' && window.hasAlreadySkipped())) {
        this.playTime += dt;
        if (this.playTime >= 900) {
          this.skipUnlocked = true;
          this._showSkipButton(false);
        }
      }

      // Lava texture scrolling
      if (this.lavaTexture) {
        this.lavaTexture.offset.x = (elapsed * 0.025) % 1;
        this.lavaTexture.offset.y = (elapsed * 0.04) % 1;
      }

      // Volcanic embers drifting upward & streaming past on forward camera flight
      if (this.embers) {
        const positions = this.embers.geometry.attributes.position.array;
        const forwardSpeed = this._camAnim ? 16.0 : 0.8;
        for (let i = 0; i < positions.length; i += 3) {
          positions[i + 1] += dt * 1.8;
          positions[i] += Math.sin(elapsed + i) * 0.003;
          positions[i + 2] -= dt * forwardSpeed;
          if (positions[i + 1] > 22) positions[i + 1] = -6;
          if (positions[i + 2] < this.camera.position.z - 5) {
            positions[i + 2] = this.camera.position.z + 85 + (i % 25);
          }
        }
        this.embers.geometry.attributes.position.needsUpdate = true;
      }

      // Glass fracture fragments physics
      for (let i = this.shards.length - 1; i >= 0; i--) {
        const shard = this.shards[i];
        shard.position.add(shard.userData.velocity);
        shard.userData.velocity.y -= dt * 0.65; // Gravity
        shard.rotation.x += 0.09;
        shard.rotation.z += 0.06;
        if (shard.position.y < -9) {
          this.scene.remove(shard);
          this.shards.splice(i, 1);
        }
      }

      // Energy Shockwave Expansion
      if (this._shockwaveActive) {
        this._shockwaveT += dt * 3.5;
        const scale = 1 + this._shockwaveT * 4.5;
        this.shockwave.scale.set(scale, scale, 1);
        this.shockwave.material.opacity = Math.max(0, 0.95 - this._shockwaveT);
        if (this.shockwave.material.opacity <= 0) {
          this._shockwaveActive = false;
        }
      }

      // Character Breathing & Subtle Idle Sway when standing (Feet stay pinned to tile)
      if (this.state === S.PLAY && this.player.visible) {
        this.player.position.y = PLAYER_BASE_Y;
        if (this.charBody) {
          this.charBody.scale.y = 1.0 + Math.sin(elapsed * 2.4) * 0.012;
          this.charBody.scale.x = 1.0 - Math.sin(elapsed * 2.4) * 0.007;
        }
        this._charTiltZ = Math.sin(elapsed * 1.5) * 0.004;
      }

      // Ground Contact Shadow (Always locked to bridge floor directly beneath Aariv)
      if (this.charShadow && this.player) {
        this.charShadow.position.x = this.player.position.x;
        this.charShadow.position.z = this.player.position.z;
        this.charShadow.position.y = BRIDGE_Y + 0.02;
        const altitude = Math.max(0, this.player.position.y - PLAYER_BASE_Y);
        const factor = Math.max(0.42, 1.0 - altitude * 0.32);
        this.charShadow.scale.set(factor, factor, factor);
        this.charShadow.material.opacity = Math.max(0.18, 0.78 - altitude * 0.36);
        this.charShadow.visible = this.player.visible && (this.state !== S.DEAD) && (this.state !== S.FALL);
      }

      // Character Sprite Orientation (faces camera with clean screen-aligned tilt)
      if (this.charSprite) {
        this.charSprite.quaternion.copy(this.camera.quaternion);
        if (this._charTiltZ) {
          const qZ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), this._charTiltZ);
          this.charSprite.quaternion.multiply(qZ);
        }
      }

      // Smooth Camera Follow Lerp (Keeps full character in frame from boots to head)
      if (this._camAnim) {
        const ca = this._camAnim;
        ca.progress += dt * 2.1;
        if (ca.progress >= 1) {
          this.camera.position.set(ca.tx, ca.ty, ca.tz);
          this.camera.lookAt(0, ca.lookY, ca.lookZ);
          this._camAnim = null;
        } else {
          const ease = ca.progress * ca.progress * (3 - 2 * ca.progress);
          this.camera.position.set(
            ca.sx + (ca.tx - ca.sx) * ease,
            ca.sy + (ca.ty - ca.sy) * ease,
            ca.sz + (ca.tz - ca.sz) * ease
          );
          this.camera.lookAt(0, ca.lookY, ca.lookZ);
        }
      }

      // Dynamic Forward Parallax Zoom on Temple Hallway Background
      // As Aariv advances down the 25 rows, the hallway zooms forward smoothly
      if (this.$.bgHallway) {
        const initialCamZ = START_Z + CAM_OFFSET_Z;
        const totalTravel = ROWS * ROW_Z;
        const travelRatio = Math.max(0, Math.min(1.0, (this.camera.position.z - initialCamZ) / totalTravel));
        const curved = Math.pow(travelRatio, 0.68);
        const bgScale = (1.0 + curved * 2.50).toFixed(4);
        const bgY = (curved * 85).toFixed(2);
        const brightness = (1.0 + curved * 0.40).toFixed(3);
        const contrast = (1.0 + curved * 0.20).toFixed(3);
        this.$.bgHallway.style.transform = `scale(${bgScale}) translateY(${bgY}px)`;
        this.$.bgHallway.style.filter = `brightness(${brightness}) contrast(${contrast})`;
        if (this.templePointLight) this.templePointLight.intensity = 4.5 + curved * 5.5;
      }

      this.renderer.render(this.scene, this.camera);
    }
  }

  // ═════════════════════ INITIALIZATION ═════════════════════
  window.addEventListener('DOMContentLoaded', () => new GlassBridgeGame());
})();
