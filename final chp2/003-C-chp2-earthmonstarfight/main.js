/**
 * main.js
 * Application Entry Point for "Awakening of the Stone Soldiers"
 */

import { Game } from './js/game.js';

window.addEventListener('DOMContentLoaded', () => {
  try {
    const game = new Game();
    window.__AARIV_GAME__ = game;
    console.log("AWAKENING OF THE STONE SOLDIERS — 3D Engine Initialized Successfully.");
  } catch (err) {
    console.error("Initialization error in 3D Game Engine:", err);
  }
});
