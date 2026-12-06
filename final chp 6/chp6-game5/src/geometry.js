// Procedural architectural geometry: carved pillars, pointed arches, mouldings,
// rocks, statues, gears, crystals. Everything is built once and shared.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fbm } from './textures.js';

export function merge(list) {
  const geos = list.map(g => {
    let x = g.index ? g.toNonIndexed() : g;
    if (!x.attributes.uv) x.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(x.attributes.position.count * 2), 2));
    for (const k of Object.keys(x.attributes)) if (!['position', 'normal', 'uv'].includes(k)) x.deleteAttribute(k);
    return x;
  });
  const m = mergeGeometries(geos, false);
  m.computeBoundingSphere();
  return m;
}
export function xf(g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, sy, sz) {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(s, sy ?? s, sz ?? s));
  return g.clone().applyMatrix4(m);
}
function scaleUV(g, su, sv) {
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  return g;
}

const cache = new Map();
export function cached(key, fn) { if (!cache.has(key)) cache.set(key, fn()); return cache.get(key); }

// Temple pillar: plinth, mouldings, fluted shaft, lotus capital, abacus
export function pillar(h = 8, r = 0.55, seg = 16, broken = false) {
  return cached(`pillar${h}_${r}_${seg}_${broken}`, () => {
    const parts = [];
    const base = new THREE.LatheGeometry([
      new THREE.Vector2(r * 1.55, 0), new THREE.Vector2(r * 1.55, 0.35), new THREE.Vector2(r * 1.4, 0.42),
      new THREE.Vector2(r * 1.4, 0.55), new THREE.Vector2(r * 1.2, 0.62), new THREE.Vector2(r * 1.25, 0.72),
      new THREE.Vector2(r * 1.05, 0.8), new THREE.Vector2(r, 0.85)], seg);
    parts.push(scaleUV(base, 2, 0.3));
    const shaftH = broken ? h * 0.45 : h - 2.0;
    const shaft = new THREE.CylinderGeometry(r * 0.92, r, shaftH, seg * 2, broken ? 6 : 10, true);
    const p = shaft.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const a = Math.atan2(z, x);
      const flute = 1 - 0.06 * Math.pow(Math.abs(Math.cos(a * 8)), 0.6);
      const band = Math.abs(((y / shaftH + 0.5) * 4) % 1 - 0.5) < 0.05 ? 1.05 : 1;
      let k = flute * band;
      if (broken && y > shaftH / 2 - 0.4) k *= 0.7 + 0.5 * fbm(a / 6.283 + 0.5, y, 3, 2, 7);
      p.setXYZ(i, x * k, y + (broken && y > shaftH / 2 - 0.1 ? (fbm(a / 6.283 + 0.5, 0.3, 4, 2, 3) - 0.5) * 0.8 : 0), z * k);
    }
    shaft.computeVertexNormals();
    parts.push(scaleUV(xf(shaft, 0, 0.85 + shaftH / 2, 0), 2, shaftH / 3));
    if (!broken) {
      const cap = new THREE.LatheGeometry([
        new THREE.Vector2(r * 0.92, 0), new THREE.Vector2(r * 1.05, 0.12), new THREE.Vector2(r * 0.95, 0.22),
        new THREE.Vector2(r * 1.3, 0.45), new THREE.Vector2(r * 1.55, 0.7), new THREE.Vector2(r * 1.5, 0.82),
        new THREE.Vector2(r * 1.2, 0.9), new THREE.Vector2(r * 1.7, 0.95), new THREE.Vector2(r * 1.7, 1.15)], seg);
      parts.push(scaleUV(xf(cap, 0, 0.85 + shaftH, 0), 2, 0.4));
      const abacus = new THREE.CylinderGeometry(r * 1.9, r * 1.9, 0.35, 4, 1);
      parts.push(xf(abacus, 0, 0.85 + shaftH + 1.3, 0, 0, Math.PI / 4));
    }
    return merge(parts);
  });
}

