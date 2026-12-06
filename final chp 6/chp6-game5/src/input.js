// Shared input for both characters: keyboard + touch swipes + on-screen buttons.
export class Input {
  constructor(el) {
    this.queue = []; this.listeners = [];
    const map = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'jump', KeyW: 'jump', ArrowDown: 'down', KeyS: 'down', Space: 'action', Enter: 'enter' };
    window.addEventListener('keydown', e => {
      const a = map[e.code]; if (!a) return;
      if (e.repeat && a !== 'down') return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      this.push(a);
    });
    let sx = 0, sy = 0, st = 0, moved = false;
    el.addEventListener('touchstart', e => { const t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY; st = performance.now(); moved = false; }, { passive: true });
    el.addEventListener('touchmove', e => {
      if (moved) return; const t = e.changedTouches[0]; const dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.hypot(dx, dy) > 28) { moved = true; this.push(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'jump' : 'down')); }
    }, { passive: true });
    el.addEventListener('touchend', () => { if (!moved && performance.now() - st < 250) this.push('tap'); }, { passive: true });
    this.isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
  }
  push(a) { this.queue.push(a); for (const l of this.listeners) l(a); }
  on(fn) { this.listeners.push(fn); }
  drain() { const q = this.queue; this.queue = []; return q; }
}
