/**
 * THE LOST ASTRAS — CHAPTER 5: THE LOST PATH OF AAKASH
 * Main Entry Point: Loop, Delta Time, Input Bindings & Window Management
 */

import { Game } from './game.js';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('game-canvas');
  if (!canvas) {
    console.error("Canvas element #game-canvas not found.");
    return;
  }

  const game = new Game(canvas);

  // Input Listeners
  const keyMap = {
    'KeyW': 'forward',
    'ArrowUp': 'forward',
    'KeyS': 'backward',
    'ArrowDown': 'backward',
    'KeyA': 'left',
    'ArrowLeft': 'left',
    'KeyD': 'right',
    'ArrowRight': 'right',
    'ShiftLeft': 'sprint',
    'ShiftRight': 'sprint',
    'Space': 'jump'
  };

  window.addEventListener('keydown', (e) => {
    // Prevent default scroll on Space/Arrows
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
    }

    if (keyMap[e.code] !== undefined) {
      if (e.code === 'Space') {
        game.player.pressJump();
      } else {
        game.player.inputs[keyMap[e.code]] = true;
      }
    }

    // Interact with E
    if (e.code === 'KeyE') {
      game.interaction.triggerInteract();
    }

    // Restart from Checkpoint with R
    if (e.code === 'KeyR') {
      game.checkpoints.respawnPlayer();
    }

    // Pause with ESC
    if (e.code === 'Escape') {
      if (game.ui.stageHelpModal && game.ui.stageHelpModal.classList.contains('open')) {
        game.ui.toggleStageHelp(false);
      } else if (game.ui.guideModal && game.ui.guideModal.classList.contains('open')) {
        game.ui.toggleGuideModal(false);
      } else {
        game.ui.togglePauseMenu();
      }
    }

    // Stage Help & Guidance with H
    if (e.code === 'KeyH') {
      game.ui.toggleStageHelp();
    }

    // Quest Log / Progress Tracker with P
    if (e.code === 'KeyP') {
      game.ui.toggleProgressPanel();
    }

    // Skip Current Stage with K (Disabled per user request)
    // if (e.code === 'KeyK') {
    //   game.ui.showSkipConfirm(game.currentStage, game.ui.currentStageTitle);
    // }

    // Mute Sound with M
    if (e.code === 'KeyM') {
      game.ui.btnSound?.click();
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') {
      game.player.releaseJump();
    }
    if (keyMap[e.code] !== undefined && e.code !== 'Space') {
      game.player.inputs[keyMap[e.code]] = false;
    }
  });

  // Window Resize
  window.addEventListener('resize', () => {
    game.handleResize();
  });

  // Game Loop with Delta Time Clamping
  let lastTime = performance.now();
  let elapsedTime = 0;

  function animate(now) {
    requestAnimationFrame(animate);

    // Delta in seconds, clamped to max 0.08s to avoid tunneling when tab is backgrounded
    const rawDelta = (now - lastTime) / 1000.0;
    const dt = Math.min(rawDelta, 0.08);
    lastTime = now;
    elapsedTime += dt;

    game.update(dt, elapsedTime);
  }

  requestAnimationFrame(animate);
});

