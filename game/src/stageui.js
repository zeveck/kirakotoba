// The letter, echo, show and finale screens. Same frame as a battle: scene, bar, strip, board.
import { BoardView, COL, showPart } from './boardview.js'; import { tile } from './board.js'; import { Letter } from './letter.js'; import { Echo, Show, Finale } from './stages2.js'; import { GIRLS, dress, CLOSE, HEARTS } from '../data/words.js';
import { play, say, sayPart, hush, music, pack, preload } from './audio.js'; import { el, sleep } from './util.js'; import { t, tileLang, lang } from './i18n.js'; import { L } from './ui.js'; import * as fx from './fx.js'; import { girlImg } from './dye.js'; import { girlRow, icon, sentence, gloss, fitBubble } from './battleui.js'; import { girlName } from './text.js'; import { glossed, means } from './kana.js'; import { bgUrl } from './scenes.js';
const PAUSE = '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>', scale = n => 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26][Math.min(11, n)] / 12);
class Stage {
  constructor(root, o, done) { Object.assign(this, { root, o, done, live: true, busy: false, last: performance.now() }); }
  static async load(o) { const g = [...new Set([...(o.girls || []), ...o.dresses.map(d => dress(d).girl)])]; await Promise.all([...g.map(x => pack(`${GIRLS[x]}-${tileLang()}`).catch(() => { })), preload(['chime', 'unpick', 'cancel', 'cast', 'miss', 'cheer', 'applause', 'lettersolved', 'win', 'lose', 'confirm', 'bellsmall'])]); }
  frame({ cls = '', bg, side, C = 6, R = 5 }) {
    this.girls = girlRow(this.o.dresses); this.gi = this.girls.items; this.info = el('div', { class: 'card foeinfo' }); this.foes = el('div', { class: 'foes' }, side);
    this.scene = el('div', { class: 'scene', onclick: () => this.speed() }, this.girls.node, this.foes, el('div', { class: 'top' }, el('button', { class: 'icon', 'aria-label': t('pause'), onclick: e => { e.stopPropagation(); this.o.onPause(); }, innerHTML: PAUSE }), this.info));
    this.us = el('div', { class: 'us tools' }); this.strip = el('div', { class: 'strip' }); this.cv = el('canvas', { 'aria-label': t('board') }); this.bubble = el('div', { class: 'bubble' });
    this.root.className = 'screen ' + tileLang(); this.root.append(this.wrap = el('div', { class: 'battle ' + cls }, this.scene, this.us, this.strip, el('div', { class: 'board' }, this.cv, this.bubble))); this.wrap.style.backgroundImage = `url(${bgUrl(bg)})`;
    this.V = new BoardView(this.cv, { can: (p, i) => this.G.canAdd(p, i), add: (i, p) => this.added(i, p), unpick: () => { play('unpick'); this.look(); }, cancel: () => { play('cancel', { gain: .6 }); this.look(); }, cast: p => this.cast(p), hover: () => play('menumove', { gain: .4 }) }); this.V.C = C; this.V.R = R; this.V.cursor = (R / 2 | 0) * C + (C / 2 | 0);
    addEventListener('resize', this.rs = () => this.resize()); this.resize(); this.raf = requestAnimationFrame(n => this.tick(n));
  }
  resize() { const W = innerWidth, H = innerHeight, wide = W >= H, k = this.V.C / this.V.R; this.V.size(Math.floor(wide ? Math.min(W * .5, (H - 20) * Math.min(1.19, k * .98)) : Math.min(W - 8, 560, H * .5 * k))); }
  reader(T) { return T.c >= 0 && T.c < 4 ? T.c : 0; }
  added(i, p) { const T = this.V.b[i]; play('chime', { rate: scale(p.length - 1), gain: .5 }); if (T.p) sayPart(GIRLS[this.reader(T)], tileLang(), T.p, { cut: true }); if (T.x === 'hush') this.caption(glossed(showPart(T.p))); if (this.o.vibrate) navigator.vibrate?.(8); this.spark(i, 5); this.look(); }
  at(i) { const r = this.cv.getBoundingClientRect(), [x, y] = this.V.xy(i); return [r.left + x * r.width / this.V.w, r.top + y * r.height / this.V.h]; }
  spark(i, n) { fx.sparkle(...this.at(i), COL[this.V.b[i].c]?.[0] || '#fff', n); }
  look() { const p = this.V.path; this.bubble.replaceChildren(); if (p.length) this.bubble.append(sentence(p.map(i => this.V.b[i].x === 'hush' ? '…' : this.V.b[i].p)) || '·', this.note?.(p) || ''); fitBubble(this.bubble); }
  caption(s, ms = 1400) { this.cap?.remove(); const c = this.cap = el('div', { class: 'say' }, s); this.scene.append(c); setTimeout(() => c.remove(), ms); document.getElementById('live').textContent = s; }
  shout(s, g) { fx.shout(this.scene, s, g, 0, 1, means(s)); }
  act(g) { const m = this.gi[this.o.dresses.findIndex(d => dress(d).girl === g)]; if (m) { m.classList.add('act'); setTimeout(() => m.classList.remove('act'), 700); } return m; }
  voice(w, o) { return say(`${GIRLS[w.g === 9 ? 0 : w.g]}-${tileLang()}`, w.heart ? `w:${w.id}:0` : w.dress ? `w:${w.id}:0` : `w:base:0`, o); }
  tool(label, fn, on = true) { const b = el('button', { class: 'btn small', onclick: () => { if (!this.busy) fn(); } }, label); b.disabled = !on; return b; }
  set(b) { this.busy = this.V.locked = b; }
  speed() { fx.speed(4); setTimeout(() => fx.speed(1), 900); }
  tick(n) { if (!this.live) return; const dt = Math.min(.05, (n - this.last) / 1000); this.last = n; this.V.draw(dt); this.raf = requestAnimationFrame(q => this.tick(q)); }
  get won() { return !!this.G.done || this.G.over === 'win'; }
  async gate() { while (this.live && this.o.paused?.()) await sleep(80); }
  destroy() { this.live = false; hush(); fx.clear(); cancelAnimationFrame(this.raf); removeEventListener('resize', this.rs); }
  get keys() { return { step: (x, y) => this.V.step(x, y), press: () => this.V.press(), unpick: () => this.V.unpick(), cancel: () => this.V.cancel(), has: () => this.V.path.length > 0, pause: m => this.o.onPause(m), speed: () => this.speed(), echo: () => this.again?.(), transform: () => { if (!this.busy) this.hint?.(); }, words: () => this.strip.classList.toggle('big') }; }
}
export class LetterScreen extends Stage {
  constructor(root, o, done) {
    super(root, o, done); const B = this.L = o.letter; this.G = new Letter(B, { hush: o.hush }); this.G.canAdd = (p, j) => this.G.can(p, j); this.frame({ cls: 'letter', bg: o.bg, C: B.w, R: B.h, side: el('div', { class: 'paper' }, this.quote = el('p', {}, o.quote || '')) });
    this.tiles = B.t.map((p, i) => tile(B.g, p, this.G.hush.has(i) ? 'hush' : null)); this.V.set(this.tiles); this.draw();
  }
  draw(msg) {
    const G = this.G; this.V.laid = G.laid.map(l => l.path); this.V.b.forEach((t, i) => { t.c = this.L.g; }); G.laid.forEach((l, k) => l.path.forEach(i => { this.V.b[i].c = [3, 1, 2, 0].filter(c => c !== this.L.g)[k % 3]; }));
    const left = this.L.t.length - G.laid.reduce((a, l) => a + l.path.length, 0); this.info.replaceChildren(el('b', {}, el('span', {}, L('手紙', 'Letter')), el('span', { class: 'pill g' + this.L.g }, L(`あと${left}枚`, `${left} tiles left`))), el('div', { class: 'next' }, el('span', {}, msg || L('どのタイルも、どれかのことばになる', 'Every tile belongs to a word'))));
    this.strip.replaceChildren(el('div', { class: 'row wrap' }, icon(this.L.g), this.L.words.map((w, k) => el('span', { class: 'wd can' + (G.laid.some(l => l.w === k) ? ' done' : '') }, sentence(w), gloss(sentence(w))))));
    this.us.replaceChildren(this.tool(L('もどす', 'Undo'), () => this.undo(), G.laid.length > 0), this.tool(L('はじめから', 'Reset'), () => { G.reset(); play('cancel'); this.draw(); }, G.laid.length > 0), this.tool(L('ヒント', 'Hint'), () => this.hint()));
  }
  undo() { if (this.G.undo()) { play('unpick'); this.draw(); } }
  again() { this.undo(); }
  hint() { this.V.cancel(); const p = this.G.hint(); play('embroidery', { gain: .6 }); p.path.forEach(i => this.spark(i, 8)); this.after(this.G.done ? 'done' : 'ok', p.w); }
  cast(p) { this.bubble.replaceChildren(); const r = this.G.lay(p); if (!r) { play('miss', { gain: .6 }); this.caption(L('このリストのことばじゃないみたい', 'That isn’t a word on the list')); return; } p.forEach(i => this.spark(i, 9)); this.after(r, this.G.laid.at(-1).w); }
  async after(r, w) { const W = this.L.words[w]; const id = WORDID(W, this.L.g); play('cast', { gain: .7 }); say(`${GIRLS[this.L.g]}-${tileLang()}`, id, { at: .05 }); this.shout(sentence(W), this.L.g); this.act(this.L.g); this.draw(r === 'stuck' ? el('span', { class: 'warn' }, L('これだと残りがおさまらない。もどす？', 'This doesn’t fit yet. Undo?')) : null); if (r === 'done') { this.set(true); music(null); play('lettersolved'); this.tiles.forEach((_, i) => setTimeout(() => this.live && this.spark(i, 10), i * 45)); await sleep(1700); await this.gate(); if (this.live) this.done('win'); } }
  makeable() { return this.G.P.filter(p => !(p.mask & this.G.filled)); }
}
import { BASE, DRESSES } from '../data/words.js';
const WORDID = (w, g) => { const k = w.join(), l = tileLang(); if (BASE[g][l].join() === k) return 'w:base:0'; for (const d of DRESSES) if (d.girl === g) for (let i = 0; i < 2; i++) if (d.words[i][l].join() === k) return `w:${d.id}${i}:0`; return ''; };
export class EchoScreen extends Stage {
  constructor(root, o, done) { super(root, o, done); this.G = new Echo(o.stage, { lang: tileLang(), dresses: o.dresses, owned: o.owned, seed: o.seed, close: CLOSE }); this.frame({ cls: 'echo', bg: o.bg, side: el('div', { class: 'foe botan' }, this.bot = el('img', { src: 'assets/faces/botan-calm.webp', alt: '' })) }); this.V.set(this.G.b); this.draw(); }
  start() { this.hear(true); }
  draw() {
    const G = this.G, R = G.st.rounds; this.info.replaceChildren(el('b', {}, el('span', {}, L('こだま', 'Echo')), el('span', { class: 'pill g3' }, `${Math.min(G.round + 1, R.length)} / ${R.length}`)), el('div', { class: 'next' }, el('span', {}, L('聞こえたことばを、順番に', 'Weave what you hear, in order')), el('span', { class: 'lives', 'aria-label': L(`あと${3 - G.miss}回まちがえられる`, `${3 - G.miss} misses left`) }, [0, 1, 2].map(i => el('i', { class: i < 3 - G.miss ? 'on' : '' })))));
    this.strip.replaceChildren(el('div', { class: 'row wrap' }, (G.over ? [] : G.ask).map((w, i) => el('span', { class: 'wd can slot' + (i === G.at ? ' now' : '') }, icon(w.g), i < G.at ? [sentence(w.p), gloss(sentence(w.p))] : w.p.map(() => el('i', { class: 'dot' }))))));
    this.us.replaceChildren(this.tool(L('もう一度聞く', 'Hear again'), () => this.again()));
  }
  again() { if (this.busy) return; this.G.replays++; this.hear(); }
  async hear() { const G = this.G, r = G.round; this.set(true); await sleep(250); for (const w of G.ask.slice(G.at)) { await this.gate(); if (!this.live) return; const n = this.voice(w, { gain: 1 }); this.act(w.g); this.caption(`♪ ${glossed(sentence(w.p))}`, 2400); this.bot.src = 'assets/faces/botan-happy.webp'; await sleep(Math.max(1250, n * 1000 + 350)); } this.bot.src = 'assets/faces/botan-calm.webp'; if (this.live && r === G.round) this.set(false); }
  async cast(p) {
    const G = this.G, w = G.target, r = G.round, from = p.map(i => this.at(i)), ev = G.cast(p); this.bubble.replaceChildren(); this.set(true);
    if (ev[0].spoken.length) { play('cast'); this.voice(w, { at: .05 }); this.shout(sentence(w.p), w.g); from.forEach(([x, y]) => fx.sparkle(x, y, COL[w.g][0], 10)); const m = this.act(w.g); fx.spell({ w: { ...w, sig: false }, from: { x: from[0][0], y: from[0][1] }, foe: this.bot, scene: this.scene }); this.V.b = G.b; this.draw(); await sleep(900); }
    else { play('miss'); this.bot.src = 'assets/faces/botan-worried.webp'; this.caption(L('ちがうみたい。よく聞いてね', 'Not that one. Listen again')); fx.shake(this.wrap); this.draw(); await sleep(900); }
    if (!this.live) return; if (G.over) { music(null); play(G.over); await sleep(700); await this.gate(); if (this.live) this.done(G.over, { noReplay: !G.replays }); return; } this.draw(); this.V.b = G.b; if (G.round !== r) { play('bellsmall', { gain: .5 }); await sleep(250); this.hear(); } else { this.set(false); if (!ev[0].spoken.length) this.hear(); }
  }
}
export class ShowScreen extends Stage {
  constructor(root, o, done) { super(root, o, done); this.G = new Show(o.stage, { ...o.party, lang: tileLang(), dresses: o.dresses, seed: o.seed }); this.G.b; this.frame({ cls: 'show', bg: o.bg, side: el('div', { class: 'crowd' }) }); this.crowd = this.foes.firstChild; this.scene.prepend(el('div', { class: 'spots' }, el('i', {}), el('i', {}), el('i', {}))); this.scene.append(this.aud = el('div', { class: 'audience' })); this.V.set(this.G.b); this.draw(); }
  note(p) { if (p.length < 2) return ''; const k = this.G.look(p); return el('small', {}, `${k.dmg.toFixed(0)}${k.spoken.length ? ` · ${L('拍手', 'Applause')} ×${k.claps.toFixed(2).replace(/0$/, '')}` : ''}${k.same ? ' · ' + L('同じ子', 'same girl') : ''}`); }
  look() { super.look(); this.draw(this.V.path); }
  draw(path = []) {
    const G = this.G, can = new Set(G.makeable().map(x => x.w.id)); this.info.replaceChildren(el('b', {}, el('span', {}, `${Math.floor(G.score)} / ${G.st.target}`), el('span', { class: 'pill g0' }, `${L('拍手', 'Applause')} ×${G.claps.toFixed(2).replace(/0$/, '')}`)), el('div', { class: 'bar goal' }, el('i', { style: `width:${Math.min(100, G.score / G.st.target * 100)}%` })), el('div', { class: 'next' }, el('span', { class: 'cd' }, G.max - G.casts), el('span', {}, G.last == null ? L('回のうちに目標へ', 'casts to reach the target') : L(`次は${girlName(G.last)}じゃない子で！`, `Anyone but ${girlName(G.last)} next!`))));
    const rows = new Map(); for (const w of G.words) { if (!rows.has(w.g)) rows.set(w.g, []); rows.get(w.g).push(w); } const spoke = path.length ? new Set(G.look(path).spoken.map(h => h.w.id)) : new Set();
    this.strip.replaceChildren(...[...rows].map(([g, ws]) => el('div', { class: `row r${g}${g === G.last ? ' rest' : ''}` }, icon(g), ws.map(w => el('span', { class: 'wd' + (can.has(w.id) ? ' can' : '') + (spoke.has(w.id) ? ' hint' : '') }, sentence(w.p), gloss(sentence(w.p))))))); this.us.replaceChildren(el('div', { class: 'hp' }, L('拍手をあつめよう', 'Gather the applause')));
  }
  async cast(p) {
    const G = this.G, c0 = G.claps, from = p.map(i => this.at(i)), ev = G.cast(p), k = ev[0].look; this.bubble.replaceChildren(); this.set(true); play('cast'); from.forEach(([x, y], q) => fx.sparkle(x, y, COL[ev[0].tiles[q].c][0], 10)); this.V.b = G.b;
    k.spoken.forEach((h, i) => { setTimeout(() => { if (!this.live) return; this.shout(sentence(h.w.p), h.w.g); this.act(h.w.g); }, i * 250); this.voice(h.w, { at: i * .25 + .05 }); }); if (k.spoken.length) { fx.spell({ w: { ...k.spoken.at(-1).w }, from: { x: from[0][0], y: from[0][1] }, foe: this.crowd, scene: this.scene, src: k.spoken.at(-1).w.dress && girlImg(k.spoken.at(-1).w.dress), last: true }); this.aud.classList.remove('hop'); void this.aud.offsetWidth; this.aud.classList.add('hop'); if (G.claps > c0) play('applause', { gain: .35 + .3 * (G.claps - 1) }); for (let i = 0; i < 3 + k.claps * 6; i++) { const h = el('i', { class: 'heart' }); h.style.left = Math.random() * 100 + '%'; h.style.animationDelay = Math.random() * .5 + 's'; h.style.background = `var(--${['rose', 'gold', 'mint'][i % 3]})`; this.crowd.append(h); setTimeout(() => h.remove(), 1800); } }
    const n = el('div', { class: 'num' }, '+' + k.dmg.toFixed(0)), r = this.scene.getBoundingClientRect(); n.style.left = r.left + r.width * .6 + 'px'; n.style.top = r.top + r.height * .4 + 'px'; document.body.append(n); setTimeout(() => n.remove(), 900); this.draw(); await sleep(k.spoken.some(h => h.w.sig && h.w.dress) ? 1150 : 480); if (!this.live) return; if (G.over) { music(null); play(G.over === 'win' ? 'cheer' : 'lose'); await sleep(900); await this.gate(); if (this.live) this.done(G.over, { score: Math.floor(G.score) }); } else this.set(false);
  }
}
/** o.lines(part): plays part of the finale's script over the board. */
export class FinaleScreen extends Stage {
  constructor(root, o, done) { super(root, o, done); this.G = new Finale({ lang: tileLang(), seed: o.seed }); this.frame({ cls: 'finale', bg: 'throne', side: el('div', { class: 'foe' }, this.her = el('img', { src: 'assets/enemies/shijima-boss-2.webp', alt: '' })) }); this.V.any = true; this.V.set(this.G.b); this.draw(); }
  async start() { this.set(true); await this.o.lines('intro'); if (this.live) this.set(false); }
  draw() { const G = this.G; this.info.replaceChildren(el('b', {}, L('静寂の女王 シジマ', 'Shijima, the Quiet Queen')), el('div', { class: 'next' }, el('span', {}, G.last ? L('こたえよう', 'Answer her') : L('ことばを、渡そう。色は気にしないで', 'Give her the words. Colours don’t matter now')))); this.strip.replaceChildren(el('div', { class: 'row wrap' }, (G.last ? [G.last] : G.words).map(w => el('span', { class: 'wd' + (G.said.includes(w.id) ? ' done' : ' can moment') }, sentence(w.p), gloss(sentence(w.p)))))); this.us.replaceChildren(el('div', { class: 'hp' }, '')); }
  async cast(p) {
    const G = this.G, from = this.at(p[0]), ev = G.cast(p); this.bubble.replaceChildren(); if (ev[0].t === 'unravel') { play('cancel'); return; } const w = ev[0].w; this.set(true); play('cast'); this.V.b = G.b; this.shout(sentence(w.p), 9); this.o.dresses.forEach((d, q) => say(`${GIRLS[dress(d).girl]}-${tileLang()}`, `w:${w.id}:0`, { at: .1 + q * .03, gain: .7 })); if (G.over) { this.draw(); music(null); }
    fx.spell({ w: { ...w, heart: 'x', g: 9 }, from: { x: from[0], y: from[1] }, foe: this.her, scene: this.scene }); await sleep(2100); await this.gate(); if (!this.live) return; if (G.over) return this.done('win'); this.draw(); await this.o.lines(w.id); if (!this.live) return;
    if (G.said.length === 3 && !G.last) { this.V.b = G.b.map(() => tile(-9, '', 'none')); await sleep(900); await this.o.lines('tadaima'); if (!this.live) return; G.answer(); this.V.set(G.b); this.draw(); for (const i of [13, 14, 15, 16]) this.spark(i, 14); play('bellsmall'); } this.set(false);
  }
}
