// Boot: pick a quality preset suitable for the device (i5 / integrated GPU
// friendly), build the game, wire menus.
import { Game } from './game.js';
import { UI } from './ui.js';

const $ = id => document.getElementById(id);
const store = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { } } };

function autoQuality() {
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || matchMedia('(pointer: coarse)').matches;
  let gpu = '';
  try { const gl = document.createElement('canvas').getContext('webgl'); const ext = gl && gl.getExtension('WEBGL_debug_renderer_info'); gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : ''; } catch { }
  const integratedOrCpu = !gpu || /Intel|UHD|HD Graphics|Iris|Mali|Adreno|PowerVR|SwiftShader|llvmpipe|Microsoft Basic Render/i.test(gpu);
  if (mobile || cores <= 4 || mem <= 4 || integratedOrCpu) return 'low';
  return 'medium';
}

async function boot() {
  const ui = new UI();
  const qSetting = store.get('te_quality', 'auto');
  const q = qSetting === 'auto' ? autoQuality() : qSetting;
  const game = new Game($('c'), ui);
  window.__game = game;
  game.qualityAuto = qSetting === 'auto';
  await game.init(q, (p, msg) => { $('load-fill').style.width = `${p * 100}%`; $('load-msg').textContent = msg; });
  ui.setTouch(game.input.isTouch);
  $('loading').classList.add('done');
  $('btn-start').onclick = () => game.startGame('standard');
  $('btn-help').onclick = () => ui.show('help');
  $('btn-help-back').onclick = () => ui.show('menu');
  game.audio.vol = +store.get('te_vol', '0.8');
  $('btn-retry').onclick = () => game.restart();
  $('btn-over-menu').onclick = () => game.toMenu();
  $('btn-win-again').onclick = () => game.startGame('standard');
  $('btn-win-menu').onclick = () => game.toMenu();
  const tb = (id, a) => { const el = $(id); el.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); game.input.push(a); }, { passive: false }); el.addEventListener('mousedown', () => game.input.push(a)); };
  tb('btn-l', 'left'); tb('btn-r', 'right'); tb('btn-u', 'jump'); tb('btn-d', 'down'); tb('btn-act', 'action');
}
boot().catch(e => { console.error(e); const m = document.getElementById('load-msg'); if (m) m.textContent = 'WebGL error: ' + e.message; });
