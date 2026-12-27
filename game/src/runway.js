// The Dream Runway: a run of doors, drafts and dress swaps. No DOM in here.
import { rng } from './board.js'; import { DRESSES, ACCESSORIES, dress } from '../data/words.js'; import { STAGES } from '../data/stages.js';
const FOES = [['mothling', 2], ['snip-crow', 3], ['muffler-snake', 8], ['zipper-imp', 10], ['static-cat', 15], ['musicbox-knight', 17], ['chandelier-moth', 19]], BOSSES = [['boss-mannequin', 7], ['boss-tailor', 14], ['boss-primadonna', 20], ['shijima-boss', 21]];
const OWN = { mothling: 'hit wound', 'snip-crow': 'charge hit', 'muffler-snake': 'heavy hit', 'zipper-imp': 'charge tangle hit', 'static-cat': 'charge spill hit', 'musicbox-knight': 'heavy charge wound', 'chandelier-moth': 'heavy hole wound' };
const TAUGHT = { hush: 7, tangle: 10, shield: 12, spill: 15, hole: 19 }, MIN = { heavy: 8, wound: 5, charge: 3 }, TAGS = ['elegant', 'cute', 'cool', 'dreamy'], FOUND = ACCESSORIES.slice(7);
export const known = (st, m) => (TAUGHT[m] || MIN[m] || 0) < st;
/** A new run. o: {seed, stage: the story's next stage, dresses, light, lang} */
export function newRun(o) { const r = rng(o.seed), acts = o.stage > 21 ? 4 : 3; return { seed: o.seed, stage: o.stage, acts, light: o.light || 0, at: 0, hp: 1, dresses: [...o.dresses], extra: [], acc: [], up: {}, purse: 0, tags: Array.from({ length: acts }, () => r.pick(TAGS)), cleared: 0, bosses: [], over: null, step: 'door', win: null }; }
export const act = R => R.at / 3 | 0;
export const isBoss = R => R.at % 3 === 2;
const R_ = (R, k) => rng(R.seed * 31 + R.at * 101 + k);
export function doors(R) { if (isBoss(R)) return ['boss']; const r = R_(R, 1); if (!R.at) return ['battle', 'letter']; const o = r.shuffle(['elite', 'letter', 'boutique']).slice(0, r() < .6 ? 2 : 1); return ['battle', ...o]; }
/** The stage behind a door. */
export function stageFor(R, door, level) {
  const r = R_(R, 2 + ['battle', 'elite', 'letter', 'boutique', 'boss'].indexOf(door)), a = act(R), n = R.dresses.length, k = [.85, 1, 1.15, 1.2][a] * (n < 3 ? 1.5 : .88) * (1 + .05 * R.light), cap = x => Math.min(.7, x * k), bgs = ['runway', 'dream', 'dream', 'dream'];
  if (door === 'letter') return { kind: 'letter', bank: r() * 40 | 0, hush: a > 1, bg: 'dream' }; if (door === 'boutique') return { kind: 'boutique' };
  const met = FOES.filter(f => f[1] < R.stage), beat = BOSSES.filter(b => b[1] < R.stage); let foes, moves;
  const legal = m => known(R.stage, m) && !(m === 'heavy' && !R.dresses.some(d => dress(d).girl === 2)) && !(m === 'wound' && !R.dresses.some(d => dress(d).girl === 0));
  if (door === 'boss') { const i = beat.length - (R.acts - a), b = beat[i]; foes = [b ? b[0] : 'lace-ghost']; moves = r.shuffle(['charge', 'heavy', 'wound', ...r.shuffle(['hush', 'tangle', 'shield', 'spill', 'hole']).filter(legal).slice(0, 2)].filter(legal)); if (['hush', 'tangle', 'shield', 'spill', 'hole'].includes(moves[0])) moves.push(moves.shift()); }
  else if (door === 'elite') { foes = ['lace-ghost']; moves = ['charge', ...r.shuffle(['heavy', 'wound', 'hush', 'tangle', 'shield', 'spill', 'hole'].filter(legal)).slice(0, 2), 'hit']; }
  else { const f = r.pick(met); foes = [f[0]]; if (r() < .35 && met.length > 1) foes.push(r.pick(met.filter(x => x !== f))[0]); moves = OWN[f[0]].split(' ').filter(legal); if (!moves.some(m => m === 'charge' || m === 'heavy')) moves.push('charge'); }
  const girls = R.dresses.map(d => dress(d).girl).filter(g => g < 3), base = door === 'boss' ? 12 : door === 'elite' ? 9 : 7;
  return { kind: 'battle', n, lvl: level, casts: Math.round(base * [.9, 1, 1.1, 1.2][a]), moves, hit: cap(.3), heavy: cap(.55), charge: cap(.6), woundHit: .08 * k, tick: .1, weak: foes.map(() => r.pick(girls.length ? girls : [0])), foes, boss: door === 'boss', elite: door === 'elite', tag: R.tags[a], bg: bgs[a], music: door === 'boss' ? foes[0] === 'shijima-boss' ? 'shijima' : 'boss' : 'runway', giant: door === 'boss' && foes[0] === 'lace-ghost' };
}
/** After a win, three gifts to choose from. */
export function draft(R, owned) {
  const r = R_(R, 9), girls = R.dresses.map(d => dress(d).girl), pool = DRESSES.filter(d => girls.includes(d.girl) && !R.dresses.includes(d.id) && (d.girl < 3 || R.stage > 21)), out = [];
  const w = pool.filter(d => !R.extra.some(e => e.dress === d.id)); if (w.length) { const d = r.pick(w); out.push({ k: 'word', dress: d.id, i: r() < .5 ? 0 : 1 }); }
  const ac = FOUND.filter(a => !R.acc.includes(a)); if (ac.length && R.acc.length < 8) out.push({ k: 'acc', id: r.pick(ac) });
  const s = pool.filter(d => d.id !== out[0]?.dress); const d = s.length && r() < .5 ? { k: 'swap', dress: r.pick(s).id } : { k: 'thread', dress: r.pick(R.dresses) }; out.push(d); while (out.length < 3) out.push({ k: 'thread', dress: r.pick(R.dresses) }); return out;
}
export function take(R, c) { const girl = id => dress(id).girl; if (c.k === 'word') { R.extra = R.extra.filter(e => girl(e.dress) !== girl(c.dress)); R.extra.push({ dress: c.dress, i: c.i }); } if (c.k === 'acc') R.acc.push(c.id); if (c.k === 'swap') R.dresses = R.dresses.map(d => girl(d) === girl(c.dress) ? c.dress : d); if (c.k === 'thread') R.up[c.dress] = Math.min(3, (R.up[c.dress] || 0) + 1); }
/** A stage is won. Moves on, and says whether the run is complete. */
export function advance(R, hp, st) { R.hp = Math.min(1, hp + .1 + (R.acc.includes('lantern') ? .05 : 0) + (st.kind === 'letter' ? .15 : 0)); R.cleared++; R.purse += 30; if (st.boss) { R.purse += 60; R.bosses.push(st.foes[0]); } R.at++; if (R.at >= R.acts * 3) { R.over = 'win'; R.purse += 100; } R.step = 'door'; return R.over; }
export const options = (R, st, level, lang) => ({ lang, dresses: R.dresses, level, accessories: R.acc, upgrades: R.up, extra: R.extra, hp: R.hp, seed: R.seed * 7 + R.at, tagged: R.dresses.filter(d => dress(d).tag === st.tag).length, hearts: ['ohayou', 'gomenne', 'arigatou', 'okaeri'].filter((_, i) => [7, 14, 20, 21][i] < R.stage) });
