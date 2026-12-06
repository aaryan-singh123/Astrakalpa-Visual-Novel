// Level generation + mathematical completability validation.
//  * Obstacles come from per-environment pattern atoms with controlled variation.
//  * Every placed pattern is checked by a reachability search over a 0.5 m grid
//    using the real jump/slide/lane-switch kinematics at the local run speed.
//  * Patterns that cannot be completed are rejected and replaced.
import { TOTAL_DISTANCE, CELL, PHYS, DIFFICULTY, ENVIRONMENTS, envIndexAt, POWERS } from './config.js';
import { DEFS, FREE, GAP, LOW, HIGH, BLOCK } from './obstacles.js';

function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const even = d => Math.ceil(d / 2) * 2;

function combine(a, b) {
  if (a === b) return a; if (a === FREE) return b; if (b === FREE) return a;
  if ((a === GAP && b === LOW) || (a === LOW && b === GAP)) return GAP;
  return BLOCK;
}

export const HOLE_MSG = {
  pit: 'fell into the collapsing depths', water: 'was swept away by the flood', lava: 'fell into the molten lava',
  abyss: 'fell into the bottomless abyss', void: 'was swallowed by the crystal void',
};

export class Level {
  constructor(diffKey = 'standard', seed = (Math.random() * 1e9) | 0) {
    this.diffKey = diffKey; this.D = DIFFICULTY[diffKey] || DIFFICULTY.standard; this.seed = seed;
    this.rng = mulberry(seed);
    this.N = Math.ceil((TOTAL_DISTANCE + 120) / CELL);
    this.cats = [new Uint8Array(this.N), new Uint8Array(this.N), new Uint8Array(this.N)];
    this.reach = [new Uint8Array(this.N), new Uint8Array(this.N), new Uint8Array(this.N)];
    this.tiles = [new Uint8Array(1700), new Uint8Array(1700), new Uint8Array(1700)];
    this.specs = []; this.zones = []; this.powers = []; this.rope = null;
    this.stats = { placed: 0, rejected: 0 };
    const v0 = Math.sqrt(2 * PHYS.gravity * PHYS.jumpHeight);
    this.airT = 2 * v0 / PHYS.gravity;
    const disc = Math.sqrt(v0 * v0 - 2 * PHYS.gravity * 0.9);
    this.lowT0 = (v0 - disc) / PHYS.gravity; this.lowT1 = (v0 + disc) / PHYS.gravity;
    this.generate();
  }

  // ----------------------------------------------------------- speed model
  baseSpeed(d) { const e = envIndexAt(Math.max(0, d)); return this.D.speed + this.D.speedRamp * e; }
  zoneAt(d) { for (const z of this.zones) if (d >= z.d0 && d < z.d1) return z; return null; }
  speedAt(d) { const z = this.zoneAt(d); return this.baseSpeed(d) * (z && z.mul ? z.mul : 1); }
  airDist(d) { return this.airT * this.speedAt(d); }

  // ----------------------------------------------------------- grid
  applyFP(fp) {
    for (const m of fp.marks) {
      const a = Math.max(0, Math.floor(m.d0 / CELL)), b = Math.min(this.N - 1, Math.ceil(m.d1 / CELL));
      const c = this.cats[m.lane];
      for (let i = a; i <= b; i++) c[i] = combine(c[i], m.cat);
    }
  }
  snapshot(a, b) { return this.cats.map(c => c.slice(a, b)); }
  restore(a, snap) { this.cats.forEach((c, l) => c.set(snap[l], a)); }

