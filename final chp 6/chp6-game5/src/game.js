// TEMPLE ESCAPE — main game controller: state machine, run physics, collisions,
// powers, zones, rope chamber, camera, cinematics and HUD.
import * as THREE from 'three';
import * as G from './geometry.js';
import { TOTAL_DISTANCE, LANE_W, PHYS, DIFFICULTY, ENVIRONMENTS, envIndexAt, POWERS, OBSTACLES, QUALITY } from './config.js';
import { createMaterials } from './materials.js';
import { Environment } from './environment.js';
import { Level, HOLE_MSG } from './level.js';
import { ObstacleManager, DEFS } from './obstacles.js';
import { Character } from './characters.js';
import { RopeSystem, RopeController } from './rope.js';
import { AudioEngine } from './audio.js';
import { Input } from './input.js';

const laneX = l => (l - 1) * LANE_W;
const NAME_OF = Object.fromEntries(OBSTACLES.map(o => [o.key, o.name.toLowerCase()]));
NAME_OF.underArch = 'underwater stone arch'; NAME_OF.boulder = 'rolling boulder'; NAME_OF.illusionWall = 'solid crystal wall (not an illusion!)'; NAME_OF.illusionGates = 'solid gate panel (not an illusion!)'; NAME_OF.underArch = 'underwater stone arch — dive deeper';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const V0 = Math.sqrt(2 * PHYS.gravity * PHYS.jumpHeight);

export class Game {
  constructor(canvas, ui) {
    this.canvas = canvas; this.ui = ui;
    this.state = 'loading';
    this.diffKey = 'medium';
  }

