/**
 * ASTROKALP – Chapter 1: Gravity Map Rotation
 * Entry Point: Canvas setup, game instantiation, dev mode validator,
 * and responsive window sizing.
 */

(function(window) {
  'use strict';

  function initGame() {
    const canvas = document.getElementById('game-canvas');
    if (!canvas) return;

    const ak = window.Astrokalp || {};
    if (!ak.Game) {
      console.error("Astrokalp.Game not found! Check script load order.");
      return;
    }

    // Initialize Game Instance
    const game = new ak.Game(canvas);
    window.game = game;

    // Responsive Canvas scaling
    function resizeCanvas() {
      const wrapper = document.getElementById('game-wrapper');
      if (!wrapper) return;
      canvas.width = 1280;
      canvas.height = 720;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.imageSmoothingEnabled = false;
      }
      if (game && game.grid) {
        game.grid.computeLayout(1280, 720);
      }
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Dev Mode Level Validator (?debug=1)
    const isDebug = window.location.search.includes('debug=1');
    if (isDebug && ak.Grid && ak.Pathfinder && ak.LEVELS) {
      console.group("ASTROKALP LEVEL VALIDATOR & SOLVABILITY CHECK");
      ak.LEVELS.forEach(lvl => {
        const mockGrid = new ak.Grid(lvl, null, null);
        if (lvl.solution) {
          lvl.solution.forEach(sol => {
            const t = mockGrid.getTile(sol.r, sol.c);
            if (t) t.setRotation(sol.targetRot);
          });
        }
        const pathNormal = ak.Pathfinder.findPath(mockGrid, lvl.start, lvl.exit, 'normal');
        const pathFlipped = ak.Pathfinder.findPath(mockGrid, lvl.start, lvl.exit, 'flipped');
        const isSolvable = pathNormal.isConnected || pathFlipped.isConnected;
        console.log(
          `%c Level ${lvl.id} [${lvl.name}]: ${isSolvable ? 'SOLVABLE ✓' : 'FAILED ✗'} (Par: ${lvl.parMoves}, Mode: ${pathNormal.isConnected ? 'NORMAL' : 'FLIPPED'})`,
          isSolvable ? 'color: #22c55e; font-weight: bold;' : 'color: #ef4444; font-weight: bold;'
        );
      });
      console.groupEnd();
    }

    // Start game engine
    game.start();
    console.log("ASTROKALP – Chapter 1: Gravity Map Rotation initialized successfully!");
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
  } else {
    initGame();
  }

})(typeof window !== 'undefined' ? window : this);
