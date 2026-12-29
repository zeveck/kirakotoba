// One save, versioned. Everything the player has earned or chosen.
import { STAGES, expFor, sparklesFor, levelAt } from '../data/stages.js'; import { STARTERS, dress } from '../data/words.js';
const KEY = 'kirakotoba';
const fresh = () => ({ v: 1, n: 0, started: false, stage: 1, done: {}, exp: 0, sparkles: 0, owned: [...STARTERS.slice(0, 3)], worn: ['rose', 'concerto', 'teaparty', 'sovereign'], party: [0, 1, 2], up: {}, acc: [], accOn: {}, dyes: {}, swatches: 4, trims: 1, tries: {}, shows: {}, seen: {}, free: 0, run: null, runs: 0, light: 0, runBosses: [], endless: false, finaleAt: 0,
  set: { lang: null, tiles: null, aid: true, captions: true, glow: true, music: .7, sfx: .8, voice: 1, muted: false, vibrate: true, shake: true, calm: matchMedia?.('(prefers-reduced-motion:reduce)').matches || false } });
export let S = fresh();
/** Only what has the shape it should: a damaged save loses the damaged part, not the game. */
const sound = (f, j) => Object.fromEntries(Object.entries(j).filter(([k, v]) => !(k in f) || f[k] === null || v != null && typeof v === typeof f[k] && Array.isArray(v) === Array.isArray(f[k])));
const stored = () => { try { const j = JSON.parse(localStorage.getItem(KEY)); return j?.v === 1 && j.n || 0; } catch { return 0; } };
/** True once another tab has saved after this one: this tab must not write over it. */
export const stale = () => stored() > (S.n || 0);
export function loadSave() { try { const j = JSON.parse(localStorage.getItem(KEY)); if (j?.v === 1) { const f = fresh(); S = { ...f, ...sound(f, j), set: { ...f.set, ...sound(f.set, j.set || {}) } }; const ok = id => { try { return !!dress(id); } catch { return false; } }; S.owned = [...new Set([...f.owned, ...S.owned.filter(ok)])]; S.worn = f.worn.map((d, i) => ok(S.worn[i]) && dress(S.worn[i]).girl === i ? S.worn[i] : d); if (S.set.lang) { S.set.tiles ||= S.set.lang === 'ja' ? 'ja' : 'en'; S.set.lang = 'en'; } } } catch { } return S; }
let warned = false; export function save() { try { if (stale()) { dispatchEvent(new Event('othertab')); return; } S.n = (S.n || 0) + 1; localStorage.setItem(KEY, JSON.stringify(S)); } catch { if (!warned) { warned = true; dispatchEvent(new Event('nosave')); } } }
export function reset() { const s = S.set, n = S.n; S = fresh(); S.set = s; S.n = n; save(); return S; }
export const level = () => levelAt(S.exp), finished = () => S.stage > 21;
export const girlsAt = n => n < 2 ? 1 : n < 8 ? 2 : 3;
export const party = () => S.party.slice(0, girlsAt(Math.min(S.stage, 21)));
export const wornBy = g => S.worn[g];
const SW = [4, 6, 11, 13, 16];
/** Record a stage's result; returns what was earned. */
export function clear(n, { skipped = false, extra = 0 } = {}) {
  const st = STAGES[n], first = !S.done[n], l0 = level(), k = first ? 1 : .5, out = { first, exp: Math.round(expFor(st) * k), sparkles: skipped ? 0 : Math.round(sparklesFor(st) * k) + extra, items: [] };
  S.exp += out.exp; S.sparkles += out.sparkles; S.done[n] = 1; S.tries[n] = 0;
  if (first) { if (st.reward) { S.acc.push(st.reward); out.items.push(['acc', st.reward]); } if (SW.includes(n)) { S.swatches++; out.items.push(['dye', S.swatches - 1]); } if ([7, 14, 20].includes(n)) { S.free++; out.items.push(['free']); } if (n === 21) { S.worn[3] = 'homecoming'; S.owned.push('sovereign', 'homecoming'); out.items.push(['dress', 'homecoming']); } if (n === S.stage) S.stage = n + 1; }
  out.level = level(); out.up = out.level > l0; save(); return out;
}
export function lost(n) { const st = STAGES[n], l0 = level(); if (st.kind === 'battle') S.exp += Math.round(expFor(st) / 2); S.tries[n] = (S.tries[n] || 0) + 1; save(); return { exp: st.kind === 'battle' ? Math.round(expFor(st) / 2) : 0, level: level(), up: level() > l0, tries: S.tries[n] }; }
export const tagged = (tag, ds) => ds.filter(d => dress(d).tag === tag).length;
