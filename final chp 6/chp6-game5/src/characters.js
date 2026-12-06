// Characters: Aariv & Lipika.
//  1) If assets/models/aariv.glb / lipika.glb exist they are loaded with
//     GLTFLoader and animated with AnimationMixer (13 named clips; see README
//     and the Blender add-on which creates/renames/export these clips).
//  2) Otherwise a built-in jointed, smooth-skinned-looking human model is used,
//     animated procedurally with the same 13 states, so the game is always
//     playable. Colours come from CHARACTER_LOOKS in config.js.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { CHARACTER_LOOKS } from './config.js';

const STATES = ['idle', 'walk', 'run', 'sprint', 'jump', 'land', 'slide', 'dive', 'ropeGrab', 'ropeSwing', 'ropeTransfer', 'fall', 'hit', 'victory', 'look'];
const CLIP_ALIASES = {
  idle: ['idle', 'breath', 'stand'], walk: ['walk'], run: ['run', 'jog'], sprint: ['sprint', 'fastrun', 'fast_run', 'run_fast'],
  jump: ['jump'], land: ['land'], slide: ['slide'], dive: ['dive', 'swim'], ropeGrab: ['ropegrab', 'rope_grab', 'grab'],
  ropeSwing: ['ropeswing', 'rope_swing', 'hang', 'swing'], ropeTransfer: ['ropetransfer', 'rope_transfer', 'transfer', 'leap'],
  fall: ['fall'], hit: ['hit', 'collision', 'stumble', 'react'], victory: ['victory', 'celebrate', 'cheer', 'win'], look: ['look', 'idle'],
};

// ---------------------------------------------------------------- built-in model
function mat(color, tex, rough = 0.8, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, map: tex?.map || null, normalMap: tex?.normalMap || null, roughness: rough, metalness: 0, ...extra });
}
function limb(r0, r1, len, seg = 10) {
  // tapered limb with rounded ends, pivot at top, extends down -Y
  const pts = [];
  const n = 10;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    let r = r0 + (r1 - r0) * t;
    if (t < 0.12) r *= Math.sqrt(1 - Math.pow((0.12 - t) / 0.12, 2)) * 0.6 + 0.4;
    if (t > 0.88) r *= Math.sqrt(1 - Math.pow((t - 0.88) / 0.12, 2)) * 0.6 + 0.4;
    // slight muscle belly
    r *= 1 + 0.08 * Math.sin(t * Math.PI);
    pts.push(new THREE.Vector2(Math.max(0.005, r), -t * len));
  }
  pts[0].x = 0.005; pts[n].x = 0.005;
  const g = new THREE.LatheGeometry(pts.reverse(), seg);
  return g;
}
function sphere(rx, ry, rz, w = 16, h = 12) { const g = new THREE.SphereGeometry(1, w, h); g.scale(rx, ry, rz); return g; }

