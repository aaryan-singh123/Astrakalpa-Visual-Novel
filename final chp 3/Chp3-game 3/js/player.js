/**
 * ASTROKALP – Chapter 1: Gravity Map Rotation
 * Aariv Entity: Warrior hero with glowing Palm Mark, flowing scarf physics,
 * procedural pixel-art sprite rendering (idle, sprint, ceiling walk, warp),
 * and waypoint path navigation.
 */

(function(window) {
  'use strict';

  class Player {
    constructor(effects, audio) {
      this.effects = effects;
      this.audio = audio;

      this.x = 0;
      this.y = 0;
      this.width = 44;
      this.height = 68;
      this.facing = 1;
      this.state = 'IDLE';
      this.gravityFlipped = false;

      this.waypoints = [];
      this.waypointIndex = 0;
      this.speed = 220;
      this.isRunning = false;
      this.onRunComplete = null;
      this.onRunFail = null;

      this.animTimer = 0;
      this.stepTimer = 0;
      this.frame = 0;
      this.isVoidFalling = false;
      this.voidFallTimer = 0;

      this.scarfNodes = [
        { x: 0, y: 0 },
        { x: 0, y: 0 },
        { x: 0, y: 0 },
        { x: 0, y: 0 }
      ];
    }

    resetToStart(grid, gravityFlipped = false) {
      this.isRunning = false;
      this.state = 'IDLE';
      this.alpha = 1.0;
      this.gravityFlipped = gravityFlipped;
      this.waypoints = [];
      this.waypointIndex = 0;

      let b;
      if (typeof grid.getStartPlatformBounds === 'function') {
        b = grid.getStartPlatformBounds();
      } else {
        const startR = grid.start.r;
        const startC = grid.start.c;
        const startTileX = grid.boardX + startC * grid.tileSize;
        const startTileY = grid.boardY + startR * grid.tileSize;
        const platW = Math.max(50, Math.min(76, Math.round(grid.tileSize * 0.9)));
        const platH = Math.max(50, Math.min(76, Math.round(grid.tileSize * 0.9)));
        b = {
          x: startTileX - platW - 12,
          y: startTileY + (grid.tileSize - platH) / 2,
          w: platW,
          h: platH,
          centerX: startTileX - platW / 2 - 12
        };
      }

      this.x = b.centerX;
      this.y = b.y + b.h - 18;
      this.facing = 1;

      for (let node of this.scarfNodes) {
        node.x = this.x - this.facing * 10;
        node.y = this.y - 12;
      }
    }

    startRun(waypoints, onComplete, onFail) {
      if (!waypoints || waypoints.length === 0) return;
      this.waypoints = waypoints;
      this.waypointIndex = 0;
      this.isRunning = true;
      this.state = 'SPRINT';
      this.onRunComplete = onComplete;
      this.onRunFail = onFail;
    }

    update(dt, grid) {
      this.animTimer += dt;
      this.frame = Math.floor(this.animTimer * 10) % 4;

      const neckX = this.x - this.facing * 8;
      const neckY = this.y - 14;

      this.scarfNodes[0].x = neckX;
      this.scarfNodes[0].y = neckY;

      for (let i = 1; i < this.scarfNodes.length; i++) {
        const prev = this.scarfNodes[i - 1];
        const curr = this.scarfNodes[i];
        const windWave = Math.sin(this.animTimer * 12 + i) * 4;
        const targetX = prev.x - this.facing * (8 + (this.isRunning ? 4 : 0));
        const targetY = prev.y + (-4 + windWave);

        curr.x += (targetX - curr.x) * Math.min(1, dt * 18);
        curr.y += (targetY - curr.y) * Math.min(1, dt * 18);
      }

      if (!this.isRunning) return;

      if (this.waypointIndex < this.waypoints.length) {
        const wp = this.waypoints[this.waypointIndex];
        const targetX = grid.boardX + wp.c * grid.tileSize + grid.tileSize / 2;
        const targetY = grid.boardY + wp.r * grid.tileSize + grid.tileSize / 2;

        const dx = targetX - this.x;
        const dy = targetY - this.y;
        const dist = Math.hypot(dx, dy);

        if (Math.abs(dx) > 2) {
          this.facing = dx > 0 ? 1 : -1;
        }

        this.stepTimer += dt;
        if (this.stepTimer > 0.18) {
          this.stepTimer = 0;
          if (this.audio) this.audio.playFootstep(false);
          if (this.effects) {
            const footY = this.y + this.height / 2;
            this.effects.spawnFootstepEffect(this.x, footY, false);
          }
        }

        const step = this.speed * dt;
        if (dist <= step) {
          this.x = targetX;
          this.y = targetY;
          this.onReachedTile(wp.tile, grid);
          this.waypointIndex++;
        } else {
          this.x += (dx / dist) * step;
          this.y += (dy / dist) * step;
        }
      } else {
        const exitCenter = (grid && grid.getExitPlatformCenter) ? grid.getExitPlatformCenter() : {
          x: grid.boardX + grid.exit.c * grid.tileSize + grid.tileSize + 30,
          y: grid.boardY + grid.exit.r * grid.tileSize + grid.tileSize / 2
        };
        const exitPlatformX = exitCenter.x;
        const exitPlatformY = exitCenter.y;

        const dx = exitPlatformX - this.x;
        const dy = exitPlatformY - this.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 4) {
          this.x += (dx / dist) * this.speed * dt;
          this.y += (dy / dist) * this.speed * dt;
        } else {
          this.isRunning = false;
          this.state = 'VICTORY';
          if (this.onRunComplete) {
            const cb = this.onRunComplete;
            this.onRunComplete = null;
            cb();
          }
        }
      }
    }

    getCurrentTile() {
      if (!this.isRunning || this.waypointIndex >= this.waypoints.length) return null;
      const wp = this.waypoints[this.waypointIndex];
      return wp ? wp.tile : null;
    }

    triggerVoidFall(onComplete) {
      this.isRunning = false;
      this.state = 'VOID_FALL';
      this.isVoidFalling = true;
      this.voidFallTimer = 0.6;
      if (this.effects) {
        this.effects.triggerScreenShake(14, 0.5);
        this.effects.spawnShockwave(this.x, this.y, '#ef4444');
      }
      if (this.audio) {
        this.audio.playLavaBurn();
      }
      setTimeout(() => {
        this.isVoidFalling = false;
        if (onComplete) onComplete();
      }, 600);
    }

    onReachedTile(tile, grid) {
      if (!tile) return;

      // Dual-plane Anti-Gravity Inversion transition
      if (tile.special === 'antigravity') {
        this.gravityFlipped = true;
        this.state = 'CEILING_WALK';
        if (this.audio) this.audio.playGravityFlip();
        if (this.effects) {
          this.effects.spawnShockwave(this.x, this.y, '#00f0ff');
          this.effects.triggerScreenShake(7, 0.3);
        }
      }

      if (tile.special === 'relique' && !tile.reliqueCollected) {
        tile.reliqueCollected = true;
        if (this.audio) this.audio.playRelicPickup();
        if (this.effects) this.effects.spawnRelicBurst(this.x, this.y);
      }

      if (tile.special === 'cracked' && !tile.crackedBroken) {
        tile.crackedBroken = true;
        if (this.audio) this.audio.playTileCrumble();
        if (this.effects) {
          this.effects.spawnTileCrumble(this.x, this.y, grid.tileSize);
        }
      }

      if (tile.special === 'teleport' && tile.portalId !== null) {
        if (this.audio) this.audio.playTeleport();
        if (this.effects) this.effects.spawnShockwave(this.x, this.y, '#a855f7');
      }
    }

    draw(ctx) {
      ctx.save();
      if (this.alpha !== undefined && this.alpha < 1) {
        ctx.globalAlpha = Math.max(0, Math.min(1, this.alpha));
      }
      ctx.translate(this.x, this.y);

      if (!this.isRunning && !this.isVoidFalling) {
        const breathe = Math.sin(this.animTimer * 2.5) * 1.5;
        ctx.translate(0, breathe);
      }

      if (this.isVoidFalling) {
        const fallScale = Math.max(0.1, this.voidFallTimer / 0.6);
        ctx.scale(fallScale, fallScale);
        ctx.globalAlpha = fallScale;
        ctx.rotate((0.6 - this.voidFallTimer) * 12);
      }

      // Character always remains upright even when gravity is inverted
      ctx.scale(this.facing, 1);

      this.drawScarf(ctx);
      this.drawLegs(ctx);
      this.drawTorso(ctx);
      this.drawArms(ctx);
      this.drawHead(ctx);

      ctx.restore();
    }

    drawScarf(ctx) {
      ctx.save();
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(0, -14);
      for (let node of this.scarfNodes) {
        const relX = (node.x - this.x) * this.facing;
        const relY = node.y - this.y;
        ctx.lineTo(relX, relY);
      }
      ctx.stroke();

      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    drawLegs(ctx) {
      ctx.save();
      const stride = this.isRunning ? Math.sin(this.frame * Math.PI * 0.5) * 12 : 0;

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-8 - stride * 0.5, 4, 6, 16);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-9 - stride * 0.5, 18, 8, 8);

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(2 + stride * 0.5, 4, 6, 16);
      ctx.fillStyle = '#5c270b';
      ctx.fillRect(2 + stride * 0.5, 18, 8, 8);

      ctx.restore();
    }

    drawTorso(ctx) {
      ctx.save();
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(-10, -12, 20, 18);

      ctx.fillStyle = '#ffd700';
      ctx.fillRect(-10, 2, 20, 4);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-2, -10, 4, 12);
      ctx.restore();
    }

    drawArms(ctx) {
      ctx.save();
      const armSwing = this.isRunning ? Math.sin(this.frame * Math.PI * 0.5) * 8 : 0;

      ctx.fillStyle = '#ffd700';
      ctx.fillRect(-14, -14, 6, 8);
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(-13, -8, 5, 12);

      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(8, -14, 6, 8);
      ctx.fillStyle = '#1e40af';
      ctx.fillRect(9 + armSwing * 0.3, -8, 5, 12);

      ctx.save();
      const palmX = 14 + armSwing * 0.3;
      const palmY = -2;
      const palmPulse = Math.sin(this.animTimer * 5) * 0.25;

      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 14 + palmPulse * 8;
      ctx.fillStyle = '#00f0ff';
      ctx.beginPath();
      ctx.arc(palmX, palmY, 4.5 * (1 + palmPulse), 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(palmX, palmY, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();
    }

    drawHead(ctx) {
      ctx.save();
      ctx.fillStyle = '#d4a373';
      ctx.fillRect(-6, -20, 12, 10);

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(1, -17, 3, 2);

      ctx.fillStyle = '#09080d';
      ctx.fillRect(-8, -26, 16, 8);
      ctx.beginPath();
      ctx.moveTo(-8, -26);
      ctx.lineTo(-12, -32);
      ctx.lineTo(-4, -26);
      ctx.lineTo(0, -35);
      ctx.lineTo(5, -26);
      ctx.lineTo(10, -32);
      ctx.lineTo(8, -24);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#2563eb';
      ctx.fillRect(-8, -14, 16, 5);
      ctx.fillStyle = '#ffd700';
      ctx.fillRect(-2, -14, 4, 5);
      ctx.restore();
    }
  }

  // Register in global namespace
  window.Astrokalp = window.Astrokalp || {};
  window.Astrokalp.Player = Player;

})(typeof window !== 'undefined' ? window : this);
