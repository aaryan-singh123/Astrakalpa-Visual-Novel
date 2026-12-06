/**
 * ASTROKALP: CHAPTER 5 — KAALDHAR'S ILLUSION MAZE
 * Interaction and Raycasting System
 */

class InteractionManager {
  constructor() {
    this.interactables = [];
    this.currentFocus = null;
    this.promptEl = document.getElementById('interaction-prompt');
    this.promptTextEl = document.getElementById('prompt-text');
    this.crosshairEl = document.getElementById('crosshair');

    if (this.promptEl) {
      this.promptEl.style.pointerEvents = 'auto';
      this.promptEl.style.cursor = 'pointer';
      this.promptEl.addEventListener('click', (e) => {
        e.stopPropagation();
        this.interact();
      });
    }
  }

  register(item) {
    // item: { id, position: Vector3, range: number, prompt: string, onInteract: Function, enabled: boolean }
    if (item.enabled === undefined) item.enabled = true;
    if (item.range === undefined) item.range = 2.8;
    this.interactables.push(item);
  }

  unregister(id) {
    this.interactables = this.interactables.filter(item => item.id !== id);
    if (this.currentFocus && this.currentFocus.id === id) {
      this.clearFocus();
    }
  }

  clearAll() {
    this.interactables = [];
    this.clearFocus();
  }

  update(playerPos, cameraForward) {
    if (!this.interactables.length) {
      this.clearFocus();
      return;
    }

    let closest = null;
    let minScore = Infinity;

    for (let i = 0; i < this.interactables.length; i++) {
      const item = this.interactables[i];
      if (!item.enabled) continue;

      const dist = playerPos.distanceTo(item.position);
      if (dist <= item.range) {
        // Measure alignment with camera look direction
        const toItem = item.position.clone().sub(playerPos).normalize();
        const dot = cameraForward ? cameraForward.dot(toItem) : 1.0;
        // Score favors closer distance and facing direction
        const score = dist - dot * 1.2;

        if (score < minScore) {
          minScore = score;
          closest = item;
        }
      }
    }

    if (closest) {
      this.setFocus(closest);
    } else {
      this.clearFocus();
    }
  }

  setFocus(item) {
    this.currentFocus = item;
    if (!this.promptEl) this.promptEl = document.getElementById('interaction-prompt');
    if (!this.promptTextEl) this.promptTextEl = document.getElementById('prompt-text');
    if (!this.crosshairEl) this.crosshairEl = document.getElementById('crosshair');
    if (this.promptEl && this.promptTextEl) {
      const text = typeof item.prompt === 'function' ? item.prompt() : item.prompt;
      this.promptTextEl.innerText = text || 'INTERACT';

      const keyBadge = this.promptEl.querySelector('.key-badge');
      if (keyBadge) {
        if (/press\s+e/i.test(text || '')) {
          keyBadge.style.display = 'none';
        } else {
          keyBadge.style.display = 'inline-block';
        }
      }

      this.promptEl.style.display = 'flex';
    }
    if (this.crosshairEl) {
      this.crosshairEl.classList.add('interactable');
    }
  }

  clearFocus() {
    this.currentFocus = null;
    if (!this.promptEl) this.promptEl = document.getElementById('interaction-prompt');
    if (!this.crosshairEl) this.crosshairEl = document.getElementById('crosshair');
    if (this.promptEl) {
      this.promptEl.style.display = 'none';
    }
    if (this.crosshairEl) {
      this.crosshairEl.classList.remove('interactable');
    }
  }

  interact() {
    if (this.currentFocus && this.currentFocus.enabled) {
      if (typeof this.currentFocus.onInteract === 'function') {
        this.currentFocus.onInteract();
      }
    }
  }
}

window.InteractionManager = new InteractionManager();
