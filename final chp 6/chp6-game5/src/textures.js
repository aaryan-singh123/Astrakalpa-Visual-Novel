// Procedural PBR-style textures (albedo + normal + optional emissive), generated
// once at load time on a canvas. Tileable, so no external image files needed.
import * as THREE from 'three';

function hash(x, y, s) {
  let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0;
  h = (h ^ (h >>> 13)) * 1274126177 | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function smooth(t) { return t * t * (3 - 2 * t); }
// periodic value noise
function vnoise(x, y, period, seed) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const x0 = ((xi % period) + period) % period, y0 = ((yi % period) + period) % period;
  const x1 = (x0 + 1) % period, y1 = (y0 + 1) % period;
  const a = hash(x0, y0, seed), b = hash(x1, y0, seed), c = hash(x0, y1, seed), d = hash(x1, y1, seed);
  const u = smooth(xf), v = smooth(yf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(u, v, base, oct, seed) {
  let s = 0, amp = 0.5, f = base;
  for (let i = 0; i < oct; i++) { s += amp * vnoise(u * f, v * f, f, seed + i * 17); f *= 2; amp *= 0.5; }
  return s;
}
// periodic cellular noise (returns distance to nearest & second nearest)
function cells(u, v, n, seed) {
  const x = u * n, y = v * n, xi = Math.floor(x), yi = Math.floor(y);
  let d1 = 9, d2 = 9;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const cx = xi + i, cy = yi + j;
    const px = ((cx % n) + n) % n, py = ((cy % n) + n) % n;
    const fx = cx + hash(px, py, seed), fy = cy + hash(py, px, seed + 3);
    const dd = Math.hypot(fx - x, fy - y);
    if (dd < d1) { d2 = d1; d1 = dd; } else if (dd < d2) d2 = dd;
  }
  return [d1, d2];
}

function build(size, fn, opts = {}) {
  const N = size;
  const H = new Float32Array(N * N);
  const col = new Uint8ClampedArray(N * N * 4);
  const em = opts.emissive ? new Uint8ClampedArray(N * N * 4) : null;
  const out = { h: 0, r: 0, g: 0, b: 0, er: 0, eg: 0, eb: 0 };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    out.er = out.eg = out.eb = 0;
    fn(x / N, y / N, out);
    const i = y * N + x;
    H[i] = out.h;
    col[i * 4] = out.r; col[i * 4 + 1] = out.g; col[i * 4 + 2] = out.b; col[i * 4 + 3] = 255;
    if (em) { em[i * 4] = out.er; em[i * 4 + 1] = out.eg; em[i * 4 + 2] = out.eb; em[i * 4 + 3] = 255; }
  }
  // normal map via Sobel
  const nrm = new Uint8ClampedArray(N * N * 4);
  const k = opts.bump ?? 3.0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const xl = (x - 1 + N) % N, xr = (x + 1) % N, yu = (y - 1 + N) % N, yd = (y + 1) % N;
    const dx = (H[y * N + xr] - H[y * N + xl]) * k;
    const dy = (H[yd * N + x] - H[yu * N + x]) * k;
    const l = Math.hypot(dx, dy, 1);
    const i = (y * N + x) * 4;
    nrm[i] = (-dx / l * 0.5 + 0.5) * 255; nrm[i + 1] = (dy / l * 0.5 + 0.5) * 255; nrm[i + 2] = (1 / l * 0.5 + 0.5) * 255; nrm[i + 3] = 255;
  }
  const mk = (data, srgb) => {
    const c = document.createElement('canvas'); c.width = c.height = N;
    c.getContext('2d').putImageData(new ImageData(data, N, N), 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.anisotropy = 4;
    return t;
  };
  return { map: mk(col, true), normalMap: mk(nrm, false), emissiveMap: em ? mk(em, true) : null };
}

const clamp = (v, a = 0, b = 255) => v < a ? a : v > b ? b : v;