  // reachability search (forward DAG) from cell `from` to `to`
  computeReach(from, to) {
    const R = this.reach, C = this.cats, N = this.N;
    const JMAX = 40;
    for (let l = 0; l < 3; l++) R[l].fill(0, from + 1, Math.min(N, to + JMAX + 2));
    const start = Math.max(0, from - JMAX);
    for (let i = start; i <= to && i < N - 2; i++) {
      const d = i * CELL, v = this.speedAt(d);
      const J = Math.floor(this.airT * v / CELL);
      const k0 = Math.ceil(this.lowT0 * v / CELL), k1 = Math.floor(this.lowT1 * v / CELL);
      const S = Math.floor(PHYS.slideTime * v / CELL);
      const L = Math.ceil(PHYS.laneSwitchTime * v / CELL) + 1;
      for (let l = 0; l < 3; l++) {
        if (!R[l][i]) continue;
        const c = C[l];
        // run
        if (c[i + 1] === FREE) R[l][i + 1] = 1;
        // jump
        if (i + J + 1 < N) {
          let ok = c[i + J] === FREE && c[i + J + 1] === FREE;
          for (let k = 1; ok && k < J; k++) { const x = c[i + k]; if (x === HIGH || x === BLOCK || (x === LOW && (k < k0 || k > k1))) ok = false; }
          if (ok) R[l][i + J] = 1;
        }
        // slide
        if (i + S < N) {
          let ok = c[i + S] === FREE;
          for (let k = 1; ok && k < S; k++) { const x = c[i + k]; if (x !== FREE && x !== HIGH) ok = false; }
          if (ok) R[l][i + S] = 1;
        }
        // lane switch
        for (const t of [l - 1, l + 1]) {
          if (t < 0 || t > 2 || i + L >= N) continue;
          let ok = true;
          for (let k = 1; ok && k <= L; k++) { if (C[t][i + k] !== FREE) ok = false; if (k <= Math.ceil(L / 2) && c[i + k] !== FREE) ok = false; }
          if (ok) R[t][i + L] = 1;
        }
      }
    }
  }
  reachableAt(cell) { return [0, 1, 2].filter(l => this.reach[l][cell]); }
  anyReachIn(a, b) { for (let i = a; i <= b; i++) for (let l = 0; l < 3; l++) if (this.reach[l][i]) return true; return false; }

  // try to place a group of specs; returns true if completable
  tryPlace(specs) {
    const fps = specs.map(s => DEFS[s.key].fp(s));
    let lo = Infinity, hi = -Infinity;
    for (const fp of fps) for (const m of fp.marks) { lo = Math.min(lo, m.d0); hi = Math.max(hi, m.d1); }
    for (const s of specs) { lo = Math.min(lo, s.d); hi = Math.max(hi, s.d + (s.len || 2)); }
    const a = Math.max(0, Math.floor(lo / CELL) - 50), b = Math.min(this.N - 1, Math.ceil(hi / CELL) + 60);
    const snap = this.snapshot(a, b);
    fps.forEach(fp => this.applyFP(fp));
    let from = Math.max(1, Math.floor(lo / CELL) - 30);
    if (this.frontier < from && from - this.frontier < 400) from = this.frontier;
    const to = Math.min(this.N - 60, Math.ceil(hi / CELL) + 24);
    this.computeReach(from, to);
    if (!this.anyReachIn(to - 4, to)) {
      this.restore(a, snap); this.computeReach(from, to); this.stats.rejected++; return false;
    }
    specs.forEach((s, i) => { s.fp = fps[i]; this.specs.push(s); });
    this.frontier = Math.max(this.frontier, to - 30);
    this.stats.placed += specs.length;
    return true;
  }

  // ----------------------------------------------------------- generation
  generate() {
    const D = this.D, r = this.rng;
    this.reach[1][0] = 1; this.reach[1][1] = 1;
    this.computeReach(1, this.N - 70);
    this.frontier = 1;
    this.planEvents();
    // place fixed zone content first (zones affect speed model)
    for (const ev of this.events) this.placeEvent(ev);
    const lastObstacle = 2930;
    for (let e = 0; e < 6; e++) {
      const env = ENVIRONMENTS[e];
      let d = e === 0 ? 60 : env.start + 22;
      const endD = Math.min(env.end - 22, lastObstacle);
      let lastKey = '', prevKey = '';
      while (d < endD) {
        const blocking = this.events.find(ev => ev.d1 > d - 6 && ev.d0 < d + 40);
        if (blocking) { d = blocking.d1 + Math.max(D.minSpacing, D.reaction * this.speedAt(blocking.d1)); continue; }
        const nAtoms = this.pickComplexity();
        let placed = false;
        for (let attempt = 0; attempt < 8 && !placed; attempt++) {
          const pat = this.buildPattern(e, d, nAtoms - (attempt > 4 ? 1 : 0) || 1, [lastKey, prevKey]);
          if (!pat || pat.end > endD + 4) continue;
          if (this.events.some(ev => ev.d0 < pat.end + 8 && ev.d1 > d)) continue;
          if (this.tryPlace(pat.specs)) { placed = true; prevKey = lastKey; lastKey = pat.specs[0].key; d = pat.end; }
        }
        const v = this.speedAt(d);
        d += Math.max(D.minSpacing, D.reaction * v + 6) + r() * 10 + (placed ? 0 : 6);
      }
    }
    this.specs.sort((a, b) => a.d - b.d);
    this.computeReach(1, this.N - 70);
    this.verified = this.verify();
    this.buildTiles();
    this.placePowers();
  }

