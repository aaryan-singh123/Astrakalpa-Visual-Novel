// Hanging Rope Chamber: pendulum rope physics, rendering of twin-strand ropes,
// and the rope traversal controller (grab -> swing -> timed release -> grab).
import * as THREE from 'three';
import * as G from './geometry.js';
import { LANE_W } from './config.js';

const laneX = l => (l - 1) * LANE_W;
const ANCHOR_Y = 13, ROPE_L = 10.5, TAIL = 1.7, SEG = 8, STRAND_X = 0.42;

export class RopeSystem {
  constructor(scene, M, level, D) {
    this.M = M; this.level = level; this.D = D; this.data = level.rope;
    this.w0 = 2 * Math.PI / D.ropePeriod;
    this.group = new THREE.Group(); scene.add(this.group);
    const rows = this.data.rows;
    this.ropes = [];
    for (const row of rows) for (const r of row.ropes) {
      this.ropes.push({ row, ...r, theta: 0, omega: 0, held: false, stretch: 0, x: laneX(r.lane), snapped: false, fray: 0, tail: 0 });
    }
    const count = this.ropes.length * 2 * SEG;
    const geo = new THREE.CylinderGeometry(0.05, 0.05, 1, 6, 1, true);
    this.inst = new THREE.InstancedMesh(geo, M.ropeMat, count);
    this.inst.frustumCulled = false; this.inst.castShadow = false;
    const col = new THREE.Color();
    this.ropes.forEach((r, i) => { for (let k = 0; k < 2 * SEG; k++) this.inst.setColorAt(i * 2 * SEG + k, r.broken ? col.set(0x9a5a40) : col.set(0xffffff)); });
    this.group.add(this.inst);
    // anchor beams, rails & frayed tufts
    const beamGeo = G.cached('ropeBeam', () => G.merge([new THREE.BoxGeometry(9.4, 0.5, 0.5), G.xf(G.urn(), -4.9, -0.6, 0, Math.PI, 0, 0, 0.4), G.xf(G.urn(), 4.9, -0.6, 0, Math.PI, 0, 0, 0.4)]));
    for (const row of rows) {
      const b = new THREE.Mesh(beamGeo, M.wood); b.position.set(0, ANCHOR_Y + 0.25, -row.d); this.group.add(b);
    }
    for (const r of this.ropes) {
      if (r.moving) { const rail = new THREE.Mesh(G.cached('mrail', () => new THREE.BoxGeometry(2.4, 0.15, 0.3)), M.metal); rail.position.set(laneX(r.lane) + (r.lane < 1 ? 0.8 : -0.8), ANCHOR_Y - 0.1, -r.row.d); this.group.add(rail); }
      if (r.broken) { const t = new THREE.Mesh(G.cached('tuft', () => new THREE.ConeGeometry(0.12, 0.35, 6)), M.ropeFrayed); r.tuftMesh = t; this.group.add(t); }
    }
    // landing platform at the end + entry ledge
    const plat = new THREE.Mesh(G.cached('ropePlat', () => G.merge([new THREE.CylinderGeometry(5.2, 3.8, 1.2, 12).translate(0, -0.6, 0), G.xf(G.pillar(14, 1.2, 12), 0, -15, 0)])), M.byEnv[4].wall);
    plat.position.set(0, 0, -(this.data.platD + 3.5)); plat.receiveShadow = true; this.group.add(plat);
    this.target = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.05, 6, 24), new THREE.MeshBasicMaterial({ color: 0x7dffb0, transparent: true, opacity: 0.85, depthWrite: false }));
    this.group.add(this.target); this.target.visible = false;
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._v = new THREE.Vector3(); this._up = new THREE.Vector3(0, 1, 0);
    this.t = 0;
  }
  ropeAt(row, lane) { return this.ropes.find(r => r.row === this.data.rows[row] && r.lane === lane); }
  anchorX(r, t) { return r.moving ? laneX(r.lane) + (r.lane < 1 ? 1 : -1) * (Math.sin(t * 0.9 + r.phase) * 0.5 + 0.5) * 1.6 : laneX(r.lane); }
  grabPoint(r, out, strand = 0, lower = 0) {
    const L = ROPE_L + r.stretch - lower;
    out.set(r.x + strand * STRAND_X, ANCHOR_Y - Math.cos(r.theta) * L, -(r.row.d + Math.sin(r.theta) * L));
    return out;
  }
  predictGrab(r, dtAhead, out) {
    // idle ropes follow analytic motion -> predict
    const t = this.t + dtAhead;
    const th = r.held ? r.theta : r.amp * Math.sin(this.w0 * t + r.phase);
    const x = this.anchorX(r, t);
    out.set(x, ANCHOR_Y - Math.cos(th) * ROPE_L, -(r.row.d + Math.sin(th) * ROPE_L)); return out;
  }
  update(dt, tScale, playerD) {
    this.t += dt * tScale;
    const w2 = this.w0 * this.w0;
    let idx = 0;
    for (const r of this.ropes) {
      r.x = this.anchorX(r, this.t);
      if (r.snapped) { r.omega += -w2 * Math.sin(r.theta) * dt; r.theta += r.omega * dt; r.tail = Math.min(ROPE_L, r.tail + dt * 12); }
      else if (r.held) {
        // pendulum with pumping toward target amplitude (characters drive with their legs)
        const A = 0.62;
        const energyAmp = Math.sqrt(r.theta * r.theta + (r.omega / this.w0) ** 2);
        const pump = (A - energyAmp) * 1.6 * Math.sign(r.omega || 1);
        r.omega += (-w2 * Math.sin(r.theta) - 0.15 * r.omega + pump * this.w0) * dt * tScale;
        r.theta += r.omega * dt * tScale;
        r.stretch += (0.25 - r.stretch) * Math.min(1, dt * 6);
      } else {
        const th = r.amp * Math.sin(this.w0 * this.t + r.phase);
        r.omega = (th - r.theta) / Math.max(1e-4, dt); r.theta = th; r.stretch *= 0.9;
      }
      const near = Math.abs(r.row.d - playerD) < 120;
      for (let s = 0; s < 2; s++) {
        const sx = (s ? 1 : -1) * STRAND_X;
        const ax = r.x + sx, ay = ANCHOR_Y, az = -r.row.d;
        const L = ROPE_L + r.stretch + TAIL;
        const bow = Math.max(-0.5, Math.min(0.5, -r.omega * 0.08));
        let px = ax, py = ay, pz = az;
        for (let k = 1; k <= SEG; k++) {
          const u = k / SEG;
          let th = r.theta + bow * Math.sin(u * Math.PI);
          if (r.held && u * L > ROPE_L) th = r.theta * 0.4; // tail below the hands hangs straighter
          let l = u * L; if (r.snapped && k > SEG / 2) l = Math.min(l, ROPE_L * 0.5 + (u - 0.5) * 2);
          const nx = ax, ny = ay - Math.cos(th) * l, nz = az - Math.sin(th) * l;
          const id = idx++;
          if (!near || (r.snapped && k > SEG / 2 && r.tail > 1)) { this._m.makeScale(0, 0, 0); this.inst.setMatrixAt(id, this._m); px = nx; py = ny; pz = nz; continue; }
          this._v.set(nx - px, ny - py, nz - pz); const len = this._v.length();
          this._q.setFromUnitVectors(this._up, this._v.normalize());
          this._m.compose(new THREE.Vector3((px + nx) / 2, (py + ny) / 2, (pz + nz) / 2), this._q, new THREE.Vector3(1, len, 1));
          this.inst.setMatrixAt(id, this._m);
          px = nx; py = ny; pz = nz;
        }
      }
      if (r.tuftMesh) { const p = this.grabPoint(r, this._v, -1, ROPE_L * 0.45); r.tuftMesh.position.copy(p); r.tuftMesh.visible = !r.snapped; }
    }
    this.inst.instanceMatrix.needsUpdate = true;
  }
}

