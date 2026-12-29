// The battle screen: scene, word strip, board, and playing back what the rules say happened.
import { Battle } from './battle.js'; import { BoardView, badge, showPart, COL } from './boardview.js';
import { findWord, findMedley, readable, PEARL, RAINBOW } from './board.js'; import { GIRLS, dress, CLOSE, HEARTS } from '../data/words.js';
import { play, say, sayPart, hush, music, pack, preload, audio } from './audio.js'; import { el, sleep } from './util.js'; import { t, lang, tileLang, foeName } from './i18n.js'; import * as fx from './fx.js';
import { girlImg } from './dye.js'; import { bgUrl } from './scenes.js'; import { tip, rainFx } from './text.js'; import { L } from './ui.js'; import { aid, means, glossed, romaji } from './kana.js';
import { BARKS, BOSS } from '../data/story.js'; import { rumble } from './input.js';
const bossOf = id => ({ 'boss-mannequin': 'mannequin', 'boss-tailor': 'tailor', 'boss-primadonna': 'primadonna', 'shijima-boss': 'shijima' })[id];
export { girlImg };
// A spell as a sentence: "Light the sky".
const show = p => tileLang() === 'ja' ? p.join('') : p.map((x, i) => i && !/^I('M)?$/.test(x) ? x.toLowerCase() : showPart(x)).join(' ');
export const sentence = p => show(p);
/** What a Japanese word means, small, beside it. */
export const gloss = s => aid() && means(s) ? el('small', { class: 'gl' }, means(s)) : '';
export const icon = c => { const v = el('canvas', { width: 26, height: 26 }); v.style.cssText = 'width:13px;height:13px;flex:none'; const g = v.getContext('2d'); g.fillStyle = COL[c][2]; badge(c, g, 13, 13, 11); return v; };
export class BattleScreen {
  constructor(root, stage, o, done) {
    Object.assign(this, { root, stage, o, done, busy: false, idle: 0, live: true, tfs: 0 });
    this.B = new Battle(stage, { ...o, lang: tileLang(), close: CLOSE }); this.build(); this.last = performance.now(); this.raf = requestAnimationFrame(n => this.tick(n));
  }
  static async load(stage, o) { const L = tileLang(); await Promise.all([...o.dresses.map(d => { const i = new Image(); i.src = girlImg(d); return i.decode().catch(() => {}); }), ...stage.foes.map(f => { const i = new Image(); i.src = foeImg(f); return i.decode().catch(() => {}); }), ...o.dresses.map(d => pack(`${GIRLS[dress(d).girl]}-${L}`).catch(() => {})), preload(['chime', 'unpick', 'cancel', 'cast', 'burst2', 'attack3', 'medley', 'heal', 'guard', 'enemyhit', 'enemyattack', 'heavyblow', 'gaugefull', 'transform', 'enemydefeat', 'bellsmall', 'win', 'lose', 'hush', 'tangle', 'mothhole', 'spill', 'shieldup', 'shieldbreak', 'chargebreak'])]); }
  build() {
    const B = this.B, r = this.root; r.className = 'screen ' + tileLang();
    const GR = girlRow(this.o.dresses); this.girls = GR.node; this.gi = GR.items;
    this.foes = el('div', { class: 'foes' }); this.fi = B.foes.map((f, i) => { const e = el('button', { class: 'foe' + (B.foes.length > 1 ? ' two' : ''), 'aria-label': foeName(f.id), onclick: () => { B.bringForward(i); this.refresh(); } }, el('img', { src: B.phase === 2 && f.id === 'shijima-boss' ? 'assets/enemies/shijima-boss-2.webp' : foeImg(f.id), alt: '' })); this.foes.append(e); return e; });
    this.info = el('div', { class: 'card foeinfo' }); this.scene = el('div', { class: 'scene', onclick: () => this.busy && this.speed() }, this.girls, this.foes, el('div', { class: 'top' }, el('button', { class: 'icon', 'aria-label': t('pause'), onclick: () => this.o.onPause?.(), innerHTML: '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>' }), this.info));
    this.hp = el('div', { class: 'hp' }); this.tf = el('button', { class: 'tf', onclick: () => this.transform() }); this.strip = el('div', { class: 'strip' });
    this.cv = el('canvas', { tabIndex: 0, 'aria-label': t('board') }); this.bubble = el('div', { class: 'bubble' }); this.boardEl = el('div', { class: 'board' }, this.cv, this.bubble);
    this.root.append(this.wrap = el('div', { class: 'battle' }, this.scene, el('div', { class: 'us' }, this.hp, this.tf), this.strip, this.boardEl)); this.wrap.style.backgroundImage = `url(${bgUrl(this.o.bg || this.stage.bg)})`;
    this.V = new BoardView(this.cv, { can: (p, i) => B.canAdd(p, i), add: (i, p) => this.added(i, p), unpick: () => { play('unpick'); this.look(); }, cancel: () => { play('cancel', { gain: .6 }); this.look(); }, cast: p => this.cast(p), hover: () => play('menumove', { gain: .4 }) });
    this.V.set(B.b); this.resize(); addEventListener('resize', this.rs = () => this.resize()); this.refresh(); this.teach(true);
  }
  /** The first stages: what to weave glows, and the moth sits in its cocoon until it hears the word. */
  teach(first) {
    const n = this.o.tutorial; if (n === 1) { const w = this.B.makeable().find(x => first ? x.w.id === 'base0' : true); if (w && this.B.casts < 2) { this.V.glow = w.path; this.V.guide = w.path; } }
    if (n === 2 && first) { const p = findMedley(this.B.b, this.B.words); if (p) { this.V.glow = p; this.V.guide = p; } }
    if (first && n === 1) { this.cocoon = el('div', { class: 'cocoon' }); this.fi[0].append(this.cocoon); }
    if (first && this.o.tutorial && tip(n)) setTimeout(() => this.live && this.caption(tip(n), 6000), 500);
  }
  resize() {
    const W = innerWidth, H = innerHeight, wide = W >= H; this.V.size(Math.floor(wide ? Math.min(W * .5, (H - 20) * 1.19) : Math.min(W - 8, 560, H * .52 * 1.19))); this.wide = wide;
  }
  girlOf(c) { return this.o.dresses.findIndex(d => dress(d).girl === c); }
  added(i, p) {
    this.idle = 0; this.V.any = this.B.transform > 0; const T = this.B.b[i]; play('chime', { rate: 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26][Math.min(11, p.length - 1)] / 12), gain: .5 });
    if (T.p) sayPart(GIRLS[T.c === RAINBOW ? this.heartGirl() : T.c], tileLang(), T.p, { cut: true });
    if (T.x === 'hush' && (this.o.captions !== false || audio.opts.muted)) this.caption(glossed(showPart(T.p))); if (this.o.vibrate) navigator.vibrate?.(8);
    const r = this.cv.getBoundingClientRect(), [x, y] = this.V.xy(i); fx.sparkle(r.left + x * r.width / this.V.w, r.top + y * r.height / this.V.h, COL[T.c][0], 5); this.look();
  }
  heartGirl() { return { ohayou: 0, gomenne: 1, arigatou: 2, okaeri: 0 }[this.B.heart?.id] ?? 0; }
  look() {
    const p = this.V.path, B = this.B; if (!p.length) { this.bubble.replaceChildren(); this.bubbleKey = ''; this.drawStrip(); return; }
    const L = B.look(p), txt = show(p.map(i => B.b[i].x === 'hush' ? '…' : B.b[i].p)) || '·';
    const tags = L.tags.map(x => t('tag_' + x)); this.bubble.replaceChildren(txt, el('small', {}, p.length > 1 ? [L.medley > 1 ? `${t('medley')} ×${L.medley}` : '', Math.round(L.dmg) ? `${Math.round(L.dmg * 10)}` : '', ...tags].filter(Boolean).join(' · ') : '')); fitBubble(this.bubble); this.drawStrip(p);
  }
  drawStrip(path = []) {
    const B = this.B, can = new Set(B.makeable().map(x => x.w.id)), rows = new Map(), seq = path.map(i => B.b[i].p);
    for (const w of B.all()) { if (!rows.has(w.g)) rows.set(w.g, []); rows.get(w.g).push(w); }
    const L = path.length ? new Set(B.look(path).spoken.map(h => h.w.id)) : new Set();
    this.strip.replaceChildren(...[...rows].map(([g, ws]) => el('div', { class: `row r${g}` }, icon(g), ws.map(w => { let lit = L.has(w.id) ? w.p.length : 0; if (!lit && path.length && (B.transform || B.b[path[0]].c === w.g)) for (let k = Math.min(w.p.length, seq.length); k && !lit; k--) if (w.p.slice(0, k).every((x, q) => seq[seq.length - k + q] === x)) lit = k; return el('span', { class: 'wd' + (can.has(w.id) ? ' can' : '') + (w.moment ? ' moment' : '') + (this.hint === w.id ? ' hint' : '') + (lit ? ' on' : '') }, (tileLang() === 'ja' ? w.p : sentence(w.p).split(' ')).map((x, k) => [k && tileLang() !== 'ja' ? ' ' : '', el('s', { class: k < lit ? 'lit' : '' }, tileLang() === 'ja' ? showPart(x) : x)]), gloss(sentence(w.p))); }))));
  }
  refresh() {
    const B = this.busy && this.snap ? this.snap : this.B, f = B.target() || B.foes[0], m = B.over ? null : B.move(), a = B.answer(), pc = Math.max(0, B.hp / B.max * 100);
    this.info.replaceChildren(el('b', {}, el('span', {}, foeName(f.id)), el('span', { class: 'pill g' + f.weak }, `${t('weak')}: ${t('g' + f.weak)}`)), el('div', { class: 'bar' }, el('i', { style: `width:${f.hp / f.max * 100}%;background:linear-gradient(90deg,#c3b5ff,#8d78e0)` })),
      m === 'charge' && B.breaks > 1 ? el('div', { class: 'next' }, el('span', { class: 'cd' }, B.cd), el('span', {}, el('s', {}, t('m_charge')), ' ', el('span', { class: 'pill g2' }, L('崩した！', 'Broken!')))) : m ? el('div', { class: 'next' + (B.cd === 1 ? ' now' : '') }, el('span', { class: 'cd' }, B.cd), el('span', {}, `${t('m_' + m)} ${B.size(m) ? Math.round(B.size(m) * B.maxShown) : ''} `, a != null && m !== 'hit' || B.wound ? el('span', { class: 'pill g' + a }, t(B.wound ? 'a_wound' : 'a_' + m, B.breaks)) : m === 'wound' ? el('span', { class: 'pill g0' }, t('a_wound')) : '')) : '');
    this.hp.className = 'hp' + (B.wound ? ' wounded' : ''); this.hp.replaceChildren(el('div', {}, el('span', {}, `HP ${Math.ceil(B.hp * B.maxShown)}/${Math.round(B.max * B.maxShown)}`), el('span', {}, B.wound ? t('wounded') : B.guard ? `${t('guard')} ${Math.round(B.guard.n * B.maxShown)}` : '')), el('div', { class: 'bar' }, el('i', { style: `width:${pc}%` })));
    const rd = B.gauge >= 100; this.tf.className = 'tf' + (rd || B.transform ? ' ready' : ''); this.tf.disabled = !rd; this.tf.replaceChildren(el('i', { style: `width:${B.transform ? 100 : B.gauge}%` }), el('span', {}, B.transform ? `${t('dazzling')} ${B.transform}` : rd ? t('transform') : t('glamour')));
    this.fi.forEach((e, i) => { const d = B.foes[i].hp <= 0; e.classList.toggle('back', !d && B.target() !== B.foes[i]); e.classList.toggle('shielded', !d && !!B.foes[i].shield); }); { const sh = !B.over && this.B.shieldWord(); if (sh && !this.hearB) this.scene.append(this.hearB = el('button', { class: 'btn small hear', onclick: e => { e.stopPropagation(); this.echo(); } }, `♪ ${L('もう一度', 'Hear again')}`)); if (this.hearB) this.hearB.hidden = !sh; } this.V.any = B.transform > 0; this.wrap.classList.toggle('dazzle', B.transform > 0); this.drawStrip();
  }
  /** What the HUD shows while a turn plays out: the numbers from before it, changed event by event. */
  freeze() { const B = this.B, w = B.move(), f = B.foes.map(x => ({ ...x })), a = B.answer(), T = B.target(); return { ...B, foes: f, target: () => f.find(x => x.i === T?.i), move: () => w, answer: () => a, size: m => B.size(m), all: () => B.all(), makeable: () => B.makeable(), look: p => B.look(p), alive: () => f.filter(x => x.hp > 0) }; }
  /** A shout from a girl or a boss, never on top of another one. */
  bark(set, kind, { gap = 5000, at = 0, force = false } = {}) {
    const l = set?.[kind], now = performance.now(); if (!l?.length || !force && now < (this.barkT || 0)) return 0; this.barkT = now + gap; this.barkN = (this.barkN || 0) + 1;
    const k = l[this.barkN % l.length], d = say(`barks-${tileLang()}`, k.id, { at, gain: .9 }); if (this.o.captions !== false || tileLang() === 'ja' || audio.opts.muted || !d) this.caption(k[lang()], Math.max(1400, d * 1000 + 500)); return d;
  }
  girl(g) { return BARKS[GIRLS[g ?? dress(this.lead ?? this.o.dresses[0]).girl]]; }
  anyGirl() { const d = this.o.dresses; return this.girl(dress(d[Math.random() * d.length | 0]).girl); }
  caption(s, ms = 1300) { this.cap?.remove(); const c = this.cap = el('div', { class: 'say' }, s); this.scene.append(c); clearTimeout(this.capT); this.capT = setTimeout(() => c.remove(), ms); document.getElementById('live').textContent = s; }
  num(host, s, c = '') { const r = host.getBoundingClientRect(), e = el('div', { class: 'num ' + c }, s); e.style.left = r.left + r.width * (.35 + Math.random() * .2) + 'px'; e.style.top = r.top + r.height * .3 + 'px'; document.body.append(e); setTimeout(() => e.remove(), 900); }
  shout(s, g, i, n) { fx.shout(this.scene, s, g, i, n, means(s)); }
  async transform() { if (this.busy || !this.B.startTransform()) return; this.busy = this.V.locked = true; rumble(260, .5); const d = this.lead ?? this.o.dresses[0]; this.bark(this.girl(dress(d).girl), 'transform', { at: .35, force: true }); await fx.transform({ dressId: d, src: girlImg(d), mode: this.tfs++ ? 'short' : 'full', word: t('transform') }); this.busy = this.V.locked = false; this.refresh(); if (this.B.finish) this.lastMove(); }
  needAll() { this.caption(L('にじ色のタイルは、ぜんぶつなぐと、ことばになる', 'A rainbow word needs all of its tiles, in order'), 2600); }
  async cast(p) {
    if (this.busy) return; this.busy = this.V.locked = true; this.hint = null; this.V.glow = []; this.V.guide = null; const B = this.B; this.snap = this.freeze(); const cells = p.map(i => this.V.xy(i)), ev = B.cast(p); this.bubble.replaceChildren(); this.idle = 0;
    if (ev[0]?.t === 'unravel') { play('cancel'); this.needAll(); this.done1(); return; }
    const r = this.cv.getBoundingClientRect(), k = r.width / this.V.w, c = ev[0]; cells.forEach(([x, y], q) => fx.sparkle(r.left + x * k, r.top + y * k, COL[c.tiles[q].c]?.[0] || '#fff', 9)); play('cast'); this.cap?.remove();
    if (this.cocoon && c.look.spoken.length) { const k = this.cocoon; this.cocoon = null; setTimeout(() => { k.classList.add('burst'); const q = k.getBoundingClientRect(); fx.sparkle(q.left + q.width / 2, q.top + q.height / 2, '#fff', 50, { v: 2 }); setTimeout(() => k.remove(), 500); }, 420); }
    const L = c.look, aim = ev.find(e => e.foe != null)?.foe ?? 0, lastBig = L.spoken.filter(h => h.w.sig && h.w.dress).at(-1); let wait = 0;
    L.spoken.forEach((h, i) => { const g = h.w.heart ? 0 : h.w.g, n = h.w.p.length, at = i * .38, im = this.gi[this.girlOf(g)]; setTimeout(() => { if (!this.live) return; this.shout(show(h.w.p), h.w.g, i, L.spoken.length); im?.classList.add('act'); setTimeout(() => im?.classList.remove('act'), 700); }, at * 1000);
      const id = h.w.heart ? h.w.id : h.w.dress ? h.w.id : 'base'; if (h.w.heart) this.o.dresses.forEach((d, q) => say(`${GIRLS[dress(d).girl]}-${tileLang()}`, `w:${id}:0`, { at: at + .12 + q * .03, gain: .7 })); else say(`${GIRLS[g]}-${tileLang()}`, `w:${id}:${id === 'base' ? Math.random() * 3 | 0 : 0}`, { at: at + .1 });
      wait = Math.max(wait, fx.spell({ w: h.w, delay: at, from: im ? (q => ({ x: q.left + q.width / 2, y: q.top + q.height * .3 }))(im.getBoundingClientRect()) : { x: r.left, y: r.top }, foe: this.fi[aim], scene: this.scene, src: h.w.dress && girlImg(h.w.dress), last: h === lastBig })); });
    if (L.medley > 1) { play('medley', { at: .1, gain: .6 }); rumble(120, .4); } this.V.b = B.b; if (!L.spoken.length) play('burst2', { gain: .4 });
    await sleep(wait * 1000 || 160); for (const e of ev) { await this.gate(); if (!this.live) return; try { await this.event(e); } catch (x) { console.error(x); } } this.done1();
  }
  done1() { if (!this.live) return; this.V.b = this.B.b; this.snap = null; this.refresh(); this.look(); this.busy = this.V.locked = false; if (this.B.over) this.finish(); else if (this.B.finish) this.lastMove(); else this.teach(); }
  /** Waits while the game is paused. */
  get won() { return this.B.over === 'win'; }
  async gate() { while (this.live && this.o.paused?.()) await sleep(80); }
  /** Stage 3's big moment: first the button, then one path through both girls' words. */
  lastMove() { if (!this.B.transform) { this.tf.classList.add('press'); this.caption(L('「変身！」を押そう！', 'Press “Transform!”'), 6000); return; } const p = this.B.plantFinish(); this.V.glow = p; this.V.guide = p; this.caption(t('allcolours'), 4000); this.refresh(); }
  async event(e) {
    const B = this.B, S = this.fi[e.foe];
    switch (e.t) {
      case 'hurt': this.snap.foes[e.foe].hp -= e.n; if (e.n > 0) { S.classList.remove('hit'); void S.offsetWidth; S.classList.add('hit'); play('enemyhit'); this.num(S, Math.round(e.n * 10)); this.refresh(); if (e.n > 9) { fx.shake(this.wrap); await sleep(70); } } break;
      case 'down': S.classList.add('freed'); play('enemydefeat'); play('bellsmall', { at: .5 }); rumble(200, .5); { const b = bossOf(B.foes[e.foe].id); if (b) { const im = S.querySelector('img'); if (b !== 'shijima') im.src = `assets/enemies/boss-${b}-restored.webp`; S.classList.add('restored'); play('bellhill', { at: .3 }); const w = this.bark(BOSS[b], 'restored', { force: true, at: .5 }); await sleep(500 + w * 1000); } } { const q = S.getBoundingClientRect(); fx.sparkle(q.left + q.width / 2, q.top + q.height / 2, '#ffe48f', 40); } await sleep(700); if (B.alive().length) S.classList.add('gone'); break;
      case 'blocked': play('shieldup', { gain: .5 }); this.num(S, t('blocked')); break; case 'shieldbreak': play('shieldbreak'); break;
      case 'heal': this.snap.hp += e.n; this.refresh(); play('heal', { gain: .6 }); this.num(this.girls, '+' + Math.max(1, Math.round(e.n * B.maxShown)), 'heal'); break; case 'guard': play('guard', { gain: .5 }); break;
      case 'crack': play('chargebreak', { gain: .5 }); this.caption(t('crack', e.n)); break; case 'broken': play('chargebreak'); rumble(140, .5); this.caption(t('broken')); await sleep(400); this.bark(this.anyGirl(), 'cheer', { gap: 9000 }); break;
      case 'tick': this.snap.hp -= e.n; this.refresh(); this.num(this.girls, '-' + Math.round(e.n * B.maxShown), 'us'); break;
      case 'enemy': { const b = bossOf(B.foes[e.foe]?.id); if (!(b && Math.random() < .5 && this.bark(BOSS[b], 'taunt', { gap: 12000 }))) this.caption(t('m_' + e.m)); } S.classList.add('hit'); await sleep(260); S.classList.remove('hit'); break;
      case 'blow': this.snap.hp = Math.max(0, this.snap.hp - e.n); this.refresh(); play(e.m === 'heavy' || e.m === 'charge' ? 'heavyblow' : 'enemyattack'); fx.shake(this.wrap); rumble(e.n > .3 ? 220 : 110, e.n > .3 ? .8 : .4); this.num(this.girls, '-' + Math.round(e.n * B.maxShown), 'us'); await sleep(260); if (!B.over) this.bark(this.anyGirl(), 'hurt', { gap: 8000 }); break;
      case 'trick': play({ hush: 'hush', tangle: 'tangle', hole: 'mothhole', shield: 'shieldup', spill: 'spill' }[e.m]); if (e.word) this.echo(e.word); await sleep(300); break;
      case 'heart': { const h = HEARTS.find(x => x.id === e.id), s = glossed(sentence(h[tileLang()])); this.V.b = B.b; play('bellsmall'); B.b.forEach((q, i) => { if (q.c === RAINBOW) { const r = this.cv.getBoundingClientRect(), [x, y] = this.V.xy(i), k = r.width / this.V.w; fx.sparkle(r.left + x * k, r.top + y * k, '#fff', 14); } }); this.caption(L(`にじ色のことば「${s}」が来た！ ぜんぶつなぐと、${rainFx(h)}`, `A rainbow word: “${s}”. Weave it all and it ${rainFx(h)}!`), 5200); this.refresh(); break; }
      case 'heartgone': this.caption(L('にじ色のことばは、帰っていった', 'The rainbow word has gone'), 2200); break;
      case 'phase': this.fi[0].firstChild.src = 'assets/enemies/shijima-boss-2.webp'; play('bellgreat'); fx.flash(); await sleep(900); break;
      case 'ready': for (const i of e.changed) { const r = this.cv.getBoundingClientRect(), [x, y] = this.V.xy(i); fx.sparkle(r.left + x, r.top + y, '#fff', 6); } if (B.gauge >= 100 && !this.wasFull && !B.over) { play('gaugefull'); this.bark(this.girl(), 'ready', { gap: 6000 }); } this.wasFull = B.gauge >= 100; break;
    }
  }
  echo(w = this.B.shieldWord()) { if (!w) return; say(`${GIRLS[w.g]}-${tileLang()}`, `w:${w.dress ? w.id : 'base'}:0`, { whisper: true, at: .3 }); this.caption(`♪ ${glossed(show(w.p))}`, 2600); }
  async finish() { const w = this.B.over === 'win'; music(null); play(w ? 'win' : 'lose'); await sleep(w ? 900 : 1100); await this.gate(); if (this.live) this.done(this.B); }
  tick(n) {
    if (!this.live) return; const dt = Math.min(.05, (n - this.last) / 1000); this.last = n; this.V.draw(dt);
    if (this.o.glow === false && this.hint) { if (this.V.glow.length === 1 && this.V.glow[0] === this.hintP?.[0]) this.V.glow = []; this.hint = this.hintP = null; this.drawStrip(); }
    if (!this.busy && !this.V.path.length && this.o.glow !== false && !this.o.paused?.()) { this.idle += dt; if (this.idle > 8 && !this.hint) { const m = this.B.makeable(), a = this.B.answer(), w = m.find(x => x.w.g === a) || m[0]; if (w) { this.hint = w.w.id; this.hintP = w.path; this.drawStrip(); } } if (this.idle > 16 && this.hintP && !this.V.glow.length) this.V.glow = [this.hintP[0]]; }
    this.raf = requestAnimationFrame(q => this.tick(q));
  }
  destroy() { this.live = false; hush(); fx.clear(); cancelAnimationFrame(this.raf); removeEventListener('resize', this.rs); }
  get keys() { const V = this.V; return { step: (x, y) => V.step(x, y), press: () => V.press(), unpick: () => V.unpick(), cancel: () => V.cancel(), has: () => V.path.length > 0, pause: m => this.o.onPause(m), speed: () => this.speed(), transform: () => this.transform(), echo: () => { if (!this.busy) this.echo(); }, next: () => { const a = this.B.alive(); if (a.length > 1 && !this.busy) { this.B.bringForward(a[(a.indexOf(this.B.target()) + 1) % a.length].i); play('menumove'); this.refresh(); } }, words: () => this.strip.classList.toggle('big') }; }
  speed() { fx.speed(4); setTimeout(() => fx.speed(1), 900); }
}
export const foeImg = f => `assets/enemies/${f === 'shijima-boss' ? 'shijima-boss-1' : f}.webp`;

/** The girls in what they're wearing, the first in front. */
/** The bubble with your word: beside the board when there's no room above it. */
export const fitBubble = b => { b.classList.remove('side'); if (b.firstChild && b.getBoundingClientRect().top < 4) b.classList.add('side'); };
export function girlRow(ds) { const n = ds.length, node = el('div', { class: 'girls n' + n }); const items = ds.map((d, i) => { const m = el('img', { src: girlImg(d), alt: '' }); m.style.left = [[4], [-4, 34], [14, -16, 44]][n - 1][i] + '%'; m.style.zIndex = i ? 1 : 2; m.style.height = n > 1 && i ? '88%' : '96%'; m.style.animationDelay = -i * 1.1 + 's'; node.append(m); return m; }); return { node, items }; }