  pickComplexity() {
    const x = this.rng(), c = this.D.complexity;
    if (c === 1) return x < 0.85 ? 1 : 2;
    if (c === 2) return x < 0.45 ? 1 : x < 0.9 ? 2 : 3;
    return x < 0.25 ? 1 : x < 0.75 ? 2 : 3;
  }

  // fixed set-pieces: dive zones, currents, tunnels, wind zones, rope chamber
  planEvents() {
    const D = this.D, ev = [];
    const v = d => this.baseSpeed(d);
    const diveLen = d => even(v(d) * 3.4);
    ev.push({ type: 'dive', d0: 600, d1: 600 + diveLen(600) });
    ev.push({ type: 'current', d0: 690, d1: 736, dir: 1 });
    ev.push({ type: 'speed', key: 'rapidTunnel', d0: 776, d1: 816, mul: 1.18 });
    ev.push({ type: 'dive', d0: 850, d1: 850 + diveLen(850) });
    ev.push({ type: 'current', d0: 930, d1: 972, dir: -1 });
    ev.push({ type: 'rope', d0: 1590, d1: 1590 + 10 + D.ropeRows * 7 + 10 });
    ev.push({ type: 'wind', d0: 2070, d1: 2124, dir: 1 });
    ev.push({ type: 'speed', key: 'windTunnel', d0: 2200, d1: 2246, mul: 1.15 });
    ev.push({ type: 'wind', d0: 2330, d1: 2384, dir: -1 });
    this.events = ev;
  }
  placeEvent(evt) {
    const D = this.D, r = this.rng;
    if (evt.type === 'dive') {
      this.zones.push({ type: 'dive', d0: evt.d0, d1: evt.d1 });
      const s = { key: 'submerged', d: evt.d0, len: evt.d1 - evt.d0 }; s.fp = DEFS.submerged.fp(s); this.specs.push(s);
      // underwater arches every ~9 m (pillars add lane choice on medium/hard)
      for (let x = evt.d0 + 8; x < evt.d1 - 6; x += 9) {
        const pillars = D.complexity > 1 && r() < 0.5 ? [Math.floor(r() * 3)] : undefined;
        const a = { key: 'underArch', d: x, len: 1, pillars };
        if (!this.tryPlace([a])) this.tryPlace([{ key: 'underArch', d: x, len: 1 }]);
      }
    } else if (evt.type === 'current' || evt.type === 'wind') {
      this.zones.push({ type: evt.type, d0: evt.d0, d1: evt.d1, dir: evt.dir });
      const key = evt.type === 'current' ? 'current' : 'windZone';
      const s = { key, d: evt.d0, len: evt.d1 - evt.d0, dir: evt.dir }; s.fp = DEFS[key].fp(s); this.specs.push(s);
      // only lane-invariant hazards inside push zones (fair under lane gusts)
      const inner = evt.type === 'current' ? ['waterfallSlide', 'floatingLog'] : ['rotPlatform', 'mechGate'];
      let x = evt.d0 + 14;
      for (const k of inner) {
        const sp = k === 'floatingLog' ? { key: 'floatingLog', d: x, lanes: [0, 1, 2], len: 1.1 } : { key: k, d: x, len: 2 };
        if (this.tryPlace([sp])) x += Math.max(16, this.D.reaction * this.speedAt(x) + 8);
      }
    } else if (evt.type === 'speed') {
      this.zones.push({ type: 'speed', d0: evt.d0, d1: evt.d1, mul: evt.mul });
      const s = { key: evt.key, d: evt.d0, len: evt.d1 - evt.d0 }; s.fp = DEFS[evt.key].fp(s); this.specs.push(s);
      const inner = evt.key === 'rapidTunnel' ? { key: 'waterfallSlide', d: evt.d0 + 20, len: 2 } : { key: 'mechGate', d: evt.d0 + 20, len: 2 };
      this.tryPlace([inner]);
    } else if (evt.type === 'rope') {
      this.buildRope(evt);
    }
  }

