/**
 * ASTROKALP — Awaken the Five Astras
 * Interaction & Key Input Controller
 */

export class InteractionManager {
  constructor() {
    this.keys = {
      forward: false,
      backward: false,
      left: false,
      right: false,
      run: false
    };

    this.promptEl = document.getElementById("interaction-prompt");
    this.promptText = document.getElementById("prompt-action-text");

    this.currentInteractive = null;
    this.onInteractCallback = null;
    this.onPauseCallback = null;

    this._bindKeys();
  }

  _bindKeys() {
    window.addEventListener("keydown", (e) => {
      const code = e.code;

      if (code === "KeyW" || code === "ArrowUp") this.keys.forward = true;
      if (code === "KeyS" || code === "ArrowDown") this.keys.backward = true;
      if (code === "KeyA" || code === "ArrowLeft") this.keys.left = true;
      if (code === "KeyD" || code === "ArrowRight") this.keys.right = true;
      if (code === "ShiftLeft" || code === "ShiftRight") this.keys.run = true;

      if (code === "KeyE") {
        if (this.currentInteractive && typeof this.onInteractCallback === "function") {
          this.onInteractCallback(this.currentInteractive);
        }
      }

      if (code === "Escape") {
        if (typeof this.onPauseCallback === "function") {
          this.onPauseCallback();
        }
      }
    });

    window.addEventListener("keyup", (e) => {
      const code = e.code;
      if (code === "KeyW" || code === "ArrowUp") this.keys.forward = false;
      if (code === "KeyS" || code === "ArrowDown") this.keys.backward = false;
      if (code === "KeyA" || code === "ArrowLeft") this.keys.left = false;
      if (code === "KeyD" || code === "ArrowRight") this.keys.right = false;
      if (code === "ShiftLeft" || code === "ShiftRight") this.keys.run = false;
    });

    // Touch button on mobile HUD for E - Interact
    if (this.promptEl) {
      this.promptEl.addEventListener("click", () => {
        if (this.currentInteractive && typeof this.onInteractCallback === "function") {
          this.onInteractCallback(this.currentInteractive);
        }
      });
    }
  }

  checkProximity(playerPos, gameState) {
    if (!playerPos || !this.promptEl) return;

    let nearest = null;
    let actionLabel = "";

    if (gameState === "SANCTUARY") {
      // Check Ancient Tablet at (0, 0, 0)
      const distTablet = Math.hypot(playerPos.x - 0, playerPos.z - 0);
      if (distTablet < 2.8) {
        nearest = "TABLET";
        actionLabel = "RESTORE MEMORY TABLET";
      }
    } else if (gameState === "EXIT_SEQUENCE") {
      // Check Opened Door at (0, 0, -22.5)
      const distDoor = Math.hypot(playerPos.x - 0, playerPos.z - (-22.5));
      if (distDoor < 3.5) {
        nearest = "EXIT_DOOR";
        actionLabel = "STEP OUTSIDE (Shaant Hota Sansaar)";
      }
    } else if (gameState === "PEACEFUL_WORLD") {
      // Mountain trail exit at (0, 0, -28)
      const distTrail = Math.hypot(playerPos.x - 0, playerPos.z - (-28));
      if (distTrail < 4.0) {
        nearest = "MOUNTAIN_PATH";
        actionLabel = "JOURNEY TO VILLAGE (Gaon Wapsi)";
      }
    } else if (gameState === "VILLAGE_RETURN") {
      // Grandmother at (0, 0, -4.5)
      const distDadi = Math.hypot(playerPos.x - 0, playerPos.z - (-4.5));
      if (distDadi < 3.2) {
        nearest = "GRANDMOTHER";
        actionLabel = "REUNITE WITH GRANDMOTHER";
      }
    }

    this.currentInteractive = nearest;

    if (nearest) {
      if (this.promptText) this.promptText.textContent = actionLabel;
      this.promptEl.classList.remove("hidden");
    } else {
      this.promptEl.classList.add("hidden");
    }
  }
}