export class FallbackHuman {
  constructor(look, M, quality) {
    this.look = look; this.root = new THREE.Group(); this.J = {};
    const H = look.height, s = H / 1.75, fem = look.build === 'female';
    this.s = s;
    const skin = mat(look.skin, M.skin, 0.55, { roughness: 0.55 });
    const hair = mat(look.hair, M.hair, 0.5);
    const top = mat(look.top, M.fabric, 0.85), topD = mat(look.topDetail, M.fabric, 0.7);
    const bot = mat(look.bottom, M.fabric, 0.9), shoe = mat(look.shoes, null, 0.6);
    const acc = mat(look.accessory, M.fabric, 0.7);
    const eyeW = new THREE.MeshStandardMaterial({ color: 0xf4efe8, roughness: 0.3 });
    const iris = new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.2 });
    const lip = mat(new THREE.Color(look.skin).multiplyScalar(0.78).getHex(), null, 0.5);
    const J = this.J;
    const add = (parent, name, x, y, z) => { const o = new THREE.Group(); o.position.set(x * s, y * s, z * s); parent.add(o); J[name] = o; return o; };
    const mesh = (parent, geo, m, x = 0, y = 0, z = 0) => { const me = new THREE.Mesh(geo, m); me.position.set(x * s, y * s, z * s); me.scale.setScalar(s); me.castShadow = true; parent.add(me); return me; };

    const hips = add(this.root, 'hips', 0, 0.98, 0);
    // pelvis & trousers top
    mesh(hips, sphere(fem ? 0.17 : 0.16, 0.12, 0.11), bot, 0, -0.02, 0);
    const spine = add(hips, 'spine', 0, 0.08, 0);
    // torso (shirt / kurta)
    const torsoPts = fem
      ? [[0.15, -0.1], [0.14, 0.05], [0.12, 0.15], [0.15, 0.27], [0.16, 0.36], [0.13, 0.44], [0.07, 0.5]]
      : [[0.15, -0.1], [0.15, 0.05], [0.15, 0.18], [0.18, 0.3], [0.19, 0.38], [0.15, 0.46], [0.07, 0.51]];
    const torso = new THREE.LatheGeometry(torsoPts.map(p => new THREE.Vector2(p[0], p[1])), 14); torso.scale(1, 1, 0.68);
    mesh(spine, torso, top, 0, 0, 0);
    if (fem) {
      // kurta skirt flaring to mid-thigh + embroidered hem band
      const sk = new THREE.LatheGeometry([new THREE.Vector2(0.15, 0), new THREE.Vector2(0.2, -0.22), new THREE.Vector2(0.24, -0.4)], 16, 0, Math.PI * 2); sk.scale(1, 1, 0.75);
      const skm = mesh(hips, sk, top, 0, 0.0, 0); skm.material = top.clone(); skm.material.side = THREE.DoubleSide;
      mesh(hips, new THREE.TorusGeometry(0.24, 0.012, 4, 24).rotateX(Math.PI / 2).scale(1, 1, 0.75), topD, 0, -0.4, 0);
      mesh(spine, new THREE.TorusGeometry(0.075, 0.012, 4, 16).rotateX(Math.PI / 2), topD, 0, 0.49, 0);
    } else {
      // shirt placket, belt, collar
      mesh(spine, new THREE.BoxGeometry(0.03, 0.42, 0.01), topD, 0, 0.22, 0.105);
      mesh(hips, new THREE.TorusGeometry(0.155, 0.02, 4, 20).rotateX(Math.PI / 2).scale(1, 1, 0.7), shoe, 0, 0.05, 0);
      mesh(spine, new THREE.TorusGeometry(0.08, 0.018, 4, 16).rotateX(Math.PI / 2.4), topD, 0, 0.49, 0.01);
    }
    const chest = add(spine, 'chest', 0, 0.3, 0);
    const neck = add(chest, 'neck', 0, 0.2, 0);
    mesh(neck, limb(0.055, 0.06, 0.12), skin, 0, 0.1, 0);
    const head = add(neck, 'head', 0, 0.12, 0.01);
    // head & face
    mesh(head, sphere(0.092, 0.115, 0.105, 20, 16), skin, 0, 0.1, 0);
    mesh(head, sphere(0.07, 0.05, 0.07), skin, 0, 0.03, 0.025); // jaw
    mesh(head, new THREE.ConeGeometry(0.016, 0.045, 8).rotateX(Math.PI / 2.3), skin, 0, 0.08, 0.105); // nose
    for (const sx of [-1, 1]) {
      mesh(head, sphere(0.016, 0.011, 0.01), eyeW, sx * 0.035, 0.115, 0.088);
      mesh(head, sphere(0.008, 0.008, 0.005), iris, sx * 0.035, 0.115, 0.097);
      mesh(head, new THREE.BoxGeometry(0.035, 0.007, 0.01), hair, sx * 0.036, 0.137, 0.094).rotation.z = sx * -0.1;
      mesh(head, sphere(0.014, 0.026, 0.012), skin, sx * 0.093, 0.1, 0.0); // ears
    }
    mesh(head, sphere(0.022, 0.007, 0.008), lip, 0, 0.045, 0.092);
    // hair
    if (look.hairStyle === 'short') {
      const cap = sphere(0.1, 0.1, 0.112, 18, 12); mesh(head, cap, hair, 0, 0.135, -0.008);
      mesh(head, sphere(0.085, 0.04, 0.09), hair, 0, 0.21, 0.01); // volume on top
      mesh(head, sphere(0.06, 0.03, 0.04), hair, 0.02, 0.19, 0.075).rotation.z = 0.3; // fringe sweep
    } else {
      mesh(head, sphere(0.1, 0.105, 0.112, 18, 12), hair, 0, 0.13, -0.012);
      mesh(head, sphere(0.06, 0.05, 0.05), hair, 0, 0.12, -0.1); // bun base
      // braid chain
      let p = add(head, 'braid0', 0, 0.1, -0.11);
      for (let i = 0; i < 6; i++) {
        mesh(p, sphere(0.032 - i * 0.003, 0.04, 0.032 - i * 0.003), hair, 0, -0.035, 0);
        p = add(p, `braid${i + 1}`, 0, -0.06, 0);
      }
      mesh(p, sphere(0.018, 0.02, 0.018), topD, 0, 0, 0);
    }
    // arms
    for (const [sx, n] of [[-1, 'L'], [1, 'R']]) {
      const sh = add(chest, `shoulder${n}`, sx * (fem ? 0.165 : 0.19), 0.15, 0);
      mesh(sh, sphere(0.06, 0.055, 0.055), top, 0, 0, 0);
      const ua = add(sh, `upperArm${n}`, 0, 0, 0);
      mesh(ua, limb(0.052, 0.045, 0.29), top, 0, 0, 0);
      const fa = add(ua, `foreArm${n}`, 0, -0.29, 0);
      mesh(fa, limb(0.043, 0.032, 0.25), fem ? skin : top, 0, 0, 0);
      if (!fem) mesh(fa, limb(0.038, 0.031, 0.12), skin, 0, -0.13, 0); // rolled sleeves -> forearm skin
      else mesh(fa, new THREE.TorusGeometry(0.035, 0.008, 4, 12).rotateX(Math.PI / 2), M ? mat(0xd8a040, null, 0.3, { metalness: 0.9 }) : topD, 0, -0.22, 0); // bangle
      const hand = add(fa, `hand${n}`, 0, -0.25, 0);
      mesh(hand, sphere(0.035, 0.048, 0.018), skin, 0, -0.04, 0);
      for (let f = 0; f < 4; f++) {
        const fx = (f - 1.5) * 0.016;
        const fin = add(hand, `finger${n}${f}`, fx, -0.08, 0);
        mesh(fin, limb(0.009, 0.007, 0.06 - Math.abs(f - 1.5) * 0.008, 5), skin, 0, 0, 0);
      }
      const th = add(hand, `thumb${n}`, -sx * 0.03, -0.035, 0.012);
      th.rotation.z = sx * 0.6;
      mesh(th, limb(0.01, 0.008, 0.045, 5), skin, 0, 0, 0);
    }
    // legs
    for (const [sx, n] of [[-1, 'L'], [1, 'R']]) {
      const th = add(hips, `thigh${n}`, sx * 0.09, -0.04, 0);
      mesh(th, limb(fem ? 0.078 : 0.082, 0.058, 0.44), bot, 0, 0, 0);
      const sh = add(th, `shin${n}`, 0, -0.44, 0);
      mesh(sh, limb(0.056, 0.042, 0.42), bot, 0, 0, 0);
      mesh(sh, limb(0.05, 0.047, 0.14), shoe, 0, -0.3, 0); // boot shaft
      const ft = add(sh, `foot${n}`, 0, -0.42, 0);
      const boot = sphere(0.048, 0.04, 0.12); boot.translate(0, -0.02, 0.05);
      mesh(ft, boot, shoe, 0, 0, 0);
      mesh(ft, new THREE.BoxGeometry(0.095, 0.018, 0.24).translate(0, -0.055, 0.05), mat(0x1a120c, null, 0.9), 0, 0, 0); // sole
    }
    // accessories
    if (look.accessoryType === 'satchel') {
      mesh(chest, new THREE.TorusGeometry(0.2, 0.012, 4, 24).scale(0.9, 1.3, 0.7).rotateZ(0.6), acc, 0, -0.08, 0);
      const bag = mesh(hips, new THREE.BoxGeometry(0.22, 0.17, 0.07), acc, 0.17, 0.02, 0.05); bag.rotation.y = -0.4;
      mesh(hips, new THREE.BoxGeometry(0.23, 0.07, 0.08), mat(new THREE.Color(look.accessory).multiplyScalar(0.7).getHex(), null, 0.7), 0.17, 0.09, 0.05).rotation.y = -0.4;
    } else if (look.accessoryType === 'scarf') {
      mesh(chest, new THREE.TorusGeometry(0.11, 0.03, 6, 18).rotateX(Math.PI / 2.2), acc, 0, 0.15, 0.0);
      const tail = add(chest, 'scarfTail', 0.08, 0.12, -0.08);
      mesh(tail, new THREE.BoxGeometry(0.08, 0.36, 0.01).translate(0, -0.18, 0), mat(look.accessory, M.fabric, 0.7, { side: THREE.DoubleSide }));
    }
    this.root.traverse(o => { if (o.isMesh) { o.castShadow = quality.shadows; o.receiveShadow = false; } });
    this.pose = {}; this.state = 'idle'; this.t = 0;
  }
  setState(st) { this.state = st; }
  update(dt, ctx) {
    this.t += dt * (ctx.animSpeed || 1);
    const target = POSES[this.state] ? POSES[this.state](this.t, ctx) : POSES.idle(this.t, ctx);
    const k = 1 - Math.exp(-dt * (ctx.blend || 14));
    for (const name in target) {
      const j = this.J[name]; if (!j) continue;
      const v = target[name];
      j.rotation.x += (v[0] - j.rotation.x) * k; j.rotation.y += ((v[1] || 0) - j.rotation.y) * k; j.rotation.z += ((v[2] || 0) - j.rotation.z) * k;
    }
    // reset joints not present in target pose toward neutral
    for (const name in this.J) if (!(name in target) && !name.startsWith('finger') && !name.startsWith('thumb') && name !== 'scarfTail') {
      const j = this.J[name]; j.rotation.x *= 1 - k; j.rotation.y *= 1 - k; j.rotation.z *= 1 - k;
    }
    const hy = target._hipY ?? 0, hz = target._hipZ ?? 0;
    this.J.hips.position.y += (0.98 * this.s + hy - this.J.hips.position.y) * k;
    this.J.hips.position.z += (hz - this.J.hips.position.z) * k;
    // secondary motion: braid / scarf trailing
    for (let i = 0; i < 7; i++) { const b = this.J[`braid${i}`]; if (b) b.rotation.x = 0.25 + Math.sin(this.t * 9 - i * 0.6) * 0.08 * (ctx.speed01 ?? 0.5) + (ctx.speed01 ?? 0) * 0.35; }
    if (this.J.scarfTail) this.J.scarfTail.rotation.x = 0.5 + (ctx.speed01 ?? 0) * 0.9 + Math.sin(this.t * 14) * 0.15;
    // fingers curl
    const curl = target._grip ?? 0.4;
    for (const n of ['L', 'R']) for (let f = 0; f < 4; f++) { const fj = this.J[`finger${n}${f}`]; if (fj) fj.rotation.x = curl * 1.2; }
  }
}