// ----------------------------------------------------------------------------
export class RopeController {
  constructor(sys, game) {
    this.sys = sys; this.game = game; this.D = sys.D;
    this.mode = 'idle'; // idle | fly | hang | fall | land | done
    this.row = -1; this.lane = 1; this.target = 1; this.rope = null;
    this.p = new THREE.Vector3(); this.p0 = new THREE.Vector3(); this.p1 = new THREE.Vector3();
    this.flyT = 0; this.flyDur = 0.6; this.hold = 0; this.fail = null;
  }
  get active() { return this.mode !== 'idle' && this.mode !== 'done'; }
  start(fromPos, lane) {
    this.mode = 'fly'; this.row = -1; this.lane = lane; this.target = lane;
    this.launch(fromPos, 0, lane, true, 0.75);
    this.game.audio.play('jump');
  }
  launch(from, row, lane, good, dur = 0.6) {
    this.p0.copy(from); this.flyT = 0; this.flyDur = dur;
    this.nextRow = row; this.nextLane = lane; this.good = good;
    const rows = this.sys.data.rows;
    if (row >= rows.length) { // final jump to platform
      this.p1.set(laneX(lane), 0.02 + 2.2, -(this.sys.data.platD + 1.5)); this.toPlatform = true;
    } else {
      this.toPlatform = false;
      const r = this.sys.ropeAt(row, lane);
      this.sys.predictGrab(r, dur, this.p1);
      if (!good) this.p1.set(this.p0.x + (this.p1.x - this.p0.x) * 0.5, this.p1.y - 2.5, this.p1.z + 2.8);
      this.targetRope = r;
    }
    this.mode = 'fly';
  }
  timingPhase() {
    const r = this.rope; if (!r) return 0;
    return Math.atan2(-r.omega / this.sys.w0, r.theta); // 0 = forward peak, negative = approaching it
  }
  timingOK() {
    const ph = this.timingPhase(), w = this.D.ropeWindow * Math.PI;
    const amp = Math.hypot(this.rope.theta, this.rope.omega / this.sys.w0);
    return amp > 0.25 && ph >= -w && ph <= w * 0.85;
  }
  input(action) {
    if (this.mode !== 'hang') return;
    if (action === 'left') this.target = Math.max(0, Math.max(this.lane - 1, this.target - 1));
    if (action === 'right') this.target = Math.min(2, Math.min(this.lane + 1, this.target + 1));
    if (action === 'jump' || action === 'action') this.release();
  }
  release() {
    this.failMsg = null;
    const ok = this.timingOK();
    const from = this.sys.grabPoint(this.rope, new THREE.Vector3(), -1);
    this.rope.held = false;
    this.rope.omega *= 0.6;
    const next = this.row + 1;
    let good = ok;
    if (next < this.sys.data.rows.length) {
      const r = this.sys.ropeAt(next, this.target);
      // moving anchor: must be near its home lane when you arrive
      const pred = this.sys.predictGrab(r, 0.6, new THREE.Vector3());
      if (Math.abs(pred.x - laneX(this.target)) > 1.5) good = false, this.failMsg = 'reached for a rope that had slid away';
    }
    if (!ok) this.failMsg = 'let go at the wrong moment and missed the rope';
    this.launch(from, next, this.target, good);
    this.game.audio.play('whoosh');
  }
  update(dt, tScale) {
    const g = this.game, sys = this.sys;
    if (this.mode === 'fly') {
      this.flyT += dt / this.flyDur;
      const u = Math.min(1, this.flyT);
      const arc = this.toPlatform ? 2.2 : 1.2;
      this.p.lerpVectors(this.p0, this.p1, u); this.p.y += Math.sin(u * Math.PI) * arc;
      // keep tracking target rope while flying (no teleport: blend toward actual grab point)
      if (this.good && !this.toPlatform && this.targetRope && u > 0.6) {
        const actual = sys.grabPoint(this.targetRope, new THREE.Vector3(), -1);
        this.p.lerp(actual, (u - 0.6) / 0.4);
      }
      g.setRopePose('ropeTransfer', this.p, 0, u);
      if (u >= 1) {
        if (this.toPlatform) { this.mode = 'land'; this.landT = 0; g.audio.play('land'); g.ropeLanded(this.p1.x, sys.data.platD + 1.5, this.nextLane); return; }
        if (!this.good) { this.fall(this.failMsg || 'missed the rope'); return; }
        this.row = this.nextRow; this.lane = this.nextLane; this.target = this.lane;
        this.rope = this.targetRope; this.rope.held = true;
        // weight transfer: the rope picks up the characters' momentum
        this.rope.omega = Math.max(this.rope.omega, 0) + 1.1; this.rope.stretch = 0.6;
        this.hold = 0; this.mode = 'hang'; this.grabT = 0;
        g.audio.play('rope');
        if (this.rope.broken) { this.snapIn = 0.45; }
      }
    } else if (this.mode === 'hang') {
      this.grabT += dt; this.hold += dt;
      const p = sys.grabPoint(this.rope, this.p, -1);
      g.setRopePose(this.grabT < 0.3 ? 'ropeGrab' : 'ropeSwing', p, this.rope.theta, this.rope.omega / sys.w0);
      if (this.snapIn !== undefined) { this.snapIn -= dt; if (this.snapIn <= 0) { this.rope.snapped = true; this.rope.held = false; this.snapIn = undefined; g.audio.play('snap'); this.fall('grabbed a frayed rope and it snapped'); return; } }
      const lim = this.D.ropeHoldLimit;
      if (lim > 0 && this.hold > lim) { this.rope.snapped = true; this.rope.held = false; g.audio.play('snap'); this.fall('held on too long — the old rope gave way'); return; }
      // creak at swing extremes
      if (Math.abs(this.rope.omega) < 0.15 && this.hold - (this._lastCreak || 0) > 0.6) { this._lastCreak = this.hold; g.audio.play('creak'); }
      // target indicator
      if (this.row + 1 < sys.data.rows.length) {
        const r = sys.ropeAt(this.row + 1, this.target);
        const tp = sys.grabPoint(r, new THREE.Vector3(), 0);
        sys.target.position.copy(tp); sys.target.visible = true;
        sys.target.material.color.set(r.broken ? 0xff5040 : 0x7dffb0);
        sys.target.lookAt(g.camera.position);
      } else {
        sys.target.position.set(laneX(this.target), 0.2, -(sys.data.platD + 1.5)); sys.target.visible = true; sys.target.rotation.set(-Math.PI / 2, 0, 0);
      }
    } else if (this.mode === 'fall') {
      this.vy -= 22 * dt; this.p.y += this.vy * dt; this.p.z -= 1.5 * dt;
      g.setRopePose('fall', this.p, 0, 0);
      sys.target.visible = false;
    }
  }
  fall(msg) {
    this.mode = 'fall'; this.vy = 0; this.sys.target.visible = false;
    this.game.failRun(`Aariv and Lipika ${msg}.`, 1.6);
  }
  reset() { this.mode = 'idle'; this.rope = null; this.sys.target.visible = false; for (const r of this.sys.ropes) { r.held = false; r.snapped = false; r.tail = 0; r.stretch = 0; } }
}
