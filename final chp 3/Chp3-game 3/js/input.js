/**
 * ASTROKALP – Chapter 1: Gravity Map Rotation
 * Input Engine: Mouse, Touch gestures (tap, long-press), Keyboard bindings,
 * haptics (navigator.vibrate), and full keyboard cursor accessibility.
 */

(function(window) {
  'use strict';

  class InputManager {
    constructor(canvas, game) {
      this.canvas = canvas;
      this.game = game;

      this.touchStartTime = 0;
      this.touchStartX = 0;
      this.touchStartY = 0;
      this.touchTimer = null;
      this.isLongPress = false;

      this.bindEvents();
    }

    bindEvents() {
      this.canvas.addEventListener('mousedown', (e) => this.onMouseDown(e));
      this.canvas.addEventListener('contextmenu', (e) => {
        e.preventDefault();
      });

      this.canvas.addEventListener('touchstart', (e) => this.onTouchStart(e), { passive: false });
      this.canvas.addEventListener('touchmove', (e) => this.onTouchMove(e), { passive: false });
      this.canvas.addEventListener('touchend', (e) => this.onTouchEnd(e), { passive: false });

      window.addEventListener('keydown', (e) => this.onKeyDown(e));
      document.addEventListener('gesturestart', (e) => e.preventDefault());
    }

    getCanvasCoords(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY
      };
    }

    vibrate(ms = 10) {
      if (this.game.vibrationEnabled && typeof navigator !== 'undefined' && navigator.vibrate) {
        try { navigator.vibrate(ms); } catch (e) {}
      }
    }

    onMouseDown(e) {
      if (this.game.isTransitioning) return;
      if (this.game.state !== 'BUILD' && this.game.state !== 'STUDY') return;

      const coords = this.getCanvasCoords(e.clientX, e.clientY);
      const isRightClick = e.button === 2;
      const dir = isRightClick ? -1 : 1;

      this.vibrate(8);
      this.game.handleTileClick(coords.x, coords.y, dir);
    }

    onTouchStart(e) {
      if (this.game.isTransitioning) return;
      if (e.touches.length !== 1) return;
      e.preventDefault();

      const touch = e.touches[0];
      this.touchStartX = touch.clientX;
      this.touchStartY = touch.clientY;
      this.touchStartTime = performance.now();
      this.isLongPress = false;

      clearTimeout(this.touchTimer);
      this.touchTimer = setTimeout(() => {
        this.isLongPress = true;
        this.vibrate(25);
        const coords = this.getCanvasCoords(this.touchStartX, this.touchStartY);
        this.game.handleTileClick(coords.x, coords.y, -1);
      }, 400);
    }

    onTouchMove(e) {
      e.preventDefault();
      if (!this.touchTimer) return;
      const touch = e.touches[0];
      const dx = touch.clientX - this.touchStartX;
      const dy = touch.clientY - this.touchStartY;
      if (Math.hypot(dx, dy) > 15) {
        clearTimeout(this.touchTimer);
        this.touchTimer = null;
      }
    }

    onTouchEnd(e) {
      e.preventDefault();
      if (this.touchTimer) {
        clearTimeout(this.touchTimer);
        this.touchTimer = null;
      }

      if (this.isLongPress) {
        this.isLongPress = false;
        return;
      }

      const duration = performance.now() - this.touchStartTime;
      if (duration < 400) {
        this.vibrate(10);
        const coords = this.getCanvasCoords(this.touchStartX, this.touchStartY);
        this.game.handleTileClick(coords.x, coords.y, 1);
      }
    }

    onKeyDown(e) {
      if (this.game.isTransitioning) return;
      if (this.game.audio) this.game.audio.init();

      const key = e.key.toUpperCase();

      if (key === 'P' || key === 'ESCAPE') {
        e.preventDefault();
        this.game.togglePause();
        return;
      }

      if (this.game.state === 'PAUSED') return;

      if (key === 'E') {
        e.preventDefault();
        if (this.game.canInteractWithPortal && !this.game.isTransitioning) {
          this.vibrate(20);
          this.game.enterPortal();
        } else if (this.game.state === 'RUN') {
          this.game.queuedPortalEnter = true;
        } else if (!this.game.isTransitioning) {
          if (this.game.hud) {
            this.game.hud.showToast("Reach the Sanctum Portal first to step through! [E]", 2000);
          }
        }
        return;
      }

      if (key === 'G') {
        e.preventDefault();
        this.vibrate(12);
        this.game.toggleGravity();
        return;
      }

      if (key === ' ' || key === 'ENTER') {
        e.preventDefault();
        if (this.game.grid && this.game.grid.cursorActive && key === 'ENTER') {
          const curR = this.game.grid.cursorR;
          const curC = this.game.grid.cursorC;
          const t = this.game.grid.getTile(curR, curC);
          if (t) {
            const px = this.game.grid.boardX + curC * this.game.grid.tileSize + 10;
            const py = this.game.grid.boardY + curR * this.game.grid.tileSize + 10;
            this.game.handleTileClick(px, py, 1);
            return;
          }
        }
        this.vibrate(15);
        this.game.triggerRun();
        return;
      }

      if (key === 'F') {
        e.preventDefault();
        this.game.freezeBoss();
        return;
      }

      if (key === 'R') {
        e.preventDefault();
        this.game.restartLevel();
        return;
      }

      if (['ARROWUP', 'ARROWDOWN', 'ARROWLEFT', 'ARROWRIGHT'].includes(key)) {
        e.preventDefault();
        if (!this.game.grid) return;
        this.game.grid.cursorActive = true;
        if (key === 'ARROWUP')    this.game.grid.cursorR = Math.max(0, this.game.grid.cursorR - 1);
        if (key === 'ARROWDOWN')  this.game.grid.cursorR = Math.min(this.game.grid.rows - 1, this.game.grid.cursorR + 1);
        if (key === 'ARROWLEFT')  this.game.grid.cursorC = Math.max(0, this.game.grid.cursorC - 1);
        if (key === 'ARROWRIGHT') this.game.grid.cursorC = Math.min(this.game.grid.cols - 1, this.game.grid.cursorC + 1);
      }
    }
  }

  // Register in global namespace
  window.Astrokalp = window.Astrokalp || {};
  window.Astrokalp.InputManager = InputManager;

})(typeof window !== 'undefined' ? window : this);