// Carved masonry blocks with weathering & ornamental bands
export function stoneTexture(size, pal, seed = 1, opts = {}) {
  const rows = opts.rows ?? 4, cols = opts.cols ?? 2;
  return build(size, (u, v, o) => {
    const row = Math.floor(v * rows);
    const off = (row % 2) * 0.5;
    const bu = (u * cols + off) % 1, bv = (v * rows) % 1;
    const edge = Math.min(bu, 1 - bu, bv * cols / rows * 2, (1 - bv) * cols / rows * 2);
    const mortar = smooth(Math.min(1, edge * 22));
    const n = fbm(u, v, 4, 5, seed);
    const fine = fbm(u, v, 32, 2, seed + 9);
    const [c1, c2] = cells(u, v, 6, seed);
    const pit = smooth(Math.min(1, (c2 - c1) * 6)); // crack network
    let h = mortar * (0.55 + n * 0.35 + fine * 0.1) * (0.85 + 0.15 * pit);
    // carved ornamental band (lotus / chevron) on some rows
    if (opts.carve && row % rows === 1) {
      const cu = (u * 8) % 1, cv = bv;
      const lotus = Math.max(0, 1 - Math.hypot(cu - 0.5, (cv - 0.5) * 1.6) * 2.4);
      const petal = Math.abs(Math.sin(Math.atan2(cv - 0.5, cu - 0.5) * 4)) * lotus;
      const chevron = Math.abs(((cu * 2 + cv) % 1) - 0.5) < 0.08 ? 0.3 : 0;
      h += petal * 0.35 + chevron * 0.15 - 0.15;
    }
    o.h = h;
    const t = n * 0.8 + fine * 0.2;
    const shade = (0.55 + 0.45 * h) * (0.8 + 0.4 * t);
    const dirt = fbm(u, v, 2, 3, seed + 33);
    o.r = clamp((pal[0] * (1 - dirt * 0.35)) * shade);
    o.g = clamp((pal[1] * (1 - dirt * 0.4)) * shade);
    o.b = clamp((pal[2] * (1 - dirt * 0.45)) * shade);
    if (opts.cracksGlow) {
      const mask = smooth(Math.min(1, Math.max(0, (fbm(u, v, 3, 3, seed + 77) - 0.48) * 6)));
      const c = Math.pow(Math.max(0, 1 - (c2 - c1) * 30), 2) * mask;
      o.er = clamp(255 * c * 1.2); o.eg = clamp(80 * c); o.eb = clamp(12 * c);
      o.h -= c * 0.3;
    }
    if (opts.crystalVeins) {
      const mask = smooth(Math.min(1, Math.max(0, (fbm(u, v, 3, 3, seed + 91) - 0.5) * 7)));
      const c = Math.pow(Math.max(0, 1 - (c2 - c1) * 34), 2) * mask;
      o.er = clamp(150 * c); o.eg = clamp(60 * c); o.eb = clamp(255 * c);
    }
    if (opts.wet) { o.r *= 0.75; o.g *= 0.85; o.b *= 0.9; }
    if (opts.moss) {
      const mNoise = fbm(u, v, 3, 4, seed + 55);
      const crevice = 1.0 - mortar;
      const mFactor = smooth(Math.min(1, Math.max(0, (mNoise + crevice * 0.45 - 0.56) * 3.8)));
      o.r = clamp(o.r * (1 - mFactor) + 46 * shade * mFactor);
      o.g = clamp(o.g * (1 - mFactor) + 84 * shade * mFactor);
      o.b = clamp(o.b * (1 - mFactor) + 34 * shade * mFactor);
    }
  }, { bump: opts.bump ?? 3, emissive: !!(opts.cracksGlow || opts.crystalVeins) });
}

