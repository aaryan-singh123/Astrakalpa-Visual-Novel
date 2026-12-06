/**
 * The Lost Astras — Input Manager
 * Robust multi-key tracking with key buffering, touch support, and scroll suppression.
 */
class InputManager {
  constructor() {
    this.keys = {};
    this.justPressedKeys = {};
    this.justReleasedKeys = {};
    this.touchControlsActive = false;

    // Virtual action states
    this.actions = {
      left: false,
      right: false,
      up: false,
      down: false,
      jump: false,
      interact: false,
      pause: false,
      restart: false
    };

    this.actionsJustPressed = {
      jump: false,
      interact: false,
      pause: false,
      restart: false
    };

    this._setupKeyboardListeners();
    this._setupTouchListeners();
  }

  _setupKeyboardListeners() {
    window.addEventListener('keydown', (e) => {
      // Prevent browser scrolling for gameplay keys
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }

      if (e.repeat) return; // Prevent held keys from re-triggering justPressed events

      if (!this.keys[e.code]) {
        this.justPressedKeys[e.code] = true;
      }
      this.keys[e.code] = true;
      this._updateActions();
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
      this.justReleasedKeys[e.code] = true;
      this._updateActions();
    });

    window.addEventListener('blur', () => {
      this.reset();
    });
  }

  _setupTouchListeners() {
    const bindBtn = (id, action, isPulse = false) => {
      const btn = document.getElementById(id);
      if (!btn) return;

      const press = (e) => {
        e.preventDefault();
        this.touchControlsActive = true;
        this.actions[action] = true;
        if (isPulse) this.actionsJustPressed[action] = true;
      };

      const release = (e) => {
        e.preventDefault();
        this.actions[action] = false;
      };

      btn.addEventListener('touchstart', press, { passive: false });
      btn.addEventListener('touchend', release, { passive: false });
      btn.addEventListener('mousedown', press);
      btn.addEventListener('mouseup', release);
      btn.addEventListener('mouseleave', release);
    };

    bindBtn('left', 'left');
    bindBtn('right', 'right');
    bindBtn('jump', 'jump', true);
    bindBtn('interact', 'interact', true);
  }

  _updateActions() {
    const k = this.keys;

    this.actions.left = Boolean(k['KeyA'] || k['ArrowLeft']);
    this.actions.right = Boolean(k['KeyD'] || k['ArrowRight']);
    this.actions.up = Boolean(k['KeyW'] || k['ArrowUp']);
    this.actions.down = Boolean(k['KeyS'] || k['ArrowDown']);
    this.actions.jump = Boolean(k['Space'] || k['KeyW'] || k['ArrowUp']);
    this.actions.interact = Boolean(k['KeyE']);
    this.actions.pause = Boolean(k['Escape']);
    this.actions.restart = Boolean(k['KeyR']);

    // Check just-pressed triggers
    const jp = this.justPressedKeys;
    if (jp['Space'] || jp['KeyW'] || jp['ArrowUp']) this.actionsJustPressed.jump = true;
    if (jp['KeyE']) this.actionsJustPressed.interact = true;
    if (jp['Escape']) this.actionsJustPressed.pause = true;
    if (jp['KeyR']) this.actionsJustPressed.restart = true;
  }

  isDown(action) {
    return Boolean(this.actions[action]);
  }

  wasJustPressed(action) {
    return Boolean(this.actionsJustPressed[action]);
  }

  /**
   * Clears single-frame impulse events. Called at the end of each frame update.
   */
  clearFrame() {
    for (const key in this.justPressedKeys) {
      delete this.justPressedKeys[key];
    }
    for (const key in this.justReleasedKeys) {
      delete this.justReleasedKeys[key];
    }
    for (const action in this.actionsJustPressed) {
      this.actionsJustPressed[action] = false;
    }
  }

  reset() {
    this.keys = {};
    this.justPressedKeys = {};
    this.justReleasedKeys = {};
    for (const a in this.actions) {
      this.actions[a] = false;
    }
    for (const a in this.actionsJustPressed) {
      this.actionsJustPressed[a] = false;
    }
  }
}

window.InputManager = InputManager;
