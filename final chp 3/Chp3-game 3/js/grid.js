/**
 * ASTROKALP – Chapter 1: Gravity Map Rotation
 * Grid Manager: 2D puzzle board layout, tile matrix, Start & Exit platforms,
 * 3D gravity flip rendering (0.6s cooldown), 10-move Undo history,
 * Asur corruption outer-tile auto-rotation with 80% path protection, and frost freeze VFX.
 */

(function(window) {
  'use strict';

  class Grid {
    constructor(levelData, effects, audio, sprites = null) {
      this.effects = effects;
      this.audio = audio;
      this.sprites = sprites;
      this.undoStack = [];
      this.maxUndo = 10;

      // Gravity Flip State
      this.flipProgress = 0;
      this.isFlipping = false;
      this.flipDuration = 0.45;
      this.flipTimer = 0;
      this.flipCooldown = 0; // 0.6s cooldown to prevent spamming

      // Boss Freeze Effect
      this.frostFreezeTimer = 0;

      this.tileSize = 80;
      this.boardX = 0;
      this.boardY = 0;

      this.cursorR = 0;
      this.cursorC = 0;
      this.cursorActive = false;

      this.loadLevel(levelData);
    }

    loadLevel(levelData) {
      const TileClass = (window.Astrokalp && window.Astrokalp.Tile);
      this.level = levelData;
      this.size = levelData.size || 5;
      this.rows = this.size;
      this.cols = this.size;
      this.start = levelData.start || { r: 1, c: 0, entrySide: 3 };
      this.exit = levelData.exit || { r: 3, c: 4, exitSide: 1 };
      this.undoStack = [];
      this.flipCooldown = 0;
      this.frostFreezeTimer = 0;

      this.tiles = [];
      for (let r = 0; r < this.rows; r++) {
        this.tiles[r] = [];
        for (let c = 0; c < this.cols; c++) {
          const raw = (levelData.grid && levelData.grid[r] && levelData.grid[r][c]) || {};
          this.tiles[r][c] = new TileClass({
            r, c,
            type: raw.type || 'straight',
            rotation: raw.rotation || 0,
            locked: raw.locked || false,
            special: raw.special || 'none',
            mode: raw.mode || 'both',
            portalId: raw.portalId || null
          });
        }
      }

      this.computeLayout(1280, 720);
    }

    computeLayout(canvasWidth, canvasHeight) {
      // Dynamic scaling for large labyrinth boards up to 20x20
      const wRatio = this.cols >= 15 ? 0.70 : (this.cols >= 8 ? 0.64 : 0.58);
      const hRatio = this.rows >= 15 ? 0.75 : (this.rows >= 8 ? 0.70 : 0.65);
      const availableW = canvasWidth * wRatio;
      const availableH = canvasHeight * hRatio;

      this.tileSize = Math.min(
        Math.floor(availableW / this.cols),
        Math.floor(availableH / this.rows),
        96
      );

      const totalBoardW = this.cols * this.tileSize;
      const totalBoardH = this.rows * this.tileSize;

      this.boardX = Math.floor((canvasWidth - totalBoardW) / 2);
      this.boardY = Math.floor((canvasHeight - totalBoardH) / 2 + (this.rows >= 15 ? 4 : 10));
    }

    getTile(r, c) {
      if (r >= 0 && r < this.rows && c >= 0 && c < this.cols) {
        return this.tiles[r][c];
      }
      return null;
    }

    findPortalPair(portalId, currR, currC) {
      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          if (r === currR && c === currC) continue;
          const tile = this.tiles[r][c];
          if (tile.special === 'teleport' && tile.portalId === portalId) {
            return tile;
          }
        }
      }
      return null;
    }

    handleClick(px, py, dir = 1) {
      if (this.isFlipping) return null;

      const c = Math.floor((px - this.boardX) / this.tileSize);
      const r = Math.floor((py - this.boardY) / this.tileSize);

      const tile = this.getTile(r, c);
      if (!tile) return null;

      if (tile.locked) {
        if (this.audio) this.audio.playLockedClick();
        tile.rotate(dir);
        return { rotated: false, tile, locked: true };
      }

      this.pushUndo({ r, c, prevRot: tile.rotation });

      const success = tile.rotate(dir);
      if (success) {
        if (this.audio) this.audio.playTileRotate();
        const centerX = this.boardX + c * this.tileSize + this.tileSize / 2;
        const centerY = this.boardY + r * this.tileSize + this.tileSize / 2;
        if (this.effects) this.effects.spawnTileRotateDust(centerX, centerY, this.tileSize);
      }

      return { rotated: success, tile, locked: false };
    }

    pushUndo(move) {
      this.undoStack.push(move);
      if (this.undoStack.length > this.maxUndo) {
        this.undoStack.shift();
      }
    }

    undo() {
      if (this.undoStack.length === 0) return null;
      const move = this.undoStack.pop();
      const tile = this.getTile(move.r, move.c);
      if (tile) {
        tile.setRotation(move.prevRot);
        if (this.audio) this.audio.playTileRotate();
        return tile;
      }
      return null;
    }

    canFlipGravity() {
      return !this.isFlipping && this.flipCooldown <= 0;
    }

    triggerGravityFlip(onComplete) {
      if (!this.canFlipGravity()) return false;
      this.isFlipping = true;
      this.flipTimer = 0;
      this.flipCooldown = 0.6; // Enforce 0.6s cooldown
      this.onFlipComplete = onComplete;
      return true;
    }

    setFrostFreeze(duration = 8.0) {
      this.frostFreezeTimer = duration;
    }

    /**
     * Deterministic Boss Auto-Rotate (Asur Corruption):
     * Selects 2 non-critical outer perimeter tiles that are unlocked and rotatable.
     * Never rotates locked tiles, start, exit, lava, empty,
     * or active conduit tiles if path formation is >= 80%.
     */
    triggerBossAutoRotate(pathFormationPct = 0) {
      const candidates = [];
      const solutionKeySet = new Set();

      if (this.level && this.level.solution) {
        for (let s of this.level.solution) {
          solutionKeySet.add(`${s.r},${s.c}`);
        }
      }

      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          // Never touch start or exit tiles
          if (r === this.start.r && c === this.start.c) continue;
          if (r === this.exit.r && c === this.exit.c) continue;

          const t = this.tiles[r][c];
          if (!t || t.locked || t.type === 'lava' || t.type === 'empty' || t.crackedBroken) continue;

          // If path is >= 80% formed, protect all conduit tiles!
          if (pathFormationPct >= 80 && solutionKeySet.has(`${r},${c}`)) {
            continue;
          }

          // Prefer outer perimeter / non-critical tiles
          const isOuter = (r === 0 || r === this.rows - 1 || c === 0 || c === this.cols - 1);
          candidates.push({ tile: t, isOuter: isOuter, isSolution: solutionKeySet.has(`${r},${c}`) });
        }
      }

      if (candidates.length === 0) return [];

      // Sort: Outer non-solution tiles first
      candidates.sort((a, b) => {
        if (a.isSolution !== b.isSolution) return a.isSolution ? 1 : -1;
        if (a.isOuter !== b.isOuter) return a.isOuter ? -1 : 1;
        return Math.random() - 0.5;
      });

      const rotatedTiles = [];
      const count = Math.min(2, candidates.length);
      for (let i = 0; i < count; i++) {
        const item = candidates[i];
        item.tile.rotate(1);
        rotatedTiles.push(item.tile);

        const cx = this.boardX + item.tile.c * this.tileSize + this.tileSize / 2;
        const cy = this.boardY + item.tile.r * this.tileSize + this.tileSize / 2;
        if (this.effects) {
          this.effects.spawnBossCorruptionRipple(cx, cy);
        }
      }

      return rotatedTiles;
    }

    update(dt) {
      if (this.flipCooldown > 0) {
        this.flipCooldown -= dt;
      }

      if (this.frostFreezeTimer > 0) {
        this.frostFreezeTimer -= dt;
      }

      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          this.tiles[r][c].update(dt);
        }
      }

      if (this.isFlipping) {
        this.flipTimer += dt;
        const t = Math.min(1, this.flipTimer / this.flipDuration);
        this.flipProgress = t;
        if (t >= 1) {
          this.isFlipping = false;
          if (this.onFlipComplete) {
            this.onFlipComplete();
            this.onFlipComplete = null;
          }
        }
      }
    }

    draw(ctx, gravityMode = 'normal') {
      ctx.save();

      this.drawStartPlatform(ctx, gravityMode);
      this.drawExitPlatform(ctx, gravityMode);

      ctx.save();
      // 3D Gravity Flip Transformation
      if (this.isFlipping) {
        const centerX = this.boardX + (this.cols * this.tileSize) / 2;
        const centerY = this.boardY + (this.rows * this.tileSize) / 2;
        ctx.translate(centerX, centerY);
        const scaleY = Math.cos(this.flipProgress * Math.PI);
        ctx.scale(1, scaleY);
        ctx.translate(-centerX, -centerY);
      }

      // Clip grid bounds so conduit edges never poke outside the puzzle board frame
      ctx.beginPath();
      ctx.rect(this.boardX, this.boardY, this.cols * this.tileSize, this.rows * this.tileSize);
      // Small allowance for Start conduit on the left
      const startPortY = this.boardY + this.start.r * this.tileSize;
      ctx.rect(this.boardX - 16, startPortY, 16, this.tileSize);
      // Small allowance for Exit conduit on the right
      const exitPortY = this.boardY + this.exit.r * this.tileSize;
      ctx.rect(this.boardX + this.cols * this.tileSize, exitPortY, 16, this.tileSize);
      ctx.clip();

      for (let r = 0; r < this.rows; r++) {
        for (let c = 0; c < this.cols; c++) {
          const x = this.boardX + c * this.tileSize;
          const y = this.boardY + r * this.tileSize;
          this.tiles[r][c].draw(ctx, x, y, this.tileSize, gravityMode);
        }
      }

      ctx.restore();

      // Frost Crystal Freeze Shimmer Overlay
      if (this.frostFreezeTimer > 0) {
        this.drawFrostFreezeOverlay(ctx);
      }

      // Keyboard navigation cursor
      if (this.cursorActive) {
        const curX = this.boardX + this.cursorC * this.tileSize;
        const curY = this.boardY + this.cursorR * this.tileSize;
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 3;
        ctx.strokeRect(curX + 2, curY + 2, this.tileSize - 4, this.tileSize - 4);
      }

      ctx.restore();
    }

    drawFrostFreezeOverlay(ctx) {
      const boardW = this.cols * this.tileSize;
      const boardH = this.rows * this.tileSize;
      ctx.save();
      ctx.strokeStyle = 'rgba(165, 243, 252, 0.7)';
      ctx.lineWidth = 4;
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 16;
      ctx.strokeRect(this.boardX - 4, this.boardY - 4, boardW + 8, boardH + 8);

      ctx.fillStyle = 'rgba(186, 230, 253, 0.12)';
      ctx.fillRect(this.boardX, this.boardY, boardW, boardH);

      // Frost Crystals on board corners
      const corners = [
        { x: this.boardX, y: this.boardY },
        { x: this.boardX + boardW, y: this.boardY },
        { x: this.boardX, y: this.boardY + boardH },
        { x: this.boardX + boardW, y: this.boardY + boardH }
      ];

      ctx.fillStyle = '#ffffff';
      for (let pt of corners) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    getStartPlatformBounds() {
      const r = this.start.r;
      const c = this.start.c;
      const startTileX = this.boardX + c * this.tileSize;
      const startTileY = this.boardY + r * this.tileSize;

      const platW = Math.max(50, Math.min(76, Math.round(this.tileSize * 0.9)));
      const platH = Math.max(50, Math.min(76, Math.round(this.tileSize * 0.9)));
      const platX = startTileX - platW - 12;
      const platY = startTileY + (this.tileSize - platH) / 2;

      return {
        x: platX,
        y: platY,
        w: platW,
        h: platH,
        centerX: platX + platW / 2,
        centerY: platY + platH / 2
      };
    }

    drawStartPlatform(ctx, gravityMode) {
      const b = this.getStartPlatformBounds();
      const platX = b.x;
      const platY = b.y;
      const platW = b.w;
      const platH = b.h;

      ctx.save();
      // Ancient carved altar slab
      const grad = ctx.createLinearGradient(platX, platY, platX + platW, platY + platH);
      grad.addColorStop(0, '#4a3f31');
      grad.addColorStop(0.5, '#30261c');
      grad.addColorStop(1, '#1a130d');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(platX, platY, platW, platH, 10);
      ctx.fill();

      ctx.strokeStyle = 'rgba(223, 168, 54, 0.75)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Glowing Palm Mark Sacred Mandala Circle
      const markX = platX + platW / 2;
      const markY = platY + platH * 0.45;
      const pulse = Math.sin(performance.now() * 0.003) * 0.15;

      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 16;
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(markX, markY, 18 * (1 + pulse), 0, Math.PI * 2);
      ctx.stroke();

      // Palm icon in rune circle
      ctx.fillStyle = '#00f0ff';
      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✋', markX, markY);

      ctx.shadowColor = 'transparent';
      ctx.font = `bold 13px var(--font-title)`;
      ctx.fillStyle = '#ffd700';
      ctx.textBaseline = 'top';
      ctx.fillText('START', markX, platY + platH + 6);
      ctx.restore();
    }

    getExitArchBounds() {
      const exitTileX = this.boardX + this.exit.c * this.tileSize;
      const exitTileY = this.boardY + this.exit.r * this.tileSize;
      const platW = Math.max(40, Math.min(54, Math.round(this.tileSize * 0.75)));
      const platH = Math.max(54, Math.min(72, Math.round(this.tileSize * 0.95)));
      const platX = exitTileX + this.tileSize + 8;
      const platY = exitTileY + (this.tileSize - platH) / 2;

      const archW = Math.round(platW * 0.95);
      const archH = Math.round(archW * (240 / 180));
      const archX = platX + (platW - archW) / 2;
      const archY = platY + platH - archH;

      return {
        x: archX,
        y: archY,
        width: archW,
        height: archH,
        centerX: archX + archW / 2,
        centerY: archY + archH / 2,
        platX,
        platY,
        platW,
        platH
      };
    }

    getExitPlatformCenter() {
      const exitTileX = this.boardX + this.exit.c * this.tileSize;
      const exitTileY = this.boardY + this.exit.r * this.tileSize;
      const platW = Math.max(40, Math.min(54, Math.round(this.tileSize * 0.75)));
      const platH = Math.max(54, Math.min(72, Math.round(this.tileSize * 0.95)));
      const platX = exitTileX + this.tileSize + 8;
      const platY = exitTileY + (this.tileSize - platH) / 2;
      return {
        x: platX + platW / 2,
        y: platY + platH / 2
      };
    }

    drawExitPlatform(ctx, gravityMode) {
      const r = this.exit.r;
      const c = this.exit.c;
      const exitTileX = this.boardX + c * this.tileSize;
      const exitTileY = this.boardY + r * this.tileSize;

      // Scaled down, proportionate exit arch platform
      const platW = Math.max(40, Math.min(54, Math.round(this.tileSize * 0.75)));
      const platH = Math.max(54, Math.min(72, Math.round(this.tileSize * 0.95)));
      const platX = exitTileX + this.tileSize + 8;
      const platY = exitTileY + (this.tileSize - platH) / 2;

      ctx.save();
      // The old static canvas arch image and canvas [E] END are completely replaced
      // by the animated in-situ CSS portal at the exact same screen position via getExitArchBounds().
      // Draw subtle platform floor stone slab where Aariv stands in front of the gate:
      ctx.fillStyle = '#1c140c';
      ctx.strokeStyle = '#dfa836';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = 'rgba(0, 240, 255, 0.3)';
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.roundRect(platX, platY + platH - 8, platW, 8, [2, 2, 4, 4]);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // Register in global namespace
  window.Astrokalp = window.Astrokalp || {};
  window.Astrokalp.Grid = Grid;

})(typeof window !== 'undefined' ? window : this);
