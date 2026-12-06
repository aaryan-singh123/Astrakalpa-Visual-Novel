// Obstacle definitions for all 54 types.
//  fp(spec)    -> pure data: validator marks, collision holes, colliders, tile gaps
//  build(spec) -> visual group + per-frame update (animations / dynamic colliders)
import * as THREE from 'three';
import * as G from './geometry.js';
import { LANE_W } from './config.js';

export const FREE = 0, GAP = 1, LOW = 2, HIGH = 3, BLOCK = 4;
export const laneX = l => (l - 1) * LANE_W;
const HALF = 1.17;            // half width of a lane-blocking collider
const ALL = [0, 1, 2];

// --------------------------------------------------------------- fp helpers
function fpNew() { return { marks: [], holes: [], tileGaps: [], colliders: [] }; }
function addGap(f, lanes, d0, len, kind) {
  for (const l of lanes) {
    f.holes.push({ lane: l, x0: laneX(l) - 1.3, x1: laneX(l) + 1.3, d0, d1: d0 + len, kind });
    f.tileGaps.push({ lane: l, d0, d1: d0 + len });
    f.marks.push({ lane: l, d0, d1: d0 + len, cat: GAP });
  }
}
function addSolid(f, lanes, d0, depth, y0, y1, cat, dmg, extra = {}) {
  for (const l of lanes) {
    f.colliders.push({ x0: laneX(l) - HALF, x1: laneX(l) + HALF, y0, y1, d0, d1: d0 + depth, dmg, ...extra });
    f.marks.push({ lane: l, d0: d0 - 0.35, d1: d0 + depth + 0.35, cat });
  }
}
const low = (f, lanes, d0, depth, dmg = 'minor', h = 0.85, ex) => addSolid(f, lanes, d0, depth, 0, h, LOW, dmg, ex);
const high = (f, lanes, d0, depth, dmg = 'major', y0 = 1.12, ex) => addSolid(f, lanes, d0, depth, y0, 7, HIGH, dmg, ex);
const block = (f, lanes, d0, depth, dmg = 'major', y1 = 7, ex) => addSolid(f, lanes, d0, depth, 0, y1, BLOCK, dmg, ex);
const others = lanes => ALL.filter(l => !lanes.includes(l));

