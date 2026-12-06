/**
 * ASTROKALP – Chapter 1: Gravity Map Rotation
 * Tile Entity: Core puzzle slab representation, mathematical connections,
 * rotation animation, dynamic hint mandalas, and dual-plane levitation rendering.
 */

(function(window) {
  'use strict';

  // Base connections at rotation 0: [North, East, South, West]
  const BASE_CONNECTIONS = {
    straight: [1, 0, 1, 0], // N-S
    corner:   [1, 1, 0, 0], // N-E
    tee:      [1, 1, 0, 1], // N-E-W
    cross:    [1, 1, 1, 1], // N-E-S-W
    end:      [1, 0, 0, 0], // N
    lava:     [0, 0, 0, 0],
    empty:    [0, 0, 0, 0]
  };

  class Tile {
    constructor(config = {}) {
      this.r = config.r || 0;
      this.c = config.c || 0;
      this.type = config.type || 'straight';
      this.rotation = config.rotation || 0;
      this.locked = Boolean(config.locked);
      this.special = config.special || 'none'; // none, cracked, relique, teleport, antigravity
      this.mode = config.mode || 'both';       // both, normal, flipped
      this.portalId = config.portalId || null;
      this.reliqueCollected = false;
      this.crackedBroken = false;

      // Visual & Animation state
      this.currentAngle = (this.rotation * Math.PI) / 180;
      this.targetAngle = this.currentAngle;
      this.animating = false;
      this.animDuration = 0.25;
      this.animTimer = 0;
      this.startAngle = this.currentAngle;

      // Locked shake animation
      this.shakeTimer = 0;
      this.shakeOffsetX = 0;

      // Smart Path-Aware Dynamic Hint State
      this.hintTimer = 0;
      this.hintTargetRot = null;
      this.hintDir = 'CW';      // 'CW' | 'CCW' | '180'
      this.hintLabel = '';       // e.g. "Rotate 90° CW"
      this.hintSpins = 1;

      // Path state
      this.isPath = false;
      this.pathOrder = -1;
      this.brokenEdge = -1;
      this.glowPhase = Math.random() * Math.PI * 2;
    }

    /**
     * Returns current active connections [N, E, S, W] based on type and rotation
     */
    getConnections() {
      const base = BASE_CONNECTIONS[this.type] || [0, 0, 0, 0];
      if (this.crackedBroken) return [0, 0, 0, 0];
      
      const steps = Math.floor(((this.rotation % 360) + 360) % 360 / 90);
      const conn = [...base];
      for (let s = 0; s < steps; s++) {
        const last = conn.pop();
        conn.unshift(last);
      }
      return conn;
    }

    /**
     * Checks if this tile connects in direction dir (0: N, 1: E, 2: S, 3: W)
     */
    connects(dir) {
      const conns = this.getConnections();
      return conns[dir] === 1;
    }

    /**
     * Checks if tile is active under specified gravity mode
     */
    isActiveInGravity(gravityMode) {
      if (this.type === 'lava' || this.type === 'empty' || this.crackedBroken) return false;
      if (this.mode === 'both') return true;
      return this.mode === gravityMode;
    }

    /**
     * Rotate tile 90 degrees (dir: +1 CW, -1 CCW)
     */
    rotate(dir = 1) {
      if (this.locked || this.type === 'empty' || this.type === 'lava' || this.crackedBroken) {
        if (this.locked) {
          this.shakeTimer = 0.28;
        }
        return false;
      }

      const deltaDeg = dir * 90;
      this.rotation = ((this.rotation + deltaDeg) % 360 + 360) % 360;
      this.startAngle = this.currentAngle;
      this.targetAngle += (dir * Math.PI) / 2;
      this.animTimer = 0;
      this.animating = true;

      // Dismiss hint if player correctly aligned this tile
      if (this.hintTimer > 0 && this.rotation === this.hintTargetRot) {
        this.hintTimer = 0;
        this.hintTargetRot = null;
      }
      return true;
    }

    setRotation(rot) {
      this.rotation = ((rot % 360) + 360) % 360;
      this.currentAngle = (this.rotation * Math.PI) / 180;
      this.targetAngle = this.currentAngle;
      this.animating = false;
    }

    /**
     * Trigger smart dynamic hint on this tile
     * @param {number} targetRot - The target orientation in degrees
     * @param {string} dir - 'CW' | 'CCW' | '180'
     * @param {string} label - Formatted instruction, e.g. "Rotate 90° CW"
     * @param {number} duration - Seconds to display (default 3.0)
     */
    triggerHint(targetRot, dir = 'CW', label = 'Rotate 90° CW', duration = 3.0) {
      this.hintTargetRot = targetRot;
      this.hintDir = dir;
      this.hintLabel = label;
      this.hintTimer = duration;
    }

    update(dt) {
      this.glowPhase += dt * 3.5;

      // Rotation interpolation with smooth ease-out
      if (this.animating) {
        this.animTimer += dt;
        const t = Math.min(1, this.animTimer / this.animDuration);
        const ease = 1 - Math.pow(1 - t, 3);
        this.currentAngle = this.startAngle + (this.targetAngle - this.startAngle) * ease;
        if (t >= 1) {
          this.animating = false;
          this.currentAngle = this.targetAngle;
        }
      }

      // Locked shake
      if (this.shakeTimer > 0) {
        this.shakeTimer -= dt;
        this.shakeOffsetX = Math.sin(this.shakeTimer * 45) * 5;
        if (this.shakeTimer <= 0) this.shakeOffsetX = 0;
      }

      // Dynamic Hint countdown
      if (this.hintTimer > 0) {
        this.hintTimer -= dt;
        if (this.hintTimer <= 0) {
          this.hintTargetRot = null;
          this.hintLabel = '';
        }
      }
    }

    draw(ctx, x, y, size, gravityMode = 'normal') {
      ctx.save();
      ctx.translate(x + size / 2 + this.shakeOffsetX, y + size / 2);

      const isFlipped = gravityMode === 'flipped';
      const isActive = this.isActiveInGravity(gravityMode);

      // 1. Base Slab (Sandstone vs Cyan Levitation Slab)
      this.drawTileBase(ctx, size, isActive, isFlipped);

      // 2. Conduits rotated to current animated angle
      ctx.save();
      ctx.rotate(this.currentAngle);

      if (this.type !== 'lava' && this.type !== 'empty') {
        this.drawConduits(ctx, size, isActive, isFlipped);
      } else if (this.type === 'lava') {
        this.drawLava(ctx, size);
      }

      ctx.restore();

      // 3. Overlays (Anti-Gravity rings, Chains, Reliques, Portals, Cracked, Mandala Hint)
      this.drawOverlays(ctx, size, isActive, isFlipped);

      ctx.restore();
    }

    drawTileBase(ctx, size, isActive, isFlipped) {
      const half = size / 2 - (size < 35 ? 1 : 2);
      const r = Math.min(8, Math.max(2, Math.floor(size * 0.12)));

      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
      ctx.shadowBlur = Math.min(12, Math.max(3, Math.floor(size * 0.2)));
      ctx.shadowOffsetY = Math.min(5, Math.max(1, Math.floor(size * 0.08)));

      let grad;
      if (this.mode === 'flipped' || this.special === 'antigravity') {
        grad = ctx.createLinearGradient(-half, -half, half, half);
        grad.addColorStop(0, isActive ? '#281c3c' : '#140f20');
        grad.addColorStop(0.5, isActive ? '#1c132c' : '#0e0a16');
        grad.addColorStop(1, isActive ? '#120b1e' : '#07050b');
      } else if (this.type === 'lava') {
        grad = ctx.createLinearGradient(-half, -half, half, half);
        grad.addColorStop(0, '#361208');
        grad.addColorStop(0.5, '#220a04');
        grad.addColorStop(1, '#110402');
      } else {
        grad = ctx.createLinearGradient(-half, -half, half, half);
        grad.addColorStop(0, '#544636');
        grad.addColorStop(0.4, '#3e3325');
        grad.addColorStop(0.8, '#2a2217');
        grad.addColorStop(1, '#1a140d');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(-half, -half, half * 2, half * 2, r);
      ctx.fill();

      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      // 3D Stone Bevel Highlight
      ctx.strokeStyle = (this.special === 'antigravity' || this.mode === 'flipped')
        ? (isActive ? 'rgba(0, 240, 255, 0.4)' : 'rgba(0, 240, 255, 0.15)')
        : (this.locked ? 'rgba(120, 110, 100, 0.3)' : 'rgba(255, 242, 168, 0.35)');
      ctx.lineWidth = size < 35 ? 1 : 1.5;
      ctx.stroke();

      // Inset carved border
      const inset = Math.min(5, Math.max(2, Math.floor(size * 0.08)));
      ctx.strokeStyle = (this.special === 'antigravity' || this.mode === 'flipped')
        ? (isActive ? 'rgba(0, 240, 255, 0.65)' : 'rgba(0, 240, 255, 0.2)')
        : (this.locked ? 'rgba(100, 90, 80, 0.4)' : 'rgba(223, 168, 54, 0.45)');
      ctx.lineWidth = size < 35 ? 1 : 1.5;
      ctx.strokeRect(-half + inset, -half + inset, (half - inset) * 2, (half - inset) * 2);

      // Carved Indian Lotus Petals in corners for medium to large tiles
      if (size >= 35 && this.type !== 'lava' && this.type !== 'empty') {
        ctx.fillStyle = (this.special === 'antigravity' || this.mode === 'flipped')
          ? (isActive ? 'rgba(0, 240, 255, 0.35)' : 'rgba(0, 240, 255, 0.1)')
          : (this.locked ? 'rgba(90, 80, 70, 0.3)' : 'rgba(223, 168, 54, 0.35)');
        const cOff = half - inset - 3;
        const pRad = 2.5;
        for (let sx of [-1, 1]) {
          for (let sy of [-1, 1]) {
            ctx.beginPath();
            ctx.arc(sx * cOff, sy * cOff, pRad, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Stasis shadow on inactive plane tiles
      if (!isActive && this.type !== 'empty' && this.type !== 'lava') {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.fillRect(-half, -half, half * 2, half * 2);
      }
    }

    drawConduits(ctx, size, isActive, isFlipped) {
      const half = size / 2;
      const base = BASE_CONNECTIONS[this.type] || [0,0,0,0];
      const conduitWidth = size * 0.28;

      // Deep carved groove channel with ambient shadow
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'round';
      ctx.lineWidth = conduitWidth;
      ctx.strokeStyle = '#100b07';

      this.renderPathSegments(ctx, base, half);
      ctx.stroke();

      ctx.lineWidth = conduitWidth - 4;
      ctx.strokeStyle = '#080503';
      ctx.stroke();

      // Golden incandescent conduit
      if (this.isPath && isActive) {
        ctx.save();
        // Rich golden bloom
        ctx.lineWidth = conduitWidth - 4;
        ctx.strokeStyle = '#ffd700';
        ctx.shadowColor = '#ffd700';
        ctx.shadowBlur = 18;
        this.renderPathSegments(ctx, base, half);
        ctx.stroke();

        // Incandescent molten white-gold core
        ctx.lineWidth = conduitWidth * 0.45;
        ctx.strokeStyle = '#ffffff';
        ctx.shadowColor = '#fff2a8';
        ctx.shadowBlur = 8;
        ctx.stroke();
        ctx.restore();
      } else if (isActive) {
        const pulse = 0.32 + 0.16 * Math.sin(this.glowPhase);
        ctx.lineWidth = conduitWidth * 0.32;
        ctx.strokeStyle = (this.special === 'antigravity' || this.mode === 'flipped')
          ? `rgba(0, 240, 255, ${pulse + 0.3})`
          : `rgba(223, 168, 54, ${pulse})`;
        this.renderPathSegments(ctx, base, half);
        ctx.stroke();
      }
    }

    renderPathSegments(ctx, base, half) {
      ctx.beginPath();
      if (this.type === 'straight') {
        ctx.moveTo(0, -half);
        ctx.lineTo(0, half);
      } else if (this.type === 'corner') {
        ctx.moveTo(0, -half);
        ctx.quadraticCurveTo(0, 0, half, 0);
      } else if (this.type === 'tee') {
        ctx.moveTo(-half, 0);
        ctx.lineTo(half, 0);
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -half);
      } else if (this.type === 'cross') {
        ctx.moveTo(-half, 0);
        ctx.lineTo(half, 0);
        ctx.moveTo(0, -half);
        ctx.lineTo(0, half);
      } else if (this.type === 'end') {
        ctx.moveTo(0, -half);
        ctx.lineTo(0, 0);
        ctx.arc(0, 0, half * 0.2, 0, Math.PI * 2);
      }
    }

    drawLava(ctx, size) {
      const half = size / 2 - 3;
      const pulse = Math.sin(this.glowPhase * 2) * 0.15;
      
      // Sunken pit background
      const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, half);
      grad.addColorStop(0, '#fffbeb');
      grad.addColorStop(0.2, '#f59e0b');
      grad.addColorStop(0.55, '#dc2626');
      grad.addColorStop(0.85, '#7f1d1d');
      grad.addColorStop(1, '#2b0707');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(-half, -half, half * 2, half * 2, 6);
      ctx.fill();

      // Cooled basalt crust patches floating on magma
      ctx.fillStyle = '#1c0a06';
      ctx.beginPath();
      // Island 1
      ctx.arc(-half * 0.4, -half * 0.35, half * 0.35, 0, Math.PI * 2);
      // Island 2
      ctx.arc(half * 0.45, half * 0.3, half * 0.3, 0, Math.PI * 2);
      // Island 3
      ctx.arc(-half * 0.2, half * 0.45, half * 0.22, 0, Math.PI * 2);
      ctx.fill();

      // Molten veins and glowing cracks
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.8;
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(-half * 0.6, 0);
      ctx.quadraticCurveTo(-half * 0.1, -half * 0.2, half * 0.1, 0);
      ctx.quadraticCurveTo(half * 0.3, half * 0.3, half * 0.6, half * 0.1);
      ctx.stroke();

      // Pulsing magma bubble
      const bubbleRad = 5 + pulse * 4;
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(half * 0.15, -half * 0.25, bubbleRad, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    drawOverlays(ctx, size, isActive, isFlipped) {
      const half = size / 2;

      // 1. Anti-Gravity Celestial Mandala Vortex (Cyan magic ring)
      if (this.special === 'antigravity' || this.mode === 'flipped') {
        ctx.save();
        const pulse = Math.sin(this.glowPhase * 2.5) * 0.2;
        const ringRadius = size * 0.33 * (1 + pulse);

        ctx.strokeStyle = isActive ? '#00f0ff' : 'rgba(0, 240, 255, 0.3)';
        ctx.lineWidth = isActive ? 2.5 : 1.5;
        if (isActive) {
          ctx.shadowColor = '#00f0ff';
          ctx.shadowBlur = 16;
        }

        // Concentric levitation circles
        ctx.beginPath();
        ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, ringRadius * 0.65, 0, Math.PI * 2);
        ctx.stroke();

        // 8 Cardinal/Diagonal Tick Marks
        for (let i = 0; i < 8; i++) {
          const ang = (i * Math.PI) / 4 + (this.glowPhase * 0.8);
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * (ringRadius - 3), Math.sin(ang) * (ringRadius - 3));
          ctx.lineTo(Math.cos(ang) * (ringRadius + 4), Math.sin(ang) * (ringRadius + 4));
          ctx.stroke();
        }

        ctx.fillStyle = isActive ? '#00f0ff' : 'rgba(0, 240, 255, 0.35)';
        ctx.font = `bold ${Math.floor(size * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('⬡', 0, 0);
        ctx.restore();
      }

      // 2. Teleport Void Portals (Cosmic Accretion Disk)
      if (this.special === 'teleport') {
        ctx.save();
        const rot = this.glowPhase * 2.5;
        ctx.rotate(rot);
        const portalGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, size * 0.34);
        portalGrad.addColorStop(0, '#ffffff');
        portalGrad.addColorStop(0.3, '#00f0ff');
        portalGrad.addColorStop(0.65, '#a855f7');
        portalGrad.addColorStop(0.9, '#6b21a8');
        portalGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = portalGrad;
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.34, 0, Math.PI * 2);
        ctx.fill();

        // Spiral Arms
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let a = 0; a < Math.PI * 2; a += Math.PI) {
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(Math.cos(a + 1) * (size * 0.2), Math.sin(a + 1) * (size * 0.2), Math.cos(a + 2) * (size * 0.3), Math.sin(a + 2) * (size * 0.3));
        }
        ctx.stroke();
        ctx.restore();
      }

      // 3. Relique Diamond Gem
      if (this.special === 'relique' && !this.reliqueCollected) {
        ctx.save();
        const floatY = Math.sin(this.glowPhase * 2) * 5;
        ctx.translate(0, floatY);
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 15;
        
        const dSize = size * 0.2;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(0, -dSize);
        ctx.lineTo(dSize * 0.75, 0);
        ctx.lineTo(0, dSize);
        ctx.lineTo(-dSize * 0.75, 0);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(0, -dSize * 0.8);
        ctx.lineTo(dSize * 0.4, 0);
        ctx.lineTo(0, dSize * 0.3);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 4. Cracked Steps (Fissure or Crumble)
      if (this.special === 'cracked') {
        if (this.crackedBroken) {
          ctx.fillStyle = '#060408';
          ctx.fillRect(-half + 4, -half + 4, (half - 4) * 2, (half - 4) * 2);
        } else {
          ctx.strokeStyle = 'rgba(255, 200, 150, 0.6)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-half * 0.6, -half * 0.6);
          ctx.lineTo(-half * 0.1, -half * 0.1);
          ctx.lineTo(half * 0.2, -half * 0.4);
          ctx.lineTo(half * 0.6, half * 0.5);
          ctx.stroke();
        }
      }

      // 5. Locked Tile Chains and Iron Padlock
      if (this.locked) {
        ctx.save();
        ctx.strokeStyle = 'rgba(70, 60, 50, 0.9)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-half + 6, -half + 6);
        ctx.lineTo(half - 6, half - 6);
        ctx.moveTo(half - 6, -half + 6);
        ctx.lineTo(-half + 6, half - 6);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(180, 160, 140, 0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();

        const lockSize = size * 0.22;
        ctx.fillStyle = '#b48c36';
        ctx.fillRect(-lockSize / 2, -lockSize / 4, lockSize, lockSize * 0.75);
        ctx.strokeStyle = '#8c6e2d';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, -lockSize / 4, lockSize * 0.35, Math.PI, 0);
        ctx.stroke();
        ctx.fillStyle = '#1c1507';
        ctx.beginPath();
        ctx.arc(0, lockSize * 0.1, 2.5, 0, Math.PI * 2);
        ctx.rect(-1.5, lockSize * 0.1, 3, 5);
        ctx.fill();
        ctx.restore();
      }

      // 6. SMART DYNAMIC HINT MANDALA & INTUITIVE CURVED ARROW
      if (this.hintTimer > 0) {
        this.drawHintMandala(ctx, size);
      }
    }

    /**
     * Renders Pulsing Golden Mandala Aura with Curved Arrow & Instruction Badge
     */
    drawHintMandala(ctx, size) {
      const half = size / 2;
      ctx.save();

      const pulse = 1 + 0.12 * Math.sin(this.glowPhase * 4);
      const rotSpin = this.glowPhase * (this.hintDir === 'CCW' ? -1.5 : 1.5);

      // A. Outer Pulsing Golden Mandala Aura Ring
      ctx.save();
      ctx.rotate(rotSpin);
      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = '#ffd700';
      ctx.shadowBlur = 18;

      // 8-Pointed Star Mandala Rays
      const rayDist = half * 0.85 * pulse;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const outerX = Math.cos(ang) * rayDist;
        const outerY = Math.sin(ang) * rayDist;
        const innerX = Math.cos(ang + Math.PI / 8) * (rayDist * 0.7);
        const innerY = Math.sin(ang + Math.PI / 8) * (rayDist * 0.7);
        if (i === 0) ctx.moveTo(outerX, outerY);
        else ctx.lineTo(outerX, outerY);
        ctx.lineTo(innerX, innerY);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // B. Curved Arrow Indicator (Clockwise or Counter-Clockwise)
      ctx.save();
      const arrowRadius = half * 0.52;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3.5;
      ctx.shadowColor = '#ffd700';
      ctx.shadowBlur = 10;
      ctx.lineCap = 'round';

      ctx.beginPath();
      if (this.hintDir === 'CCW') {
        // Counter-Clockwise Arc from 0 to -1.4 PI
        ctx.arc(0, 0, arrowRadius, 0, -1.35 * Math.PI, true);
        ctx.stroke();
        // Arrowhead at endpoint
        const endAng = -1.35 * Math.PI;
        const ex = Math.cos(endAng) * arrowRadius;
        const ey = Math.sin(endAng) * arrowRadius;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex - 7, ey + 4);
        ctx.lineTo(ex - 1, ey + 9);
        ctx.closePath();
        ctx.fill();
      } else {
        // Clockwise Arc from -Math.PI to 0.35 PI
        ctx.arc(0, 0, arrowRadius, -Math.PI, 0.35 * Math.PI, false);
        ctx.stroke();
        // Arrowhead at endpoint
        const endAng = 0.35 * Math.PI;
        const ex = Math.cos(endAng) * arrowRadius;
        const ey = Math.sin(endAng) * arrowRadius;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex + 4, ey - 7);
        ctx.lineTo(ex + 9, ey - 1);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // C. Instruction Pill Badge: e.g. "Rotate 90° CW"
      if (this.hintLabel) {
        ctx.save();
        const badgeY = half * 0.72;
        const badgeW = size * 0.88;
        const badgeH = 18;

        // Background pill
        ctx.fillStyle = 'rgba(20, 14, 8, 0.94)';
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 1.5;
        ctx.shadowColor = '#ffd700';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.roundRect(-badgeW / 2, badgeY - badgeH / 2, badgeW, badgeH, 6);
        ctx.fill();
        ctx.stroke();

        // Text
        ctx.shadowColor = 'transparent';
        ctx.fillStyle = '#fff2a8';
        ctx.font = 'bold 9px var(--font-title)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.hintLabel.toUpperCase(), 0, badgeY);
        ctx.restore();
      }

      ctx.restore();
    }
  }

  // Register in global namespace
  window.Astrokalp = window.Astrokalp || {};
  window.Astrokalp.BASE_CONNECTIONS = BASE_CONNECTIONS;
  window.Astrokalp.Tile = Tile;

})(typeof window !== 'undefined' ? window : this);