// procedural poses — values are joint Euler angles (x forward pitch)
const sin = Math.sin, cos = Math.cos;
const POSES = {
  idle: (t) => ({ spine: [0.02 + sin(t * 1.6) * 0.015, 0, 0], neck: [0, sin(t * 0.5) * 0.15, 0], upperArmL: [0.05, 0, 0.1], upperArmR: [0.05, 0, -0.1], foreArmL: [-0.15, 0, 0], foreArmR: [-0.15, 0, 0], thighL: [0, 0, 0.03], thighR: [0, 0, -0.03], _hipY: sin(t * 1.6) * 0.005 }),
  look: (t) => ({ spine: [-0.08, sin(t * 0.8) * 0.3, 0], neck: [-0.35, sin(t * 0.7 + 1) * 0.5, 0], head: [-0.1, 0, 0], upperArmL: [0.1, 0, 0.15], upperArmR: [-0.6, 0, -0.35], foreArmR: [-1.4, 0, 0], foreArmL: [-0.2, 0, 0] }),
  walk: (t) => { const p = t * 6.5; return { spine: [0.04, sin(p) * 0.06, 0], neck: [0, -sin(p) * 0.06 + sin(t * 0.6) * 0.3, 0], upperArmL: [-sin(p) * 0.4, 0, 0.08], upperArmR: [sin(p) * 0.4, 0, -0.08], foreArmL: [-0.35, 0, 0], foreArmR: [-0.35, 0, 0], thighL: [sin(p) * 0.45, 0, 0], thighR: [-sin(p) * 0.45, 0, 0], shinL: [Math.max(0, -cos(p)) * 0.7 + 0.05, 0, 0], shinR: [Math.max(0, cos(p)) * 0.7 + 0.05, 0, 0], footL: [-0.1, 0, 0], footR: [-0.1, 0, 0], _hipY: -Math.abs(sin(p)) * 0.025 }; },
  run: (t, c) => { const p = t * (c.cadence || 10.5); const a = c.sprint ? 1.25 : 1; return {
    spine: [0.22 * a, sin(p) * 0.12, 0], chest: [0, -sin(p) * 0.1, 0], neck: [-0.18 * a, 0, 0],
    upperArmL: [-sin(p) * 0.95 * a, 0, 0.12], upperArmR: [sin(p) * 0.95 * a, 0, -0.12],
    foreArmL: [-1.35 - sin(p) * 0.25, 0, 0], foreArmR: [-1.35 + sin(p) * 0.25, 0, 0],
    thighL: [sin(p) * 0.95 * a - 0.15, 0, 0], thighR: [-sin(p) * 0.95 * a - 0.15, 0, 0],
    shinL: [Math.max(0, -cos(p)) * 1.6 * a + 0.25, 0, 0], shinR: [Math.max(0, cos(p)) * 1.6 * a + 0.25, 0, 0],
    footL: [-0.3 + sin(p) * 0.25, 0, 0], footR: [-0.3 - sin(p) * 0.25, 0, 0],
    _hipY: -0.03 + Math.abs(cos(p)) * 0.06 }; },
  jump: (t, c) => { const u = c.vy01 ?? 0; return { spine: [0.15 - u * 0.15, 0, 0], neck: [-0.15, 0, 0], upperArmL: [-2.4 * Math.max(0.3, u), 0, 0.3], upperArmR: [-2.4 * Math.max(0.3, u), 0, -0.3], foreArmL: [-0.5, 0, 0], foreArmR: [-0.5, 0, 0], thighL: [-1.1, 0, 0], thighR: [-0.2, 0, 0], shinL: [1.5, 0, 0], shinR: [0.6, 0, 0], footL: [0.3, 0, 0], footR: [0.2, 0, 0], _hipY: 0.05 }; },
  land: () => ({ spine: [0.55, 0, 0], neck: [-0.4, 0, 0], upperArmL: [-0.6, 0, 0.5], upperArmR: [-0.6, 0, -0.5], foreArmL: [-0.8, 0, 0], foreArmR: [-0.8, 0, 0], thighL: [-1.0, 0, 0.05], thighR: [-1.0, 0, -0.05], shinL: [1.5, 0, 0], shinR: [1.5, 0, 0], footL: [-0.4, 0, 0], footR: [-0.4, 0, 0], _hipY: -0.28 }),
  slide: () => ({ spine: [-0.9, 0, 0], neck: [0.55, 0, 0], upperArmL: [-0.4, 0, 0.9], upperArmR: [-0.2, 0, -0.9], foreArmL: [-0.4, 0, 0], foreArmR: [-0.3, 0, 0], thighL: [-1.45, 0, 0.05], thighR: [-0.6, 0, -0.05], shinL: [0.25, 0, 0], shinR: [1.9, 0, 0], footL: [0.5, 0, 0], footR: [0.2, 0, 0], _hipY: -0.72 }),
  dive: (t) => { const p = t * 7; return { hips: [1.35, 0, 0], spine: [0.1, sin(p) * 0.15, 0], neck: [-0.9, 0, 0], upperArmL: [-2.9 + sin(p) * 0.6, 0, 0.3], upperArmR: [-2.9 - sin(p) * 0.6, 0, -0.3], foreArmL: [-0.2, 0, 0], foreArmR: [-0.2, 0, 0], thighL: [sin(p * 1.4) * 0.35, 0, 0], thighR: [-sin(p * 1.4) * 0.35, 0, 0], shinL: [0.3, 0, 0], shinR: [0.3, 0, 0], footL: [0.8, 0, 0], footR: [0.8, 0, 0], _hipY: -0.55 }; },
  ropeGrab: () => ({ spine: [-0.15, 0, 0], neck: [-0.2, 0, 0], upperArmL: [-3.0, 0, 0.12], upperArmR: [-3.0, 0, -0.12], foreArmL: [-0.35, 0, 0], foreArmR: [-0.35, 0, 0], thighL: [-0.9, 0, 0.1], thighR: [-0.5, 0, -0.1], shinL: [1.2, 0, 0], shinR: [0.9, 0, 0], _grip: 1.3 }),
  ropeSwing: (t, c) => { const w = c.swing ?? 0; return { spine: [-0.1 - w * 0.25, 0, 0], neck: [-0.15 + w * 0.1, 0, 0], upperArmL: [-3.05, 0, 0.1], upperArmR: [-3.05, 0, -0.1], foreArmL: [-0.15, 0, 0], foreArmR: [-0.15, 0, 0], thighL: [-0.5 - w * 0.6, 0, 0.12], thighR: [-0.4 - w * 0.6, 0, -0.12], shinL: [0.6 + w * 0.3, 0, 0], shinR: [0.5 + w * 0.3, 0, 0], footL: [0.3, 0, 0], footR: [0.3, 0, 0], _grip: 1.4 }; },
  ropeTransfer: () => ({ spine: [-0.25, 0, 0], neck: [-0.3, 0, 0], upperArmL: [-2.6, 0, 0.35], upperArmR: [-2.6, 0, -0.35], foreArmL: [-0.2, 0, 0], foreArmR: [-0.2, 0, 0], thighL: [-1.3, 0, 0], thighR: [-0.3, 0, 0], shinL: [1.4, 0, 0], shinR: [0.4, 0, 0], _grip: 0.2 }),
  fall: (t) => ({ spine: [-0.4, 0, sin(t * 5) * 0.2], neck: [-0.5, 0, 0], upperArmL: [-2.2 + sin(t * 9) * 0.6, 0, 0.9], upperArmR: [-2.2 - sin(t * 9) * 0.6, 0, -0.9], foreArmL: [-0.5, 0, 0], foreArmR: [-0.5, 0, 0], thighL: [-0.6 + sin(t * 8) * 0.5, 0, 0.2], thighR: [-0.6 - sin(t * 8) * 0.5, 0, -0.2], shinL: [0.9, 0, 0], shinR: [0.9, 0, 0] }),
  hit: (t, c) => ({ ...POSES.run(t, c), spine: [-0.35, 0.3, 0.15], neck: [0.3, -0.3, 0], upperArmL: [-1.5, 0, 0.9], upperArmR: [-0.8, 0, -1.1] }),
  victory: (t) => ({ spine: [-0.12, 0, 0], neck: [-0.3, 0, 0], upperArmL: [-2.9 + sin(t * 4) * 0.15, 0, 0.35], upperArmR: [-2.9 - sin(t * 4) * 0.15, 0, -0.35], foreArmL: [-0.3, 0, 0], foreArmR: [-0.3, 0, 0], thighL: [0, 0, 0.06], thighR: [0, 0, -0.06], _hipY: Math.max(0, sin(t * 4)) * 0.12 }),
};