// Pointed (Indo-Islamic / temple) arch frame extruded
export function arch(width = 9, height = 7.5, thick = 0.8, depth = 1.2, opening = 0.82) {
  return cached(`arch${width}_${height}_${thick}_${depth}_${opening}`, () => {
    const w = width / 2, s = new THREE.Shape();
    s.moveTo(-w - thick, 0); s.lineTo(-w - thick, height + thick * 1.6); s.lineTo(w + thick, height + thick * 1.6);
    s.lineTo(w + thick, 0); s.lineTo(w, 0);
    const spring = height * 0.55;
    s.lineTo(w, spring);
    s.quadraticCurveTo(w, height * opening + spring * 0.35, 0, height);
    s.quadraticCurveTo(-w, height * opening + spring * 0.35, -w, spring);
    s.lineTo(-w, 0); s.lineTo(-w - thick, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 1, curveSegments: 10 });
    g.translate(0, 0, -depth / 2);
    scaleUV(g, 0.18, 0.18);
    return g;
  });
}

// Horizontal moulding (cornice) running along X with a classical profile
export function moulding(len = 24, scale = 1) {
  return cached(`mould${len}_${scale}`, () => {
    const s = new THREE.Shape();
    const P = [[0, 0], [0.35, 0], [0.35, 0.08], [0.25, 0.14], [0.45, 0.3], [0.45, 0.38], [0.6, 0.42], [0.6, 0.55], [0, 0.55]];
    s.moveTo(P[0][0] * scale, P[0][1] * scale); for (const p of P.slice(1)) s.lineTo(p[0] * scale, p[1] * scale);
    const g = new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false });
    g.rotateY(Math.PI / 2); g.translate(-len / 2, 0, 0);
    scaleUV(g, 0.3, 0.3);
    return g;
  });
}

export function rock(r = 1, detail = 1, seed = 1, squash = 1) {
  const g = new THREE.IcosahedronGeometry(r, detail);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const v = new THREE.Vector3(p.getX(i), p.getY(i), p.getZ(i));
    const n = fbm(v.x * 0.3 + 0.5, v.z * 0.3 + v.y * 0.2 + 0.5, 3, 3, seed);
    v.multiplyScalar(0.75 + n * 0.55); v.y *= squash;
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

// Seated deity / guardian statue with halo — lathe & sculpted primitives merged
export function statue() {
  return cached('statue', () => {
    const P = [];
    P.push(new THREE.CylinderGeometry(1.0, 1.15, 0.6, 12)); // plinth
    P.push(xf(new THREE.CylinderGeometry(0.95, 0.95, 0.15, 12), 0, 0.37, 0));
    // lotus seat
    const lotus = new THREE.LatheGeometry([new THREE.Vector2(0.2, 0), new THREE.Vector2(0.9, 0.1), new THREE.Vector2(0.95, 0.3), new THREE.Vector2(0.7, 0.4)], 16);
    P.push(xf(lotus, 0, 0.45, 0));
    // crossed legs
    P.push(xf(new THREE.CapsuleGeometry(0.2, 0.9, 4, 8), 0, 1.0, 0.25, 0, 0, Math.PI / 2));
    // torso
    const torso = new THREE.LatheGeometry([new THREE.Vector2(0.01, 0), new THREE.Vector2(0.42, 0.05), new THREE.Vector2(0.38, 0.45), new THREE.Vector2(0.48, 0.85), new THREE.Vector2(0.2, 1.05), new THREE.Vector2(0.12, 1.15)], 14);
    P.push(xf(torso, 0, 1.05, 0));
    P.push(xf(new THREE.SphereGeometry(0.26, 14, 10), 0, 2.42, 0.02, 0, 0, 0, 1, 1.15, 1)); // head
    P.push(xf(new THREE.ConeGeometry(0.16, 0.42, 10), 0, 2.8, 0)); // crown / ushnisha
    P.push(xf(new THREE.TorusGeometry(0.55, 0.06, 6, 24), 0, 2.45, -0.25)); // halo
    // arms in meditation
    for (const s of [-1, 1]) {
      P.push(xf(new THREE.CapsuleGeometry(0.1, 0.5, 4, 6), s * 0.5, 1.7, 0.05, 0.3, 0, s * 0.35));
      P.push(xf(new THREE.CapsuleGeometry(0.09, 0.45, 4, 6), s * 0.28, 1.35, 0.32, 1.3, s * 0.6, 0));
    }
    return merge(P);
  });
}

// Kalasha urn / finial
export function urn() {
  return cached('urn', () => merge([new THREE.LatheGeometry([
    new THREE.Vector2(0.3, 0), new THREE.Vector2(0.35, 0.1), new THREE.Vector2(0.2, 0.2), new THREE.Vector2(0.5, 0.55),
    new THREE.Vector2(0.45, 0.85), new THREE.Vector2(0.18, 1.0), new THREE.Vector2(0.25, 1.1), new THREE.Vector2(0.05, 1.45), new THREE.Vector2(0, 1.5)], 14)]));
}

export function gear(r = 3, teeth = 16, thick = 0.6, hole = 0.6) {
  return cached(`gear${r}_${teeth}_${thick}`, () => {
    const s = new THREE.Shape();
    const steps = teeth * 4;
    for (let i = 0; i <= steps; i++) {
      const a = i / steps * Math.PI * 2;
      const tooth = (i % 4 < 2) ? 1 : 0.85;
      const x = Math.cos(a) * r * tooth, y = Math.sin(a) * r * tooth;
      i ? s.lineTo(x, y) : s.moveTo(x, y);
    }
    const h = new THREE.Path(); h.absarc(0, 0, r * hole * 0.4, 0, Math.PI * 2, true); s.holes.push(h);
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * Math.PI * 2, rr = r * 0.6;
      const p = new THREE.Path(); p.absarc(Math.cos(a) * rr, Math.sin(a) * rr, r * 0.14, 0, Math.PI * 2, true); s.holes.push(p);
    }
    const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 1, curveSegments: 6 });
    g.translate(0, 0, -thick / 2); scaleUV(g, 0.25, 0.25);
    return g;
  });
}

