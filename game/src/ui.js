// Screens and pop-ups. A screen stays until the next one is ready and has faded in over it, so nothing flashes through.
import { el, sleep } from './util.js'; import { lang } from './i18n.js'; import { play } from './audio.js';
export const L = (ja, en) => lang() === 'ja' ? ja : en;
const app = document.getElementById('app'); let cur = null; const stack = []; export const frames = [];
export const top = () => stack.at(-1) || cur, current = () => cur, modals = () => stack;
/** o: {onBack, play (a board to steer), destroy, calm: a menu where update notes may show} */
/** From loading() until the next screen shows, presses are ignored; after half a second there's a sign. */
let wait = null; export const waiting = () => !!wait;
export const loading = on => { clearTimeout(wait?.t); wait?.e?.remove(); if (on === false) { wait = null; return; } const w = wait = {}; w.t = setTimeout(() => { w.e = el('div', { id: 'boot', class: 'soft' }, el('i', {})); app.append(w.e); }, 500); };
export function show(name, node, o = {}) { loading(false); const old = cur; node.classList.add('screen'); node.dataset.screen = name; while (stack.length) { const m = stack.pop(); m.node.remove(); m.gone?.(); } app.append(node); cur = { name, node, at: performance.now(), ...o }; if (old) { old.destroy?.(); old.node.inert = true; old.node.style.isolation = 'isolate'; setTimeout(() => old.node.remove(), 230); } else node.style.animation = 'none'; setTimeout(() => focusFirst(), 30); return cur; }
export function modal(name, node, o = {}) { const wrap = el('div', { class: 'veil ' + (o.cls || ''), role: 'dialog' }, node); wrap.dataset.screen = name; app.append(wrap); const m = { name, node: wrap, at: performance.now(), back: document.activeElement, ...o, close() { const i = stack.indexOf(m); if (i < 0) return; stack.splice(i, 1); wrap.remove(); o.closed?.(); m.back?.isConnected ? m.back.focus({ preventScroll: true }) : focusFirst(); if (!stack.length) cur?.shown?.(); } }; stack.push(m); setTimeout(() => focusFirst(), 30); return m; }
export const btn = (label, fn, cls = '', props = {}) => el('button', { class: 'btn ' + cls, onclick: e => { const s = top(); if (s && s.node.contains(e.currentTarget) && performance.now() - s.at < (s.guard ?? 200)) return; play(cls.includes('back') ? 'back' : 'confirm', { gain: .6 }); fn(e); }, ...props }, label);
export const ask = (text, yes, no, fn) => { const m = modal('ask', el('div', { class: 'card box' }, el('p', { class: 'big' }, text), el('div', { class: 'btns' }, btn(no, () => m.close(), 'back first'), btn(yes, () => { m.close(); fn(); }, 'main'))), { onBack: () => m.close() }); return m; };
// A double-click whose second half lands on a different button (the first one swapped them) was never meant for it.
let lastC = null; const keyOf = e => { const b = e.target.closest?.('button,a,input,label,[data-k]'); return b && (b.dataset.k || b.className.replace(/ (on|main)\b/g, '') + b.textContent); };
document.addEventListener('click', e => { if (wait && !e.target.closest?.('gh-feedback')) { e.stopPropagation(); e.preventDefault(); return; } if (!e.isTrusted) return; if (!e.detail) { const c = top(); if (c && c.guard && performance.now() - c.at < c.guard && c.node.contains(e.target)) { e.stopPropagation(); e.preventDefault(); } return; } const k = keyOf(e), t = performance.now(), l = lastC; lastC = { k, t, x: e.clientX, y: e.clientY }; if (l && k && l.k && k !== l.k && t - l.t < 420 && Math.hypot(l.x - e.clientX, l.y - e.clientY) < 24) { e.stopPropagation(); e.preventDefault(); } }, true);
let tt; export function toast(s, ms = 2600) { app.querySelector('.toast')?.remove(); const e = el('div', { class: 'toast', role: 'status' }, s); app.append(e); clearTimeout(tt); tt = setTimeout(() => e.remove(), ms); document.getElementById('live').textContent = s; }
// Moving the focus with arrows or a controller: the nearest thing in that direction.
const F = 'button:not([disabled]),input,a[href],[tabindex="0"]';
export const things = () => { const t = top(); return t ? [...t.node.querySelectorAll(F)].filter(e => { const r = e.getBoundingClientRect(); return r.width && getComputedStyle(e).visibility !== 'hidden'; }) : []; };
export function focusFirst() { const t = top(); if (!t || t.node.contains(document.activeElement) || !input.keys || t.play) return; const c = things(); (c.find(e => e.classList.contains('first')) || c.find(e => e.classList.contains('here')) || c.find(e => e.classList.contains('main')) || c[0])?.focus({ preventScroll: true }); }
export function nav(dx, dy) {
  const c = things(), a = document.activeElement; if (!c.length) return; if (!c.includes(a)) { input.keys = true; return focusFirst(); }
  if (a.type === 'range' && dx) { a.value = +a.value + dx * +a.step; a.dispatchEvent(new Event('input')); a.dispatchEvent(new Event('change')); return; }
  const r = a.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; let best = null, bd = 1e9;
  for (const e of c) { if (e === a) continue; const q = e.getBoundingClientRect(), X = Math.max(q.left, Math.min(x, q.right)), Y = Math.max(q.top, Math.min(y, q.bottom)), cx = q.left + q.width / 2 - x, cy = q.top + q.height / 2 - y, along = cx * dx + cy * dy; if (along < 4) continue; const side = dx ? Math.abs(Y - y) : Math.abs(X - x), d = along + side * 2.5 + (dx ? Math.abs(cy) : Math.abs(cx)) * .3; if (d < bd) { bd = d; best = e; } }
  if (best) { best.focus({ preventScroll: true }); best.scrollIntoView({ block: 'nearest', inline: 'nearest' }); play('menumove', { gain: .4 }); }
}
export const input = { mode: 'mouse', keys: false, pad: null };
export const fade = async () => { const e = el('div', { class: 'fade' }); app.append(e); await sleep(230); setTimeout(() => { e.classList.add('out'); setTimeout(() => e.remove(), 260); }, 60); };
const tick = () => { const n = [cur?.name, ...stack.map(s => s.name)].filter(Boolean).join('>') || 'loading', l = frames.at(-1); if (l?.[0] === n) l[1]++; else { frames.push([n, 1]); if (frames.length > 200) frames.shift(); } requestAnimationFrame(tick); }; requestAnimationFrame(tick);
