/**
 * The Lost Astras — Visual Effects & Particle Systems
 * Atmospheric mist, magical cyan motes, waterfall spray, dust puffs, and sunbeam shafts.
 */
class EffectsManager {
  constructor() {
    this.particles = [];
    this.maxParticles = 350;
    this.ambientMotes = [];
    this.sunbeams = [];
    this.quality = 'high'; // 'high' or 'medium'
    this._initAmbientElements();
  }

  setQuality(q) {
    this.quality = q;
    this.maxParticles = q === 'high' ? 350 : 150;
  }

  _initAmbientElements() {
    // Persistent floating magical motes across the level
    for (let i = 0; i < 45; i++) {
      this.ambientMotes.push({
        x: Math.random() * 4500,
        y: 100 + Math.random() * 700,
        baseY: 100 + Math.random() * 700,
        radius: 1.2 + Math.random() * 2.4,
        speedX: -10 - Math.random() * 20,
        timeOffset: Math.random() * Math.PI * 2,
        alpha: 0.3 + Math.random() * 0.6,
        pulseSpeed: 1.5 + Math.random() * 2
      });
    }

    // Volumetric sunbeam angles
    this.sunbeams = [
      { x: 300, width: 90, alpha: 0.08, angle: 0.3 },
      { x: 800, width: 140, alpha: 0.12, angle: 0.28 },
      { x: 1650, width: 180, alpha: 0.14, angle: 0.32 },
      { x: 2500, width: 120, alpha: 0.10, angle: 0.29 },
      { x: 3400, width: 160, alpha: 0.13, angle: 0.31 }
    ];
  }