export function crystalCluster(n = 5, size = 1, seed = 1) {
  return cached(`cc${n}_${size}_${seed}`, () => {
    const P = [];
    let s = seed;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < n; i++) {
      const h = size * (0.8 + rnd() * 1.6), r = size * (0.12 + rnd() * 0.12);
      const g = new THREE.CylinderGeometry(0, r, h * 0.3, 6, 1).translate(0, h * 0.85, 0);
      const body = new THREE.CylinderGeometry(r, r * 0.8, h * 0.7, 6, 1).translate(0, h * 0.35, 0);
      const c = merge([g, body]);
      P.push(xf(c, (rnd() - 0.5) * size * 0.6, 0, (rnd() - 0.5) * size * 0.6, (rnd() - 0.5) * 0.9, rnd() * 3, (rnd() - 0.5) * 0.9));
    }
    return merge(P);
  });
}

// Floor tile: bevelled slab spanning one lane (2.5 wide, 2 long)
export function floorTile() {
  return cached('tile', () => {
    const w = 1.22, s = new THREE.Shape();
    s.moveTo(-w, -0.6); s.lineTo(w, -0.6); s.lineTo(w, -0.06); s.lineTo(w - 0.06, 0); s.lineTo(-w + 0.06, 0); s.lineTo(-w, -0.06); s.lineTo(-w, -0.6);
    const g = new THREE.ExtrudeGeometry(s, { depth: 1.94, bevelEnabled: false });
    g.translate(0, 0, -0.97);
    // planar UVs from top (x,z)
    const p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 1.25) / 2.5, (p.getZ(i) + 1) / 2 + (p.getY(i) < -0.1 ? p.getY(i) : 0));
    return g;
  });
}

// Wall panel with recessed niches (relief via normal/frieze map + real depth)
export function wallPanel(len = 24, h = 10) {
  return cached(`wall${len}_${h}`, () => {
    const P = [];
    const back = new THREE.PlaneGeometry(len, h, 1, 1); scaleUV(back, len / 6, h / 6);
    P.push(xf(back, 0, h / 2, 0));
    // plinth step along the bottom
    const step = new THREE.BoxGeometry(len, 0.6, 0.8); scaleUV(step, len / 4, 0.2);
    P.push(xf(step, 0, 0.3, 0.4));
    return merge(P);
  });
}

export function friezePanel(len = 6, h = 3) {
  return cached(`frieze${len}_${h}`, () => {
    const g = new THREE.PlaneGeometry(len, h, 1, 1); return g;
  });
}

export function ribbedBeam(len = 9.8) {
  return cached(`beam${len}`, () => {
    const s = new THREE.Shape();
    s.moveTo(-0.35, 0); s.lineTo(0.35, 0); s.lineTo(0.45, 0.25); s.lineTo(0.3, 0.45); s.lineTo(0.45, 0.65); s.lineTo(-0.45, 0.65); s.lineTo(-0.3, 0.45); s.lineTo(-0.45, 0.25); s.lineTo(-0.35, 0);
    const g = new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false });
    g.rotateY(Math.PI / 2); g.translate(-len / 2, 0, 0); scaleUV(g, 0.4, 0.4);
    return g;
  });
}
