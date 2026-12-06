/**
 * ASTROKALP – Chapter 1: Gravity Map Rotation
 * VFX & Particle Engine: Object-pooled particle systems, screen shake,
 * chromatic aberration, floating celestial debris, and glowing conduits.
 */

(function(window) {
  'use strict';

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.active = false;
      this.x = 0;
      this.y = 0;
      this.vx = 0;
      this.vy = 0;
      this.size = 2;
      this.color = '#ffd700';
      this.alpha = 1;
      this.maxLife = 1;
      this.life = 0;
      this.type = 'circle';
      this.rotation = 0;
      this.vRot = 0;
      this.gravity = 0;
    }

    init(x, y, vx, vy, size, color, maxLife, type = 'circle', gravity = 0) {
      this.active = true;
      this.x = x;
      this.y = y;
      this.vx = vx;
      this.vy = vy;
      this.size = size;
      this.color = color;
      this.alpha = 1;
      this.maxLife = maxLife;
      this.life = maxLife;
      this.type = type;
      this.rotation = Math.random() * Math.PI * 2;
      this.vRot = (Math.random() - 0.5) * 4;
      this.gravity = gravity;
    }

    update(dt) {
      if (!this.active) return;
      this.life -= dt;
      if (this.life <= 0) {
        this.active = false;
        return;
      }
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.vy += this.gravity * dt;
      this.rotation += this.vRot * dt;
      this.alpha = Math.max(0, this.life / this.maxLife);
    }

    draw(ctx) {
      if (!this.active || this.alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);

      if (this.type === 'circle') {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.type === 'spark') {
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-this.size, 0);
        ctx.lineTo(this.size, 0);
        ctx.moveTo(0, -this.size);
        ctx.lineTo(0, this.size);
        ctx.stroke();
      } else if (this.type === 'debris') {
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
      } else if (this.type === 'confetti') {
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size, -this.size / 2, this.size * 2, this.size);
      }

      ctx.restore();
    }
  }

  class EffectsManager {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      
      this.poolSize = 400;
      this.particles = [];
      for (let i = 0; i < this.poolSize; i++) {
        this.particles.push(new Particle());
      }

      this.shakeIntensity = 0;
      this.shakeDuration = 0;
      this.shakeTimer = 0;
      this.shakeOffsetX = 0;
      this.shakeOffsetY = 0;

      this.chromaticDuration = 0;
      this.chromaticTimer = 0;
      
      this.shockwaves = [];
      this.ambientParticles = [];
      this.initAmbientParticles();
    }

    initAmbientParticles() {
      this.ambientParticles = [];
      for (let i = 0; i < 45; i++) {
        this.ambientParticles.push({
          x: Math.random() * 1280,
          y: Math.random() * 720,
          vx: (Math.random() - 0.5) * 15,
          vy: -15 - Math.random() * 25,
          size: 1 + Math.random() * 3.5,
          color: Math.random() > 0.4 ? '#ffaa00' : '#00f0ff',
          alpha: 0.2 + Math.random() * 0.6,
          isDebris: Math.random() > 0.7
        });
      }
    }

    getParticle() {
      for (let p of this.particles) {
        if (!p.active) return p;
      }
      return null;
    }

    triggerScreenShake(intensity = 8, duration = 0.3) {
      this.shakeIntensity = intensity;
      this.shakeDuration = duration;
      this.shakeTimer = duration;
    }

    triggerChromaticAberration(duration = 0.35) {
      this.chromaticDuration = duration;
      this.chromaticTimer = duration;
    }

    spawnShockwave(x, y, color = '#00f0ff') {
      this.shockwaves.push({
        x, y,
        radius: 10,
        maxRadius: 600,
        color,
        alpha: 1,
        speed: 1200
      });
    }

    spawnTileRotateDust(tileCenterX, tileCenterY, tileSize) {
      const half = tileSize * 0.45;
      for (let i = 0; i < 14; i++) {
        const p = this.getParticle();
        if (!p) break;
        const angle = (i / 14) * Math.PI * 2 + Math.random() * 0.2;
        const dist = half * (0.8 + Math.random() * 0.3);
        const px = tileCenterX + Math.cos(angle) * dist;
        const py = tileCenterY + Math.sin(angle) * dist;
        const speed = 40 + Math.random() * 60;
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;
        p.init(px, py, vx, vy, 2 + Math.random() * 2.5, '#c2aa7f', 0.3 + Math.random() * 0.2, 'circle', 20);
      }
    }

    spawnPathGlow(x, y) {
      const p = this.getParticle();
      if (!p) return;
      const angle = Math.random() * Math.PI * 2;
      const speed = 10 + Math.random() * 25;
      p.init(
        x + (Math.random() - 0.5) * 12,
        y + (Math.random() - 0.5) * 12,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        2 + Math.random() * 2.5,
        Math.random() > 0.3 ? '#ffe600' : '#ffffff',
        0.4 + Math.random() * 0.3,
        'spark'
      );
    }

    spawnFootstepEffect(x, y, isFlipped = false) {
      const count = 4;
      for (let i = 0; i < count; i++) {
        const p = this.getParticle();
        if (!p) break;
        const vx = (Math.random() - 0.5) * 40;
        const vy = isFlipped ? (15 + Math.random() * 30) : (-15 - Math.random() * 30);
        const color = isFlipped ? '#00f0ff' : '#c2aa7f';
        p.init(x, y, vx, vy, 1.5 + Math.random() * 2, color, 0.25, isFlipped ? 'spark' : 'circle');
      }
    }

    spawnTileCrumble(centerX, centerY, size) {
      for (let i = 0; i < 22; i++) {
        const p = this.getParticle();
        if (!p) break;
        const px = centerX + (Math.random() - 0.5) * size * 0.8;
        const py = centerY + (Math.random() - 0.5) * size * 0.8;
        const vx = (Math.random() - 0.5) * 80;
        const vy = 50 + Math.random() * 90;
        p.init(px, py, vx, vy, 3 + Math.random() * 4, '#594b39', 0.5 + Math.random() * 0.3, 'debris', 180);
      }
    }

    spawnRelicBurst(x, y) {
      for (let i = 0; i < 26; i++) {
        const p = this.getParticle();
        if (!p) break;
        const angle = (i / 26) * Math.PI * 2 + Math.random() * 0.2;
        const speed = 70 + Math.random() * 110;
        p.init(
          x, y,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          2.5 + Math.random() * 3,
          Math.random() > 0.4 ? '#00f0ff' : '#ffffff',
          0.5 + Math.random() * 0.3,
          'spark'
        );
      }
    }

    spawnVictoryConfetti() {
      const colors = ['#ffd700', '#ffea75', '#00f0ff', '#f43f5e', '#a855f7', '#ffffff'];
      for (let i = 0; i < 80; i++) {
        const p = this.getParticle();
        if (!p) break;
        const px = Math.random() * 1280;
        const py = -20 - Math.random() * 100;
        const vx = (Math.random() - 0.5) * 120;
        const vy = 120 + Math.random() * 160;
        const c = colors[Math.floor(Math.random() * colors.length)];
        p.init(px, py, vx, vy, 4 + Math.random() * 4, c, 2.0 + Math.random() * 1.5, 'confetti', 40);
      }
    }

    spawnBossCorruptionRipple(cx, cy) {
      this.spawnShockwave(cx, cy, '#ff1744');
      for (let i = 0; i < 30; i++) {
        const p = this.getParticle();
        if (!p) break;
        const angle = Math.random() * Math.PI * 2;
        const speed = 60 + Math.random() * 120;
        p.init(cx, cy, Math.cos(angle) * speed, Math.sin(angle) * speed, 3 + Math.random() * 4, '#ff1744', 0.6, 'spark');
      }
    }

    update(dt, isGravityFlipped = false) {
      if (this.shakeTimer > 0) {
        this.shakeTimer -= dt;
        const progress = this.shakeTimer / this.shakeDuration;
        const curr = this.shakeIntensity * progress;
        this.shakeOffsetX = (Math.random() * 2 - 1) * curr;
        this.shakeOffsetY = (Math.random() * 2 - 1) * curr;
        if (this.shakeTimer <= 0) {
          this.shakeOffsetX = 0;
          this.shakeOffsetY = 0;
        }
      }

      if (this.chromaticTimer > 0) {
        this.chromaticTimer -= dt;
      }

      for (let i = this.shockwaves.length - 1; i >= 0; i--) {
        const sw = this.shockwaves[i];
        sw.radius += sw.speed * dt;
        sw.alpha = Math.max(0, 1 - sw.radius / sw.maxRadius);
        if (sw.radius >= sw.maxRadius || sw.alpha <= 0) {
          this.shockwaves.splice(i, 1);
        }
      }

      for (let p of this.particles) {
        p.update(dt);
      }

      for (let ap of this.ambientParticles) {
        ap.x += ap.vx * dt;
        ap.y += (isGravityFlipped ? -ap.vy : ap.vy) * dt;

        if (ap.y < -20) {
          ap.y = 740;
          ap.x = Math.random() * 1280;
        } else if (ap.y > 740) {
          ap.y = -20;
          ap.x = Math.random() * 1280;
        }
        if (ap.x < -20) ap.x = 1300;
        if (ap.x > 1300) ap.x = -20;
      }
    }

    drawAmbientBackground(isGravityFlipped = false) {
      const ctx = this.ctx;
      ctx.save();
      for (let ap of this.ambientParticles) {
        ctx.globalAlpha = ap.alpha * (isGravityFlipped ? 0.9 : 0.6);
        ctx.fillStyle = isGravityFlipped ? '#00f0ff' : ap.color;
        if (ap.isDebris) {
          ctx.fillRect(ap.x, ap.y, ap.size * 1.5, ap.size * 1.5);
        } else {
          ctx.beginPath();
          ctx.arc(ap.x, ap.y, ap.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    drawShockwaves() {
      const ctx = this.ctx;
      if (this.shockwaves.length === 0) return;
      ctx.save();
      for (let sw of this.shockwaves) {
        ctx.globalAlpha = sw.alpha * 0.7;
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = 6 * sw.alpha;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawParticles() {
      const ctx = this.ctx;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let p of this.particles) {
        if (p.active) p.draw(ctx);
      }
      ctx.restore();
    }
  }

  // Register in global namespace
  window.Astrokalp = window.Astrokalp || {};
  window.Astrokalp.Particle = Particle;
  window.Astrokalp.EffectsManager = EffectsManager;

})(typeof window !== 'undefined' ? window : this);
