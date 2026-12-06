/**
 * ASTROKALP — Awaken the Five Astras
 * Main Application Entry Point & Game Loop
 */

import { GameManager } from "./game.js";

window.addEventListener("DOMContentLoaded", () => {
  // Wait for THREE.js if loading via CDN
  function bootGame() {
    if (typeof THREE === "undefined") {
      setTimeout(bootGame, 50);
      return;
    }

    const game = new GameManager();
    window.astrokalpGame = game;

    let lastTime = performance.now();

    function loop(currentTime) {
      const dt = Math.min(0.1, (currentTime - lastTime) / 1000);
      lastTime = currentTime;

      game.update(dt);

      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
    console.log("ASTROKALP — Awaken the Five Astras initialized successfully.");
  }

  bootGame();
});
