// The board: tiles, paths, words in a ribbon, and the planting rule. No DOM in here.
export const W = 6, H = 5, N = 30, PEARL = -1, RAINBOW = 9;
export const NB = Array.from({ length: N }, (_, i) => {
  const x = i % W, y = i / W | 0, a = [];
  for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) if ((dx || dy) && x + dx >= 0 && x + dx < W && y + dy >= 0 && y + dy < H) a.push((y + dy) * W + x + dx);
  return a;
});
export function rng(seed) {
  let s = seed | 0;
  const r = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  r.pick = a => a[r() * a.length | 0];
  r.shuffle = a => a.map(x => [r(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
  return r;
}
let nextId = 1;
export const tile = (c, p, x = null, ttl = 0) => ({ id: nextId++, c, p, x, ttl });
/** Makes random tiles: a pearl is half as likely as one girl's colour. */
export function spawner(words, r) {
  const pools = new Map();
  for (const w of words) if (w.g !== RAINBOW) pools.set(w.g, [...new Set([...(pools.get(w.g) || []), ...w.p])]);
  const gs = [...pools.keys()];
  const make = () => { const k = r() * (gs.length + .5) | 0; return k >= gs.length ? tile(PEARL, '') : tile(gs[k], r.pick(pools.get(gs[k]))); };
  make.of = g => tile(g, r.pick(pools.get(g)));
  return make;
}
export const usable = t => !!t && t.x !== 'tangle' && t.x !== 'hole' && t.x !== 'none';
export const readable = t => !!t && !t.x;
const fits = (t, w, k, any) => t.p === w.p[k] && (t.c === w.g || (any && t.c !== RAINBOW && w.g !== RAINBOW));
export function findWord(b, w, { any = false, ok = usable, avoid = null } = {}) {
  const used = new Uint8Array(N), path = [];
  const go = (i, k) => {
    if (used[i] || !ok(b[i]) || avoid?.has(i) || !fits(b[i], w, k, any)) return false;
    used[i] = 1; path.push(i);
    if (k === w.p.length - 1) return true;
    for (const j of NB[i]) if (go(j, k + 1)) return true;
    used[i] = 0; path.pop(); return false;
  };
  for (let i = 0; i < N; i++) if (go(i, 0)) return path;
  return null;
}
/** Can tile j be added to this ribbon? */
export function canAdd(b, path, j, any = false) {
  if (!usable(b[j]) || path.includes(j)) return false;
  if (!path.length) return true;
  const e = path.at(-1);
  if (!NB[e].includes(j) || (any && path.length >= 12)) return false;
  const a = b[path[0]].c, c = b[j].c;
  return a === RAINBOW || c === RAINBOW ? a === c : any || a === c;
}
/** Longest words first; a word inside a counted one is "nested"; each word counts once. */
export function read(b, path, words, any = false) {
  const hits = [];
  for (const w of words) for (let s = 0; s + w.p.length <= path.length; s++)
    if (w.p.every((_, k) => fits(b[path[s + k]], w, k, any))) hits.push({ w, s, n: w.p.length });
  hits.sort((a, z) => z.n - a.n || a.s - z.s);
  const taken = new Set(), done = new Set(), spoken = [], nested = new Set();
  for (const h of hits) {
    if (done.has(h.w)) continue;
    let o = 0; for (let i = 0; i < h.n; i++) o += taken.has(h.s + i);
    if (!o) { for (let i = 0; i < h.n; i++) taken.add(h.s + i); done.add(h.w); spoken.push(h); } else if (o === h.n) nested.add(h.w);
  }
  spoken.sort((a, z) => a.s - z.s);
  return { spoken, nested: [...nested].filter(w => !done.has(w)) };
}
/** The cheapest place to write a word: matching or new tiles are free, an old tile costs 1. */
export function cheapest(b, fresh, w, prot, r) {
  let best = null, bc = 90; const used = new Uint8Array(N), path = [], order = r.shuffle([...Array(N).keys()]);
  const go = (i, k, c) => {
    if (used[i] || prot.has(i) || !readable(b[i])) return;
    c += fits(b[i], w, k) ? 0 : fresh.has(i) ? .01 : 1;
    if (c >= bc) return;
    used[i] = 1; path.push(i);
    if (k === w.p.length - 1) { bc = c; best = [...path]; } else { const nb = NB[i], o = r() * nb.length | 0; for (let q = 0; q < nb.length; q++) go(nb[(q + o) % nb.length], k + 1, c); }
    used[i] = 0; path.pop();
  };
  for (const i of order) go(i, 0, 0);
  return best && { path: best, cost: bc, w };
}
/** Two words of one girl on one ribbon, with at most four of her tiles between. */
export function findMedley(b, words) {
  for (const a of words) for (const z of words) if (a !== z && a.g === z.g) {
    const used = new Uint8Array(N), path = []; let steps = 0;
    const go = (i, ph, k, gap) => {
      if (++steps > 20000 || used[i] || !readable(b[i]) || b[i].c !== a.g) return false;
      if (ph === 0 && b[i].p !== a.p[k]) return false;
      if (ph === 2 && b[i].p !== z.p[k]) return false;
      used[i] = 1; path.push(i);
      if (ph === 2 && k === z.p.length - 1) return true;
      for (const j of NB[i]) {
        if (ph === 0 && k < a.p.length - 1 ? go(j, 0, k + 1, 0) : ph === 2 ? go(j, 2, k + 1, 0) : go(j, 2, 0, 0) || (gap < 4 && go(j, 1, 0, gap + 1))) return true;
      }
      used[i] = 0; path.pop(); return false;
    };
    for (let i = 0; i < N; i++) if (go(i, 0, 0, 0)) return [...path];
  }
  return null;
}
/**
 * The planting rule. Changes b so there's always something good to weave.
 * fresh: cells that just fell. memo.dry: boards in a row without a medley. Returns the old cells that changed.
 */
export function plant(b, fresh, words, r, { shield, heart, answer = null, more = [], memo = {}, make, any = false } = {}) {
  const changed = [], keep = new Set();
  const find = w => findWord(b, w, { ok: readable });
  const put = (w, prot = keep) => {
    const p = cheapest(b, fresh, w, prot, r); if (!p) return null;
    p.path.forEach((i, k) => { if (!fits(b[i], w, k)) { if (!fresh.has(i)) changed.push(i); b[i] = tile(w.g, w.p[k]); } });
    return p.path;
  };
  const need = w => { const p = findWord(b, w, { ok: readable, avoid: keep }) || put(w) || find(w); p?.forEach(i => keep.add(i)); return p; };
  if (shield && !need(shield)) memo.failed = true;
  if (heart) {
    const p = need(heart); if (!p) memo.failed = true;
    b.forEach((t, i) => { if (t.c === RAINBOW && !p?.includes(i)) { if (!fresh.has(i)) changed.push(i); b[i] = make(); } });
  }
  for (const w of more) need(w);
  if (answer != null) {
    const c = words.filter(w => w.g === answer);
    let w = c.find(find);
    if (!w) w = r.shuffle(c).map(x => cheapest(b, fresh, x, keep, r)).filter(Boolean).sort((a, z) => a.cost - z.cost)[0]?.w;
    if (w) need(w); else memo.failed = true;
  }
  const two = () => {
    for (let z = 0; z < 8; z++) {
      const have = words.filter(find), long = have.some(w => w.p.length > 2);
      if (have.length >= 2 && long) return true;
      const prot = new Set(keep); for (const w of have) find(w).forEach(i => prot.add(i));
      const best = r.shuffle(words).filter(w => !have.includes(w) && (long || w.p.length > 2)).map(w => cheapest(b, fresh, w, prot, r)).filter(Boolean).sort((a, y) => a.cost - y.cost)[0];
      if (!best) return false;
      put(best.w, prot);
    }
    return false;
  };
  if (!two()) memo.failed = true;
  let has = !!findMedley(b, words);
  if (!has && (memo.dry || 0) >= 1) {
    const c = [];
    for (const g of new Set(words.map(w => w.g))) {
      const own = words.filter(w => w.g === g), s = own.find(w => w.p.length === 2), l = own.find(w => w.p.length === 3);
      if (s && l) for (const p of [[...s.p, ...l.p], [...l.p, ...s.p]]) { const x = cheapest(b, fresh, { g, p }, keep, r); if (x) c.push(x); }
    }
    c.sort((a, z) => a.cost - z.cost);
    if (c[0]) { put(c[0].w); has = true; if (!two()) memo.failed = true; }
  }
  memo.dry = has ? 0 : (memo.dry || 0) + 1;
  return [...new Set(changed)];
}
/** Remove the ribbon, let tiles fall past holes, fill from the top. Returns the new cells. */
export function fall(b, path, make) {
  const gone = new Set(path), fresh = new Set(), old = [...b];
  for (let x = 0; x < W; x++) {
    const col = [];
    for (let y = H - 1; y >= 0; y--) { const i = y * W + x; if (!gone.has(i) && old[i].x !== 'hole') col.push(old[i]); }
    let c = 0;
    for (let y = H - 1; y >= 0; y--) { const i = y * W + x; if (old[i].x === 'hole') continue; if (c < col.length) b[i] = col[c++]; else { b[i] = make(); fresh.add(i); } }
  }
  return fresh;
}
