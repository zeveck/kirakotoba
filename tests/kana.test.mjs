// Nobody should have to read Japanese to play: every Japanese puzzle word has its sound and its meaning.
import test from 'node:test'; import assert from 'node:assert/strict';
import { BASE, DRESSES, HEARTS } from '../game/data/words.js'; import LETTERS from '../game/data/letters.js';
import { romaji, means, glossed } from '../game/src/kana.js';
const words = [...BASE, ...DRESSES.flatMap(d => d.words), ...HEARTS];
test('every kana tile has a sound', () => { for (const w of words) for (const p of w.ja) assert.match(romaji(p), /^[a-z]+$/, p); });
test('every Japanese word in play has a meaning', () => {
  for (const w of words) assert.ok(means(w.ja.join('')), w.ja.join(''));
  const seen = []; (function walk(o, ja) { for (const [k, v] of Object.entries(o || {})) { if (k === 'words' && ja) for (const w of v) seen.push(w.join('')); else if (v && typeof v === 'object') walk(v, ja || k === 'ja'); } })(LETTERS, false);
  assert.ok(seen.length > 10); for (const s of seen) assert.ok(means(s), s);
});
test('captions read well', () => { assert.equal(glossed('きらきら'), 'きらきら (kirakira): Shine bright all night'); assert.equal(glossed('Star light'), 'Star light'); });
