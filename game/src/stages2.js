// Echo stages, fashion shows and the finale's last phase. No DOM in here.
import { N, NB, PEARL, rng, tile, spawner, findWord, canAdd, read, plant, fall, readable } from './board.js';
import { loadout, DRESSES, BASE, HEARTS } from '../data/words.js'; import { POWER, MEDLEY } from './battle.js';
class Plain { // what every stage on the 6x5 board shares with a battle, so the board view can use it
  start() { this.make = spawner(this.words, this.r); this.b = Array.from({ length: N }, () => this.make()); this.memo = {}; this.stuck = 0; }
  canAdd(p, j) { return !this.over && canAdd(this.b, p, j, false); }
  makeable() { return this.words.map(w => ({ w, path: findWord(this.b, w) })).filter(x => x.path); }
  plant(fresh, o) { this.memo.failed = false; plant(this.b, fresh, this.words, this.r, { ...o, memo: this.memo, make: this.make }); if (this.memo.failed) this.stuck++; }
}
/** Hear words, then weave them from memory. The words come from dresses you don't own. */
export class Echo extends Plain {
  constructor(st, o) {
    super(); Object.assign(this, { st, o, r: rng(o.seed || 1), round: -1, miss: 0, replays: 0, over: null });
    const girls = [0, 1, 2].slice(0, st.n), own = new Set(o.owned || []), of = f => DRESSES.filter(d => girls.includes(d.girl) && f(d)).flatMap(d => d.words.map((x, i) => ({ id: d.id + i, dress: d.id, g: d.girl, p: x[o.lang], sig: i === 1 })));
    this.pool = of(d => !own.has(d.id)); if (this.pool.length < 6) this.pool = of(d => !(o.dresses || []).includes(d.id));
    this.words = this.pool; this.start(); this.next();
  }
  next() {
    this.round++; if (this.round >= this.st.rounds.length) { this.over = 'win'; return; }
    const n = this.st.rounds[this.round], c = this.r.shuffle(this.pool.filter(w => !(this.said || []).includes(w))); this.ask = []; for (const w of c) if (this.ask.length < n && !this.ask.some(a => a.p.some(p => w.p.includes(p)) && a.g === w.g)) this.ask.push(w);
    while (this.ask.length < n) this.ask.push(c.find(w => !this.ask.includes(w))); this.said = this.ask; this.at = 0; this.set(this.fresh || new Set(this.b.keys()));
  }
  get target() { return this.ask[this.at]; }
  set(fresh) { this.b.forEach(t => { t.x = null; }); const left = this.ask.slice(this.at); this.plant(fresh, { more: left });
    if (this.round >= 2) for (const w of left) { const p = findWord(this.b, w); if (p) for (const i of this.r.shuffle(p).filter(i => !(this.o.close || []).includes(this.b[i].p)).slice(0, 2)) this.b[i].x = 'hush'; } }
  cast(path) {
    const ev = [], { spoken } = read(this.b, path, [this.target]); if (path.length < 2) return ev; ev.push({ t: 'cast', path, tiles: path.map(i => ({ ...this.b[i] })), spoken });
    if (!spoken.length) { this.miss++; ev.push({ t: 'miss', n: this.miss }); if (this.miss > 3) { this.over = 'lose'; ev.push({ t: 'lose' }); } return ev; }
    this.at++; this.fresh = fall(this.b, path, this.make); if (this.at >= this.ask.length) { ev.push({ t: 'round' }); this.next(); if (this.over) ev.push({ t: 'win' }); } else this.set(this.fresh); return ev;
  }
}
/** Ten casts for a crowd that loves to see a different girl each time. */
export class Show extends Plain {
  constructor(st, o) { super(); Object.assign(this, { st, o, r: rng(o.seed || 1), casts: 0, max: 10, score: 0, claps: 1, last: null, bloom: 0, dbl: false, over: null, tag: 1.15 ** (o.tagged || 0) }); this.words = loadout(o.dresses, o.lang, o.extra, o.upgrades); this.start(); this.replant(new Set(this.b.keys())); }
  replant(fresh) { const g = [...new Set(this.words.map(w => w.g))].filter(x => x !== this.last); this.plant(fresh, { answer: g.length ? this.r.pick(g) : null }); }
  look(path) {
    const { spoken, nested } = read(this.b, path, this.words), n = path.length, g = this.b[path[0]].c, k = spoken.length; let pow = 0; for (const { w } of spoken) pow += POWER[w.p.length] + w.up;
    let d = ((.25 * Math.min(10, n) + pow) * MEDLEY[Math.min(4, k)] + 2 * nested.length + (k ? this.bloom : 0)) * (g === 1 ? 1.2 : 1), claps = this.claps, same = k && this.last === g;
    if (k) { if (same) { claps = 1; d *= .5; } else if (this.last != null) claps = Math.min(2, claps + (this.dbl ? .5 : .25)); }
    if (g === PEARL) d *= .5; return { spoken, nested, medley: k, n, g, claps, same, dmg: d * claps * this.tag };
  }
  cast(path) {
    if (path.length < 2 || this.over) return []; const L = this.look(path), ev = [{ t: 'cast', path, look: L, tiles: path.map(i => ({ ...this.b[i] })) }]; this.score += L.dmg; this.casts++;
    if (L.spoken.length) { this.claps = L.claps; this.dbl = false; this.last = L.g; if (L.g === 0) this.bloom = Math.min(5, this.bloom + 1); if (L.g === 2) this.dbl = true; }
    const fresh = fall(this.b, path, this.make); if (this.casts >= this.max) { this.over = this.score >= this.st.target ? 'win' : 'lose'; ev.push({ t: this.over }); } else this.replant(fresh); return ev;
  }
}
/** Say the three words to her, in any order; then answer the last one. Colours don't matter here. */
export class Finale {
  constructor(o) { this.r = rng(o.seed || 1); this.lang = o.lang; this.over = null; this.said = []; this.words = HEARTS.slice(0, 3).map((h, g) => ({ id: h.id, g, p: h[o.lang], heart: h.fx })); this.parts = [...new Set(this.words.flatMap(w => w.p))]; this.b = Array.from({ length: N }, () => this.make()); this.set(new Set(this.b.keys())); }
  make() { return tile(this.r() * 3 | 0, this.r.pick(this.parts)); }
  left() { return this.last ? [this.last] : this.words.filter(w => !this.said.includes(w.id)); }
  canAdd(p, j) { return !this.over && canAdd(this.b, p, j, true); }
  makeable() { return this.left().map(w => ({ w, path: findWord(this.b, w, { any: true }) })).filter(x => x.path); }
  set(fresh) {
    for (let q = 0; q < 60; q++) { const keep = new Set(); let ok = true;
      for (const w of this.r.shuffle(this.left())) { let p = findWord(this.b, w, { any: true, avoid: keep }), best = null;
        if (!p) { for (let k = 0; k < 160; k++) { const s = []; let i = this.r() * N | 0, c = 0; for (const part of w.p) { if (i == null || keep.has(i)) break; s.push(i); c += this.b[i].p === part ? 0 : fresh.has(i) ? .1 : 1; i = this.r.pick(NB[i].filter(j => !s.includes(j) && !keep.has(j))); } if (s.length === w.p.length && (!best || c < best.c)) best = { s, c }; } if (!best) { ok = false; break; } best.s.forEach((i, k) => { if (this.b[i].p !== w.p[k]) this.b[i] = tile(this.b[i].c < 0 ? 0 : this.b[i].c, w.p[k]); }); p = best.s; }
        p.forEach(i => keep.add(i)); }
      if (ok) return; } throw Error('finale board'); }
  cast(path) {
    const s = path.map(i => this.b[i].p).join(' '), w = this.left().find(w => w.p.join(' ') === s); if (!w) return [{ t: 'unravel' }]; const ev = [{ t: 'cast', path, w, tiles: path.map(i => ({ ...this.b[i] })) }];
    if (this.last) { this.over = 'win'; ev.push({ t: 'win' }); return ev; } this.said.push(w.id); const fresh = fall(this.b, path, () => this.make()); if (this.said.length < 3) this.set(fresh); else ev.push({ t: 'said' }); return ev;
  }
  /** Four tiles left: welcome home. */
  answer() { const h = HEARTS[3]; this.last = { id: h.id, g: 0, p: h[this.lang], heart: h.fx }; this.b = Array.from({ length: N }, () => tile(-9, '', 'none')); [13, 14, 15, 16].forEach((i, k) => { this.b[i] = tile([0, 1, 2, 3][k], this.last.p[k]); }); }
}