// --------------------------------------------------------------- mesh helpers
function lintel(mat, w = 8.2, y = 1.2, h = 1.0, depth = 1.2) {
  const g = new THREE.Group();
  const beam = new THREE.Mesh(G.cached(`lintel${w}_${h}_${depth}`, () => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.lineTo(-w / 2, 0);
    const notch = new THREE.Path(); // decorative relief
    const e = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 });
    e.translate(0, 0, -depth / 2);
    const uv = e.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.15, uv.getY(i) * 0.3);
    return e;
  }), mat);
  beam.position.y = y; beam.castShadow = true; g.add(beam);
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(G.pillar(y + h + 0.4, 0.42, 12), mat); p.position.set(s * (w / 2 + 0.2), -0.2, 0); p.castShadow = true; g.add(p);
  }
  return g;
}
function slab(mat, w, len, th = 0.6) {
  const m = new THREE.Mesh(G.cached(`slab${w}_${len}_${th}`, () => {
    const g = new THREE.BoxGeometry(w, th, len, 2, 1, Math.max(1, Math.round(len / 2)));
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setY(i, p.getY(i) + (Math.sin(p.getX(i) * 3 + p.getZ(i) * 2) * 0.03));
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 2.5, uv.getY(i) * len / 2);
    g.computeVertexNormals(); g.translate(0, -th / 2, -len / 2); return g;
  }), mat);
  m.receiveShadow = true; m.castShadow = true; return m;
}
function wallSeg(mat, w, h, depth, broken = false) {
  const m = new THREE.Mesh(G.cached(`wseg${w}_${h}_${depth}_${broken}`, () => {
    const g = new THREE.BoxGeometry(w, h, depth, 4, 4, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      if (broken && y > h / 2 - 0.01) p.setY(i, y - Math.abs(Math.sin(x * 2.3)) * h * 0.25);
    }
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 3, uv.getY(i) * h / 3);
    g.computeVertexNormals(); g.translate(0, h / 2, -depth / 2); return g;
  }), mat);
  m.castShadow = true; m.receiveShadow = true; return m;
}
function rubble(mat, x, d, n = 5, spread = 1.0, seed = 1) {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const r = G.cached(`rub${i % 3}_${seed % 4}`, () => G.rock(0.35 + (i % 3) * 0.12, 0, seed * 3 + i));
    const m = new THREE.Mesh(r, mat);
    m.position.set(x + (Math.sin(i * 7.1 + seed) * spread), 0.2, -(d + Math.cos(i * 3.3 + seed) * 0.6));
    m.rotation.set(i, i * 2, 0); m.castShadow = true; g.add(m);
  }
  return g;
}
function flame(M, w = 1.2, h = 2.6) {
  const m = new THREE.Mesh(G.cached(`flame${w}_${h}`, () => new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0)), M.flame.clone());
  m.material.uniforms.uTime = M.time; // share clock
  const m2 = m.clone(); m2.rotation.y = Math.PI / 2; m2.material = m.material;
  const g = new THREE.Group(); g.add(m, m2); g.userData.mat = m.material; return g;
}
function foamWake(M, w = 2.6, len = 2.2) {
  const m = new THREE.Mesh(G.cached(`fwake${w}_${len}`, () => new THREE.PlaneGeometry(w, len)), M.waterFoam);
  m.rotation.x = -Math.PI / 2; m.position.y = 0.03; return m;
}
function glow(M, color, size = 2) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: M.glowTex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  s.scale.set(size, size, 1); return s;
}
function edgeRubble(M, mat, g, d0, d1, lanes, seed) {
  for (const l of lanes) {
    g.add(rubble(mat, laneX(l), 0.15, 2, 0.9, seed + l));
    g.add(rubble(mat, laneX(l), d1 - d0 - 0.15, 2, 0.9, seed + l + 5));
  }
}
function holeGlow(M, g, lanes, len, color) {
  for (const l of lanes) {
    const p = new THREE.Mesh(G.cached(`hg${len}`, () => new THREE.PlaneGeometry(2.4, len)), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
    p.rotation.x = -Math.PI / 2; p.position.set(laneX(l), -0.15, -len / 2); g.add(p);
  }
}
const envMat = (M, e) => M.byEnv[e];

// Timed cycle helper (affected by Time Slow via tScale)
function cycle(o, rt, period, onFrac) {
  o.clock = (o.clock || o.spec.phase || 0) + rt.dt * rt.tScale;
  const ph = (o.clock / period) % 1;
  return { ph, on: ph < onFrac, warn: ph > 1 - 0.28 };
}

// ============================================================= DEFINITIONS
export const DEFS = {
  // -------------------------------------------------------------- STONE
  floorGap: {
    fp: s => { const f = fpNew(); addGap(f, s.lanes || ALL, s.d, s.len, 'pit'); return f; },
    build: (s, M) => { const g = new THREE.Group(); edgeRubble(M, M.rubble, g, s.d, s.d + s.len, s.lanes || ALL, 3); return { g }; },
  },
  multiGap: {
    fp: s => { const f = fpNew(); for (const [o, len] of s.gaps) addGap(f, s.lanes || ALL, s.d + o, len, 'pit'); return f; },
    build: (s, M) => { const g = new THREE.Group(); for (const [o, len] of s.gaps) { const sub = new THREE.Group(); edgeRubble(M, M.rubble, sub, 0, len, s.lanes || ALL, o | 0); sub.position.z = -o; g.add(sub); } return { g }; },
  },
  fallingStones: { fp: s => fallFP(s), build: (s, M) => fallBuild(s, M, M.rubble, false) },
  fallenPillar: {
    fp: s => { const f = fpNew(); low(f, s.lanes, s.d, 1.0, 'minor', 0.86); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const x0 = laneX(Math.min(...s.lanes)) - 1.4, x1 = laneX(Math.max(...s.lanes)) + 1.4;
      const p = new THREE.Mesh(G.pillar(x1 - x0 + 0.6, 0.43, 14, true), M.stone.wall);
      p.rotation.z = Math.PI / 2; p.position.set(x1 + 0.3, 0.42, -0.5); p.castShadow = true; g.add(p);
      g.add(rubble(M, M.rubble, x0 - 0.2, 0.5, 3, 0.5, 4));
      return { g };
    },
  },
  lowArch: {
    fp: s => { const f = fpNew(); high(f, ALL, s.d, 1.2); return f; },
    build: (s, M) => { const g = lintel(M.stone.frieze, 8.4, 1.2, 1.3); g.position.z = -0.6; const w = new THREE.Group(); w.add(g); return { g: w }; },
  },
  collapseBridge: { fp: s => bridgeFP(s, 'pit'), build: (s, M) => bridgeBuild(s, M, M.stone.floor, 0x000000) },
  swingStone: {
    fp: s => { const f = fpNew(); high(f, ALL, s.d, 1.5, 'major', 1.12); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const piv = new THREE.Group(); piv.position.set(0, 10.5, -0.75);
      const stone = new THREE.Mesh(G.cached('swingBlock', () => { const b = G.rock(1, 1, 9, 1); b.scale(1.7, 0.75, 0.8); return b; }), M.stone.wall2);
      stone.position.y = -10.5 + 2.0; stone.castShadow = true;
      const chain = new THREE.Mesh(G.cached('chain', () => new THREE.CylinderGeometry(0.06, 0.06, 8.2, 5).translate(0, -4.1, 0)), M.metal);
      piv.add(stone, chain); g.add(piv);
      // fixed beam across at 1.12 so the gameplay answer is always "slide"
      const beam = lintel(M.stone.wall, 8.4, 1.15, 0.5, 0.6); beam.position.z = -0.75; g.add(beam);
      return { g, update: (o, rt) => { piv.rotation.z = Math.sin(rt.t * 1.6 * rt.tScaleSmooth + s.d) * 0.55; } };
    },
  },
  boulder: {
    fp: s => {
      const f = fpNew(); f.marks.push({ lane: s.lane, d0: s.d - 2, d1: s.d + s.len, cat: BLOCK });
      f.colliders.push({ x0: laneX(s.lane) - 1.25, x1: laneX(s.lane) + 1.25, y0: 0, y1: 2.4, d0: 0, d1: 0, dmg: 'major', dyn: true, name: 'boulder' }); return f;
    },
    build: (s, M) => {
      const g = new THREE.Group();
      const b = new THREE.Mesh(G.cached('boulder', () => G.rock(1.25, 2, 21, 1)), M.stone.wall2); b.castShadow = true; g.add(b);
      b.visible = false;
      return {
        g, update: (o, rt) => {
          const c = o.colliders[0];
          if (!o.started && rt.playerD > s.d - 12 - rt.speed * 1.2) { o.started = true; o.bd = s.d + s.len + 6; rt.sfx && rt.sfx('rumble'); }
          if (o.started) {
            o.bd -= 10 * rt.dt * rt.tScale;
            b.visible = true; b.position.set(laneX(s.lane), 1.25, -(o.bd - s.d)); b.rotation.x -= 10 * rt.dt * rt.tScale / 1.25;
            c.d0 = o.bd - 1.1; c.d1 = o.bd + 1.1; c.active = true;
            if (o.bd < rt.playerD - 30) { b.visible = false; c.active = false; }
          } else c.active = false;
        }
      };
    },
  },
  narrowCorridor: {
    fp: s => { const f = fpNew(); block(f, others([s.open]), s.d, s.len, 'major'); return f; },
    build: (s, M) => {
      const g = new THREE.Group();
      for (const l of others([s.open])) { const w = wallSeg(M.stone.wall, 2.5, 4.5, s.len, true); w.position.x = laneX(l); g.add(w); }
      return { g };
    },
  },
  crumbleWall: {
    fp: s => { const f = fpNew(); block(f, s.lanes, s.d, 1.0, 'major', 2.1); return f; },
    build: (s, M) => {
      const g = new THREE.Group();
      for (const l of s.lanes) { const w = wallSeg(M.stone.wall, 2.5, 2.1, 1.0, true); w.position.x = laneX(l); g.add(w); g.add(rubble(M, M.rubble, laneX(l), -0.6, 3, 1, l)); }
      return { g };
    },
  },

  // -------------------------------------------------------------- WATER
  waterfallSlide: {
    fp: s => { const f = fpNew(); high(f, ALL, s.d, 1.6, 'minor'); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const l = lintel(M.water.wall, 9.2, 1.2, 0.55, 0.75); l.position.z = -0.4; g.add(l);
      const wf = new THREE.Mesh(G.cached('curtainW', () => new THREE.PlaneGeometry(9.2, 9.5).translate(0, 4.75 + 1.7, 0)), M.waterfall); wf.position.z = -0.8; g.add(wf);
      const sp = foamWake(M, 9.2, 2.4); sp.position.z = -0.8; g.add(sp);
      return { g };
    },
  },
  submerged: {
    fp: s => fpNew(),
    build: (s, M) => {
      const g = new THREE.Group();
      const vol = new THREE.Mesh(G.cached(`wvol${s.len}`, () => new THREE.BoxGeometry(9.4, 2.4, s.len).translate(0, 1.2 - 0.3, -s.len / 2)), M.waterVolume); g.add(vol);
      const top = new THREE.Mesh(G.cached(`wtop${s.len}`, () => new THREE.PlaneGeometry(9.4, s.len, 14, 32)), M.waterSurface);
      top.rotation.x = -Math.PI / 2; top.position.set(0, 2.1, -s.len / 2); g.add(top);
      const ceil = slab(M.water.wall2, 9.4, s.len, 0.8); ceil.position.y = 4.6; g.add(ceil);
      const sign = glow(M, 0x40d0ff, 3); sign.position.set(0, 2.6, 2); g.add(sign);
      return { g };
    },
  },
  current: {
    fp: s => fpNew(),
    build: (s, M) => {
      const g = new THREE.Group();
      for (let i = 0; i < 6; i++) {
        const a = new THREE.Mesh(G.cached('arrow', () => new THREE.ConeGeometry(0.35, 1.1, 3).rotateZ(-Math.PI / 2).rotateX(-Math.PI / 2)), new THREE.MeshBasicMaterial({ color: 0x9ff0ff, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
        a.position.set(0, 0.08, -(i * s.len / 6)); a.userData.base = a.position.x; g.add(a);
      }
      return { g, update: (o, rt) => { g.children.forEach((a, i) => { a.position.x = ((rt.t * 4 * (o.dir || 1) + i * 1.7) % 8) - 4; a.rotation.y = (o.dir || 1) > 0 ? 0 : Math.PI; }); } };
    },
  },
  waterWheel: {
    fp: s => { const f = fpNew(); block(f, [s.lane], s.d, 2.6, 'major'); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const w = new THREE.Mesh(G.gear(2.6, 10, 1.6, 0.5), M.wood); w.rotation.y = Math.PI / 2;
      w.position.set(laneX(s.lane), 2.1, -1.3); w.castShadow = true; g.add(w);
      const sp = foamWake(M, 2.6, 3.2); sp.position.set(laneX(s.lane), 0.03, -1.3); g.add(sp);
      return { g, update: (o, rt) => { w.rotation.x += rt.dt * rt.tScale * 1.4; } };
    },
  },
  waterPillar: { fp: s => timedFP(s), build: (s, M) => timedBuild(s, M, 'water') },
  underArch: {
    fp: s => {
      const f = fpNew(); addSolid(f, ALL.filter(l => !(s.pillars || []).includes(l)), s.d, 1.0, 1.05, 7, FREE, 'major');
      if (s.pillars) block(f, s.pillars, s.d, 1.0, 'major'); return f;
    },
    build: (s, M) => {
      const g = new THREE.Group(); const l = lintel(M.water.wall, 9.2, 1.15, 2.2, 1.0); l.position.z = -0.5; g.add(l);
      for (const p of s.pillars || []) {
        const c = new THREE.Mesh(G.pillar(3.5, 0.7, 12), M.water.wall2); c.position.set(laneX(p), 0, -0.5); g.add(c);
        const mk = glow(M, 0x40e8ff, 1.8); mk.position.set(laneX(p), 0.7, 0.1); g.add(mk);
      }
      return { g };
    },
  },
  waterBridge: {
    fp: s => bridgeFP(s, 'water'),
    build: (s, M) => {
      const b = bridgeBuild(s, M, M.wood, 0x40b8d8);
      const rapid = foamWake(M, 9.0, s.len); rapid.position.z = -s.len / 2; b.g.add(rapid);
      return b;
    },
  },
  geyser: { fp: s => timedFP(s), build: (s, M) => timedBuild(s, M, 'geyser') },
  rapidTunnel: {
    fp: s => fpNew(),
    build: (s, M) => {
      const g = new THREE.Group();
      for (let i = 0; i <= s.len; i += 6) { const a = new THREE.Mesh(G.arch(9.2, 5.5, 0.55, 0.85, 0.95), M.water.wall2); a.position.z = -i; g.add(a); }
      return { g };
    },
  },
  floatingLog: {
    fp: s => { const f = fpNew(); low(f, s.lanes, s.d, 1.1, 'minor', 0.82); return f; },
    build: (s, M) => {
      const g = new THREE.Group();
      const logs = [];
      for (const l of s.lanes) {
        const lg = new THREE.Group();
        const trunk = new THREE.Mesh(G.cached('flog', () => {
          const c = new THREE.CylinderGeometry(0.38, 0.34, 2.45, 10);
          c.rotateZ(Math.PI / 2);
          const s1 = G.xf(new THREE.CylinderGeometry(0.11, 0.06, 0.55, 6), 0.55, 0.36, 0.1, 0.3, 0, -0.4);
          return G.merge([c, s1]);
        }), M.wood);
        trunk.castShadow = true; trunk.receiveShadow = true;
        lg.add(trunk);
        lg.position.set(laneX(l), 0.24, -0.55);
        lg.rotation.y = (l - 1) * 0.12;
        g.add(lg); logs.push(lg);
        const wk = foamWake(M, 2.7, 2.2); wk.position.set(laneX(l), 0.03, -0.55); g.add(wk);
      }
      return { g, update: (o, rt) => { logs.forEach((lg, i) => { lg.position.y = 0.24 + Math.sin(rt.t * 2.6 + i) * 0.05; lg.rotation.x = Math.sin(rt.t * 2.1 + i) * 0.07; }); } };
    },
  },
  riverRock: {
    fp: s => { const f = fpNew(); block(f, s.lanes, s.d, 1.6, 'major'); return f; },
    build: (s, M) => {
      const g = new THREE.Group();
      for (const l of s.lanes) {
        const r = new THREE.Mesh(G.cached(`rrock_${l}`, () => G.rock(1.05, 1, 130 + l * 7, 1.35)), M.water.wall2);
        r.position.set(laneX(l), 0.95, -0.8); r.rotation.y = l * 1.4; r.castShadow = true; r.receiveShadow = true;
        g.add(r);
        const wk = foamWake(M, 2.65, 2.8); wk.position.set(laneX(l), 0.03, -0.8); g.add(wk);
      }
      return { g };
    },
  },
  brokenWood: {
    fp: s => { const f = fpNew(); block(f, [s.lane], s.d, 1.8, 'major'); return f; },
    build: (s, M) => {
      const g = new THREE.Group();
      const struct = new THREE.Mesh(G.cached('brkWood', () => {
        const p1 = G.xf(new THREE.BoxGeometry(0.32, 2.8, 0.32), -0.85, 1.2, 0.1, 0.12, 0, -0.15);
        const p2 = G.xf(new THREE.BoxGeometry(0.3, 2.4, 0.3), 0.85, 1.0, -0.2, -0.1, 0, 0.18);
        const beam = G.xf(new THREE.BoxGeometry(2.5, 0.28, 0.34), 0, 1.85, 0, 0.08, 0.1, -0.18);
        const brace = G.xf(new THREE.BoxGeometry(1.9, 0.22, 0.24), -0.1, 0.85, 0.15, -0.12, 0.2, 0.55);
        return G.merge([p1, p2, beam, brace]);
      }), M.wood);
      struct.position.set(laneX(s.lane), -0.1, -0.9);
      struct.castShadow = true; struct.receiveShadow = true;
      g.add(struct);
      const wk = foamWake(M, 2.7, 3.0); wk.position.set(laneX(s.lane), 0.03, -0.9); g.add(wk);
      return { g };
    },
  },

  // -------------------------------------------------------------- FIRE
  lavaGap: {
    fp: s => { const f = fpNew(); addGap(f, s.lanes || ALL, s.d, s.len, 'lava'); return f; },
    build: (s, M) => {
      const g = new THREE.Group();
      const lanes = s.lanes || ALL;
      edgeRubble(M, M.fire.wall2, g, s.d, s.d + s.len, lanes, 7);
      // Bright glowing lava surface & raised 3D molten edge curbs so the pit is visible far ahead
      const rimMat = new THREE.MeshBasicMaterial({ color: 0xff8c24 });
      const pitMat = new THREE.MeshBasicMaterial({ color: 0xff5a08, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false });
      for (const l of lanes) {
        const lx = laneX(l);
        const pit = new THREE.Mesh(G.cached(`lgap${s.len}`, () => new THREE.PlaneGeometry(2.45, s.len)), pitMat);
        pit.rotation.x = -Math.PI / 2; pit.position.set(lx, 0.01, -s.len / 2); g.add(pit);
        for (const ez of [0.06, -s.len - 0.06]) {
          const rim = new THREE.Mesh(G.cached('lrim', () => new THREE.BoxGeometry(2.5, 0.16, 0.22)), rimMat);
          rim.position.set(lx, 0.08, ez); g.add(rim);
        }
        const gl = glow(M, 0xff7818, 3.2); gl.position.set(lx, 0.65, -s.len * 0.5); g.add(gl);
      }
      // Side flame markers at the takeoff edge for long-range vertical visibility
      const leftX = laneX(lanes[0]) - 1.25;
      const rightX = laneX(lanes[lanes.length - 1]) + 1.25;
      for (const fx of [leftX, rightX]) {
        const fl = flame(M, 0.75, 1.6); fl.position.set(fx, 0, 0.05); g.add(fl);
      }
      return { g };
    },
  },
  fireJet: { fp: s => timedFP(s), build: (s, M) => timedBuild(s, M, 'fire') },
  burningArch: {
    fp: s => { const f = fpNew(); high(f, ALL, s.d, 1.2, 'major'); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const l = lintel(M.fire.wall, 8.4, 1.2, 1.1); l.position.z = -0.6; g.add(l);
      for (let i = -1; i <= 1; i++) { const f = flame(M, 1.6, 1.8); f.position.set(i * 2.6, 2.3, -0.6); g.add(f); }
      return { g };
    },
  },
  fireRocks: { fp: s => fallFP(s), build: (s, M) => fallBuild(s, M, M.fire.wall2, true) },
  lavaWave: {
    fp: s => { const f = fpNew(); low(f, ALL, s.d, 1.4, 'major', 0.8); return f; },
    build: (s, M) => {
      const g = new THREE.Group();
      const w = new THREE.Mesh(G.cached('wave', () => { const c = new THREE.CylinderGeometry(0.75, 0.75, 9, 16, 1, false, 0, Math.PI); c.rotateZ(Math.PI / 2); return c; }), M.lava);
      w.position.set(0, -1, -0.7); g.add(w);
      const fl = glow(M, 0xff6010, 6); fl.position.set(0, 0.6, -0.7); g.add(fl);
      return {
        g, update: (o, rt) => {
          const near = Math.min(1, Math.max(0, (s.d + 40 - rt.playerD) / 20));
          w.position.y = -1 + near * 1.0 + Math.sin(rt.t * 3) * 0.05; w.scale.y = 1 + Math.sin(rt.t * 2.3) * 0.05;
        }
      };
    },
  },
  heatedBridge: { fp: s => bridgeFP(s, 'lava'), build: (s, M) => bridgeBuild(s, M, M.fire.floor, 0xff4010) },
  fireWheel: {
    fp: s => { const f = fpNew(); block(f, [s.lane], s.d, 1.0, 'major'); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const hub = new THREE.Group(); hub.position.set(laneX(s.lane), 2.2, -0.5);
      for (let i = 0; i < 4; i++) {
        const sp = new THREE.Mesh(G.cached('spoke', () => new THREE.CylinderGeometry(0.12, 0.12, 4.2, 6)), M.metal); sp.rotation.z = i * Math.PI / 4; hub.add(sp);
        const f = flame(M, 0.9, 1.3); f.position.set(Math.cos(i * Math.PI / 2) * 2, Math.sin(i * Math.PI / 2) * 2, 0); hub.add(f);
      }
      const post = new THREE.Mesh(G.pillar(2.4, 0.3, 8), M.fire.wall2); post.position.set(laneX(s.lane), -0.2, -0.5);
      g.add(hub, post);
      return { g, update: (o, rt) => { hub.rotation.z += rt.dt * rt.tScale * 2.2; } };
    },
  },
  narrowLava: {
    fp: s => {
      const f = fpNew();
      // path in lane a for len1, overlap with lane b, then path in lane b
      const { a, b, len1, overlap, len2 } = s;
      addGap(f, others([a]), s.d, len1 - overlap, 'lava');
      addGap(f, others([a, b]), s.d + len1 - overlap, overlap, 'lava');
      addGap(f, others([b]), s.d + len1, len2, 'lava');
      return f;
    },
    build: (s, M) => {
      const g = new THREE.Group();
      const { a, b, len1, overlap, len2 } = s;
      holeGlow(M, g, others([a]), len1 - overlap, 0xff5510);
      const gMid = new THREE.Group(); gMid.position.z = -(len1 - overlap);
      holeGlow(M, gMid, others([a, b]), overlap, 0xff5510);
      const gEnd = new THREE.Group(); gEnd.position.z = -len1;
      holeGlow(M, gEnd, others([b]), len2, 0xff5510);
      const gl = glow(M, 0xff6010, 8); gl.position.set(0, 0.5, -(s.len1));
      g.add(gMid, gEnd, gl); return { g };
    },
  },
  multiJets: { fp: s => timedFP(s), build: (s, M) => timedBuild(s, M, 'fire') },

  // -------------------------------------------------------------- ROPE (running parts)
  fallPlatform: {
    fp: s => { const f = fpNew(); addGap(f, s.lanes || ALL, s.d, s.len, 'abyss'); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const planks = [];
      const lanes = s.lanes || ALL;
      const rimMat = new THREE.MeshBasicMaterial({ color: 0xff9a38 });
      const gapMat = new THREE.MeshBasicMaterial({ color: 0xff6a18, transparent: true, opacity: 0.48, blending: THREE.AdditiveBlending, depthWrite: false });
      for (const l of lanes) {
        const lx = laneX(l);
        // Glowing chasm strip & raised takeoff/landing curbs so the gap is clearly visible
        const pit = new THREE.Mesh(G.cached(`fgap${s.len}`, () => new THREE.PlaneGeometry(2.45, s.len)), gapMat);
        pit.rotation.x = -Math.PI / 2; pit.position.set(lx, -0.02, -s.len / 2); g.add(pit);
        for (const ez of [0.06, -s.len - 0.06]) {
          const rim = new THREE.Mesh(G.cached('frim', () => new THREE.BoxGeometry(2.5, 0.16, 0.22)), rimMat);
          rim.position.set(lx, 0.08, ez); g.add(rim);
        }
        const gl = glow(M, 0xff9840, 2.6); gl.position.set(lx, 0.65, -s.len * 0.5); g.add(gl);
        for (let i = 0; i < s.len; i += 1) {
          const p = new THREE.Mesh(G.cached('plank2', () => new THREE.BoxGeometry(2.3, 0.15, 0.85)), M.ropeFrayed);
          p.position.set(lx, -0.04, -(i + 0.5)); p.userData.v = 0; p.userData.delay = Math.random() * 0.35; g.add(p); planks.push(p);
        }
      }
      // Vertical broken rope posts + warm lanterns at takeoff edge for long-range visibility
      const leftX = laneX(lanes[0]) - 1.25;
      const rightX = laneX(lanes[lanes.length - 1]) + 1.25;
      for (const px of [leftX, rightX]) {
        const post = new THREE.Mesh(G.cached('fpost', () => new THREE.CylinderGeometry(0.11, 0.13, 1.8, 6).translate(0, 0.9, 0)), M.ropeFrayed);
        post.position.set(px, 0, 0.05); g.add(post);
        const lan = glow(M, 0xffb860, 2.2); lan.position.set(px, 1.75, 0.05); g.add(lan);
      }
      return {
        g, update: (o, rt) => {
          if (rt.playerD > s.d - 28) {
            o.tf = (o.tf || 0) + rt.dt * rt.tScale;
            for (const p of planks) if (o.tf > p.userData.delay) { p.userData.v += 18 * rt.dt * rt.tScale; p.position.y -= p.userData.v * rt.dt * rt.tScale; p.rotation.x += rt.dt * 2; }
          }
          else for (const p of planks) p.rotation.z = Math.sin(rt.t * 20 + p.position.z) * 0.03;
        }
      };
    },
  },
  ropeCross: {
    fp: s => { const f = fpNew(); if (s.low) low(f, ALL, s.d, 0.4, 'minor', 0.7); else high(f, ALL, s.d, 0.4, 'minor', 1.12); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const y = s.low ? 0.6 : 1.35;
      const r = new THREE.Mesh(G.cached('xrope', () => new THREE.CylinderGeometry(0.07, 0.07, 9, 6).rotateZ(Math.PI / 2)), M.ropeMat); r.position.set(0, y, -0.2); g.add(r);
      if (!s.low) { const r2 = r.clone(); r2.position.y = y + 0.5; g.add(r2); const r3 = r.clone(); r3.position.y = y + 1.0; g.add(r3); }
      for (const sx of [-1, 1]) { const p = new THREE.Mesh(G.cached('xpost', () => new THREE.CylinderGeometry(0.14, 0.16, 3.2, 6).translate(0, 1.4, 0)), M.wood); p.position.set(sx * 4.3, -0.2, -0.2); g.add(p); }
      return { g, update: (o, rt) => { r.position.y = y + Math.sin(rt.t * 5) * 0.02; } };
    },
  },

  // -------------------------------------------------------------- WIND
  stoneWheel: {
    fp: s => { const f = fpNew(); block(f, [s.lane], s.d, 1.2, 'major'); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const w = new THREE.Mesh(G.gear(2.4, 12, 1.1, 0.4), M.wind.wall2); w.rotation.y = Math.PI / 2;
      w.position.set(laneX(s.lane), 2.4, -0.6); w.castShadow = true; g.add(w);
      return { g, update: (o, rt) => { w.rotation.x += rt.dt * rt.tScale * 1.8; } };
    },
  },
  windZone: {
    fp: s => fpNew(),
    build: (s, M) => {
      const g = new THREE.Group(); const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false });
      for (let i = 0; i < 14; i++) { const st = new THREE.Mesh(G.cached('streak', () => new THREE.PlaneGeometry(3.5, 0.05)), mat); st.position.set(0, 0.6 + (i % 5) * 0.8, -(i / 14) * s.len); st.userData.o = i * 0.7; g.add(st); }
      return { g, update: (o, rt) => { g.children.forEach(st => { st.position.x = ((rt.t * 14 * (o.dir || 1) + st.userData.o * 3) % 14) - 7; }); } };
    },
  },
  movingBridge: { fp: s => bridgeFP(s, 'pit'), build: (s, M) => bridgeBuild(s, M, M.wind.floor, 0x000000, true) },
  rotPlatform: {
    fp: s => { const f = fpNew(); low(f, ALL, s.d, 1.0, 'minor', 0.7); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const disc = new THREE.Group(); disc.position.set(0, 0.02, -0.5);
      const plate = new THREE.Mesh(G.cached('rplate', () => new THREE.CylinderGeometry(4.2, 4.2, 0.1, 32)), M.bronze); disc.add(plate);
      const ridge = new THREE.Mesh(G.cached('ridge', () => new THREE.TorusGeometry(3.3, 0.3, 6, 32, Math.PI * 2)), M.wind.wall2); ridge.rotation.x = Math.PI / 2; ridge.position.y = 0.3; ridge.scale.set(1, 1, 1.6); disc.add(ridge);
      const bar = new THREE.Mesh(G.cached('rbar', () => new THREE.BoxGeometry(8.4, 0.7, 0.9)), M.wind.wall); bar.position.y = 0.35; g.add(bar); bar.position.z = -0.5;
      g.add(disc);
      return { g, update: (o, rt) => { disc.rotation.y += rt.dt * rt.tScale * 0.9; } };
    },
  },
  mechGate: {
    fp: s => { const f = fpNew(); if (s.open !== undefined) block(f, others([s.open]), s.d, 1.2, 'major'); else high(f, ALL, s.d, 1.2, 'major'); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const frame = lintel(M.wind.wall, 8.4, 5.2, 1.0, 1.2); frame.position.z = -0.6; g.add(frame);
      const door = new THREE.Group(); door.position.z = -0.6; g.add(door);
      if (s.open !== undefined) {
        for (const l of others([s.open])) { const p = wallSeg(M.bronze, 2.5, 5.2, 0.5); p.position.set(laneX(l), 0, 0.25); door.add(p); }
      } else { const p = wallSeg(M.bronze, 8.2, 4.0, 0.5); p.position.set(0, 1.15, 0.25); door.add(p); }
      const gearL = new THREE.Mesh(G.gear(1.2, 10, 0.4), M.metal); gearL.position.set(-4.6, 6.2, -0.6); g.add(gearL);
      return { g, update: (o, rt) => { gearL.rotation.z += rt.dt * 1.5 * rt.tScale; door.position.y = Math.sin(rt.t * 2) * 0.02; } };
    },
  },
  windTunnel: {
    fp: s => fpNew(),
    build: (s, M) => {
      const g = new THREE.Group();
      for (let i = 0; i <= s.len; i += 5) { const a = new THREE.Mesh(G.cached('ring', () => new THREE.TorusGeometry(5.4, 0.35, 8, 28, Math.PI)), M.wind.wall2); a.position.set(0, -0.3, -i); g.add(a); }
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false });
      for (let i = 0; i < 18; i++) { const st = new THREE.Mesh(G.cached('streakZ', () => new THREE.PlaneGeometry(0.05, 4).rotateX(Math.PI / 2)), mat); st.position.set(Math.sin(i * 2.4) * 3.5, 1 + (i % 4), 0); st.userData.o = i * 3.7; g.add(st); }
      return { g, update: (o, rt) => { g.children.forEach(c => { if (c.userData.o !== undefined) c.position.z = -((rt.t * 30 + c.userData.o) % s.len); }); } };
    },
  },
  movingWall: {
    fp: s => {
      const f = fpNew(); block(f, [s.a, s.a + 1], s.d, 1.2, 'major');
      f.colliders = [{ x0: 0, x1: 0, y0: 0, y1: 7, d0: s.d, d1: s.d + 1.2, dmg: 'major', dyn: true, name: 'moving wall' }]; return f;
    },
    build: (s, M) => {
      const g = new THREE.Group(); const w = wallSeg(M.wind.wall, 2.5, 4.2, 1.2); g.add(w);
      const rail = new THREE.Mesh(G.cached('wrail', () => new THREE.BoxGeometry(5.6, 0.2, 0.3)), M.metal); rail.position.set((laneX(s.a) + laneX(s.a + 1)) / 2, 4.4, -0.6); g.add(rail);
      return {
        g, update: (o, rt) => {
          o.clock = (o.clock || 0) + rt.dt * rt.tScale;
          const k = (Math.sin(o.clock * 1.6) + 1) / 2; const x = laneX(s.a) + k * LANE_W;
          w.position.x = x; const c = o.colliders[0]; c.x0 = x - HALF; c.x1 = x + HALF; c.active = true;
        }
      };
    },
  },
  // -------------------------------------------------------------- CRYSTAL
  vanishFloor: {
    fp: s => { const f = fpNew(); addGap(f, s.lanes || ALL, s.d, s.len, 'void'); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const mat = M.crystal.floor.clone(); mat.transparent = true;
      mat.emissive = new THREE.Color(0x30d0ff); mat.emissiveIntensity = 1.4;
      const lanes = s.lanes || ALL;
      const rimMat = new THREE.MeshBasicMaterial({ color: 0x60f0ff });
      const pitMat = new THREE.MeshBasicMaterial({ color: 0x40b8ff, transparent: true, opacity: 0.52, blending: THREE.AdditiveBlending, depthWrite: false });
      const tiles = [];
      for (const l of lanes) {
        const lx = laneX(l);
        const pit = new THREE.Mesh(G.cached(`vgap${s.len}`, () => new THREE.PlaneGeometry(2.45, s.len)), pitMat);
        pit.rotation.x = -Math.PI / 2; pit.position.set(lx, 0.01, -s.len / 2); g.add(pit);
        for (const ez of [0.06, -s.len - 0.06]) {
          const rim = new THREE.Mesh(G.cached('vrim', () => new THREE.BoxGeometry(2.5, 0.16, 0.22)), rimMat);
          rim.position.set(lx, 0.08, ez); g.add(rim);
        }
        const gl = glow(M, 0x60f0ff, 2.8); gl.position.set(lx, 0.65, -s.len * 0.5); g.add(gl);
        for (let i = 0; i < s.len; i += 2) {
          const t = new THREE.Mesh(G.floorTile(), mat); t.position.set(lx, 0.01, -(i + 1)); g.add(t); tiles.push(t);
        }
      }
      const leftX = laneX(lanes[0]) - 1.25;
      const rightX = laneX(lanes[lanes.length - 1]) + 1.25;
      for (const cx of [leftX, rightX]) {
        const cr = new THREE.Mesh(G.crystalCluster(3, 0.9, 91), M.crystalGem[1]); cr.position.set(cx, 0, 0.05); g.add(cr);
        const cg = glow(M, 0x60f0ff, 2.4); cg.position.set(cx, 1.35, 0.05); g.add(cg);
      }
      return { g, update: (o, rt) => {
        const k = Math.min(1, Math.max(0, (s.d - rt.playerD - 12) / 16));
        mat.opacity = k * (0.7 + 0.3 * Math.sin(rt.t * 18));
        for (const t of tiles) t.visible = k > 0.02;
      } };
    },
  },
  illusionWall: { fp: s => illusionFP(s, [s]), build: (s, M) => illusionBuild(s, M, [s]) },
  crystalBarrier: {
    fp: s => { const f = fpNew(); block(f, others([s.open]), s.d, 0.6, 'major', 7, { magic: true }); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const mat = M.energy.clone(); mat.uniforms = { ...M.energy.uniforms, uTime: M.time, uCol: { value: new THREE.Color(0.75, 0.35, 1.0) }, uAlpha: { value: 1 } };
      for (const l of others([s.open])) { const p = new THREE.Mesh(G.cached('epanel', () => new THREE.PlaneGeometry(2.5, 4.2).translate(0, 2.1, 0)), mat); p.position.set(laneX(l), 0, -0.3); g.add(p); }
      for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(G.crystalCluster(3, 1.1, 40 + i), M.crystalGem[i % 2]); c.position.set(-3.9 + i * 2.6, 0, -0.3); g.add(c); }
      return { g };
    },
  },
  falsePath: {
    fp: s => { const f = fpNew(); addGap(f, s.fake, s.d, s.len, 'void'); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const mat = M.illusion.clone(); mat.uniforms = { ...M.illusion.uniforms, uTime: M.time, uBase: { value: new THREE.Color(0x3a2a5a) }, uClue: { value: s.clue } };
      for (const l of s.fake) { const p = new THREE.Mesh(G.cached(`fp${s.len}`, () => new THREE.PlaneGeometry(2.45, s.len)), mat); p.rotation.x = -Math.PI / 2; p.position.set(laneX(l), 0.01, -s.len / 2); g.add(p); }
      return { g };
    },
  },
  energyBeam: {
    fp: s => { const f = fpNew(); if (s.low) low(f, ALL, s.d, 0.5, 'major', 0.75, { magic: true }); else high(f, ALL, s.d, 0.5, 'major', 1.12, { magic: true }); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const y = s.low ? 0.45 : 1.7; const h = s.low ? 0.6 : 1.1;
      const mat = M.energy.clone(); mat.uniforms = { ...M.energy.uniforms, uTime: M.time, uCol: { value: new THREE.Color(s.low ? 0.3 : 0.8, s.low ? 0.9 : 0.4, 1.0) }, uAlpha: { value: 1 } };
      const beam = new THREE.Mesh(G.cached(`beam${h}`, () => new THREE.PlaneGeometry(8.4, h)), mat); beam.position.set(0, y, -0.25); g.add(beam);
      for (const sx of [-1, 1]) { const c = new THREE.Mesh(G.crystalCluster(4, 1.4, 60 + sx), M.crystalGem[s.low ? 1 : 0]); c.position.set(sx * 4.6, 0, -0.25); g.add(c); }
      return { g, update: (o, rt) => { mat.uniforms.uAlpha.value = 0.75 + 0.25 * Math.sin(rt.t * 9); } };
    },
  },
  invisBridge: {
    fp: s => { const f = fpNew(); addGap(f, others([s.bridge]), s.d, s.len, 'void'); return f; },
    build: (s, M) => {
      const g = new THREE.Group(); const mat = M.crystalGem[1].clone(); mat.opacity = 0;
      const b = new THREE.Mesh(G.cached(`ib${s.len}`, () => new THREE.BoxGeometry(2.4, 0.2, s.len).translate(0, -0.1, -s.len / 2)), mat); b.position.x = laneX(s.bridge); g.add(b);
      const sp = []; for (let i = 0; i < s.len; i += 1.5) { const gl = glow(M, 0x80ffff, 0.5); gl.position.set(laneX(s.bridge) + Math.sin(i * 3) * 0.7, 0.15, -i); g.add(gl); sp.push(gl); }
      return { g, update: (o, rt) => { const k = Math.min(1, Math.max(0, (s.d + 6 - rt.playerD) < 18 ? 1 - (s.d - rt.playerD - 4) / 14 : 0)); mat.opacity = Math.min(0.75, k); sp.forEach((x, i) => x.material.opacity = 0.6 + 0.4 * Math.sin(rt.t * 6 + i)); } };
    },
  },
  illusionGates: { fp: s => illusionFP(s, s.gates), build: (s, M) => illusionBuild(s, M, s.gates) },
};

