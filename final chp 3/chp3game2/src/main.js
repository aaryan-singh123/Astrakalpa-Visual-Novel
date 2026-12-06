(function () {
  function initGame() {
    // Check WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        document.body.innerHTML = `
          <div style="color: white; padding: 40px; text-align: center; font-family: sans-serif;">
            <h2>WebGL Not Supported</h2>
            <p>Your browser or graphics hardware does not have WebGL enabled. Please enable WebGL to play The Vayu Astra: Skybound Odyssey.</p>
          </div>
        `;
        return;
      }
    } catch (e) {
      console.error('WebGL detection error:', e);
    }

    // Initialize and run game instance
    const game = new Game();
    window.game = game;
    window.__VAYU_ASTRA_GAME__ = game;
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initGame);
  } else {
    initGame();
  }
})();
