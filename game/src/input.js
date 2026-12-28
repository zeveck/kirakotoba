// Keyboard and controller, for boards and menus alike. The mouse and touch go straight to what they press.
import { top, nav, input, focusFirst, modals, toast, L, waiting } from './ui.js'; import { unlock } from './audio.js'; import { cut } from './fx.js';
const DIR = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0], q: [-1, -1], e: [1, -1], z: [-1, 1], c: [1, 1], 8: [0, -1], 2: [0, 1], 4: [-1, 0], 6: [1, 0], 7: [-1, -1], 9: [1, -1], 1: [-1, 1], 3: [1, 1] };
let held = null; const busy = () => window.gameReport?.isOpen?.(); export const hooks = { mute() { }, padLost() { }, vibrates: () => true };
const mode = m => { if (input.mode === m) return; input.mode = m; input.keys = m === 'keyboard' || m === 'gamepad'; document.documentElement.dataset.input = m; dispatchEvent(new Event('inputmode')); };
/** Straight steps wait 60 ms for a second one, so two arrows make a diagonal. */
function step(P, D) { if (D[0] && D[1]) return P.step(...D); if (held) { clearTimeout(held.t); const h = held.d; held = null; if ((h[0] === 0) !== (D[0] === 0)) return P.step(h[0] + D[0], h[1] + D[1]); P.step(...h); } held = { d: D, t: setTimeout(() => { const h = held; held = null; P.step(...h.d); }, 60) }; }
const board = () => { const t = top(); return t?.play || null; };
const back = () => { const t = top(); if (t?.onBack) t.onBack(); };
addEventListener('keydown', e => {
  unlock(); if (busy() || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key, D = DIR[k], P = board(); if (e.target.tagName === 'INPUT' && e.target.type === 'text') return; if (e.key !== 'Shift') mode('keyboard');
  if (k === 'm' && !e.repeat) return hooks.mute();
  if (waiting()) { if (k !== 'Tab') e.preventDefault(); return; }
  if (P) {
    if (D) { e.preventDefault(); if (!e.repeat) step(P, D); return; } if (e.repeat) return;
    if (k === 'Enter' || k === ' ') { e.preventDefault(); if (held) { clearTimeout(held.t); P.step(...held.d); held = null; } if (top().node.contains(document.activeElement) && document.activeElement.tagName === 'BUTTON') document.activeElement.blur(); P.press(); }
    else if (k === 'Backspace') { e.preventDefault(); P.unpick(); } else if (k === 'Escape') P.has() ? P.cancel() : P.pause(); else if (k === 'p') P.pause(); else if (k === 'x') P.speed(); else if (k === 't' || k === 'h') P.transform?.(); else if (k === 'r') P.echo?.(); else if (k === 'v') P.next?.(); else if (k === 'Tab') { e.preventDefault(); P.words?.(); }
    return;
  }
  if (D && !/[1-9]/.test(k)) { e.preventDefault(); nav(D[0], D[1]); } else if (k === 'Escape' || k === 'Backspace') { e.preventDefault(); if (!e.repeat) back(); } else if (k === ' ' || k === 'Enter') { const t = top(); if (e.repeat) return e.preventDefault(); if (t?.ok) { e.preventDefault(); t.ok(); } else if (!t?.node.contains(document.activeElement)) { e.preventDefault(); focusFirst(); } }
});
addEventListener('pointerdown', e => { unlock(); mode(e.pointerType === 'touch' ? 'touch' : 'mouse'); }, true);
addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && (e.movementX || e.movementY)) mode('mouse'); }, true);
// The controller in use: the last one with a button down or a stick moved.
let padIndex = null, prev = [], stick = null, rep = 0, seen = false, holdB = 0; const lastAxes = {};
function activePad() { let pads = []; try { pads = [...(navigator.getGamepads?.() || [])].filter(p => p?.connected); } catch { } const used = pads.find(p => p.buttons.some(b => b.pressed) || p.axes.some((a, i) => Math.abs(a - (lastAxes[p.index]?.[i] ?? a)) > .5)); for (const p of pads) if (!lastAxes[p.index] || p === used) lastAxes[p.index] = [...p.axes]; if (used) padIndex = used.index; return pads.find(p => p.index === padIndex) || pads[0] || null; }
export const padKind = (id = input.pad || '') => /045e|xbox|xinput/i.test(id) ? 'xbox' : /054c|dualsense|dualshock|playstation|wireless controller/i.test(id) ? 'ps' : /057e|pro controller|joy-con/i.test(id) ? 'nin' : 'xbox';
const svg = { ps: ['<path d="M6 6l12 12M18 6L6 18"/>', '<circle cx="12" cy="12" r="7"/>', '<rect x="5.5" y="5.5" width="13" height="13"/>', '<path d="M12 4.5L20 18.5H4z"/>'] };
/** A picture of a face button (0 bottom, 1 right, 2 left, 3 top) or the name of another. */
export function padName(i) { const k = padKind(), s = document.createElement('span'); s.className = 'key'; if (i < 4) { if (k === 'ps') { s.innerHTML = `<svg viewBox="0 0 24 24">${svg.ps[i]}</svg>`; s.setAttribute('aria-label', ['Cross', 'Circle', 'Square', 'Triangle'][i]); } else s.textContent = { xbox: 'ABXY', nin: 'BAYX' }[k][i]; } else s.textContent = { ps: { 4: 'L1', 5: 'R1', 7: 'R2', 8: 'Create', 9: 'Options' }, xbox: { 4: 'LB', 5: 'RB', 7: 'RT', 8: 'View', 9: 'Menu' }, nin: { 4: 'L', 5: 'R', 7: 'ZR', 8: '−', 9: '+' } }[k][i]; return s; }
function poll() {
  requestAnimationFrame(poll); const p = activePad(); if (!p) return; const now = p.buttons.map(b => b.pressed || b.value > .5), hit = i => now[i] && !prev[i]; let [x, y] = p.axes; if (Math.hypot(x || 0, y || 0) < .5) x = y = 0;
  let d = null; if (x || y) { const a = Math.round(Math.atan2(y, x) / (Math.PI / 4)); d = [Math.round(Math.cos(a * Math.PI / 4)), Math.round(Math.sin(a * Math.PI / 4))]; } const dp = [(now[15] ? 1 : 0) - (now[14] ? 1 : 0), (now[13] ? 1 : 0) - (now[12] ? 1 : 0)];
  if (!seen) { if (now.some(Boolean) || d) { seen = true; input.pad = p.id; mode('gamepad'); prev = now; toast(L('コントローラーを使えます', 'Controller ready')); } return; }
  if (now.some((v, i) => v && !prev[i]) || d && !stick) { input.pad = p.id; mode('gamepad'); unlock(); }
  if (busy() || waiting()) { prev = now; stick = d && d.join(); return; }
  if (cut) { if (now.some((v, i) => v && !prev[i])) cut(); prev = now; stick = d && d.join(); return; }
  const P = board(), t = performance.now(), key = d && d.join(); let go = null; if (key && key !== stick) { go = d; rep = t + 350; } else if (key && t > rep) { go = d; rep = t + 120; } stick = key;
  for (const [i, D] of [[12, [0, -1]], [13, [0, 1]], [14, [-1, 0]], [15, [1, 0]]]) if (hit(i)) { if (P) step(P, D); else nav(...D); rep = t + 350; } if ((dp[0] || dp[1]) && !P && t > rep && !go) { nav(...dp); rep = t + 120; }
  if (go) P ? P.step(...go) : nav(Math.abs(go[0]) >= Math.abs(go[1]) ? go[0] : 0, Math.abs(go[1]) > Math.abs(go[0]) ? go[1] : 0);
  if (P) { if (hit(0)) P.press(); if (hit(1)) { holdB = t; P.unpick(); } if (now[1] && holdB && t - holdB > 450) { holdB = 0; P.cancel(); } if (!now[1]) holdB = 0; if (hit(3)) P.transform?.(); if (hit(2)) P.echo?.(); if (hit(5)) P.next?.(); if (hit(7)) P.speed(); if (hit(4)) P.words?.(); if (hit(9)) P.pause(); }
  else { const T = top(); if (T?.guard && t - T.at < T.guard) { prev = now; return; } if (hit(0)) { if (T?.ok) T.ok(); else if (T?.node.contains(document.activeElement)) document.activeElement.click(); else { input.keys = true; focusFirst(); } } if (hit(1)) back(); if (hit(9)) T?.start ? T.start() : modals().length ? back() : 0; if (hit(3)) T?.skip?.(); }
  prev = now;
}
requestAnimationFrame(poll);
addEventListener('gamepaddisconnected', () => { if (input.mode === 'gamepad') { const P = board(); P?.pause(L('コントローラーが外れました', 'Controller disconnected')); } });
export const releaseAll = () => { if (held) { clearTimeout(held.t); held = null; } };
export const rumble = (ms = 90, a = .4) => { if (!hooks.vibrates()) return; try { const p = [...navigator.getGamepads()].find(p => p?.index === padIndex); p?.vibrationActuator?.playEffect('dual-rumble', { duration: ms, strongMagnitude: a, weakMagnitude: a / 2 }); } catch { } };