// ----------------------------------------------------- shared archetype impls
function fallFP(s) {
  const f = fpNew(); low(f, [s.lane], s.d, 1.6, 'minor', 0.85);
  f.colliders[0].active = false; f.colliders[0].dyn = true; return f;
}
function fallBuild(s, M, mat, fiery) {
  const g = new THREE.Group();
  const stones = [0, 1, 2].map(i => { const m = new THREE.Mesh(G.cached(`fall${i}`, () => G.rock(0.55 + i * 0.1, 1, 30 + i, 0.8)), mat); m.castShadow = true; m.position.set(laneX(s.lane) + (i - 1) * 0.6, 12 + i * 1.5, -0.8 + (i - 1) * 0.3); g.add(m); return m; });
  const mark = new THREE.Mesh(G.cached('tele', () => new THREE.CircleGeometry(1.2, 20)), M.telegraph.clone()); mark.rotation.x = -Math.PI / 2; mark.position.set(laneX(s.lane), 0.03, -0.8); mark.material.opacity = 0; g.add(mark);
  let fl = null; if (fiery) { fl = glow(M, 0xff6010, 2.5); g.add(fl); }
  return {
    g, update: (o, rt) => {
      const trig = s.d - rt.playerD;
      if (!o.dropping && trig < rt.speed * 2.6) { o.dropping = true; o.vy = 0; rt.sfx && rt.sfx('crack'); }
      if (o.dropping && !o.landed) {
        mark.material.opacity = 0.25 + 0.25 * Math.sin(rt.t * 20);
        if (trig < rt.speed * 1.7) {
          o.vy += 26 * rt.dt;
          let allDown = true;
          stones.forEach((m, i) => { const fy = 0.45 + i * 0.25; m.position.y = Math.max(fy, m.position.y - o.vy * rt.dt); m.rotation.x += rt.dt * 3; if (m.position.y > fy) allDown = false; });
          if (fl) fl.position.copy(stones[1].position);
          if (allDown) { o.landed = true; o.colliders[0].active = true; mark.material.opacity = 0; rt.sfx && rt.sfx('stone'); rt.shake && rt.shake(0.25); rt.dust && rt.dust(laneX(s.lane), s.d + 0.8); }
        }
      }
    }
  };
}
function bridgeFP(s, kind) {
  const f = fpNew(); addGap(f, others(s.bridge), s.d, s.len, kind);
  for (const l of s.bridge) f.tileGaps.push({ lane: l, d0: s.d, d1: s.d + s.len });
  return f;
}
function bridgeBuild(s, M, mat, glowCol, rising) {
  const g = new THREE.Group(); const pieces = [];
  for (const l of s.bridge) for (let i = 0; i < s.len; i += 2) {
    const p = slab(mat, 2.3, 1.9, 0.45); p.position.set(laneX(l), rising ? -6 : 0, -i - 0.05); g.add(p); pieces.push(p);
    p.userData.vy = 0; p.userData.i = i;
  }
  if (glowCol) holeGlow(M, g, others(s.bridge), s.len, glowCol);
  return {
    g, update: (o, rt) => {
      for (const p of pieces) {
        const pd = s.d + p.userData.i;
        if (rising) { const k = Math.min(1, Math.max(0, (pd + 30 - rt.playerD) > 0 ? 1 - (pd - 6 - rt.playerD) / 24 : 1)); p.position.y = -6 * (1 - Math.min(1, k)); }
        if (rt.playerD > pd + 4) { p.userData.vy += 20 * rt.dt; p.position.y -= p.userData.vy * rt.dt; p.rotation.x += rt.dt; }
        else if (!rising) p.position.y = Math.sin(rt.t * 30 + pd) * (rt.playerD > pd - 10 ? 0.02 : 0);
      }
    }
  };
}
function timedFP(s) {
  const f = fpNew();
  const lanes = s.lanes || [s.lane];
  lanes.forEach((l, k) => block(f, [l], s.d + (s.stagger ? k * s.stagger : 0), 1.0, 'major', 7, { dyn: true, timed: true, lane: l, k }));
  return f;
}
function timedBuild(s, M, style) {
  const g = new THREE.Group(); const lanes = s.lanes || [s.lane]; const units = [];
  lanes.forEach((l, k) => {
    const u = new THREE.Group(); u.position.set(laneX(l), 0, -(0.5 + (s.stagger ? k * s.stagger : 0)));
    const nozzle = new THREE.Mesh(G.cached('nozzle', () => new THREE.CylinderGeometry(0.45, 0.6, 0.25, 10)), style === 'fire' ? M.metal : M.water.wall2);
    u.add(nozzle);
    let col;
    if (style === 'fire') { col = flame(M, 1.6, 3.6); }
    else { col = new THREE.Mesh(G.cached('wcol', () => new THREE.CylinderGeometry(0.85, 0.85, 7, 12, 1, true).translate(0, 3.5, 0)), M.waterfall); }
    u.add(col); u.userData.col = col;
    const warn = glow(M, style === 'fire' ? 0xff4000 : 0x80e0ff, 1.6); warn.position.y = 0.3; u.add(warn); u.userData.warn = warn;
    g.add(u); units.push(u);
  });
  const period = 2.4 * (s.cycleMul || 1), onFrac = 0.42;
  return {
    g, update: (o, rt) => {
      const c = cycle(o, rt, period, onFrac);
      units.forEach((u, k) => {
        const ph = (c.ph + k * 0.5) % 1; const on = ph < onFrac; const warn = ph > 1 - 0.3;
        const sc = on ? Math.min(1, Math.sin(ph / onFrac * Math.PI) * 3) : 0.02;
        u.userData.col.scale.set(1, Math.max(0.02, sc), 1); u.userData.col.visible = sc > 0.03;
        u.userData.warn.material.opacity = warn ? 0.5 + 0.5 * Math.sin(rt.t * 30) : on ? 1 : 0.15;
        const cl = o.colliders.find(x => x.k === k); if (cl) cl.active = on && sc > 0.4;
        if (on && !u.userData.wasOn && Math.abs(s.d - rt.playerD) < 40) rt.sfx && rt.sfx(style === 'fire' ? 'fire' : 'splash');
        u.userData.wasOn = on;
      });
    }
  };
}
function illusionFP(s, gates) {
  const f = fpNew();
  for (const gt of gates) { const real = gt.real || []; if (real.length) block(f, real, gt.d, 0.8, 'major'); }
  return f;
}
function illusionBuild(s, M, gates) {
  const g = new THREE.Group();
  const mat = M.illusion.clone(); mat.uniforms = { ...M.illusion.uniforms, uTime: M.time, uBase: { value: new THREE.Color(0x3a2c58) }, uClue: { value: s.clue ?? 1 } };
  for (const gt of gates) {
    const sub = new THREE.Group(); sub.position.z = -(gt.d - s.d);
    for (const l of gt.real || []) { const w = wallSeg(M.crystal.wall, 2.5, 4.6, 0.8); w.position.x = laneX(l); sub.add(w); }
    for (const l of gt.fake || []) { const w = new THREE.Mesh(G.cached('fakeW', () => new THREE.BoxGeometry(2.5, 4.6, 0.8).translate(0, 2.3, -0.4)), mat); w.position.x = laneX(l); sub.add(w); }
    const frame = lintel(M.crystal.wall2, 8.4, 4.6, 0.8, 0.9); frame.position.z = -0.4; sub.add(frame);
    g.add(sub);
  }
  return { g };
}

// --------------------------------------------------------------- live objects
export class ObstacleManager {
  constructor(scene, M, level) {
    this.scene = scene; this.M = M; this.level = level;
    this.live = new Map();
    this.root = new THREE.Group(); scene.add(this.root);
  }
  reset() { for (const o of this.live.values()) this.root.remove(o.g); this.live.clear(); for (const s of this.level.specs) { s._done = false; } }
  update(rt, drawDist) {
    const specs = this.level.specs;
    for (let i = 0; i < specs.length; i++) {
      const s = specs[i];
      const near = s.d < rt.playerD + drawDist && s.d + (s.len || 4) > rt.playerD - 30;
      if (near && !this.live.has(i) && !s._done) {
        const def = DEFS[s.key]; if (!def) continue;
        const b = def.build(s, this.M);
        b.g.position.z = -s.d; this.root.add(b.g);
        const o = { spec: s, g: b.g, upd: b.update, colliders: s.fp.colliders };
        this.live.set(i, o);
      } else if (!near && this.live.has(i)) {
        const o = this.live.get(i); this.root.remove(o.g); this.live.delete(i);
        if (s.d < rt.playerD) s._done = true;
      }
    }
    for (const o of this.live.values()) if (o.upd) o.upd(o, rt);
  }
}