// Carved frieze panel (deities / elephants approximated by relief motifs)
export function friezeTexture(size, pal, seed = 7) {
  return build(size, (u, v, o) => {
    const n = fbm(u, v, 6, 4, seed);
    let h = 0.5 + n * 0.2;
    const band = v < 0.12 || v > 0.88 ? 1 : 0;
    if (band) h = 0.75 + 0.1 * Math.sin(u * 60);
    else {
      const cu = (u * 3) % 1, cv = (v - 0.12) / 0.76;
      // niche arch
      const ax = (cu - 0.5) * 2;
      const archTop = 0.25 + 0.15 * (1 - ax * ax);
      const inNiche = Math.abs(ax) < 0.72 && cv > archTop * 0.6 && cv < 0.97;
      if (inNiche) {
        h = 0.25;
        // seated figure silhouette: head, torso, crossed legs
        const fx = (cu - 0.5), fy = cv;
        const head = Math.hypot(fx, (fy - 0.38) * 1.1) < 0.07;
        const halo = Math.abs(Math.hypot(fx, (fy - 0.38) * 1.1) - 0.11) < 0.012;
        const torso = Math.abs(fx) < 0.09 - (fy - 0.46) * 0.05 && fy > 0.44 && fy < 0.7;
        const arms = Math.abs(Math.abs(fx) - 0.13) < 0.03 && fy > 0.5 && fy < 0.68;
        const legs = Math.abs(fx) < 0.22 - Math.abs(fy - 0.8) * 1.5 && fy > 0.7 && fy < 0.9;
        if (head || torso || arms || legs) h = 0.85 + n * 0.1;
        if (halo) h = 0.6;
      } else if (Math.abs(Math.abs(ax) - 0.8) < 0.06) h = 0.9; // pilaster
    }
    o.h = h;
    const s = 0.45 + 0.55 * h;
    o.r = clamp(pal[0] * s * (0.9 + n * 0.3)); o.g = clamp(pal[1] * s * (0.9 + n * 0.3)); o.b = clamp(pal[2] * s * (0.9 + n * 0.3));
  }, { bump: 5 });
}

export function woodTexture(size, seed = 3) {
  return build(size, (u, v, o) => {
    const plank = Math.floor(u * 4);
    const pu = (u * 4) % 1;
    const gap = smooth(Math.min(1, Math.min(pu, 1 - pu) * 30));
    const grain = Math.sin((v * 30 + fbm(u, v, 4, 4, seed + plank) * 6) * 3.14) * 0.5 + 0.5;
    const n = fbm(u, v, 8, 3, seed + plank * 5);
    o.h = gap * (0.6 + grain * 0.2 + n * 0.2);
    const s = gap * (0.55 + grain * 0.25 + n * 0.3);
    o.r = clamp(120 * s + 20); o.g = clamp(80 * s + 12); o.b = clamp(48 * s + 6);
  }, { bump: 2 });
}

export function ropeTexture(size) {
  return build(size, (u, v, o) => {
    const tw = Math.sin((u * 6 + v * 18) * Math.PI * 2) * 0.5 + 0.5;
    const n = fbm(u, v, 16, 2, 11);
    o.h = tw * 0.7 + n * 0.3;
    const s = 0.6 + tw * 0.3 + n * 0.2;
    o.r = clamp(150 * s); o.g = clamp(118 * s); o.b = clamp(72 * s);
  }, { bump: 4 });
}

export function fabricTexture(size, seed = 2) {
  return build(size, (u, v, o) => {
    const w = (Math.sin(u * size * 0.9) * Math.sin(v * size * 0.9)) * 0.5 + 0.5;
    const n = fbm(u, v, 8, 3, seed);
    o.h = w * 0.3 + n * 0.2;
    const s = 200 + w * 25 + n * 30;
    o.r = o.g = o.b = clamp(s);
  }, { bump: 1.2 });
}

export function skinTexture(size) {
  return build(size, (u, v, o) => {
    const n = fbm(u, v, 24, 3, 5);
    o.h = n * 0.3;
    const s = 228 + n * 27;
    o.r = clamp(s); o.g = clamp(s * 0.97); o.b = clamp(s * 0.95);
  }, { bump: 0.6 });
}

export function hairTexture(size) {
  return build(size, (u, v, o) => {
    const strand = fbm(u * 40, v * 0.5, 4, 3, 8);
    o.h = strand;
    const s = 150 + strand * 105;
    o.r = o.g = o.b = clamp(s);
  }, { bump: 2.5 });
}

// Radial glow sprite
export function glowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, inner); gr.addColorStop(0.35, inner.replace(/[\d.]+\)$/, '0.45)')); gr.addColorStop(1, outer);
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
// Light shaft gradient (vertical)
export function shaftTexture() {
  const c = document.createElement('canvas'); c.width = 32; c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, 'rgba(255,240,200,0.55)'); gr.addColorStop(1, 'rgba(255,240,200,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 32, 128);
  const gx = g.createLinearGradient(0, 0, 32, 0);
  gx.addColorStop(0, 'rgba(0,0,0,1)'); gx.addColorStop(0.5, 'rgba(0,0,0,0)'); gx.addColorStop(1, 'rgba(0,0,0,1)');
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = gx; g.fillRect(0, 0, 32, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
