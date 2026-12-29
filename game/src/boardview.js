// Draws the board on a canvas and turns drags, keys and buttons into ribbons.
import { PEARL, RAINBOW, usable } from './board.js'; import { aid, romaji } from './kana.js';
export const COL = { 0: ['#ff9dbf', '#f26b9a', '#a32d5c'], 1: ['#ffe48f', '#f5c451', '#8a5d00'], 2: ['#98e8ca', '#58c9a3', '#14614a'], 3: ['#bfb1ff', '#8d78e0', '#3d2b8c'], [PEARL]: ['#ffffff', '#e9e1ee', '#8f83a3'], [RAINBOW]: ['#fff', '#ffd1ec', '#7a3d8a'], [-9]: ['#0000', '#0000', '#0000'] };
const title = p => p.length > 1 && /[A-Z]/.test(p) ? p[0] + p.slice(1).toLowerCase() : p;
export { title as showPart };
export function badge(c, g, x, y, s) {
  g.beginPath();
  if (c === 0) { g.moveTo(x, y + s * .85); g.bezierCurveTo(x - s * 1.5, y - s * .1, x - s * .7, y - s * 1.1, x, y - s * .35); g.bezierCurveTo(x + s * .7, y - s * 1.1, x + s * 1.5, y - s * .1, x, y + s * .85); }
  else if (c === 1) for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? s * .45 : s; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); }
  else if (c === 2) { for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * .4; g.moveTo(x + Math.cos(a) * s * .5 + s * .45, y + Math.sin(a) * s * .5); g.arc(x + Math.cos(a) * s * .5, y + Math.sin(a) * s * .5, s * .45, 0, 7); } }
  else if (c === 3) { g.arc(x, y, s * .9, .6, 5.1); g.quadraticCurveTo(x - s * .25, y + s * .1, x + s * .74, y + s * .5); }
  else g.arc(x, y, s * .7, 0, 7);
  g.fill();
}
export class BoardView {
  constructor(canvas, on) {
    Object.assign(this, { cv: canvas, g: canvas.getContext('2d'), on, path: [], pos: new Map(), C: 6, R: 5, laid: [], cursor: 14, keys: false, t: 0, locked: false, glow: [], pop: new Map(), dead: [], point: null, any: false });
    canvas.addEventListener('pointerdown', e => { if (this.locked || e.button > 0 || this.drag) return; this.pid = e.pointerId; canvas.setPointerCapture?.(e.pointerId); this.keys = false; this.drag = true; this.path = []; this.move(e, true); e.preventDefault(); });
    canvas.addEventListener('pointermove', e => { if (this.drag && e.pointerId === this.pid) for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) this.move(q); });
    const up = ok => e => { if (!this.drag || e.pointerId !== this.pid) return; this.drag = false; const [x, y] = this.at(e), out = x < -40 || y < -40 || x > this.w + 40 || y > this.h + 40; ok && !out ? this.release() : this.cancel(); };
    canvas.addEventListener('pointerup', up(true)); canvas.addEventListener('pointercancel', up(false));
    canvas.addEventListener('contextmenu', e => { e.preventDefault(); this.drag = false; this.cancel(); });
  }
  set(b) { this.b = b; this.path = []; }
  size(w) { const d = Math.min(3, devicePixelRatio || 1); this.w = w; this.gap = Math.max(3, w * .012); this.s = (w - this.gap * (this.C + 1)) / this.C; this.h = this.s * this.R + this.gap * (this.R + 1); this.cv.width = w * d; this.cv.height = this.h * d; this.cv.style.width = w + 'px'; this.cv.style.height = this.h + 'px'; this.d = d; this.pos.clear(); this.still = this.t > 0; }
  xy(i) { return [this.gap + (i % this.C) * (this.s + this.gap) + this.s / 2, this.gap + (i / this.C | 0) * (this.s + this.gap) + this.s / 2]; }
  at(e) { const r = this.cv.getBoundingClientRect(); return [(e.clientX - r.left) * this.w / r.width, (e.clientY - r.top) * this.h / r.height]; }
  hit(x, y, f = .46) { for (let i = 0; i < this.C * this.R; i++) { const [a, b] = this.xy(i); if (Math.hypot(x - a, y - b) < this.s * f) return i; } return -1; }
  move(e, first) { const [x, y] = this.at(e); this.point = [x, y]; const i = this.hit(x, y, first ? .7 : .46); if (i >= 0) this.touch(i); }
  touch(i) {
    const p = this.path, k = p.indexOf(i);
    if (k >= 0) { if (k === p.length - 2) this.unpick(); return k === p.length - 1; }
    if (!this.on.can(p, i)) return false;
    p.push(i); this.cursor = i; this.pop.set(this.b[i].id, this.t); this.on.add(i, p); return true;
  }
  unpick() { if (this.path.length) { this.path.pop(); this.cursor = this.path.at(-1) ?? this.cursor; this.on.unpick(this.path); } }
  /** Let go of everything: the game was paused. */
  drop() { this.drag = false; this.cancel(); }
  cancel() { if (this.path.length) { this.path = []; this.on.cancel(); } }
  release() { const p = this.path; this.path = []; if (p.length < 2) { if (p.length) this.on.cancel(); return; } this.on.cast(p); }
  /** A step from keys, d-pad or stick. */
  step(dx, dy) {
    if (this.locked) return; this.keys = true; const x = this.cursor % this.C + dx, y = (this.cursor / this.C | 0) + dy; if (x < 0 || x >= this.C || y < 0 || y >= this.R) return;
    const i = y * this.C + x; if (!this.path.length) { this.cursor = i; this.on.hover?.(i); return; } this.touch(i);
  }
  press() { if (this.locked) return; this.keys = true; this.path.length ? this.path.length < 2 ? this.cancel() : this.release() : this.touch(this.cursor); }
  draw(dt) {
    this.t += dt; const { g, s, b } = this; if (!b) return; g.setTransform(this.d, 0, 0, this.d, 0, 0); g.clearRect(0, 0, this.w, this.h);
    const inP = new Set(this.path), legal = this.path.length > 0, live = new Set();
    this.moving = false; const drop = !this.still; this.still = false;
    for (let i = 0; i < this.C * this.R; i++) {
      const t = b[i], [X, Y] = this.xy(i); live.add(t.id); let p = this.pos.get(t.id);
      if (!p) { const above = drop ? -(this.R - (i / this.C | 0)) * (s + this.gap) : 0; p = { x: X, y: above ? Y + above : Y, v: 0 }; this.pos.set(t.id, p); }
      if (p.y !== Y || p.x !== X) { p.x = X; if (p.y < Y) { p.v += 5200 * dt * (s / 60); p.y = Math.min(Y, p.y + p.v * dt); if (p.y === Y) { p.v = 0; p.land = this.t; } else this.moving = true; } else p.y = Y; }
      const since = this.t - (this.pop.get(t.id) ?? -9), land = this.t - (p.land ?? -9);
      let k = inP.has(i) ? 1.06 : 1; if (since < .22) k += .16 * Math.sin(since / .22 * Math.PI); const sq = land < .16 ? 1 - .1 * Math.sin(land / .16 * Math.PI) : 1;
      this.tile(t, p.x, p.y, k, sq, { on: inP.has(i), dim: legal && !inP.has(i) && !this.on.can(this.path, i) && (this.keys || !usable(t) || (!this.any && t.c !== b[this.path[0]].c)), glow: this.glow.includes(i) });
    }
    for (const id of this.pos.keys()) if (!live.has(id)) this.pos.delete(id);
    for (const l of this.laid) { this.ribbon(l); for (const i of l) { const p = this.pos.get(b[i].id); g.save(); g.translate(p.x, p.y); this.label(b[i], true); g.restore(); } }
    if (this.path.length) { this.ribbon(); for (const i of this.path) { const p = this.pos.get(b[i].id); g.save(); g.translate(p.x, p.y); g.scale(1.06, 1.06); this.label(b[i], true); g.restore(); } }
    if (this.guide && !this.path.length && !this.locked) { const G = this.guide, u = this.t * .9 % (G.length + .6), k = Math.min(G.length - 1, Math.floor(u)), z = Math.min(1, u - k), [x1, y1] = this.xy(G[k]), [x2, y2] = this.xy(G[Math.min(G.length - 1, k + 1)]), X = x1 + (x2 - x1) * z, Y = y1 + (y2 - y1) * z; g.lineCap = g.lineJoin = 'round'; g.lineWidth = s * .12; g.strokeStyle = '#fffc'; g.beginPath(); for (let q = 0; q <= k; q++) { const [a, c] = this.xy(G[q]); g.lineTo(a, c); } g.lineTo(X, Y); g.stroke(); g.fillStyle = '#fff'; g.strokeStyle = '#a32d5c'; g.lineWidth = 3; g.beginPath(); g.arc(X, Y, s * .15, 0, 7); g.fill(); g.stroke(); }
    if (this.keys && !this.locked) { const [x, y] = this.xy(this.cursor); g.lineWidth = 4; g.strokeStyle = '#2b1b45'; this.rr(x - s / 2 - 1, y - s / 2 - 1, s + 2, s + 2, s * .28); g.stroke(); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke(); }
  }
  rr(x, y, w, h, r) { this.g.beginPath(); this.g.roundRect(x, y, w, h, r); }
  tile(t, x, y, k, sq, { on, dim, glow }) {
    const { g, s } = this, C = COL[t.c]; g.save(); g.translate(x, y); g.scale(k, k * sq); const h = s / 2;
    if (t.x === 'none') { g.restore(); return; }
    if (t.x === 'hole') { g.fillStyle = '#1d1131'; g.beginPath(); for (let a = 0; a < 6.3; a += .35) { const r = h * (.78 + .14 * Math.sin(a * 5 + t.id)); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); g.strokeStyle = '#8f83a3'; g.setLineDash([4, 4]); g.lineWidth = 1.5; g.stroke(); g.restore(); return; }
    g.globalAlpha = dim ? .38 : 1;
    g.fillStyle = C[2]; this.rr(-h, -h + s * .05, s, s, s * .26); g.fill();
    const gr = g.createLinearGradient(0, -h, 0, h); if (t.c === RAINBOW) ['#ffb3d1', '#ffe48f', '#a6f0d2', '#c3b5ff'].forEach((c, i) => gr.addColorStop(i / 3, c)); else { gr.addColorStop(0, C[0]); gr.addColorStop(1, C[1]); }
    g.fillStyle = gr; this.rr(-h, -h, s, s * .96, s * .26); g.fill();
    g.fillStyle = '#ffffff55'; this.rr(-h + s * .1, -h + s * .06, s * .8, s * .2, s * .1); g.fill();
    if (glow || on) { g.lineWidth = on ? 3 : 2.5; g.strokeStyle = on ? '#fff' : `rgba(255,255,255,${.55 + .4 * Math.sin(this.t * 5)})`; this.rr(-h + 1, -h + 1, s - 2, s * .96 - 2, s * .25); g.stroke(); }
    if (t.c !== RAINBOW) { g.fillStyle = C[2]; g.globalAlpha *= .8; badge(t.c, g, h - s * .17, -h + s * .18, s * (t.c === PEARL ? .09 : .095)); g.globalAlpha = dim ? .38 : 1; }
    if (!on) this.label(t);
    if (t.x === 'tangle') { this.knots(h, s); }
    g.restore();
  }
  label(t, halo) {
    const { g, s } = this, h = s / 2, hush = t.x === 'hush', txt = hush ? '…' : title(t.p), say = aid() && !hush ? romaji(t.p) : '', up = say ? -s * .05 : s * .06;
    if (txt) { const one = [...txt].length === 1; let f = one ? s * (say ? .48 : .52) : Math.min(s * .3, Math.max(22, s * .24)); g.font = `900 ${f}px "Zen Maru Gothic", sans-serif`; let w = g.measureText(txt).width; const room = s - 5; if (w > room) { f = Math.max(12, f * room / w); g.font = `900 ${f}px "Zen Maru Gothic", sans-serif`; w = g.measureText(txt).width; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#2b1b45'; g.save(); if (w > room) g.scale(Math.max(.88, room / w), 1); if (halo) { g.lineWidth = 5; g.lineJoin = 'round'; g.strokeStyle = '#ffffffd9'; g.strokeText(txt, 0, up); } g.fillText(txt, 0, up); if (say) { g.font = `700 ${Math.max(11, s * .19)}px "Zen Maru Gothic", sans-serif`; if (halo) g.strokeText(say, 0, h - s * .17); g.fillText(say, 0, h - s * .17); } g.restore(); }
  }
  knots(h, s) { const { g } = this; g.strokeStyle = '#2b1b45'; g.lineWidth = 2; for (let q = 0; q < 5; q++) { g.beginPath(); g.moveTo(-h + 3, -h + s * (.12 + q * .2)); g.bezierCurveTo(-h * .3, h * (q % 2 ? .9 : -.7), h * .3, -h * (q % 2 ? .8 : -.8), h - 3, -h + s * (.9 - q * .19)); g.stroke(); }
  }
  ribbon(laid) {
    const { g, s } = this, path = laid || this.path, P = path.map(i => this.xy(i)); if (!laid && this.drag && this.point) P.push(this.point); if (P.length < 2) return;
    const c = this.any ? '#fff' : COL[this.b[path[0]].c][2]; g.save(); g.lineCap = g.lineJoin = 'round'; const line = (w, st, o = 0) => { g.lineWidth = w; g.strokeStyle = st; g.beginPath(); P.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y + o + Math.sin(this.t * 6 + i) * 1.2)); g.stroke(); };
    g.globalAlpha = .5; line(s * .3, c); g.globalAlpha = .75; line(s * .2, this.any ? '#ffd1ec' : COL[this.b[path[0]].c][0]); g.globalAlpha = .9; line(s * .05, '#fff', -s * .05); g.restore();
  }
}
