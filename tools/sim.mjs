// Simulated players on the real rules. node tools/sim.mjs [games] [stage,stage] [mode,mode]
import { Battle } from '../game/src/battle.js'; import { STAGES } from '../game/data/stages.js';
import { findWord, usable, NB, N } from '../game/src/board.js';
import { DRESSES, CLOSE } from '../game/data/words.js';
const G = +process.argv[2] || 60, S = process.argv[3] && process.argv[3] !== 'all' ? process.argv[3].split(',').map(Number) : [2, 3, 5, 7, 8, 10, 12, 14, 15, 17, 19, 20, 21];
const M = process.argv[4]?.split(',') || ['none', 'any', 'casual', 'long', 'answer'];
export function play(B, mode, r) {
  for (let t = 0; t < 120 && !B.over; t++) {
    let ws = B.makeable(false), need = null, p;
    if (!ws.length) throw Error('no word');
    if (mode === 'none') { // a long ribbon that speaks nothing
      for (let i = 0; i < 400 && !p; i++) { const q = []; let j = r() * N | 0; while (j != null && B.canAdd(q, j) && q.length < 10) { q.push(j); j = r.shuffle(NB[j]).find(k => B.canAdd(q, k)); } if (q.length > 1 && !B.look(q).spoken.length) p = q; }
      p ||= ws[0].path;
    } else {
      const sh = B.shieldWord(), a = B.answer();
      if (mode === 'casual' || mode === 'answer') { if (B.wound || (B.move() === 'charge' && B.breaks < 2) || (B.move() === 'heavy' && B.cd === 1)) need = a; if (B.move() === 'charge' && B.alive().length > 1) B.bringForward(B.mover().i); }
      if (sh) { const f = B.alive().find(x => x.shield); B.bringForward(f.i); p = findWord(B.b, sh, { ok: usable }); }
      if (!p) { let q = need == null ? ws : ws.filter(x => x.w.g === need); if (!q.length) q = ws; if (mode === 'long' || mode === 'answer') { const m = Math.max(...q.map(x => x.w.p.length)); q = q.filter(x => x.w.p.length === m); } p = r.pick(q).path; }
    }
    B.cast(p);
  }
  return B;
}
if (process.argv[1].endsWith('sim.mjs')) {
  const { rng } = await import('../game/src/board.js'); let stuck = 0, bad = 0;
  for (const s of S) for (const lang of ['ja', 'en']) {
    const st = STAGES[s], out = [];
    for (const m of M) { let win = 0, hp = 0, T = 0; for (let g = 0; g < G; g++) { const B = play(new Battle({ ...st, script: null }, { lang, dresses: ['rose', 'concerto', 'teaparty'].slice(0, st.n), seed: g * 7919 + 13, close: CLOSE }), m, rng(g + 1)); win += B.over === 'win'; hp += B.hp; T += B.turn; stuck += B.stuck || 0; } out.push(`${m} ${Math.round(win / G * 100)}%/${Math.round(hp / G * 100)}/${(T / G).toFixed(1)}`); }
    console.log(String(s).padStart(2), lang, out.join(' | '));
  }
  console.log('boards without a promised word:', stuck);
}