  // --------------------------------------------------------------- boot
  async init(qualityKey, onProgress) {
    const Q = this.Q = { ...QUALITY[qualityKey] }; this.qualityKey = qualityKey;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: Q.antialias, powerPreference: 'low-power', precision: 'mediump', failIfMajorPerformanceCaveat: false, stencil: false });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, Q.pixelRatio));
    r.setSize(innerWidth, innerHeight);
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1;
    r.shadowMap.enabled = Q.shadows; r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 400);
    addEventListener('resize', () => { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); r.setSize(innerWidth, innerHeight); });
    onProgress(0.1, 'Carving temple stone…');
    await tick();
    this.M = createMaterials(Q.texSize);
    onProgress(0.45, 'Raising the chambers…');
    await tick();
    this.level = new Level('medium', 1);
    this.env = new Environment(this.scene, this.M, Q, this.level);
    onProgress(0.7, 'Waking Aariv & Lipika…');
    await tick();
    this.audio = new AudioEngine();
    this.input = new Input(this.canvas);
    this.chars = [new Character('aariv', this.M, Q), new Character('lipika', this.M, Q)];
    for (const c of this.chars) { this.scene.add(c.group); this.scene.add(c.blob); }
    const [a, b] = await Promise.all([this.chars[0].tryLoadGLB('assets/models/aariv.glb'), this.chars[1].tryLoadGLB('assets/models/lipika.glb')]);
    this.modelInfo = `Aariv: ${this.chars[0].source} · Lipika: ${this.chars[1].source}`;
    onProgress(0.85, 'Lighting the torches…');
    this.buildFX();
    this.buildExit();
    this.buildIntroSet();
    await tick();
    // warm up shaders
    this.camera.position.set(0, 4, 10); this.camera.lookAt(0, 1, -10);
    this.env.update(0, 0.016, 0, this.renderer, this.camera);
    r.compile(this.scene, this.camera);
    onProgress(1, 'Ready');
    this.clock = new THREE.Clock(); this.t = 0;
    this.fps = { acc: 0, n: 0, low: 0 };
    this.input.on(a => this.onInput(a));
    this.toMenu();
    r.setAnimationLoop(() => this.frame());
  }

  // --------------------------------------------------------------- FX objects
  buildFX() {
    const M = this.M;
    const aura = (color, r = 1.1, op = 0.35) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      m.visible = false; this.scene.add(m); return m;
    };
    this.fx = {
      shield: [aura(0xffa0ff, 1.05, 0.28), aura(0xffa0ff, 1.0, 0.28)],
      phase: [aura(0xb070ff, 0.95, 0.22), aura(0xb070ff, 0.9, 0.22)],
      jumpRing: [0, 1].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 6, 24), new THREE.MeshBasicMaterial({ color: 0x60ff90, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })); m.rotation.x = Math.PI / 2; m.visible = false; this.scene.add(m); return m; }),
      trail: [],
    };
    for (let i = 0; i < 16; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: M.glowTex, color: 0xffd040, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); s.visible = false; this.scene.add(s); this.fx.trail.push({ s, life: 0 }); }
    // dust burst particles (impacts)
    const n = 120, g = new THREE.BufferGeometry();
    this.dustP = new Float32Array(n * 3); this.dustV = new Float32Array(n * 3); this.dustL = new Float32Array(n);
    g.setAttribute('position', new THREE.BufferAttribute(this.dustP, 3));
    this.dust = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.6, map: M.glowTex, color: 0xb09a80, transparent: true, opacity: 0.55, depthWrite: false }));
    this.dust.frustumCulled = false; this.scene.add(this.dust); this.dustI = 0;
    this.pickups = new Map();
  }
  burst(x, y, d, color = 0xb09a80, count = 24, spd = 3) {
    this.dust.material.color.set(color);
    for (let k = 0; k < count; k++) {
      const i = this.dustI = (this.dustI + 1) % this.dustL.length;
      this.dustP[i * 3] = x; this.dustP[i * 3 + 1] = y; this.dustP[i * 3 + 2] = -d;
      this.dustV[i * 3] = (Math.random() - 0.5) * spd; this.dustV[i * 3 + 1] = Math.random() * spd * 0.7; this.dustV[i * 3 + 2] = (Math.random() - 0.5) * spd;
      this.dustL[i] = 1 + Math.random();
    }
  }
  updateDust(dt) {
    for (let i = 0; i < this.dustL.length; i++) {
      if (this.dustL[i] <= 0) { this.dustP[i * 3 + 1] = -100; continue; }
      this.dustL[i] -= dt * 0.8; this.dustV[i * 3 + 1] -= dt * 0.8;
      for (let k = 0; k < 3; k++) { this.dustP[i * 3 + k] += this.dustV[i * 3 + k] * dt; this.dustV[i * 3 + k] *= 0.97; }
    }
    this.dust.geometry.attributes.position.needsUpdate = true;
  }
  pickupMesh(type) {
    const M = this.M, P = POWERS[type];
    const mat = new THREE.MeshStandardMaterial({ color: P.color, emissive: P.color, emissiveIntensity: 1.4, metalness: 0.6, roughness: 0.25 });
    let geo;
    if (type === 'speed') { const s = new THREE.Shape(); s.moveTo(0.1, 0.5); s.lineTo(-0.25, 0); s.lineTo(0, 0); s.lineTo(-0.1, -0.5); s.lineTo(0.25, 0.05); s.lineTo(0, 0.05); s.lineTo(0.1, 0.5); geo = new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }); geo.center(); }
    else if (type === 'slow') geo = new THREE.LatheGeometry([new THREE.Vector2(0.3, -0.45), new THREE.Vector2(0.28, -0.3), new THREE.Vector2(0.05, 0), new THREE.Vector2(0.28, 0.3), new THREE.Vector2(0.3, 0.45)], 16);
    else if (type === 'jump') geo = G.merge([new THREE.ConeGeometry(0.28, 0.35, 4).translate(0, 0.2, 0), new THREE.ConeGeometry(0.28, 0.35, 4).translate(0, -0.15, 0)]);
    else if (type === 'shield') geo = G.merge([new THREE.TorusGeometry(0.38, 0.05, 6, 24), new THREE.OctahedronGeometry(0.22)]);
    else if (type === 'dash') geo = new THREE.TorusKnotGeometry(0.25, 0.06, 48, 6, 2, 3);
    else geo = G.merge([new THREE.IcosahedronGeometry(0.28, 0), new THREE.TorusGeometry(0.42, 0.025, 4, 32)]);
    const g = new THREE.Group(); const m = new THREE.Mesh(geo, mat); g.add(m);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: M.glowTex, color: P.color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); s.scale.set(2.2, 2.2, 1); g.add(s);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.62, 32), new THREE.MeshBasicMaterial({ color: P.color, transparent: true, opacity: 0.5, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = -0.95; g.add(ring);
    g.userData.inner = m;
    return g;
  }

  buildExit() {
    const M = this.M, g = new THREE.Group();
    const gate = new THREE.Mesh(G.merge([G.arch(9, 12, 2.2, 3, 0.95), G.xf(G.pillar(16, 1.4, 16), -7.6, -0.2, 0), G.xf(G.pillar(16, 1.4, 16), 7.6, -0.2, 0),
      G.xf(G.urn(), -7.6, 16.3, 0, 0, 0, 0, 2), G.xf(G.urn(), 7.6, 16.3, 0, 0, 0, 0, 2), G.xf(G.statue(), 0, 13.2, 0, 0, 0, 0, 1.6)]), M.gold);
    g.add(gate);
    const light = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 12), M.goldLight); light.position.set(0, 6, -0.5); g.add(light);
    for (let i = 0; i < 5; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: M.glowTex, color: 0xffd890, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); s.scale.set(14 + i * 4, 14 + i * 4, 1); s.position.set(0, 6, -2 - i); g.add(s); }
    g.position.z = -TOTAL_DISTANCE; this.scene.add(g); this.exitGate = g;
    // outside world (victory)
    const out = new THREE.Group();
    const ground = new THREE.Mesh(new THREE.CircleGeometry(80, 32), new THREE.MeshStandardMaterial({ color: 0xc8a070, roughness: 1 })); ground.rotation.x = -Math.PI / 2; out.add(ground);
    for (let i = 0; i < 9; i++) { const rk = new THREE.Mesh(G.rock(2 + Math.random() * 3, 1, 90 + i, 0.6), M.byEnv[0].wall2); rk.position.set((i - 4) * 9, 0, -20 - Math.random() * 25); out.add(rk); }
    out.position.z = -(TOTAL_DISTANCE + 45); out.visible = false; this.scene.add(out); this.outside = out;
  }

  buildIntroSet() {
    const M = this.M, g = new THREE.Group();
    // big guardian statues & a pillar that topples during the collapse
    for (const [x, d] of [[-5.2, -62], [5.2, -62], [-5.2, -40], [5.2, -40]]) {
      const s = new THREE.Mesh(G.statue(), M.stone.wall2); s.scale.setScalar(1.5); s.position.set(x, 0, -d); s.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; s.castShadow = true; g.add(s);
    }
    this.toppler = new THREE.Group(); this.toppler.position.set(-4.6, 0, 58);
    const p = new THREE.Mesh(G.pillar(9, 0.6, 14), M.stone.wall); p.castShadow = true; this.toppler.add(p); g.add(this.toppler);
    // crack decals
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    x.strokeStyle = 'rgba(10,6,3,0.95)'; x.lineCap = 'round';
    const crack = (px, py, a, len, w, depth) => { if (depth > 5 || len < 4) return; const nx = px + Math.cos(a) * len, ny = py + Math.sin(a) * len; x.lineWidth = w; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke(); crack(nx, ny, a + (Math.random() - 0.5) * 0.9, len * 0.75, w * 0.7, depth + 1); if (Math.random() < 0.5) crack(nx, ny, a + (Math.random() - 0.5) * 2, len * 0.5, w * 0.5, depth + 1); };
    for (let i = 0; i < 6; i++) crack(128, 128, i * 1.05, 34, 5, 0);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    this.cracks = [];
    for (const [s, d, y] of [[-1, -52, 4], [1, -47, 5], [-1, -44, 2.5], [1, -56, 3]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false }));
      m.position.set(s * 7.1, y, -d); m.rotation.y = -s * Math.PI / 2; g.add(m); this.cracks.push(m);
    }
    this.scene.add(g); this.introSet = g;
  }

  // --------------------------------------------------------------- run setup
  newRun(diffKey = 'standard') {
    this.diffKey = diffKey; this.D = DIFFICULTY[diffKey] || DIFFICULTY.standard;
    let seed = (Math.random() * 1e9) | 0, L;
    for (let k = 0; k < 6; k++) { L = new Level(diffKey, seed + k); if (L.verified) break; }
    this.level = L; this.env.level = L;
    if (this.obst) { this.scene.remove(this.obst.root); }
    this.obst = new ObstacleManager(this.scene, this.M, L);
    if (this.ropeSys) this.scene.remove(this.ropeSys.group);
    this.ropeSys = new RopeSystem(this.scene, this.M, L, this.D);
    this.ropeCtl = new RopeController(this.ropeSys, this);
    for (const p of this.pickups.values()) this.scene.remove(p);
    this.pickups.clear();
    this.resetRunState();
  }
  resetRunState() {
    const D = this.D;
    this.run = { d: 0, speed: D.speed, health: 100, power: null, shieldUp: false, mode: 'run', oxygen: D.oxygen, stumble: 0, log: [], env: -1, failT: 0, gust: 0, gustWarn: false, stepT: 0, time: 0, hits: 0, ropeReq: false, endT: 0 };
    this.chars.forEach((c, i) => Object.assign(c, { lane: 1, x: (i ? 1 : -1) * PHYS.formationX, y: 0, vy: 0, ground: true, slideT: 0, inv: 0, hitT: 0, falling: false, dived: false, landT: 0, hitSet: new Set(), d: i ? -PHYS.formationD : 0, pendingSlide: false }));
    this.trauma = 0; this.tScale = 1; this.tScaleSmooth = 1;
    this.camPos = new THREE.Vector3(0, 4, 8); this.camLook = new THREE.Vector3(0, 1.4, -10);
    this.env.debrisRate = 0;
    this.outside.visible = false; this.exitGate.visible = true; this.introSet.visible = true;
    this.ui.hidePrompt(); this.ui.setOxygen(null); this.ui.ropeHelp(false);
    this.env.root.visible = true; this.env.points.visible = true; if (this.obst) this.obst.root.visible = true;
  }

  // --------------------------------------------------------------- states
  toMenu() {
    this.env.points.visible = true;
    this.state = 'menu'; this.ui.show('menu'); this.ui.hud(false);
    this.menuT = 0; this.audio.stopMusic && this.audio.stopMusic();
    if (!this.D) { this.D = DIFFICULTY.standard; this.resetRunState(); }
    this.chars.forEach((c, i) => { c.lane = 1; c.x = (i ? 0.6 : -0.6); c.d = -48; c.y = 0; c.setState('idle'); });
    this.audio.setBed && this.audio.ctx && this.audio.setBed('intro');
  }
  startGame(diffKey = 'standard') {
    this.audio.init(); this.audio.play('ui');
    this.newRun(diffKey);
    this.startIntro();
  }
  startIntro() {
    this.state = 'intro'; this.introT = 0; this.ui.show('intro'); this.ui.hud(false);
    this.chars.forEach((c, i) => { c.x = (i ? 0.7 : -0.7); c.d = -56 - i * 0.6; c.y = 0; c.lane = 1; });
    this.toppler.rotation.set(0, 0, 0); this.cracks.forEach(c => c.material.opacity = 0);
    this.audio.setBed('intro', 1);
    this.introFlags = {};
  }
  beginGameplay() {
    this.state = 'play'; this.ui.show('none'); this.ui.hud(true);
    const lead = this.chars[0].d;
    this.run.d = lead; this.chars[0].d = lead; this.chars[1].d = lead - PHYS.formationD;
    this.chars.forEach((c, i) => { c.lane = 1; c.x = (i ? 1 : -1) * PHYS.formationX; c.y = 0; c.ground = true; c.falling = false; });
    this.ui.flashControls(this.input.isTouch);
    this.audio.startMusic(); this.env.debrisRate = 0.8;
  }
  restart() { this.newRun(this.diffKey); this.chars.forEach((c, i) => { c.d = -24 - i * PHYS.formationD; }); this.beginGameplay(); this.ui.show('none'); }
  failRun(reason, delay = 1.2) {
    if (this.run.mode === 'dead') return;
    this.run.mode = 'dead'; this.run.failT = delay; this.run.failReason = reason;
    this.trauma = Math.min(1, this.trauma + 0.5); this.audio.play('fail');
  }

  onInput(a) {
    if (this.state === 'intro') return;
    if (this.state !== 'play') return;
    if (a === 'enter') return;
    this.audio.init();
    if (this.run.mode === 'rope') { this.ropeCtl.input(a === 'tap' ? 'action' : a); return; }
    if (this.run.mode !== 'run') return;
    const act = a === 'tap' ? 'action' : a;
    // rope chamber entry (contextual)
    const R = this.level.rope;
    if ((act === 'action' || act === 'jump') && this.run.d >= R.promptD && this.run.d < R.pitStart + 1) { this.run.ropeReq = true; return; }
    const lead = this.chars[0];
    this.applyAction(lead, act, true);
    this.run.log.push({ d: lead.d, a: act });
  }
  skipIntro() { this.chars.forEach((c, i) => { c.d = -24 - i * PHYS.formationD; c.x = (i ? 1 : -1) * PHYS.formationX; }); this.toppler.rotation.z = Math.PI / 2 * 0.98; this.beginGameplay(); }

  zoneAt(d) { return this.level.zoneAt(d); }
  applyAction(c, a, isLead) {
    const z = this.zoneAt(c.d);
    const dive = z && z.type === 'dive';
    if (a === 'left') { c.lane = Math.max(0, c.lane - 1); if (isLead) this.audio.play('whoosh'); }
    else if (a === 'right') { c.lane = Math.min(2, c.lane + 1); if (isLead) this.audio.play('whoosh'); }
    else if (a === 'jump' || a === 'action') {
      if (dive) { if (c.dived) { c.dived = false; if (isLead) this.audio.play('splash'); } return; }
      if (c.ground && !c.falling) {
        const hi = this.run.power && this.run.power.type === 'jump';
        c.vy = V0 * (hi ? PHYS.highJumpMul : 1); c.ground = false; c.slideT = 0;
        if (isLead) this.audio.play('jump');
      }
    } else if (a === 'down') {
      if (dive) { if (!c.dived) { c.dived = true; if (isLead) this.audio.play('dive'); } return; }
      if (!c.ground && !c.falling) { c.vy = Math.min(c.vy, -16); c.pendingSlide = true; }
      else if (c.ground) { c.slideT = PHYS.slideTime; if (isLead) this.audio.play('slide'); }
    }
  }

  activatePower(type) {
    const P = POWERS[type];
    const dur = P.dur * this.D.powerMul;
    this.run.power = { type, t: dur, dur };
    this.run.shieldUp = type === 'shield';
    this.audio.play('pickup'); setTimeout(() => this.audio.play('activate'), 180);
    this.ui.toast(`${P.icon} ${P.name} — ${P.desc}`, P.color);
  }

  hit(c, col, spec) {
    const run = this.run, name = NAME_OF[spec.key] || 'an obstacle';
    c.hitSet.add(col);
    const pw = run.power && run.power.type;
    if ((pw === 'speed' || pw === 'dash') && !col.magic) {
      this.audio.play('stone'); this.trauma += 0.15; this.burst(c.x, 1, c.d, 0xffe0a0, 16, 4); return;
    }
    if (run.shieldUp) {
      run.shieldUp = false; run.power = null; c.inv = 1.0; this.chars.forEach(o => o.inv = Math.max(o.inv, 0.6));
      this.audio.play('shieldBreak'); this.ui.toast(`◈ Astra Shield protected ${c.name} from the ${name}`, 0xffa0ff); return;
    }
    const dmg = (col.dmg === 'major' ? 34 : 18) * this.D.dmgMul;
    run.health = Math.max(0, run.health - dmg); run.hits++;
    c.inv = this.D.invuln; c.hitT = 0.45; run.stumble = 0.55;
    this.trauma = Math.min(1, this.trauma + (col.dmg === 'major' ? 0.55 : 0.3));
    this.audio.play('hit'); this.ui.damageFlash();
    this.ui.toast(`${c.name} was hit by the ${name}!`, 0xff6040);
    this.burst(c.x, 1, c.d, 0xb09a80, 20, 3);
    if (run.health <= 0) this.failRun(`${c.name} was too badly hurt by the ${name}.`, 1.2);
  }

  // ------------------------------------------------------------ simulation
  updateRun(dt) {
    const run = this.run, D = this.D, L = this.level, [A, B] = this.chars;
    run.time += dt;
    const z = this.zoneAt(A.d);
    const inDive = z && z.type === 'dive';
    const pw = run.power && run.power.type;
    // speed
    let sp = L.speedAt(Math.max(0, A.d));
    if (!inDive) { if (pw === 'speed') sp *= 1.35; if (pw === 'dash') sp *= 1.75; } else sp *= 0.85;
    if (run.mode === 'run' && A.d >= L.rope.pitStart - 16 && A.d < L.rope.pitStart) sp *= 0.65;
    if (run.stumble > 0) { sp *= 0.78; run.stumble -= dt; }
    if (run.mode === 'ending') sp = Math.max(sp, 12);
    run.speed = damp(run.speed, sp, 4, dt);
    if (run.mode !== 'dead') A.d += run.speed * dt;
    B.d = A.d - PHYS.formationD;
    run.d = A.d;
    // Lipika replays Aariv's actions at the same track positions
    while (run.log.length && B.d >= run.log[0].d) this.applyAction(B, run.log.shift().a, false);
    // zones: gusts / currents shove both explorers one lane
    if (z && (z.type === 'wind' || z.type === 'current') && run.mode === 'run') {
      run.gust += dt;
      if (!run.gustWarn && run.gust > 1.7) { run.gustWarn = true; run.gustDir = (Math.random() < 0.5 ? -1 : 1); this.audio.play('warn'); this.ui.gust(run.gustDir, z.type); }
      if (run.gust > 2.6) {
        run.gust = 0; run.gustWarn = false; this.audio.play('gust');
        for (const c of this.chars) c.lane = clamp(c.lane + run.gustDir, 0, 2);
        run.log = run.log.filter(e => e.a !== 'left' && e.a !== 'right');
      }
    } else { run.gust = 0; if (run.gustWarn) { run.gustWarn = false; } }
    // oxygen
    if (inDive) {
      if (A.dived) { run.oxygen -= dt; if (Math.random() < dt * 4) this.audio.play('bubble'); }
      else run.oxygen = Math.min(D.oxygen, run.oxygen + dt * 1.5);
      this.ui.setOxygen(run.oxygen / D.oxygen);
      if (!A.dived) this.ui.prompt('DIVE!  Press S / Swipe ↓', 'Swim under the stone arches — W to surface');
      else this.ui.prompt(null);
      if (run.oxygen <= 0) this.failRun('Aariv and Lipika ran out of air in the flooded passage.', 1.2);
      if (!run._wasDive) { this.audio.play('splash'); this.burst(0, 0.3, A.d, 0x90e0ff, 30, 4); }
    } else {
      if (run._wasDive) { this.chars.forEach(c => c.dived = false); this.ui.prompt(null); this.audio.play('splash'); }
      run.oxygen = Math.min(D.oxygen, run.oxygen + dt * 3); this.ui.setOxygen(null);
    }
    run._wasDive = inDive;
    // rope chamber prompt / start: slow approach + auto-leap at edge so players never miss the entrance
    const R = L.rope;
    if (run.mode === 'run' && A.d >= R.promptD && A.d < R.pitStart + 0.6) {
      const now = A.d >= R.pitStart - 13;
      this.ui.prompt(now ? 'JUMP!  Press SPACE' : 'Rope chamber ahead', now ? 'Grab the rope' : 'Slowing down — get ready for the rope');
      if ((run.ropeReq && now) || A.d >= R.pitStart - 1.5) {
        run.ropeReq = false; run.mode = 'rope'; this.ui.prompt(null); this.ui.ropeHelp(true);
        const hands = new THREE.Vector3(A.x, A.y + 2.2, -A.d);
        this.ropeCtl.start(hands, A.lane);
      }
    } else if (run.mode === 'run' && A.d >= R.pitStart + 0.6 && A.d < R.pitStart + 3 && !inDive) { this.ui.prompt(null); }
    // character physics
    for (const c of this.chars) this.updateChar(c, dt, inDive, run.mode !== 'run' && run.mode !== 'ending');
    // collisions
    if (run.mode === 'run') { this.collide(); this.pickupsUpdate(); }
    // power timers
    if (run.power && run.mode === 'run') {
      if (!(inDive && (pw === 'speed' || pw === 'dash'))) run.power.t -= dt;
      if (run.power.t <= 0) { run.power = null; run.shieldUp = false; }
    }
    this.tScale = pw === 'slow' ? 0.35 : 1;
    // ending
    if (run.mode === 'run' && A.d >= TOTAL_DISTANCE - 60) { run.mode = 'ending'; this.env.debrisRate = 5; this.ui.prompt(null); this.audio.play('rumble'); this.chars.forEach(c => { c.lane = 1; }); run.power = null; }
    if (run.mode === 'ending') {
      this.trauma = Math.max(this.trauma, 0.25 + Math.min(0.5, (A.d - 2940) / 120));
      if (Math.random() < dt * 1.5) this.audio.play('rumble');
      if (A.d >= TOTAL_DISTANCE + 6) this.victory();
    }
    // step sounds
    if (A.ground && !A.falling && run.mode !== 'rope') {
      run.stepT -= dt; if (run.stepT <= 0) { run.stepT = 3.6 / Math.max(6, run.speed); const ei = envIndexAt(Math.max(0, A.d)); this.audio.play('step', { water: inDive || ei === 1, wood: ei === 3 }); }
    }
  }

  updateChar(c, dt, inDive, frozen) {
    if (frozen) return;
    const run = this.run;
    c.inv -= dt; c.hitT -= dt; c.landT -= dt;
    const off = (c === this.chars[0] ? -1 : 1) * PHYS.formationX;
    const z = this.zoneAt(c.d);
    const drift = z && (z.type === 'wind' || z.type === 'current') ? Math.sin(run.time * 2.2) * 0.12 : 0;
    c.x = damp(c.x, laneX(c.lane) + off + drift, 15, dt);
    if (inDive) {
      c.ground = true; c.vy = 0; c.slideT = 0;
      c.y = damp(c.y, c.dived ? 0.2 : 1.15, 6, dt);
    } else if (!c.ground || c.falling) {
      c.vy -= PHYS.gravity * dt; c.y += c.vy * dt;
      if (c.y <= 0 && !c.falling) {
        if (this.overHole(c)) { c.falling = true; }
        else { c.y = 0; c.vy = 0; c.ground = true; c.landT = 0.18; if (c === this.chars[0]) this.audio.play('land'); if (c.pendingSlide) { c.slideT = PHYS.slideTime; c.pendingSlide = false; } }
      }
      if (c.falling && c.y < -2.5 && this.run.mode === 'run') {
        const h = this.overHole(c) || { kind: 'pit' };
        this.failRun(`${c.name} ${HOLE_MSG[h.kind] || HOLE_MSG.pit}.`, 1.4);
      }
    } else {
      if (c.y > 0.01) c.y = damp(c.y, 0, 8, dt); else c.y = 0;
      c.slideT -= dt;
      if (this.overHole(c)) { c.ground = false; c.falling = true; c.vy = 0; }
    }
  }
  overHole(c) {
    for (const s of this.level.specsNear(c.d, 40, 20)) for (const h of s.fp.holes) {
      if (c.d > h.d0 + 0.3 && c.d < h.d1 - 0.3 && c.x > h.x0 && c.x < h.x1) {
        // invisible / illusion bridges & rising bridges are real floor in their bridge lanes (holes are only in other lanes)
        return h;
      }
    }
    return null;
  }
  charBox(c) {
    const inDive = this.zoneAt(c.d)?.type === 'dive';
    let h = PHYS.standH;
    if (inDive) h = c.dived ? 0.6 : 0.8;
    else if (c.slideT > 0) h = PHYS.slideH;
    else if (!c.ground) h = 1.45;
    return { x0: c.x - PHYS.halfW, x1: c.x + PHYS.halfW, y0: c.y, y1: c.y + h, d0: c.d - PHYS.halfD, d1: c.d + PHYS.halfD };
  }
  collide() {
    const pw = this.run.power && this.run.power.type;
    for (const c of this.chars) {
      if (c.falling) continue;
      const b = this.charBox(c);
      for (const s of this.level.specsNear(c.d, 45, 25)) {
        for (const col of s.fp.colliders) {
          if (col.dyn ? col.active !== true : col.active === false) continue;
          if (col.magic && pw === 'phase') continue;
          if (b.x1 < col.x0 || b.x0 > col.x1 || b.y1 < col.y0 || b.y0 > col.y1 || b.d1 < col.d0 || b.d0 > col.d1) continue;
          if (c.hitSet.has(col)) continue;
          if (c.inv > 0) { c.hitSet.add(col); continue; }
          this.hit(c, col, s);
          if (this.run.mode !== 'run') return;
        }
      }
    }
  }
  pickupsUpdate() {
    const d = this.run.d;
    for (const p of this.level.powers) {
      if (p.taken) { if (this.pickups.has(p)) { this.scene.remove(this.pickups.get(p)); this.pickups.delete(p); } continue; }
      const near = p.d > d - 10 && p.d < d + this.Q.drawDist - 10;
      if (near && !this.pickups.has(p)) { const m = this.pickupMesh(p.type); m.position.set(laneX(p.lane), 1.05, -p.d); this.scene.add(m); this.pickups.set(p, m); }
      if (!near && this.pickups.has(p)) { this.scene.remove(this.pickups.get(p)); this.pickups.delete(p); }
      if (!near) continue;
      const m = this.pickups.get(p);
      m.userData.inner.rotation.y += 0.04; m.position.y = 1.05 + Math.sin(this.t * 3 + p.d) * 0.12;
      for (const c of this.chars) {
        if (Math.abs(c.d - p.d) < 1.0 && Math.abs(c.x - laneX(p.lane)) < 1.25 && c.y < 2.4) {
          p.taken = true; this.activatePower(p.type); this.burst(laneX(p.lane), 1.1, p.d, POWERS[p.type].color, 30, 5);
          break;
        }
      }
    }
  }

  // ------------------------------------------------------------ rope hooks
  setRopePose(state, hands, theta, swing) {
    const reach = [2.15, 1.98];
    this.chars.forEach((c, i) => {
      const hx = hands.x + (i ? 0.84 : 0), hy = hands.y - (i ? 0.35 : 0), hz = hands.z + (i ? 0.15 : 0);
      const L = reach[i] * c.look.height / 1.75;
      c.ropeTheta = theta; c.ropeState = state; c.ropeSwing = swing;
      c.rx = hx; c.ry = hy - Math.cos(theta) * L; c.rz = hz - Math.sin(theta) * L;
      c.d = -c.rz; c.x = hx;
    });
    this.run.d = this.chars[0].d;
  }
  ropeLanded(x, d, lane) {
    const run = this.run;
    run.mode = 'run'; this.ui.ropeHelp(false);
    this.chars.forEach((c, i) => { c.lane = lane; c.x = laneX(lane) + (i ? 1 : -1) * PHYS.formationX; c.y = 0.0; c.vy = 0; c.ground = true; c.falling = false; c.landT = 0.35; c.ropeState = null; });
    this.chars[0].d = d; this.chars[1].d = d - PHYS.formationD; run.d = d; run.log = [];
    this.trauma += 0.2; this.burst(laneX(lane), 0.2, d, 0xc0b090, 24, 3);
    this.ui.toast('The rope chamber is behind you!', 0xffd890);
  }
  victory() {
    this.state = 'victory'; this.run.mode = 'won';
    this.audio.stopMusic(); this.audio.play('victory');
    try {
      const done = JSON.parse(localStorage.getItem('astrakalp_games_completed') || '[]');
      if (!done.includes('chp6-g5')) { done.push('chp6-g5'); localStorage.setItem('astrakalp_games_completed', JSON.stringify(done)); }
      const played = JSON.parse(localStorage.getItem('astrakalp_games_played') || '[]');
      if (!played.includes('chp6-g5')) { played.push('chp6-g5'); localStorage.setItem('astrakalp_games_played', JSON.stringify(played)); }
      if (localStorage.getItem('astrakalp_current_game_id') === 'chp6-g5') {
        localStorage.removeItem('astrakalp_current_game');
        localStorage.removeItem('astrakalp_current_game_id');
      }
      localStorage.setItem('astrakalp_last_active_time', new Date().toLocaleString());
    } catch (e) {}
    this.ui.whiteout(() => {
      window.location.href = 'next.html';
    });
  }

  // ------------------------------------------------------------ per frame
  frame() {
    let dt = Math.min(0.05, this.clock.getDelta());
    this.t += dt;
    this.adaptQuality(dt);
    this.M.time.value = this.t;
    if (this.state === 'loading') { this.renderer.render(this.scene, this.camera); return; }
    this.tScaleSmooth = damp(this.tScaleSmooth, this.tScale, 5, dt);
    let viewD = this.chars[0].d;
    if (this.state === 'menu') this.updateMenu(dt);
    else if (this.state === 'intro') this.updateIntro(dt);
    else if (this.state === 'play') {
      this.updateRun(dt);
      if (this.run.mode === 'rope') this.ropeCtl.update(dt, this.tScale);
      if (this.run.mode === 'dead') { this.run.failT -= dt; if (this.run.failT <= 0) this.gameOver(); }
      viewD = this.run.d;
      this.updateHUD();
    } else if (this.state === 'victory' || this.state === 'over') { viewD = this.chars[0].d; }
    const envD = Math.max(-80, viewD);
    // world
    const rt = { t: this.t, dt: this.state === 'play' ? dt : dt * 0.5, tScale: this.tScale, tScaleSmooth: this.tScaleSmooth, playerD: envD, speed: this.run ? this.run.speed : 12,
      sfx: n => this.audio.play(n), shake: v => { this.trauma = Math.min(1, this.trauma + v); }, dust: (x, d) => this.burst(x, 0.3, d) };
    const inDive = this.state === 'play' && this.zoneAt(envD)?.type === 'dive' && this.chars[0].dived;
    if (this.state !== 'victory') this.env.update(this.t, dt, envD, this.renderer, this.camera, this.tScale, { underwater: inDive });
    else this.env.points.visible = false;
    this.env.updateDebris(dt, envD, p => { if (Math.abs(p.z + envD) < 30) { this.trauma = Math.min(1, this.trauma + 0.06); this.burst(p.x, 0.2, -p.z, 0xa08a70, 8, 2); } });
    if (this.obst) this.obst.update(rt, this.Q.drawDist);
    if (this.ropeSys && this.state !== 'victory') { const near = Math.abs(this.level.rope.d0 - envD) < 220; this.ropeSys.group.visible = near; if (near) this.ropeSys.update(dt, this.tScale, envD); }
    this.updateDust(dt);
    this.updateCharsVisual(dt);
    this.updateFX(dt);
    this.updateCamera(dt);
    // chamber transition + audio bed
    if (this.state === 'play') {
      const ei = envIndexAt(Math.max(0, envD));
      if (ei !== this.run.env) {
        const prevEnv = this.run.env;
        this.run.env = ei;
        if (prevEnv >= 0 && ei > prevEnv) {
          this.run.health = Math.min(100, this.run.health + 50);
          this.ui.toast('♥ +50% Health restored!', 0x70ff90);
        }
        if (envD > 5) this.ui.envTitle(ENVIRONMENTS[ei].name, ei + 1);
        if (this.audio.ctx) {
          this.audio.setBed(ENVIRONMENTS[ei].id);
          this.audio.tempo = [120, 126, 132, 128, 136, 142][ei];
        }
      }
      if (this.audio.ctx) this.audio.tick(ei);
    }
    this.renderer.render(this.scene, this.camera);
  }

  updateMenu(dt) {
    this.menuT += dt;
    this.chars.forEach((c, i) => { c.setState(i ? 'idle' : 'look'); });
    const a = this.menuT * 0.12;
    this.camPosOverride = new THREE.Vector3(Math.sin(a) * 6, 2.4 + Math.sin(a * 0.7) * 0.4, 48 + Math.cos(a) * 6);
    this.camLookOverride = new THREE.Vector3(0, 1.4, 48);
  }

  updateIntro(dt) {
    const T = this.introT += dt, f = this.introFlags, [A, B] = this.chars;
    let cp, cl;
    if (T < 6.5) {
      // Scene 1 — exploration
      this.ui.caption(T < 3.2 ? 'Deep beneath the jungle lies the forgotten temple of Suryagarh…' : 'Aariv and Lipika have finally found its sanctum.');
      A.d = -56 + T * 0.9; B.d = -55.4 + T * 0.85;
      A.setState(T > 3 ? 'look' : 'walk'); B.setState(T > 4 ? 'look' : 'walk');
      const u = T / 6.5;
      cp = new THREE.Vector3(2.8 - u * 1.4, 4.6 - u * 2.3, 66 - u * 6.5); cl = new THREE.Vector3(0, 1.5, 53 - u * 2.5);
      if (!f.amb) { f.amb = 1; this.audio.setBed('intro'); }
    } else if (T < 11) {
      // Scene 2 — collapse
      const u = (T - 6.5) / 4.5;
      this.ui.caption(u < 0.5 ? 'A deep rumble shakes the sanctum…' : 'The temple is collapsing!');
      if (!f.rumble) { f.rumble = 1; this.audio.play('rumble'); this.audio.setBed('stone'); }
      this.trauma = Math.max(this.trauma, 0.25 + u * 0.5);
      this.cracks.forEach((c, i) => { c.material.opacity = clamp((u - i * 0.12) * 3, 0, 1); if (c.material.opacity > 0 && !c.userData.s) { c.userData.s = 1; this.audio.play('crack'); } });
      if (Math.random() < dt * (3 + u * 10)) { const p = this.env.spawnDebris(-62, [0, 7], [2, 18], Math.random() < 0.4); }
      if (u > 0.35) {
        const k = clamp((u - 0.35) / 0.35, 0, 1);
        this.toppler.rotation.z = -Math.PI / 2 * k * k;
        if (k >= 1 && !f.pillar) { f.pillar = 1; this.audio.play('pillar'); this.burst(0, 0.5, -58, 0xa89070, 60, 6); this.trauma = 1; }
      }
      A.setState('look'); B.setState(u > 0.6 ? 'hit' : 'look');
      cp = new THREE.Vector3(-3.0, 1.8, 45.0); cl = new THREE.Vector3(0, 2.0 + u, 51);
    } else if (T < 14) {
      // Scene 3 — escape
      const u = (T - 11) / 3;
      this.ui.caption(u < 0.6 ? '“Lipika — RUN!”' : '');
      const sp = 2 + u * 9;
      A.d += sp * dt; B.d = A.d - PHYS.formationD;
      A.x = damp(A.x, -PHYS.formationX, 3, dt); B.x = damp(B.x, PHYS.formationX, 3, dt);
      A.setState('run'); B.setState('run'); A.animSpeed = 0.5 + u * 0.6;
      cp = new THREE.Vector3(-3.0 + u * 3.0, 1.9 + u * 1.6, -(A.d) + 7 * u + (1 - u) * (-(A.d) - 4)); cp.z = -A.d + 4 + u * 3.5;
      cl = new THREE.Vector3(0, 1.5, -(A.d + 6 * u));
      if (Math.random() < dt * 6) this.env.spawnDebris(A.d - 10, [4, 7], [0, 20]);
    } else { this.ui.caption(''); this.beginGameplay(); return; }
    this.camPosOverride = cp; this.camLookOverride = cl;
  }

  updateCharsVisual(dt) {
    const run = this.run;
    this.chars.forEach((c, i) => {
      const g = c.group;
      let st;
      if (this.state === 'play' && run.mode === 'rope' || (this.state === 'play' && run.mode === 'dead' && c.ropeState)) {
        g.position.set(c.rx, c.ry, c.rz); g.rotation.set(c.ropeTheta || 0, 0, 0);
        st = c.ropeState || 'ropeSwing';
      } else {
        g.position.set(c.x, c.y, -c.d); g.rotation.set(0, 0, 0);
        if (this.state === 'play') {
          const inDive = this.zoneAt(c.d)?.type === 'dive';
          if (run.mode === 'won') st = 'victory';
          else if (c.falling) st = 'fall';
          else if (inDive) st = 'dive';
          else if (c.hitT > 0) st = 'hit';
          else if (!c.ground) st = 'jump';
          else if (c.slideT > 0) st = 'slide';
          else if (c.landT > 0) st = 'land';
          else st = run.speed > 15.5 ? 'sprint' : 'run';
          // lean into lane changes
          g.rotation.z = clamp((laneX(c.lane) + (i ? 1 : -1) * PHYS.formationX - c.x) * -0.08, -0.25, 0.25);
          g.rotation.y = clamp((laneX(c.lane) - c.x) * 0.06, -0.2, 0.2);
        } else if (this.state === 'victory') st = 'victory';
      }
      if (st) c.setState(st);
      const ctx = { cadence: 6 + (run ? run.speed : 10) * 0.42, sprint: st === 'sprint', vy01: clamp((c.vy || 0) / V0, -1, 1), swing: c.ropeSwing || 0, speed01: clamp((run ? run.speed : 0) / 16, 0, 1), animSpeed: c.animSpeed || 1 };
      if (this.state === 'menu') { ctx.speed01 = 0; }
      c.animSpeed = undefined;
      c.update(dt, ctx);
      // face away from camera (run toward -Z)
      c.model.root.rotation.y = Math.PI;
      // swimming: body horizontal handled by pose; underwater bob
      c.blob.position.set(g.position.x, 0.02, g.position.z); c.blob.visible = !this.Q.shadows && g.position.y < 2 && g.position.y > -0.5;
      c.blob.scale.setScalar(1 - clamp(c.y / 3, 0, 0.6));
    });
  }

  updateFX(dt) {
    const pw = this.run && this.state === 'play' && this.run.power ? this.run.power.type : null;
    this.chars.forEach((c, i) => {
      const p = c.group.position;
      const sh = this.fx.shield[i]; sh.visible = pw === 'shield' && this.run.shieldUp; sh.position.set(p.x, p.y + 0.95, p.z); sh.scale.setScalar(1 + Math.sin(this.t * 6) * 0.03);
      const ph = this.fx.phase[i]; ph.visible = pw === 'phase'; ph.position.set(p.x, p.y + 0.9, p.z); ph.material.opacity = 0.15 + 0.12 * Math.sin(this.t * 14 + i);
      const jr = this.fx.jumpRing[i]; jr.visible = pw === 'jump'; jr.position.set(p.x, p.y + 0.06 + Math.abs(Math.sin(this.t * 4)) * 0.2, p.z);
    });
    // speed / dash trail
    if (pw === 'speed' || pw === 'dash') {
      this._trailAcc = (this._trailAcc || 0) + dt * 40;
      while (this._trailAcc > 1) {
        this._trailAcc--; const tr = this.fx.trail.find(x => x.life <= 0); if (!tr) break;
        const c = this.chars[Math.random() < 0.5 ? 0 : 1];
        tr.life = 0.5; tr.s.visible = true; tr.s.material.color.set(pw === 'speed' ? 0xffd040 : 0xc8f4ff);
        tr.s.position.set(c.x + (Math.random() - 0.5) * 0.4, c.y + 0.4 + Math.random() * 1.2, -c.d + 0.4);
      }
    }
    for (const tr of this.fx.trail) if (tr.life > 0) { tr.life -= dt; tr.s.material.opacity = tr.life * 1.6; tr.s.scale.setScalar(0.4 + tr.life); if (tr.life <= 0) tr.s.visible = false; }
    this.ui.timeSlow(pw === 'slow');
  }

  updateCamera(dt) {
    const cam = this.camera;
    let pos, look, fov = 62;
    if ((this.state === 'menu' || this.state === 'intro') && this.camPosOverride) {
      pos = this.camPosOverride; look = this.camLookOverride;
      this.camPos.copy(pos); this.camLook.copy(look);
    } else if (this.state === 'play' || this.state === 'over') {
      const [A, B] = this.chars, run = this.run;
      if (run.mode === 'rope' || (run.mode === 'dead' && this.ropeCtl.mode === 'fall')) {
        const h = A.group.position;
        pos = new THREE.Vector3(h.x + 5.5, h.y + 3.2, h.z + 8.5);
        look = new THREE.Vector3(h.x * 0.5, h.y + 0.6, h.z - 5);
        fov = 66;
      } else {
        const ax = (A.x + B.x) / 2, ay = (A.y + B.y) / 2;
        const slide = A.slideT > 0 ? -0.5 : 0;
        const inDiveZone = this.zoneAt(A.d)?.type === 'dive';
        if (inDiveZone && A.dived) {
          // Underwater camera: sit below arch lintels (y < 1.15) so all 3 lanes ahead are crystal clear
          pos = new THREE.Vector3(ax * 0.65, 0.85 + ay * 0.25, -A.d + 5.6);
          look = new THREE.Vector3(ax * 0.8, 0.65, -A.d - 14);
          fov = 66;
        } else {
          const dive = inDiveZone ? -0.65 : 0;
          pos = new THREE.Vector3(ax * 0.55, 3.35 + ay * 0.45 + slide + dive, -A.d + 7.4);
          look = new THREE.Vector3(ax * 0.75, 1.3 + ay * 0.35 + slide * 0.5, -A.d - 9);
          fov = 60 + clamp((run.speed - 11) * 0.8, 0, 12);
        }
        if (run.mode === 'ending') { const u = clamp((A.d - 2940) / 70, 0, 1); pos.y += u * 1.5; pos.z += u * 3; fov += u * 6; }
        if (run.mode === 'dead' && A.falling) { pos.y += 1.5; look.y -= 2; }
      }
      this.camPos.x = damp(this.camPos.x, pos.x, 6, dt); this.camPos.y = damp(this.camPos.y, pos.y, 5, dt); this.camPos.z = damp(this.camPos.z, pos.z, 12, dt);
      this.camLook.x = damp(this.camLook.x, look.x, 6, dt); this.camLook.y = damp(this.camLook.y, look.y, 5, dt); this.camLook.z = damp(this.camLook.z, look.z, 14, dt);
    } else if (this.state === 'victory') {
      const c = this.chars[0].group.position;
      pos = new THREE.Vector3(Math.sin(this.t * 0.2) * 4, 1.8, c.z - 5.5); look = new THREE.Vector3(0, 1.3, c.z);
      this.camPos.lerp(pos, 1 - Math.exp(-dt * 2)); this.camLook.lerp(look, 1 - Math.exp(-dt * 3));
    }
    cam.position.copy(this.camPos);
    this.trauma = Math.max(0, this.trauma - dt * 0.9);
    const s = this.trauma * this.trauma;
    if (s > 0) { cam.position.x += (Math.random() - 0.5) * s * 0.6; cam.position.y += (Math.random() - 0.5) * s * 0.5; }
    cam.lookAt(this.camLook);
    if (s > 0) cam.rotation.z += (Math.random() - 0.5) * s * 0.05;
    if (Math.abs(cam.fov - fov) > 0.05) { cam.fov = damp(cam.fov, fov, 3, dt); cam.updateProjectionMatrix(); }
  }

  updateHUD() {
    const run = this.run;
    const pw = run.power;
    this.ui.updateHUD({
      d: clamp(run.d, 0, TOTAL_DISTANCE), total: TOTAL_DISTANCE, health: run.health,
      power: pw ? { ...POWERS[pw.type], key: pw.type, frac: pw.t / pw.dur, t: pw.t } : null,
      rope: run.mode === 'rope' && this.ropeCtl.mode === 'hang' ? { phase: this.ropeCtl.timingPhase(), window: this.D.ropeWindow, ok: this.ropeCtl.timingOK(), hold: this.D.ropeHoldLimit ? 1 - this.ropeCtl.hold / this.D.ropeHoldLimit : null } : null,
    });
  }
  gameOver() {
    this.state = 'over'; this.audio.stopMusic();
    this.ui.showGameOver({ reason: this.run.failReason, d: Math.round(clamp(this.run.d, 0, TOTAL_DISTANCE)), env: ENVIRONMENTS[envIndexAt(Math.max(0, this.run.d))].name, diff: this.D.label });
  }

  adaptQuality(dt) {
    if (this.qualityAuto === false) return;
    const f = this.fps; f.acc += dt; f.n++;
    if (f.acc >= 2) {
      const fps = f.n / f.acc; f.acc = 0; f.n = 0;
      this.ui.fps(fps);
      if (this.state !== 'play') return;
      if (fps < 38) f.low++; else f.low = 0;
      if (f.low >= 2) {
        f.low = 0;
        const pr = this.renderer.getPixelRatio();
        if (this.renderer.shadowMap.enabled) { this.renderer.shadowMap.enabled = false; this.env.sun.castShadow = false; this.chars.forEach(c => c.blob.visible = true); this.Q.shadows = false; this.scene.traverse(o => { if (o.material && !Array.isArray(o.material)) o.material.needsUpdate = true; }); }
        else if (pr > 0.6) this.renderer.setPixelRatio(Math.max(0.6, pr - 0.15));
      }
    }
  }
}
function tick() { return new Promise(r => setTimeout(r, 0)); }