  buildRope(evt) {
    const D = this.D, r = this.rng;
    const pitStart = evt.d0 + 4;
    const rows = [];
    let prevValid = [0, 1, 2];
    for (let i = 0; i < D.ropeRows; i++) {
      const d = pitStart + 6 + i * 7;
      const ropes = [0, 1, 2].map(l => ({ lane: l, broken: false, moving: false, phase: r() * 6.28, amp: 0.08 + r() * 0.1 }));
      if (i > 0 && i < D.ropeRows - 1) {
        if (r() < D.brokenRopes) {
          // break ropes but keep a valid neighbour for every previously valid rope
          const nb = D.complexity >= 3 && r() < 0.35 ? 2 : 1;
          for (let tries = 0; tries < 10; tries++) {
            const cand = [0, 1, 2].sort(() => r() - 0.5).slice(0, nb);
            const valid = [0, 1, 2].filter(l => !cand.includes(l));
            if (prevValid.every(p => valid.some(v => Math.abs(v - p) <= 1))) { cand.forEach(l => ropes[l].broken = true); break; }
          }
        }
        if (r() < D.movingAnchors) { const cands = ropes.filter(x => !x.broken && x.lane !== 1); if (cands.length) { const m = cands[0]; m.moving = true; } }
        if (r() < 0.4) ropes.forEach(x => x.amp = 0.35 + r() * 0.15); // swinging rope row
      }
      prevValid = ropes.filter(x => !x.broken).map(x => x.lane);
      rows.push({ d, ropes });
    }
    const platD = rows[rows.length - 1].d + 8;
    this.rope = { d0: evt.d0, pitStart, rows, platD, d1: evt.d1, promptD: pitStart - 18 };
    const s = { key: 'ropeSection', d: pitStart, len: platD - pitStart };
    s.fp = { marks: [], holes: [0, 1, 2].map(l => ({ lane: l, x0: (l - 1) * 2.6 - 1.3, x1: (l - 1) * 2.6 + 1.3, d0: pitStart, d1: platD, kind: 'abyss' })), tileGaps: [0, 1, 2].map(l => ({ lane: l, d0: pitStart, d1: platD })), colliders: [] };
    this.specs.push(s);
  }

  // --------------------------------------------------------- pattern atoms
  gapLen(d) {
    const opts = this.D.gapLens.filter(g => g <= this.airDist(d) - 2.6);
    return opts.length ? opts[Math.floor(this.rng() * opts.length)] : 2;
  }
  lane() { return Math.floor(this.rng() * 3); }
  lanes2() { const a = Math.floor(this.rng() * 2); return [a, a + 1]; }

