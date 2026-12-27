// Letter boards: cover every tile with words from the list. No DOM in here.
export const near = (w, h) => Array.from({ length: w * h }, (_, i) => { const x = i % w, y = i / w | 0, a = []; for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) if ((dx || dy) && x + dx >= 0 && x + dx < w && y + dy >= 0 && y + dy < h) a.push((y + dy) * w + x + dx); return a; });
/** Every way to lay each word: {w: word number, path, mask}. The same cells and word count once. */
export function placements(L) {
  const nb = near(L.w, L.h), out = [], seen = new Set();
  L.words.forEach((word, w) => { const go = (i, k, path, mask) => { if (mask & 1 << i || L.t[i] !== word[k]) return; path = [...path, i]; mask |= 1 << i; if (k === word.length - 1) { const key = w + ':' + mask; if (!seen.has(key)) { seen.add(key); out.push({ w, path, mask }); } return; } for (const j of nb[i]) go(j, k + 1, path, mask); }; for (let i = 0; i < L.t.length; i++) go(i, 0, [], 0); });
  return out;
}
/** Solutions that finish the board from `filled` (a bit mask), up to `max`. */
export function solve(L, filled = 0, max = 1, P = placements(L)) {
  const full = (1 << L.t.length) - 1, by = L.t.map((_, i) => P.filter(p => p.mask & 1 << i)), out = [], dead = new Set();
  const go = (m, chosen) => {
    if (m === full) { out.push(chosen); return true; } if (max === 1 && dead.has(m)) return false;
    let best = null; for (let i = 0; i < L.t.length; i++) if (!(m & 1 << i)) { const c = by[i].filter(p => !(p.mask & m)); if (!best || c.length < best.length) best = c; if (!c.length) break; }
    let any = false; for (const p of best) { any = go(m | p.mask, [...chosen, p]) || any; if (out.length >= max) return true; } if (!any) dead.add(m); return any;
  };
  go(filled, []); return out;
}
export class Letter {
  constructor(L, { hush = [] } = {}) { this.L = L; this.nb = near(L.w, L.h); this.P = placements(L); this.laid = []; this.hush = new Set(hush); this.resets = 0; this.hints = 0; }
  get filled() { return this.laid.reduce((m, p) => m | p.mask, 0); }
  get done() { return this.filled === (1 << this.L.t.length) - 1; }
  can(path, j) { return !(this.filled & 1 << j) && !path.includes(j) && (!path.length || this.nb[path.at(-1)].includes(j)); }
  wordOf(path) { return this.L.words.findIndex(w => w.length === path.length && w.every((p, k) => p === this.L.t[path[k]])); }
  /** Lay a ribbon: 'ok', 'stuck' (a word, but the rest can't be finished), 'done' or null. */
  lay(path) { const w = this.wordOf(path); if (w < 0 || path.some(i => this.filled >> i & 1)) return null; this.laid.push({ w, path: [...path], mask: path.reduce((m, i) => m | 1 << i, 0) }); return this.done ? 'done' : this.fits() ? 'ok' : 'stuck'; }
  fits() { return solve(this.L, this.filled, 1, this.P).length > 0; }
  undo() { return this.laid.pop(); }
  reset() { this.laid = []; this.resets++; }
  /** One right ribbon: takes back ribbons first if they're in the way. */
  hint() { this.hints++; while (!this.fits()) this.laid.pop(); const p = solve(this.L, this.filled, 1, this.P)[0].sort((a, b) => b.path.length - a.path.length)[0]; this.laid.push(p); return p; }
}