  update(dt) {
    // Update active transient particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.gravity) {
        p.vy += p.gravity * dt;
      }
      if (p.drag) {
        p.vx *= Math.pow(p.drag, dt * 60);
        p.vy *= Math.pow(p.drag, dt * 60);
      }
      if (p.grow) {
        p.size += p.grow * dt;
      }
    }

    // Update ambient motes
    const time = performance.now() * 0.001;
    for (let i = 0; i < this.ambientMotes.length; i++) {
      const m = this.ambientMotes[i];
      m.x += m.speedX * dt;
      if (m.x < -50) m.x = 4500;
      m.y = m.baseY + Math.sin(time * m.pulseSpeed + m.timeOffset) * 25;
    }
  }

  // --- Spawners ---

  spawnRunDust(x, y, dir) {
    if (this.particles.length >= this.maxParticles) return;
    this.particles.push({
      x: x + (Math.random() * 6 - 3),
      y: y - 2,
      vx: -dir * (20 + Math.random() * 40),
      vy: -15 - Math.random() * 25,
      size: 3 + Math.random() * 3,
      grow: 6,
      maxLife: 0.25,
      life: 0.25,
      color: 'rgba(210, 230, 215, ',
      drag: 0.85
    });
  }

  spawnJumpDust(x, y) {
    for (let i = 0; i < 6; i++) {
      const angle = (Math.random() * Math.PI) - Math.PI; // upward arc
      const speed = 30 + Math.random() * 70;
      this.particles.push({
        x: x + (Math.random() * 12 - 6),
        y: y - 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.5,
        size: 3.5 + Math.random() * 4,
        grow: 8,
        maxLife: 0.35,
        life: 0.35,
        color: 'rgba(190, 220, 210, ',
        drag: 0.82
      });
    }
  }

  spawnDoubleJumpBurst(x, y) {
    // Expanding cyan astral ring under feet
    this.particles.push({
      x: x,
      y: y + 20,
      vx: 0,
      vy: 10,
      size: 6,
      grow: 70,
      maxLife: 0.35,
      life: 0.35,
      isRing: true,
      color: 'rgba(0, 240, 255, '
    });
    for (let i = 0; i < 8; i++) {
      const angle = (Math.random() * Math.PI) + 0.1; // downward dispersion
      const speed = 40 + Math.random() * 80;
      this.particles.push({
        x: x + (Math.random() * 10 - 5),
        y: y + 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2.5 + Math.random() * 3,
        grow: -1,
        maxLife: 0.3,
        life: 0.3,
        color: 'rgba(110, 245, 255, ',
        drag: 0.88,
        glow: true
      });
    }
  }

  spawnLandingDust(x, y) {
    for (let i = -1; i <= 1; i += 2) {
      for (let j = 0; j < 5; j++) {
        this.particles.push({
          x: x + i * 4,
          y: y - 2,
          vx: i * (40 + Math.random() * 90),
          vy: -20 - Math.random() * 45,
          size: 4 + Math.random() * 4,
          grow: 10,
          maxLife: 0.38,
          life: 0.38,
          color: 'rgba(215, 235, 220, ',
          drag: 0.80
        });
      }
    }
  }

  spawnAstraCollectBurst(x, y) {
    // Radiant starburst of cyan sparks
    for (let i = 0; i < 38; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 60 + Math.random() * 220;
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 3 + Math.random() * 5,
        grow: -2,
        maxLife: 0.75 + Math.random() * 0.4,
        life: 0.75 + Math.random() * 0.4,
        color: 'rgba(0, 245, 255, ',
        drag: 0.91,
        glow: true
      });
    }
    // Expanding magical ring
    this.particles.push({
      x: x,
      y: y,
      vx: 0,
      vy: 0,
      size: 8,
      grow: 120,
      maxLife: 0.55,
      life: 0.55,
      isRing: true,
      color: 'rgba(80, 250, 255, '
    });
  }

  spawnGateBurst(x, y) {
    for (let i = 0; i < 70; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 80 + Math.random() * 320;
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 4 + Math.random() * 6,
        grow: -1.5,
        maxLife: 1.2 + Math.random() * 0.8,
        life: 1.2 + Math.random() * 0.8,
        color: Math.random() > 0.4 ? 'rgba(0, 245, 255, ' : 'rgba(255, 225, 120, ',
        drag: 0.94,
        glow: true
      });
    }
  }

  spawnMist(x, y, w) {
    if (this.particles.length >= this.maxParticles) return;
    this.particles.push({
      x: x + Math.random() * w,
      y: y + (Math.random() * 20 - 10),
      vx: 15 + Math.random() * 25,
      vy: -20 - Math.random() * 40,
      size: 18 + Math.random() * 26,
      grow: 12,
      maxLife: 1.4,
      life: 1.4,
      color: 'rgba(220, 250, 255, ',
      drag: 0.96
    });
  }

  // --- Rendering ---

  drawWorldParticles(ctx, camera) {
    const time = performance.now() * 0.001;

    // 1. Draw Ambient Floating Motes (visible in camera viewport)
    for (let i = 0; i < this.ambientMotes.length; i++) {
      const m = this.ambientMotes[i];
      if (m.x < camera.x - 50 || m.x > camera.x + camera.viewportWidth + 50) continue;

      const alpha = m.alpha * (0.6 + 0.4 * Math.sin(time * 3 + m.timeOffset));
      ctx.save();
      ctx.fillStyle = `rgba(110, 245, 255, ${alpha})`;
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. Draw Transient Particles
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      const progress = p.life / p.maxLife; // 1 down to 0
      const alpha = Math.max(0, Math.min(1, progress));

      ctx.save();
      if (p.isRing) {
        ctx.strokeStyle = `${p.color}${alpha * 0.8})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, p.size), 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = `${p.color}${alpha * 0.75})`;
        if (p.glow) {
          ctx.shadowColor = '#00f0ff';
          ctx.shadowBlur = 10;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.5, p.size), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  drawSunbeams(ctx, camera) {
    if (this.quality !== 'high') return;

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    for (let i = 0; i < this.sunbeams.length; i++) {
      const sb = this.sunbeams[i];
      if (sb.x < camera.x - 300 || sb.x > camera.x + camera.viewportWidth + 300) continue;

      const grad = ctx.createLinearGradient(sb.x, 0, sb.x + 350 * sb.angle, 900);
      grad.addColorStop(0, `rgba(235, 255, 245, ${sb.alpha * 1.5})`);
      grad.addColorStop(0.5, `rgba(190, 250, 240, ${sb.alpha})`);
      grad.addColorStop(1, 'rgba(160, 240, 230, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sb.x, 0);
      ctx.lineTo(sb.x + sb.width, 0);
      ctx.lineTo(sb.x + sb.width + 650 * sb.angle, 1000);
      ctx.lineTo(sb.x + 650 * sb.angle, 1000);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }
}

window.EffectsManager = EffectsManager;