  atom(e, d, key) {
    const r = this.rng, D = this.D;
    const cyc = D.timedCycleMul;
    const L = this.lane();
    switch (key) {
      case 'floorGap': { d = even(d); const len = this.gapLen(d); return { key, d, len, lanes: r() < 0.3 ? this.lanes2() : undefined }; }
      case 'multiGap': { d = even(d); const n = D.complexity >= 2 && r() < 0.5 ? 3 : 2; const gaps = []; let o = 0; const sp = even(this.airDist(d) + 2 + D.reaction * 2); for (let i = 0; i < n; i++) { const len = Math.min(4, this.gapLen(d)); gaps.push([o, len]); o += len + sp; } return { key, d, gaps, len: o - sp }; }
      case 'fallingStones': case 'fireRocks': return { key, d, lane: L, len: 2 };
      case 'fallenPillar': return { key, d, lanes: r() < 0.5 ? [0, 1, 2] : this.lanes2(), len: 1 };
      case 'lowArch': case 'swingStone': case 'waterfallSlide': case 'burningArch': case 'rotPlatform': return { key, d, len: 2 };
      case 'collapseBridge': case 'waterBridge': case 'heatedBridge': case 'movingBridge': {
        d = even(d); const len = even(10 + r() * 6); return { key, d, len, bridge: r() < 0.6 || D.complexity === 1 ? this.lanes2() : [L] };
      }
      case 'boulder': return { key, d, lane: L, len: 30 };
      case 'narrowCorridor': return { key, d, open: L, len: even(10 + r() * 6) };
      case 'crumbleWall': return { key, d, lanes: r() < 0.5 ? [L] : this.lanes2(), len: 1 };
      case 'waterWheel': case 'fireWheel': case 'stoneWheel': return { key, d, lane: L, len: 2.6 };
      case 'floatingLog': return { key, d, lanes: r() < 0.45 ? this.lanes2() : [L], len: 1.1 };
      case 'riverRock': return { key, d, lanes: r() < 0.35 ? this.lanes2() : [L], len: 1.6 };
      case 'brokenWood': return { key, d, lane: L, len: 1.8 };
      case 'waterPillar': case 'geyser': case 'fireJet': return { key, d, lane: L, len: 1, cycleMul: cyc, phase: r() * 3 };
      case 'multiJets': return { key, d, lanes: this.lanes2(), stagger: 6, len: 7, cycleMul: cyc, phase: r() * 3 };
      case 'lavaGap': { d = even(d); return { key, d, len: this.gapLen(d), lanes: r() < 0.3 ? this.lanes2() : undefined }; }
      case 'lavaWave': return { key, d, len: 1.4 };
      case 'narrowLava': { d = even(d); const a = L; const b = a === 0 ? 1 : a === 2 ? 1 : (r() < 0.5 ? 0 : 2); return { key, d, a, b, len1: 12, overlap: 6, len2: 10, len: 22 }; }
      case 'fallPlatform': { d = even(d); return { key, d, len: Math.min(4, this.gapLen(d)), lanes: r() < 0.4 ? this.lanes2() : undefined }; }
      case 'ropeCross': return { key, d, low: r() < 0.5, len: 0.5 };
      case 'mechGate': return { key, d, len: 1.2, open: r() < 0.5 ? L : undefined };
      case 'movingWall': return { key, d, a: Math.floor(r() * 2), len: 1.2 };
      case 'vanishFloor': { d = even(d); return { key, d, len: this.gapLen(d), lanes: r() < 0.5 ? this.lanes2() : undefined }; }
      case 'illusionWall': { const real = r() < 0.5 ? [L] : this.lanes2(); const fake = [0, 1, 2].filter(x => !real.includes(x)).slice(0, r() < 0.6 ? 1 : 2); return { key, d, real, fake, clue: this.clue(), len: 1 }; }
      case 'crystalBarrier': return { key, d, open: L, len: 0.6 };
      case 'falsePath': { d = even(d); const real = L; return { key, d, fake: [0, 1, 2].filter(x => x !== real), len: 12, clue: this.clue() }; }
      case 'energyBeam': return { key, d, low: r() < 0.5, len: 0.5 };
      case 'invisBridge': { d = even(d); return { key, d, bridge: L, len: even(10 + r() * 4) }; }
      case 'illusionGates': {
        const gates = []; const sp = D.complexity === 3 ? 10 : 13;
        for (let i = 0; i < 3; i++) { const real = r() < 0.5 ? [this.lane()] : this.lanes2(); gates.push({ d: d + i * sp, real, fake: [0, 1, 2].filter(x => !real.includes(x)) }); }
        return { key, d, gates, clue: this.clue(), len: sp * 2 + 1 };
      }
    }
    return null;
  }
  clue() { return { easy: 1.6, medium: 1.1, hard: 0.8 }[this.diffKey] ?? 0.85; }

  buildPattern(e, d, n, avoid) {
    const pools = [
      ['floorGap', 'fallingStones', 'fallenPillar', 'lowArch', 'collapseBridge', 'swingStone', 'boulder', 'narrowCorridor', 'crumbleWall', 'multiGap'],
      ['waterfallSlide', 'waterWheel', 'waterPillar', 'waterBridge', 'geyser', 'floatingLog', 'riverRock', 'brokenWood', 'floatingLog', 'riverRock'],
      ['lavaGap', 'fireJet', 'burningArch', 'fireRocks', 'lavaWave', 'heatedBridge', 'fireWheel', 'narrowLava', 'multiJets'],
      ['fallPlatform', 'ropeCross', 'ropeCross', 'fallPlatform'],
      ['stoneWheel', 'movingBridge', 'rotPlatform', 'mechGate', 'movingWall'],
      ['vanishFloor', 'illusionWall', 'crystalBarrier', 'falsePath', 'energyBeam', 'invisBridge', 'illusionGates'],
    ];
    const pool = pools[e];
    const specs = []; let x = d;
    for (let i = 0; i < n; i++) {
      let key, tries = 0;
      do { key = pool[Math.floor(this.rng() * pool.length)]; tries++; } while (tries < 10 && (avoid.includes(key) && pool.length > 3 || specs.some(s => s.key === key)));
      const s = this.atom(e, x, key); if (!s) return null;
      specs.push(s);
      const v = this.speedAt(x);
      x = s.d + (s.len || 2) + Math.max(9, this.D.reaction * v * 0.6) + this.rng() * 4;
    }
    const last = specs[specs.length - 1];
    return { specs, end: last.d + (last.len || 2) };
  }

