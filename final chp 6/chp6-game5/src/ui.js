// DOM user interface: menus, HUD, prompts, toasts, overlays.
const $ = id => document.getElementById(id);
const hex = c => '#' + c.toString(16).padStart(6, '0');

export class UI {
  constructor() {
    this.screens = ['menu', 'intro', 'over', 'win', 'help'];
    this._prompt = ''; this._last = {};
  }
  show(name) {
    for (const s of this.screens) $(`scr-${s}`)?.classList.toggle('on', s === name);
  }
  hud(on) { $('hud').classList.toggle('on', on); $('touch').classList.toggle('on', on && this.touch); }
  setTouch(t) { this.touch = t; }
  caption(t) { if (this._cap !== t) { this._cap = t; const c = $('caption'); c.textContent = t; c.classList.toggle('on', !!t); } }
  prompt(title, sub = '') {
    const key = title ? title + sub : '';
    if (key === this._prompt) return; this._prompt = key;
    const p = $('prompt'); p.classList.toggle('on', !!title);
    if (title) { $('prompt-t').textContent = title; $('prompt-s').textContent = sub; }
    $('btn-act').classList.toggle('pulse', !!title);
  }
  hidePrompt() { this.prompt(null); }
  ropeHelp(on) { $('ropehud').classList.toggle('on', on); }
  setOxygen(f) {
    const o = $('oxy'); o.classList.toggle('on', f !== null);
    if (f !== null) { $('oxy-fill').style.width = `${Math.max(0, f) * 100}%`; $('oxy-fill').classList.toggle('low', f < 0.3); }
  }
  flashControls(touch) {
    const c = $('controls'); c.innerHTML = touch
      ? '<b>Swipe ◀ ▶</b> change lane · <b>Swipe ▲</b> jump · <b>Swipe ▼</b> slide / dive · <b>ACTION</b> rope grab'
      : '<b>A / D</b> or <b>← →</b> lane · <b>W / ↑</b> jump · <b>S / ↓</b> slide / dive · <b>SPACE</b> jump / rope';
    c.classList.add('on'); clearTimeout(this._ct); this._ct = setTimeout(() => c.classList.remove('on'), 6000);
  }
  toast(msg, color = 0xffd890) {
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; t.style.borderColor = hex(color);
    $('toasts').appendChild(t); setTimeout(() => t.classList.add('out'), 2300); setTimeout(() => t.remove(), 2900);
    while ($('toasts').children.length > 3) $('toasts').firstChild.remove();
  }
  damageFlash() { const d = $('dmg'); d.classList.remove('on'); void d.offsetWidth; d.classList.add('on'); }
  gust(dir, type) { const g = $('gust'); g.textContent = (dir < 0 ? '⟸ ' : '') + (type === 'wind' ? 'WIND GUST' : 'STRONG CURRENT') + (dir > 0 ? ' ⟹' : ''); g.classList.remove('on'); void g.offsetWidth; g.classList.add('on'); }
  envTitle(name, n) { const e = $('envtitle'); e.innerHTML = `<small>Chamber ${n} of 6</small>${name}`; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); }
  timeSlow(on) { if (this._slow !== on) { this._slow = on; document.body.classList.toggle('slowmo', on); } }
  fps(v) { $('fps').textContent = `${v.toFixed(0)} fps`; }
  whiteout(cb) { const w = $('white'); w.classList.add('on'); setTimeout(() => { cb(); setTimeout(() => w.classList.remove('on'), 300); }, 1300); }
  updateHUD(h) {
    const L = this._last;
    const hp = Math.round(h.health);
    if (L.hp !== hp) { L.hp = hp; $('hp-fill').style.width = `${hp}%`; $('hp-fill').classList.toggle('low', hp < 35); $('hp-num').textContent = hp; }
    const pk = h.power ? h.power.key + Math.ceil(h.power.t * 10) : '';
    if (L.pk !== pk) {
      L.pk = pk; const p = $('power');
      p.classList.toggle('on', !!h.power);
      if (h.power) {
        $('pw-icon').textContent = h.power.icon; $('pw-name').textContent = h.power.name; $('pw-time').textContent = `${h.power.t.toFixed(1)}s`;
        p.style.setProperty('--pc', hex(h.power.color)); $('pw-ring').style.setProperty('--f', h.power.frac);
      }
    }
    const r = $('ropehud');
    if (h.rope) {
      // swing meter: needle shows phase, green arc shows the release window
      const ph = h.rope.phase; // 0 = forward peak
      $('rope-needle').style.transform = `rotate(${(-ph / Math.PI) * 90}deg)`;
      $('rope-zone').style.setProperty('--w', `${h.rope.window * 90}deg`);
      r.classList.toggle('ok', h.rope.ok);
      $('rope-hold').style.width = h.rope.hold === null ? '0' : `${Math.max(0, h.rope.hold) * 100}%`;
    }
  }
  showGameOver(o) {
    $('over-reason').textContent = o.reason; $('over-env').textContent = o.env;
    this.hud(false); this.prompt(null); this.ropeHelp(false); this.setOxygen(null); this.show('over');
  }
  showVictory(s) {
    const m = Math.floor(s.time / 60), sec = Math.floor(s.time % 60).toString().padStart(2, '0');
    $('win-stats').innerHTML = `<div><b>${s.diff}</b>Difficulty</div><div><b>${m}:${sec}</b>Escape time</div><div><b>${s.health}%</b>Health left</div><div><b>${s.hits}</b>Hits taken</div>`;
    this.hud(false); this.prompt(null); setTimeout(() => this.show('win'), 1500);
  }
}
