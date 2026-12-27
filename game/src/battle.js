// One battle: the eight steps of a turn, enemy moves, dresses and accessories. No DOM in here.
import { N, NB, PEARL, RAINBOW, rng, tile, spawner, usable, readable, findWord, canAdd, read, plant, fall } from './board.js';
import { loadout, heartWord, DRESSES } from '../data/words.js';
export const POWER = [0, 0, 4, 9, 16, 22], MEDLEY = [1, 1, 1.25, 1.5, 1.75];
export const attackAt = l => 1 + .06 * (l - 1), hpAt = l => 60 + 6 * l;
const TRICKS = ['hush', 'tangle', 'hole', 'shield', 'spill'];
const FX = Object.fromEntries(DRESSES.map(d => [d.id, d.fx]));

export class Battle {
  /** st: a stage. o: {lang, dresses, level, accessories, upgrades, extra, seed, hp, hearts, help, tags, board} */
  constructor(st, o) {
    Object.assign(this, { st, o, r: rng(o.seed || 1), turn: 0, over: null, front: 0, moveNo: 0, cd: 3, guard: null, wound: false, braced: false, breaks: 0, gauge: o.gauge || 0, transform: 0,
      regen: 0, encore: false, casts: 0, spokenCasts: 0, delayed: false, cancelled: false, hitTaken: false, heart: null, heartWait: 1, visitNow: false, memo: { dry: st.openMedley ? 1 : 0 }, scripted: false });
    const lv = o.level || st.lvl;
    this.acc = new Set(o.accessories || []);
    this.words = loadout(o.dresses, o.lang, o.extra, o.upgrades);
    this.girls = [...new Set(this.words.map(w => w.g))];
    this.attack = attackAt(lv); this.maxShown = hpAt(lv);
    this.max = this.acc.has('moonring') ? 1.15 : 1; this.hp = Math.min(this.max, o.hp ?? this.max);
    const ease = 1 - (o.help || 0), F = st.foes.length;
    this.ease = ease;
    this.foes = st.foes.map((id, i) => { const hp = 11 * attackAt(st.lvl) * st.casts / F * (o.foeHp || 1) * ease; let weak = st.weak[i % st.weak.length]; if (!this.girls.includes(weak)) weak = this.girls[0]; return { id, i, hp, max: hp, weak, shield: null, daze: false, sting: [] }; });
    if (st.phases && o.phase === 2) this.foes[0].hp = this.foes[0].max / 2;
    this.phase = o.phase || 1;
    this.tagBonus = .1 * (o.tagged || 0);
    this.make = spawner(this.words, this.r);
    this.b = Array.from({ length: N }, () => this.make());
    if (o.board) this.b = o.board.map(([c, p]) => tile(c, p));
    this.replant(new Set(o.board ? [] : this.b.keys()));
  }
  alive() { return this.foes.filter(f => f.hp > 0); }
  target() { return this.foes[this.front]?.hp > 0 ? this.foes[this.front] : this.alive()[0]; }
  bringForward(i) { if (this.foes[i]?.hp > 0) this.front = i; }
  mover() { const a = this.alive(); return a[this.moveNo % a.length]; }
  /** The next move, changed when nobody present could answer it. */
  move() {
    let m = this.st.moves[this.moveNo % (this.st.moves.length || 1)]; if (!m) return null;
    if (m === 'heavy' && !this.girls.includes(2)) m = 'charge';
    if (m === 'wound' && !this.girls.includes(0)) m = 'hit';
    if (TRICKS.includes(m) && this.heart) m = 'hit';
    return m;
  }
  size(m) { const s = this.st; return this.ease * ({ hit: s.hit || .25, heavy: s.heavy || .55, charge: s.charge || s.heavy || .5, wound: s.woundHit ?? .08 }[m] || 0); }
  /** The girl whose word answers what's coming. */
  answer() { if (this.over || !this.mover()) return null; if (this.wound) return 0; const m = this.move(); return m === 'charge' && this.breaks < 2 ? this.mover().weak : m === 'heavy' ? 2 : null; }
  shieldWord() { return this.alive().map(f => f.shield).find(Boolean) || null; }
  heartW() { return this.heart && heartWord(this.heart.id, this.o.lang); }
  all() { return this.heart ? [...this.words, this.heartW()] : this.words; }
  makeable(any = this.transform > 0) { return this.all().map(w => ({ w, path: findWord(this.b, w, { any, ok: readable }) })).filter(x => x.path); }
  canAdd(path, j) { return !this.over && canAdd(this.b, path, j, this.transform > 0); }
  replant(fresh, more = []) {
    this.memo.failed = false;
    this.fresh = fresh;
    this.changed = plant(this.b, fresh, this.words, this.r, { shield: this.shieldWord(), heart: this.heartW(), answer: this.answer(), more, memo: this.memo, make: this.make });
    if (this.memo.failed) { this.stuck = (this.stuck || 0) + 1; }
  }
  /** What a ribbon would do. */
  look(path) {
    const any = this.transform > 0, { b, acc } = this, T = path.map(i => b[i]), n = path.length, foe = this.target();
    if (T[0]?.c === RAINBOW) { const w = this.heartW(), whole = w && n === w.p.length && w.p.every((p, k) => T[k].p === p); return { heart: whole ? w : null, unravel: !whole, spoken: whole ? [{ w, s: 0, n }] : [], nested: [], dmg: whole ? this.round(w, foe) : 0, n, tags: [] }; }
    const { spoken, nested } = read(b, path, this.words, any), k = spoken.length;
    const count = c => T.filter(t => t.c === c).length, half = c => count(c) * 2 >= n;
    const sig = new Set(spoken.filter(h => h.w.sig && h.w.dress).map(h => FX[h.w.dress]));
    let pow = 0;
    for (const { w } of spoken) pow += POWER[w.p.length] + w.up + (w.moment && acc.has('rosette') ? 4 : 0) + (w.p.length === 2 && acc.has('lozenge') ? 2 : 0) + (w.p.length === 3 && acc.has('tinybell') ? 2 : 0);
    if (acc.has('earring') && k) pow += 2 * T.filter(t => t.x === 'hush').length;
    let m = k; if (k && this.encore) m++; if (k && acc.has('bellchoker') && !this.spokenCasts) m++;
    let d = .25 * Math.min(10, n) + pow; if (!k && acc.has('quill')) d *= 2;
    d = d * MEDLEY[Math.min(4, m)] + 2 * nested.length;
    let pct = this.tagBonus; if (half(1)) pct += .2 + (acc.has('starbuckle') ? .15 : 0); if (sig.has('all') && this.alive().length === 1) pct += .3;
    d *= this.attack * (1 + pct);
    if (half(PEARL) && !acc.has('pearlbrooch')) d *= .5;
    if (acc.has('metronome') && (this.casts + 1) % 3 === 0) d *= 1.5;
    const against = f => { let x = d; if (half(f.weak) || sig.has('weak')) x *= acc.has('operaglasses') ? 1.7 : 1.5; if (f.daze) x *= 1.5; return f.shield && !this.holds(path, f.shield, any) ? 0 : x; };
    const by = g => spoken.some(h => h.w.g === g) || nested.some(w => w.g === g), tags = [];
    const mv = this.move();
    if (by(0) && this.wound) tags.push('close'); if (by(2)) tags.push(mv === 'heavy' && this.cd === 1 ? 'brace' : 'guard'); if (by(0)) tags.push('heal');
    if (mv === 'charge' && this.breaks < 2 && by(foe.weak) && foe === this.mover()) tags.push('break');
    if (foe.shield && this.holds(path, foe.shield, any)) tags.push('shield');
    return { spoken, nested, medley: m, dmg: against(foe), against, by, count, sig, n, any, tags };
  }
  round(w, foe) { return POWER[w.p.length] * this.attack * (foe.daze ? 1.5 : 1) * (foe.shield ? 0 : 1); }
  holds(path, w, any) { for (let s = 0; s + w.p.length <= path.length; s++) if (w.p.every((p, k) => { const t = this.b[path[s + k]]; return t.p === p && (any || t.c === w.g); })) return true; return false; }
  heal(f, ev, why) { const h = Math.min(this.max - this.hp, f * (this.acc.has('gloves') ? 1.3 : 1)); this.hp += h; if (h > 0) ev.push({ t: 'heal', n: h, why }); }
  startTransform() { if (this.gauge < 100 || this.transform || this.over) return false; this.gauge = 0; this.transform = this.acc.has('spool') ? 4 : 3; return true; }
  /** Cast a ribbon. Returns what happened, in order. */
  cast(path) {
    const ev = [], { b, acc, r } = this;
    if (this.over || path.length < 2) return ev;
    const L = this.look(path);                                            // 1 read
    if (L.unravel) return [{ t: 'unravel' }];
    const foe = this.target(), any = this.transform > 0, spoke = L.spoken.length > 0;
    ev.push({ t: 'cast', path: [...path], look: L, tiles: path.map(i => ({ ...b[i] })) });
    const hurt = (f, d, why) => { let x = Math.min(f.hp, d); const S = this.st.script === 'transform' && !this.scripted ? f.max * .2 : 0; if (f.hp - x < S) x = Math.max(0, f.hp - S); f.hp -= x; if (f.hp < 1e-6) f.hp = 0; ev.push({ t: 'hurt', foe: f.i, n: x, why }); if (!f.hp) ev.push({ t: 'down', foe: f.i }); };
    this.casts++;
    const targets = L.sig?.has('all') ? this.alive() : [foe];              // 2 shield, damage
    for (const f of targets) {
      const d = L.heart ? this.round(L.heart, f) : L.against(f), had = f.shield, broke = had && this.holds(path, had, any);
      if (broke) { f.shield = null; ev.push({ t: 'shieldbreak', foe: f.i }); }
      if (f.daze) f.daze = false;
      if (had && !broke) ev.push({ t: 'blocked', foe: f.i }); else hurt(f, d);
      if (L.sig?.has('sting') && f.hp > 0) f.sting = [d * .2, d * .2];
    }
    const won = () => { if (this.alive().length) return false; this.over = 'win'; ev.push({ t: 'win' }); return true; };
    if (won()) return ev;                                                  // 3
    let grow = false, delay = 0;
    if (spoke) {                                                           // 4 effects
      this.spokenCasts++;
      if (this.encore) this.encore = false;
      const heartFx = L.heart?.heart, has = x => heartFx === x || heartFx === 'all';
      if (L.heart) { this.heart = null; this.heartWait = 1; if (has('heal')) this.heal(.3, ev, 'heart'); if (has('gauge') && !this.transform) this.gauge = 100; if (has('free')) this.free(ev); }
      else {
        const { sig } = L;
        if (L.by(0)) { const twice = sig.has('heal2') ? 2 : 1; this.heal(.015 * Math.min(10, L.count(0)) * twice, ev, 'rose'); if (this.wound) { this.wound = false; ev.push({ t: 'closed' }); } }
        if (L.by(2)) {
          const g = .02 * Math.min(10, L.count(2)) * (acc.has('petalfan') ? 1.3 : 1);
          if (!this.guard || g >= this.guard.n) { this.guard = { n: g, hits: sig.has('guard2') ? 2 : 1 }; } else if (sig.has('guard2')) this.guard.hits = 2;
          this.braced = true; ev.push({ t: 'guard', n: this.guard.n });
        } else this.braced = false;
        if (this.move() === 'charge' && foe === this.mover() && L.by(foe.weak) && this.breaks < 2) { this.breaks = Math.min(2, this.breaks + Math.max(1, L.spoken.filter(h => h.w.g === foe.weak).length)); ev.push({ t: 'crack', n: this.breaks }); }
        if (L.by(3) && L.spoken.some(h => h.w.g === 3 && h.w.p.length > 2) && !this.delayed) { delay++; this.delayed = true; }
        if (sig.has('slow')) delay++;
        if (sig.has('regen')) { this.heal(.05, ev, 'cake'); this.regen = 3 + 1; }
        if (sig.has('encore')) this.encore = true;
        if (sig.has('free')) this.free(ev);
        if (sig.has('grow')) grow = true;
        if (sig.has('cancel') && !this.cancelled) { this.cancelled = 'now'; ev.push({ t: 'cancel' }); }
        if (sig.has('visit')) this.visitNow = true;
        if (!any) this.addGauge(L.spoken.reduce((a, h) => a + h.w.p.length * 5 * (h.w.moment ? 2 : 1), 0) + (sig.has('gauge') ? 15 : 0));
        if (sig.has('pearls')) b.forEach((t, i) => { if (t.c === PEARL && !path.includes(i) && !t.x) b[i] = this.make.of(2); });
      }
    } else this.braced = false;
    for (const i of path) for (const j of NB[i]) if (b[j].x === 'tangle') { b[j].x = null; ev.push({ t: 'freed', at: j }); }   // 5 board
    const fresh = fall(b, path, this.make);
    ev.push({ t: 'fall' });
    if (this.wound) { this.hp -= this.ease * (this.st.tick ?? .12); ev.push({ t: 'tick', n: this.st.tick ?? .12 }); }                               // 6 timers
    if (this.regen && --this.regen && this.regen < 4) this.heal(.05, ev, 'cake');
    for (const f of this.alive()) if (f.sting.length && !(L.sig?.has('sting') && targets.includes(f))) hurt(f, f.sting.shift(), 'sting');
    if (won()) return ev;
    b.forEach((t, i) => { if ((t.x === 'tangle' || t.x === 'hole') && --t.ttl <= 0) { if (t.x === 'hole') { b[i] = this.make(); fresh.add(i); } else t.x = null; } });
    if (this.heart && --this.heart.ttl <= 0) { this.heart = null; this.heartWait = 1; b.forEach((t, i) => { if (t.c === RAINBOW) { b[i] = this.make(); fresh.add(i); } }); ev.push({ t: 'heartgone' }); }
    if (this.transform && !--this.transform) ev.push({ t: 'untransform' });
    if (this.lost(ev)) return ev;
    if (this.st.moves.length) {                                            // 7 the enemy
      if (delay) { this.cd += delay; ev.push({ t: 'delay', n: delay }); }
      if (--this.cd <= 0 && this.enemy(ev, fresh)) return ev;
    }
    this.turn++;
    if (this.st.phases && this.phase === 1 && this.foes[0].hp <= this.foes[0].max / 2) { this.phase = 2; ev.push({ t: 'phase' }); }
    this.maybeHeart(fresh, ev);
    this.replant(fresh, grow ? [r.pick(this.words.filter(w => w.sig && w.dress))] : []);   // 8 planting
    ev.push({ t: 'ready', fresh: [...this.fresh], changed: this.changed });
    return ev;
  }
  addGauge(n) { if (!this.transform) this.gauge = Math.min(100, this.gauge + n); }
  free(ev) { this.b.forEach((t, i) => { if (t.x === 'hole') { this.b[i] = this.make(); } else t.x = null; }); ev.push({ t: 'freeall' }); }
  lost(ev) { if (this.hp > 1e-9) return false; this.hp = 0; this.over = 'lose'; ev.push({ t: 'lose' }); return true; }
  blow(n, ev, m) { this.lastBlow = m;
    let x = n; if (this.acc.has('slippers') && !this.hitTaken) x *= .5; this.hitTaken = true;
    const g = this.guard; let soaked = 0;
    if (g) { soaked = Math.min(g.n, x); x -= soaked; if (this.acc.has('parasol')) { g.n -= soaked; if (g.n <= 1e-9 && --g.hits <= 0) this.guard = null; } else if (--g.hits <= 0) this.guard = null; }
    this.hp -= x; ev.push({ t: 'blow', m, n: x, soaked });
  }
  enemy(ev, fresh) {
    const m = this.move(), f = this.mover(), { b, r } = this;
    if (this.cancelled === 'now') { this.cancelled = 'used'; ev.push({ t: 'cancelled', m, foe: f.i }); }
    else {
      ev.push({ t: 'enemy', m, foe: f.i });
      if (m === 'hit') this.blow(this.size(m), ev, m);
      if (m === 'heavy') this.blow(this.size(m) * (this.braced ? .5 : 1), ev, m);
      if (m === 'charge') { if (this.breaks >= 2) { f.daze = true; ev.push({ t: 'broken', foe: f.i }); } else this.blow(this.size(m), ev, m); }
      if (m === 'wound') { this.blow(this.size(m), ev, m); this.wound = true; }
      if (TRICKS.includes(m)) this.trick(m, f, ev, fresh);
      if (this.lost(ev)) return true;
      if (this.st.script === 'transform' && !this.scripted && m === 'charge') { this.scripted = true; this.gauge = 100; this.finish = true; ev.push({ t: 'scripted' }); }
    }
    this.moveNo++; this.cd = 3; this.breaks = 0; this.braced = false; this.delayed = false;
    return false;
  }
  trick(m, f, ev, fresh) {
    const { b, r } = this, blocked = b.filter(t => t.x).length, room = Math.max(0, Math.min(3, 6 - blocked));
    const can = this.makeable(false).filter(x => !x.w.heart), safe = new Set(can.length ? r.pick(can).path : []);
    const spots = r.shuffle([...b.keys()].filter(i => !b[i].x && !safe.has(i) && b[i].c !== RAINBOW)), at = [];
    if (m === 'hush') for (const i of spots) { if (at.length >= room) break; if (b[i].c === PEARL || (this.o.close || []).includes(b[i].p)) continue; b[i].x = 'hush'; at.push(i); }
    if (m === 'tangle') for (const i of spots.slice(0, room)) { b[i].x = 'tangle'; b[i].ttl = this.acc.has('thimble') ? 1 : 4; at.push(i); }
    if (m === 'hole') for (const i of spots.slice(0, room)) { b[i] = tile(-9, '', 'hole', 3); fresh.delete(i); at.push(i); }
    if (m === 'shield') f.shield = r.pick(this.words);
    if (m === 'spill') { const y = r() * 5 | 0, g = r.pick(this.girls); for (let x = 0; x < 6; x++) { const i = y * 6 + x; if (!b[i].x && b[i].c !== RAINBOW) { b[i] = this.make.of(g); fresh.add(i); at.push(i); } } }
    ev.push({ t: 'trick', m, foe: f.i, at, word: f.shield });
  }
  maybeHeart(fresh, ev) {
    const H = this.o.hearts || []; if (!H.length || this.heart || this.transform || this.shieldWord() || this.b.filter(t => t.x).length > 2) return;
    if (!this.visitNow && !(this.o.heartBattle && this.moveNo === 2 && this.heartWait && !this.visited)) return;
    this.visitNow = false; this.visited = true; this.heart = { id: this.r.pick(H), ttl: 4 }; ev.push({ t: 'heart', id: this.heart.id });
  }
  /** After stage 3's scripted moment: a glowing path joining Kotoha's and Sena's words, which ends the fight. */
  plantFinish() {
    const a = this.words.find(w => w.g === 0 && w.p.length === 3), z = this.words.find(w => w.g === 1 && w.p.length === 3), T = [...a.p.map(p => [0, p]), ...z.p.map(p => [1, p])];
    const cells = [12, 7, 2, 9, 16, 23]; cells.forEach((i, k) => { this.b[i] = tile(...T[k]); });
    const f = this.foes[0]; f.shield = null; f.hp = Math.min(f.hp, this.look(cells).dmg * .98); this.finish = false; return cells;
  }
}