  // ----------------------------------------------------------- tiles/powers
  buildTiles() {
    for (const s of this.specs) for (const tg of s.fp.tileGaps) {
      for (let k = Math.floor(tg.d0 / 2); k < Math.ceil(tg.d1 / 2); k++) {
        if (k * 2 >= tg.d0 - 0.01 && k * 2 + 2 <= tg.d1 + 0.01) this.tiles[tg.lane][k] = 1;
      }
    }
  }
  tileMissing(lane, k) { return k >= 0 && k < 1700 && this.tiles[lane][k] === 1; }

  placePowers() {
    const D = this.D, r = this.rng;
    const cycleKeys = ['shield', 'speed', 'slow', 'jump', 'dash', 'shield', 'slow'];
    let ci = Math.floor(r() * 3);
    for (let d = 45; d < 2920; d += D.powerEvery * (0.8 + r() * 0.4)) {
      for (let tryD = d; tryD < d + 60; tryD += 2) {
        if (this.zones.some(z => tryD > z.d0 - 10 && tryD < z.d1 + 10)) continue;
        if (this.rope && tryD > this.rope.d0 - 30 && tryD < this.rope.d1 + 5) continue;
        const cell = Math.round(tryD / CELL);
        const lanes = [0, 1, 2].filter(l => {
          if (!this.reach[l][cell]) return false;
          for (let k = -8; k <= 8; k++) if (this.cats[l][cell + k] !== FREE) return false;
          return true;
        });
        if (!lanes.length) continue;
        const lane = lanes[Math.floor(r() * lanes.length)];
        const e = envIndexAt(tryD);
        const ahead = this.specs.filter(s => s.d > tryD && s.d < tryD + 160);
        const nearSpecial = this.zones.some(z => z.type === 'dive' && z.d0 > tryD && z.d0 < tryD + 160) || (this.rope && this.rope.d0 > tryD && this.rope.d0 < tryD + 180);
        let type;
        if (e === 5 && ahead.some(s => s.key === 'crystalBarrier' || s.key === 'energyBeam') && r() < 0.7) type = 'phase';
        else if (ahead.some(s => s.key === 'crumbleWall') && r() < 0.5) type = 'jump';
        else { type = cycleKeys[ci++ % cycleKeys.length]; }
        if (nearSpecial && (type === 'speed' || type === 'dash')) type = r() < 0.5 ? 'shield' : 'slow';
        this.powers.push({ d: tryD, lane, type, taken: false });
        break;
      }
    }
  }

  verify() {
    const end = Math.floor(2990 / CELL);
    const ropeA = Math.floor(this.rope.pitStart / CELL), ropeB = Math.ceil(this.rope.platD / CELL);
    for (let i = 10; i < end; i += 40) { if (i > ropeA - 5 && i < ropeB + 5) continue; if (!this.anyReachIn(i, i + 40)) return false; }
    return true;
  }
  // query helpers
  specsNear(d, back = 60, ahead = 40) {
    const out = [];
    for (const s of this.specs) { if (s.d > d + ahead) break; if (s.d + (s.len || 2) + 40 >= d - back) out.push(s); }
    return out;
  }
  resetDynamic() {
    for (const s of this.specs) if (DEFS[s.key] && s.key !== 'ropeSection') {
      s.fp = DEFS[s.key].fp(s);
    }
    for (const p of this.powers) p.taken = false;
  }
}

// Exhaustive self-test: generates many seeds per difficulty and reports
// whether every level is completable end-to-end (used by tools/validate.mjs).
export function selfTest(seeds = 20) {
  const out = {};
  for (const k of Object.keys(DIFFICULTY)) {
    let ok = 0, rej = 0, placed = 0;
    for (let s = 1; s <= seeds; s++) {
      const L = new Level(k, s * 7919);
      const end = Math.floor(2990 / CELL);
      // reach must exist up to the end (excluding the rope chamber which is its own mode)
      const ropeA = Math.floor(L.rope.pitStart / CELL), ropeB = Math.ceil(L.rope.platD / CELL);
      let good = true;
      for (let i = 10; i < end; i += 40) { if (i > ropeA - 5 && i < ropeB + 5) continue; if (!L.anyReachIn(i, i + 40)) { good = false; break; } }
      if (good) ok++; rej += L.stats.rejected; placed += L.stats.placed;
    }
    out[k] = { completable: `${ok}/${seeds}`, avgObstacles: Math.round(placed / seeds), avgRejected: Math.round(rej / seeds) };
  }
  return out;
}