// ---------------------------------------------------------------- GLB model
class GLBHuman {
  constructor(gltf, look) {
    this.root = new THREE.Group();
    const model = gltf.scene;
    // normalise height & put feet at origin
    const box = new THREE.Box3().setFromObject(model);
    const h = box.max.y - box.min.y || 1;
    const k = look.height / h; model.scale.multiplyScalar(k);
    const box2 = new THREE.Box3().setFromObject(model);
    model.position.y -= box2.min.y;
    model.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
    this.root.add(model);
    this.mixer = new THREE.AnimationMixer(model);
    this.actions = {};
    const clips = gltf.animations || [];
    const find = (aliases) => clips.find(c => aliases.some(a => c.name.toLowerCase().replace(/[^a-z_]/g, '').includes(a.replace(/[^a-z_]/g, ''))));
    for (const st of STATES) { const c = find(CLIP_ALIASES[st]); if (c) this.actions[st] = this.mixer.clipAction(c); }
    const fb = { sprint: 'run', walk: 'run', land: 'run', dive: 'slide', ropeGrab: 'ropeSwing', ropeTransfer: 'jump', fall: 'jump', hit: 'run', victory: 'idle', look: 'idle', ropeSwing: 'jump', jump: 'run', slide: 'run', run: 'idle' };
    for (const st of STATES) { let x = st, n = 0; while (!this.actions[x] && fb[x] && n++ < 5) x = fb[x]; this.alias = this.alias || {}; this.alias[st] = this.actions[x] ? x : null; }
    this.hasClips = clips.length > 0;
    this.current = null; this.state = null;
    this.clipCount = Object.keys(this.actions).length;
  }
  setState(st) {
    if (st === this.state) return; this.state = st;
    const a = this.actions[this.alias[st]]; if (!a) return;
    const once = ['jump', 'land', 'ropeGrab', 'ropeTransfer', 'hit'].includes(st) && this.actions[st];
    a.reset(); a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat); a.clampWhenFinished = !!once;
    a.timeScale = st === 'sprint' && !this.actions.sprint ? 1.35 : 1;
    a.play();
    if (this.current && this.current !== a) this.current.crossFadeTo(a, 0.15, false);
    this.current = a;
  }
  update(dt, ctx) { this.mixer.update(dt * (ctx.animSpeed || 1)); }
}

// ---------------------------------------------------------------- facade
export class Character {
  constructor(key, M, quality) {
    this.key = key; this.look = CHARACTER_LOOKS[key]; this.name = this.look.name;
    this.M = M; this.quality = quality;
    this.group = new THREE.Group();
    this.model = new FallbackHuman(this.look, M, quality);
    this.group.add(this.model.root);
    this.source = 'built-in';
    // blob shadow for low quality (no shadow maps)
    const blob = new THREE.Mesh(new THREE.CircleGeometry(0.35, 16), M.shadowBlob); blob.rotation.x = -Math.PI / 2; blob.position.y = 0.02;
    this.blob = blob; blob.visible = !quality.shadows;
    this.state = 'idle';
  }
  async tryLoadGLB(url) {
    try {
      const gltf = await new GLTFLoader().loadAsync(url);
      const glb = new GLBHuman(gltf, this.look);
      this.group.remove(this.model.root);
      this.model = glb; this.group.add(glb.root); this.source = `GLB (${glb.clipCount} clips)`;
      this.model.setState(this.state);
      return true;
    } catch (e) { return false; }
  }
  setState(st) { if (st !== this.state) { this.state = st; this.model.setState(st); } }
  update(dt, ctx) { this.model.update(dt, ctx); }
}
