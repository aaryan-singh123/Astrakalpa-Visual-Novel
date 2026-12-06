// World builder: chunk templates for the six chambers, instanced floor tiles,
// under-floor hazards (pit / water / lava / void), lighting, fog transitions,
// ambient particles and falling debris.
import * as THREE from 'three';
import * as G from './geometry.js';
import { ENVIRONMENTS, envIndexAt, TOTAL_DISTANCE } from './config.js';

export const CH = 24; // chunk length (m)
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }

export class Environment {
  constructor(scene, M, Q, level) {
    this.scene = scene; this.M = M; this.Q = Q; this.level = level;
    this.root = new THREE.Group(); scene.add(this.root);
    this.templates = ENVIRONMENTS.map((e, i) => [this.buildTemplate(i, 1), this.buildTemplate(i, 2)]);
    this.gateTemplate = this.buildGate();
    this.pool = new Map();   // chunkIndex -> group
    this.free = ENVIRONMENTS.map(() => [[], []]);
    this.animated = [];
    this.initTiles();
    this.initUnderPlanes();
    this.initLights();
    this.initParticles();
    this.initDebris();
    this.fogColor = new THREE.Color();
    scene.fog = new THREE.Fog(0x000000, 20, 150);
    this.curEnv = 0;
  }

  // ------------------------------------------------------------------ templates
  buildTemplate(ei, variant) {
    const M = this.M, mats = M.byEnv[ei], r = rng(ei * 97 + variant * 13);
    const buckets = { wall: [], wall2: [], frieze: [], floor: [] };
    const extra = new THREE.Group();
    const add = (k, g) => buckets[k].push(g);
    const id = ENVIRONMENTS[ei].id;
    const isWater = id === 'water';
    const wallX = id === 'rope' ? 10.5 : isWater ? 4.85 : 7.2;
    const wallH = id === 'rope' ? 34 : isWater ? 13.0 : 11.5;
    // side walls
    for (const s of [-1, 1]) {
      const w = G.wallPanel(CH, wallH);
      add('wall', G.xf(w, s * wallX, id === 'rope' ? -14 : isWater ? -1.5 : 0, -CH / 2, 0, -s * Math.PI / 2));
      for (let i = 0; i < 4; i++) {
        const fz = -(i * 6 + 3);
        add('frieze', G.xf(G.friezePanel(5.6, 2.6), s * (wallX - 0.05), 6.2, fz, 0, -s * Math.PI / 2));
      }
      add('wall2', G.xf(G.moulding(CH, 1.2), s * (wallX - 0.02), 4.6, -CH / 2, 0, s < 0 ? 0 : Math.PI));
      add('wall2', G.xf(G.moulding(CH, 1.6), s * (wallX - 0.02), 8.0, -CH / 2, 0, s < 0 ? 0 : Math.PI));
    }
    // pillars + arches + ceiling beams
    const pillarX = id === 'rope' ? 8.6 : isWater ? 4.65 : 5.8;
    for (let i = 0; i < 4; i++) {
      const pz = -(i * 6 + 3);
      for (const s of [-1, 1]) {
        const broken = variant === 2 && i === 2 && s === 1 && id !== 'rope';
        const py = isWater ? -1.5 : id === 'rope' ? -10 : -0.2;
        const ph = id === 'rope' ? 22 : isWater ? 10.5 : 9;
        add('wall', G.xf(G.pillar(ph, id === 'rope' ? 0.9 : isWater ? 0.48 : 0.6, 14, broken), s * pillarX, py, pz));
      }
      if (i % 2 === 0 && id !== 'rope') {
        add('wall', G.xf(G.arch(pillarX * 2 - (isWater ? 0.5 : 1.2), 8.6, 0.6, 1.1, id === 'crystal' ? 0.95 : 0.8), 0, -0.2, pz));
      }
      add('wall2', G.xf(G.ribbedBeam(wallX * 2), 0, id === 'rope' ? 19 : 10.6, pz));
    }
    // ceiling slab
    if (id !== 'rope') {
      const ceil = new THREE.PlaneGeometry(wallX * 2, CH, 1, 1);
      const uv = ceil.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 3, uv.getY(i) * 4);
      add('wall2', G.xf(ceil, 0, 11.3, -CH / 2, Math.PI / 2));
    }
    // side ledges (walkable-looking margins)
    if (id === 'stone' || id === 'wind' || id === 'crystal') {
      for (const s of [-1, 1]) {
        const ledge = new THREE.BoxGeometry(wallX - 3.9, 0.8, CH);
        const uv = ledge.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.5, uv.getY(i) * 6);
        add('floor', G.xf(ledge, s * (3.9 + (wallX - 3.9) / 2), -0.55, -CH / 2));
      }
    }
    // --------------------------------------------------- environment specifics
    const meshes = [];
    if (id === 'stone') {
      for (const [s, z] of [[-1, -6], [1, -18], [variant === 1 ? 1 : -1, -12]]) {
        add('wall2', G.xf(G.statue(), s * 6.55, 0, z, 0, -s * Math.PI / 2, 0, 0.95));
      }
      for (let k = 0; k < 7; k++) add('wall2', G.xf(G.rock(0.3 + r() * 0.5, 1, k + variant * 9, 0.7), (r() < 0.5 ? -1 : 1) * (4.4 + r() * 2), 0, -r() * CH));
      for (let k = 0; k < 4; k++) add('wall2', G.xf(G.urn(), (k % 2 ? -1 : 1) * 6.6, 4.9, -(k * 6 + 6), 0, 0, 0, 0.7));
      const shaft = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 13), M.shaft);
      shaft.position.set((r() - 0.5) * 6, 5.5, -r() * CH); shaft.rotation.set(0, r() * 0.6, 0.35);
      meshes.push(shaft);
    } else if (id === 'water') {
      // Straight stone-walled cave/chamber river details:
      // 1. Modular stone buttress blocks & waterline ledges along both straight walls
      for (const s of [-1, 1]) {
        for (let b = 0; b < 6; b++) {
          const bz = -(b * 4 + 2);
          const bh = 1.6 + ((b + variant) % 3) * 0.45;
          add('wall2', G.xf(G.cached('wblock', () => new THREE.BoxGeometry(0.65, 1.0, 3.7)), s * (wallX - 0.25), -0.35 + bh * 0.4, bz, 0, 0, 0, 1, bh, 1));
        }
        // Continuous edge foam ribbon along the stone wall waterline
        const edgeFoam = new THREE.Mesh(G.cached('edgeFoam', () => new THREE.PlaneGeometry(1.15, CH, 2, 16)), M.waterFoam);
        edgeFoam.rotation.x = -Math.PI / 2;
        edgeFoam.position.set(s * (wallX - 0.62), 0.02, -CH / 2);
        meshes.push(edgeFoam);
      }
      // 2. Cavern ceiling stalactites & stone vault ribs
      for (let k = 0; k < 7; k++) {
        const sx = (k % 2 ? -1 : 1) * (1.2 + r() * 3.1);
        const sh = 1.2 + r() * 1.9;
        const stal = G.cached(`stal${k % 3}`, () => new THREE.ConeGeometry(0.42, 1.0, 6).rotateX(Math.PI));
        add('wall2', G.xf(stal, sx, 11.2 - sh * 0.5, -(k * 3.3 + 1.5), 0, r() * 3, 0, 0.7 + r() * 0.6, sh, 0.7 + r() * 0.6));
      }
      // 3. Cascading cavern waterfalls + splash foam pools
      for (const [s, z] of [[-1, -6], [1, -18]]) {
        const wf = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 11.5, 1, 1), M.waterfall);
        wf.position.set(s * (wallX - 0.32), 5.2, z); wf.rotation.y = -s * Math.PI / 2; meshes.push(wf);
        const splash = new THREE.Mesh(G.cached('wfSplash', () => new THREE.PlaneGeometry(2.4, 4.4)), M.waterFoam);
        splash.rotation.x = -Math.PI / 2; splash.position.set(s * (wallX - 0.9), 0.04, z); meshes.push(splash);
      }
      // 4. Waterline mossy rocks & aquatic grass clusters hugging the wall margins
      for (let k = 0; k < 6; k++) {
        const s = k % 2 ? -1 : 1;
        const rz = -(k * 3.8 + 1.8);
        add('wall2', G.xf(G.rock(0.45 + r() * 0.35, 1, 80 + k + variant * 5, 0.7), s * (wallX - 0.55), -0.15, rz));
        const reed = new THREE.Mesh(G.cached('reedClump', () => {
          const blades = [];
          for (let b = 0; b < 5; b++) {
            const g = new THREE.PlaneGeometry(0.12, 0.75 + (b % 3) * 0.2).translate(0, 0.4, 0);
            blades.push(G.xf(g, (b - 2) * 0.14, -0.1, (b % 2) * 0.12, (b - 2) * 0.12, b * 0.9, (b - 2) * 0.08));
          }
          return G.merge(blades);
        }), M.aquaticGrass);
        reed.position.set(s * (wallX - 0.75), -0.05, rz + 0.6);
        meshes.push(reed);
      }
      // 5. Drifting edge wood planks bobbing near the stone walls
      for (let k = 0; k < 3; k++) {
        const deb = new THREE.Mesh(G.cached('plank', () => new THREE.BoxGeometry(1.4, 0.12, 0.35)), M.wood);
        deb.position.set((k % 2 ? -1 : 1) * (wallX - 0.85), -0.02, -(k * 7 + 4)); deb.rotation.y = r() * 3;
        deb.userData.bob = r() * 6; meshes.push(deb);
      }
      add('wall2', G.xf(G.statue(), -wallX + 0.5, -0.35, -12, 0, Math.PI / 2, 0.08, 0.75));
    } else if (id === 'fire') {
      for (const [s, z] of [[-1, -10], [1, -20]]) {
        const lf = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 11.5), M.lavaFall);
        lf.position.set(s * (wallX - 0.25), 5, z); lf.rotation.y = -s * Math.PI / 2; meshes.push(lf);
      }
      for (const [s, z] of [[-1, -3], [1, -15]]) {
        add('wall2', G.xf(G.pillar(3, 0.35, 10, false), s * 5.0, -1.2, z));
        add('wall2', G.xf(G.urn(), s * 5.0, 2.1, z, 0, 0, 0, 0.9));
        const fl = new THREE.Mesh(G.cached('flamePlane', () => new THREE.PlaneGeometry(1.1, 1.8)), M.flame);
        fl.position.set(s * 5.0, 4.2, z); fl.userData.billboard = true; meshes.push(fl);
      }
      for (let k = 0; k < 5; k++) add('wall2', G.xf(G.rock(0.5 + r() * 0.6, 1, 50 + k, 0.6), (r() < 0.5 ? -1 : 1) * (5 + r() * 1.5), -0.8, -r() * CH));
    } else if (id === 'rope') {
      // bridge rails: posts + slack ropes
      for (const s of [-1, 1]) {
        for (let i = 0; i < 8; i++) add('wall2', G.xf(G.cached('post', () => new THREE.CylinderGeometry(0.1, 0.12, 1.4, 6)), s * 4.05, 0.4, -(i * 3 + 1)));
        const rail = new THREE.Mesh(G.cached('rail', () => new THREE.CylinderGeometry(0.04, 0.04, CH, 5).rotateX(Math.PI / 2)), M.ropeMat);
        rail.position.set(s * 4.05, 1.0, -CH / 2); meshes.push(rail);
        const sub = new THREE.Mesh(G.cached('subbeam', () => new THREE.BoxGeometry(0.3, 0.4, CH)), M.wood);
        sub.position.set(s * 3.95, -0.75, -CH / 2); meshes.push(sub);
      }
      for (let k = 0; k < 3; k++) {
        const hang = new THREE.Mesh(G.cached('hangRope', () => new THREE.CylinderGeometry(0.06, 0.06, 18, 5)), M.ropeMat);
        hang.position.set((r() < 0.5 ? -1 : 1) * (6 + r() * 3), 10, -r() * CH); hang.userData.sway = r() * 6; meshes.push(hang);
      }
      const plat = new THREE.Mesh(G.cached('suspPlat', () => new THREE.CylinderGeometry(2.2, 1.6, 0.6, 10)), M.wood);
      plat.position.set((variant === 1 ? -1 : 1) * 8, -4 - r() * 4, -12); meshes.push(plat);
    } else if (id === 'wind') {
      for (const [s, z, rad] of [[-1, -6, 3.6], [1, -15, 3.0], [-1, -19, 1.8]]) {
        const g = new THREE.Mesh(G.gear(rad, Math.round(rad * 5), 0.6), M.bronze);
        g.position.set(s * (wallX - 0.5), 5.4, z); g.rotation.y = Math.PI / 2;
        g.userData.spin = (s * (rad > 2 ? 0.4 : -0.9)); meshes.push(g);
      }
      const disc = new THREE.Mesh(G.gear(4.5, 24, 0.5, 1.2), M.byEnv[4].wall2);
      disc.position.set(0, 10.4, -12); disc.rotation.x = Math.PI / 2; disc.userData.spinZ = 0.25; meshes.push(disc);
    } else if (id === 'crystal') {
      for (let k = 0; k < 6; k++) {
        const s = k % 2 ? -1 : 1;
        const c = new THREE.Mesh(G.crystalCluster(5, 0.9 + r() * 0.8, k + 1 + variant * 7), M.crystalGem[k % 2]);
        c.position.set(s * (4.6 + r() * 2), -0.2, -r() * CH); meshes.push(c);
      }
      const ring = new THREE.Mesh(G.cached('runeRing', () => new THREE.TorusGeometry(2.2, 0.05, 6, 48)), M.crystalGem[1]);
      ring.position.set(0, 8.2, -12); ring.userData.spinZ = 0.6; meshes.push(ring);
    }
    const grp = new THREE.Group();
    for (const k of Object.keys(buckets)) if (buckets[k].length) {
      const mesh = new THREE.Mesh(G.merge(buckets[k]), mats[k]);
      mesh.receiveShadow = true; mesh.castShadow = k === 'wall' && this.Q.shadows;
      mesh.matrixAutoUpdate = false; mesh.updateMatrix();
      grp.add(mesh);
    }
    for (const m of meshes) grp.add(m);
    grp.userData.env = ei;
    return grp;
  }

  buildGate() {
    // Grand transition gateway between chambers
    const g = new THREE.Group();
    const m = new THREE.Mesh(G.merge([
      G.arch(9.4, 9.5, 1.3, 2.4, 0.9),
      G.xf(G.pillar(12, 0.9, 14), -6.3, -0.2, 0), G.xf(G.pillar(12, 0.9, 14), 6.3, -0.2, 0),
      G.xf(G.urn(), -6.3, 12.2, 0, 0, 0, 0, 1.4), G.xf(G.urn(), 6.3, 12.2, 0, 0, 0, 0, 1.4),
    ]), this.M.byEnv[0].wall);
    m.castShadow = this.Q.shadows; g.add(m);
    return g;
  }

  // ------------------------------------------------------------------- tiles
  initTiles() {
    const geo = G.floorTile();
    const cap = 3 * Math.ceil((this.Q.drawDist + 60) / 2) + 6;
    this.tileMeshes = this.M.byEnv.map((m) => {
      const im = new THREE.InstancedMesh(geo, m.floor, cap);
      im.receiveShadow = true; im.count = 0; im.frustumCulled = false;
      this.root.add(im); return im;
    });
    this._m4 = new THREE.Matrix4();
  }
  updateTiles(d) {
    const from = Math.max(-80, Math.floor((d - 30) / 2)), to = Math.floor((d + this.Q.drawDist) / 2);
    const counts = [0, 0, 0, 0, 0, 0];
    const L = this.level;
    for (let k = from; k <= to; k++) {
      const dd = k * 2 + 1;
      if (dd > TOTAL_DISTANCE + 60) break;
      const ei = envIndexAt(Math.max(0, dd));
      if (ei === 1) continue; // Water chamber is a continuous river track — no dry floor tiles
      for (let lane = 0; lane < 3; lane++) {
        if (L && L.tileMissing(lane, k)) continue;
        const im = this.tileMeshes[ei];
        this._m4.makeTranslation((lane - 1) * 2.6, 0, -dd);
        im.setMatrixAt(counts[ei]++, this._m4);
      }
    }
    this.tileMeshes.forEach((im, i) => { im.count = counts[i]; im.instanceMatrix.needsUpdate = true; });
  }

  initUnderPlanes() {
    const M = this.M;
    const mk = (mat, y, w) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, 1, 24, 40), mat); p.rotation.x = -Math.PI / 2; p.position.y = y; p.frustumCulled = false; this.root.add(p); return p; };
    this.under = {
      pit: mk(M.abyss, -14, 30), water: mk(M.waterSurface, -0.05, 9.8), lava: mk(M.lava, -0.85, 16),
      abyss: mk(M.abyss, -40, 40), void: mk(M.void, -9, 30),
    };
    // geometry length 1 -> scale.y used as length; segmented planes need real length for vertex waves
    this.under.water.geometry = new THREE.PlaneGeometry(9.8, 260, 22, 64);
    this.under.lava.geometry = new THREE.PlaneGeometry(16, 260, 24, 60);
    // Mossy stone riverbed beneath the translucent flowing water
    const bedGeo = new THREE.PlaneGeometry(10.6, 260, 8, 32);
    const buv = bedGeo.attributes.uv;
    for (let i = 0; i < buv.count; i++) buv.setXY(i, buv.getX(i) * 2.5, buv.getY(i) * 45);
    this.riverBed = new THREE.Mesh(bedGeo, M.water.floor);
    this.riverBed.rotation.x = -Math.PI / 2; this.riverBed.position.y = -1.25;
    this.riverBed.receiveShadow = true; this.riverBed.frustumCulled = false;
    this.root.add(this.riverBed);
  }
  updateUnderPlanes(d) {
    const ranges = { pit: [], water: [], lava: [], abyss: [], void: [] };
    ENVIRONMENTS.forEach(e => ranges[e.holeKind].push([e.start, e.end]));
    ranges.pit.push([-120, 0]); ranges.pit.push([3000, 3200]);
    for (const k of Object.keys(this.under)) {
      const p = this.under[k];
      let best = null;
      for (const [a, b] of ranges[k]) {
        const lo = Math.max(a, d - 40), hi = Math.min(b, d + this.Q.drawDist + 20);
        if (hi > lo) { best = [lo, hi]; break; }
      }
      p.visible = !!best;
      if (!best) continue;
      const len = best[1] - best[0], mid = (best[0] + best[1]) / 2;
      if (k === 'water' || k === 'lava') { p.scale.set(1, len / 260, 1); p.position.z = -mid; }
      else { p.scale.set(1, len, 1); p.position.z = -mid; }
    }
    if (this.riverBed) {
      this.riverBed.visible = this.under.water.visible;
      if (this.riverBed.visible) {
        this.riverBed.scale.set(1, this.under.water.scale.y, 1);
        this.riverBed.position.z = this.under.water.position.z;
      }
    }
  }

  // ------------------------------------------------------------------ lights
  initLights() {
    const Q = this.Q;
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x222222, 0.8); this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xffffff, 2); this.sun.position.set(-6, 18, 6);
    if (Q.shadows) {
      this.sun.castShadow = true; this.sun.shadow.mapSize.set(Q.shadowSize, Q.shadowSize);
      const c = this.sun.shadow.camera; c.left = -12; c.right = 12; c.top = 16; c.bottom = -12; c.near = 1; c.far = 60;
      this.sun.shadow.bias = -0.0008; this.sun.shadow.normalBias = 0.04;
    }
    this.scene.add(this.sun); this.scene.add(this.sun.target);
    this.accent = new THREE.PointLight(0xffffff, 0, 28, 1.6); this.scene.add(this.accent);
    this.goldLight = new THREE.PointLight(0xffd080, 0, 80, 1.2); this.scene.add(this.goldLight);
  }

  // --------------------------------------------------------------- particles
  initParticles() {
    const n = Math.round(700 * this.Q.particles);
    this.pN = n;
    const g = new THREE.BufferGeometry();
    this.pPos = new Float32Array(n * 3); this.pVel = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) this.respawnParticle(i, 0, true);
    g.setAttribute('position', new THREE.BufferAttribute(this.pPos, 3));
    this.pMat = new THREE.PointsMaterial({ size: 0.12, map: this.M.glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffe0b0, sizeAttenuation: true, opacity: 0.8 });
    this.points = new THREE.Points(g, this.pMat); this.points.frustumCulled = false;
    this.scene.add(this.points);
  }
  respawnParticle(i, d, initial) {
    const P = this.pPos, V = this.pVel, e = this.curEnv ?? 0;
    P[i * 3] = (Math.random() - 0.5) * 13;
    P[i * 3 + 1] = Math.random() * 10;
    P[i * 3 + 2] = -(d + (initial ? Math.random() * 80 - 10 : 50 + Math.random() * 30));
    const id = ENVIRONMENTS[e].id;
    if (id === 'fire') { V[i * 3] = (Math.random() - 0.5) * 0.4; V[i * 3 + 1] = 0.6 + Math.random() * 1.2; V[i * 3 + 2] = 0; P[i * 3 + 1] = Math.random() * 3 - 0.5; }
    else if (id === 'wind') { V[i * 3] = 6 + Math.random() * 6; V[i * 3 + 1] = (Math.random() - 0.5) * 0.4; V[i * 3 + 2] = 2; }
    else if (id === 'water') { V[i * 3] = (Math.random() - 0.5) * 0.2; V[i * 3 + 1] = -0.4 - Math.random() * 0.8; V[i * 3 + 2] = 0; }
    else if (id === 'crystal') { V[i * 3] = (Math.random() - 0.5) * 0.3; V[i * 3 + 1] = 0.2 + Math.random() * 0.4; V[i * 3 + 2] = 0; }
    else { V[i * 3] = (Math.random() - 0.5) * 0.15; V[i * 3 + 1] = -0.05 - Math.random() * 0.15; V[i * 3 + 2] = 0; }
  }
  setParticleLook(ei) {
    const c = [0xffe0b0, 0xc8f4ff, 0xff8030, 0xfff0d0, 0xf0e6d0, 0xb080ff][ei];
    this.pMat.color.set(c); this.pMat.size = [0.1, 0.09, 0.14, 0.08, 0.1, 0.13][ei];
  }
  updateParticles(dt, d, tScale) {
    const P = this.pPos, V = this.pVel;
    for (let i = 0; i < this.pN; i++) {
      P[i * 3] += V[i * 3] * dt * tScale; P[i * 3 + 1] += V[i * 3 + 1] * dt * tScale; P[i * 3 + 2] += V[i * 3 + 2] * dt * tScale;
      const z = -P[i * 3 + 2];
      if (z < d - 12 || P[i * 3 + 1] > 11 || P[i * 3 + 1] < -1 || Math.abs(P[i * 3]) > 9) this.respawnParticle(i, d, false);
    }
    this.points.geometry.attributes.position.needsUpdate = true;
  }

  // ------------------------------------------------------------------ debris
  initDebris() {
    this.debris = [];
    const geos = [0, 1, 2].map(i => G.rock(0.35 + i * 0.15, 0, 70 + i));
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(geos[i % 3], this.M.rubble);
      m.visible = false; m.castShadow = false; this.scene.add(m);
      this.debris.push({ m, v: new THREE.Vector3(), w: new THREE.Vector3(), alive: false, t: 0 });
    }
    this.debrisRate = 0; this._debrisAcc = 0;
  }
  spawnDebris(d, xRange = [4.2, 7], ahead = [8, 40], inLanes = false) {
    const p = this.debris.find(x => !x.alive); if (!p) return null;
    const side = Math.random() < 0.5 ? -1 : 1;
    const x = inLanes ? (Math.random() - 0.5) * 8 : side * (xRange[0] + Math.random() * (xRange[1] - xRange[0]));
    p.m.position.set(x, 11, -(d + ahead[0] + Math.random() * (ahead[1] - ahead[0])));
    p.v.set((Math.random() - 0.5) * 1.5, -2, 0); p.w.set(Math.random() * 4, Math.random() * 4, 0);
    p.alive = true; p.t = 0; p.m.visible = true; p.bounced = 0;
    return p;
  }
  updateDebris(dt, d, onImpact) {
    if (this.debrisRate > 0) {
      this._debrisAcc += dt * this.debrisRate;
      while (this._debrisAcc > 1) { this._debrisAcc--; this.spawnDebris(d); }
    }
    for (const p of this.debris) {
      if (!p.alive) continue;
      p.t += dt; p.v.y -= 22 * dt;
      p.m.position.addScaledVector(p.v, dt);
      p.m.rotation.x += p.w.x * dt; p.m.rotation.y += p.w.y * dt;
      const floorY = Math.abs(p.m.position.x) < 3.9 ? 0.3 : -0.1;
      if (p.m.position.y < floorY && p.bounced < 2 && p.v.y < 0) {
        p.m.position.y = floorY; p.v.y *= -0.3; p.v.x *= 0.6; p.bounced++;
        if (p.bounced === 1 && onImpact) onImpact(p.m.position);
      }
      if (p.t > 4 || -p.m.position.z < d - 15) { p.alive = false; p.m.visible = false; }
    }
  }

  // ------------------------------------------------------------------ chunks
  getChunk(ci) {
    const d0 = ci * CH;
    const ei = envIndexAt(Math.max(0, Math.min(TOTAL_DISTANCE - 1, d0 + 1)));
    const v = ((ci * 7919) % 3 === 0) ? 1 : 0;
    const stack = this.free[ei][v];
    let g = stack.pop();
    if (!g) {
      g = this.templates[ei][v].clone();
      g.userData.anim = []; g.traverse(o => { if (o.userData.spin || o.userData.spinZ || o.userData.bob !== undefined || o.userData.billboard || o.userData.sway !== undefined) g.userData.anim.push(o); });
      g.userData.env = ei; g.userData.v = v;
      this.root.add(g);
    }
    g.visible = true; g.position.z = -d0;
    return g;
  }
  updateChunks(d) {
    const first = Math.floor((d - 30) / CH), last = Math.floor((d + this.Q.drawDist) / CH);
    for (const [ci, g] of this.pool) {
      if (ci < first || ci > last) { g.visible = false; this.free[g.userData.env][g.userData.v].push(g); this.pool.delete(ci); }
    }
    for (let ci = first; ci <= last; ci++) {
      if (ci * CH > TOTAL_DISTANCE + 40) break;
      if (!this.pool.has(ci)) this.pool.set(ci, this.getChunk(ci));
    }
    // gates at environment boundaries
    if (!this.gates) {
      this.gates = [];
      for (let i = 1; i < 6; i++) {
        const gt = this.gateTemplate.clone(); gt.children[0].material = this.M.byEnv[i].wall;
        gt.position.z = -(i * 500); this.root.add(gt); this.gates.push(gt);
      }
    }
    for (const gt of this.gates) gt.visible = Math.abs(-gt.position.z - d) < this.Q.drawDist + 20;
  }
  animateChunks(t, dt, tScale, camera) {
    for (const g of this.pool.values()) for (const o of g.userData.anim) {
      const u = o.userData;
      if (u.spin) o.rotation.x += u.spin * dt * tScale;
      if (u.spinZ) o.rotation.z += u.spinZ * dt * tScale;
      if (u.bob !== undefined) { o.position.y = -0.02 + Math.sin(t * 1.5 + u.bob) * 0.05; o.rotation.z = Math.sin(t * 1.1 + u.bob) * 0.06; }
      if (u.sway !== undefined) o.rotation.z = Math.sin(t * 0.5 + u.sway) * 0.05;
      if (u.billboard && camera) o.rotation.y = Math.atan2(camera.position.x - o.position.x, camera.position.z - (o.position.z + g.position.z));
    }
  }

  // ---------------------------------------------------------- atmosphere blend
  envParams(d) {
    const i = envIndexAt(Math.max(0, d));
    const a = ENVIRONMENTS[i];
    const b = ENVIRONMENTS[Math.min(5, i + 1)];
    const t = i < 5 ? sstep(a.end - 25, a.end + 5, d) : 0;
    return { a, b, t, i };
  }
  updateAtmosphere(d, renderer, extra = {}) {
    const { a, b, t, i } = this.envParams(d);
    const col = (x, y) => new THREE.Color(x).lerp(new THREE.Color(y), t);
    const fog = this.scene.fog;
    fog.color.copy(col(a.fog, b.fog));
    if (extra.underwater) fog.color.lerp(new THREE.Color(0x166478), 0.35);
    fog.near = lerp(a.fogNear, b.fogNear, t) * (extra.underwater ? 0.85 : 1);
    fog.far = Math.min(this.Q.drawDist, lerp(a.fogFar, b.fogFar, t)) * (extra.underwater ? 0.85 : 1);
    this.scene.background = this.scene.background || new THREE.Color();
    this.scene.background.copy(fog.color);
    this.hemi.color.copy(col(a.hemiSky, b.hemiSky)); this.hemi.groundColor.copy(col(a.hemiGround, b.hemiGround));
    this.hemi.intensity = lerp(a.hemiI, b.hemiI, t) * (extra.underwater ? 1.3 : 1);
    this.sun.color.copy(col(a.sun, b.sun)); this.sun.intensity = lerp(a.sunI, b.sunI, t) * (extra.flash ? 1.8 : 1);
    this.accent.color.copy(col(a.accent, b.accent));
    this.accent.intensity = lerp(a.accentI, b.accentI, t) * (0.85 + 0.15 * Math.sin(performance.now() * 0.004));
    renderer.toneMappingExposure = lerp(a.exposure, b.exposure, t);
    const ne = t > 0.5 ? Math.min(5, i + 1) : i;
    if (ne !== this.curEnv) { this.curEnv = ne; this.setParticleLook(ne); }
    // golden exit light
    const gold = sstep(2800, 2990, d);
    this.goldLight.intensity = gold * 60; this.goldLight.position.set(0, 6, -3005);
    if (gold > 0) fog.color.lerp(new THREE.Color(0x8a6a30), gold * 0.5);
  }

  followLights(x, d) {
    this.sun.position.set(x - 6, 18, -d + 8); this.sun.target.position.set(x, 0, -d - 6);
    this.accent.position.set(0, 3.5, -d - 10);
  }

  update(t, dt, d, renderer, camera, tScale = 1, extra = {}) {
    this.updateChunks(d);
    this.updateTiles(d);
    this.updateUnderPlanes(d);
    this.animateChunks(t, dt, tScale, camera);
    this.updateAtmosphere(d, renderer, extra);
    this.updateParticles(dt, d, tScale);
    this.followLights(0, d);
  }
}
