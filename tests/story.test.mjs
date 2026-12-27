import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { SCENES, FINALE, BARKS, BOSS } from '../game/data/story.js';
import { STAGES } from '../game/data/stages.js';

const root = new URL('../', import.meta.url);
const names = (dir, ext) => new Set(readdirSync(new URL(dir, root)).filter(f => f.endsWith(ext)).map(f => f.slice(0, -ext.length)));
const CGS = names('originals/cg/', '.jpg'), MUSIC = names('.gamegen/candidates/music/', '.mp3'), SFX = names('.gamegen/candidates/sfx/', '.mp3');
const PLACES = new Set(['bellstreet', 'garden', 'opera', 'bellstreet!', 'garden!', 'opera!', 'throne', 'atelier', 'runway', 'dream', 'title']);
const GIRL = ['calm', 'happy', 'brave', 'sad', 'worried'];
const FACES = { kotoha: GIRL, sena: GIRL, claire: GIRL, shijima: ['calm', 'happy', 'sad', 'angry'], botan: ['calm', 'happy', 'worried'] };
const PLAIN = ['mannequin', 'tailor', 'primadonna', 'shopkeeper', 'narrator'];
const DIRECTIONS = { cg: v => CGS.has(v), bg: v => PLACES.has(v), music: v => v === null || MUSIC.has(v), sfx: v => SFX.has(v), transform: v => v in BARKS };

const said = FINALE.said;
const items = [...Object.values(SCENES).flatMap(s => s.lines), ...FINALE.intro, ...said.ohayou, ...said.gomenne, ...said.arigatou, ...FINALE.tadaima, ...FINALE.after];
const spoken = items.filter(l => l.id), stage = items.filter(l => !l.id);
const shouts = [BARKS, BOSS].flatMap(o => Object.values(o).flatMap(g => Object.values(g).flat()));
const words = s => s.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;

test('every spoken line has both languages, a speaker and a face', () => {
  for (const l of spoken) {
    assert.ok(l.ja?.trim() && l.en?.trim(), l.id);
    if (l.who in FACES) assert.ok(FACES[l.who].includes(l.face), `${l.id}: face ${l.face}`);
    else { assert.ok(PLAIN.includes(l.who), `${l.id}: speaker ${l.who}`); assert.equal(l.face, undefined, l.id); }
  }
});
test('each language is written in its own script', () => {
  for (const l of [...spoken, ...shouts]) {
    assert.match(l.ja, /[ぁ-んァ-ヶ]/, l.id); assert.doesNotMatch(l.ja, /[A-Za-z]/, l.id);
    assert.doesNotMatch(l.en, /[ぁ-んァ-ヶ一-龯]/, l.id);
  }
});
test('ids are unique', () => {
  const ids = [...spoken, ...shouts].map(l => l.id);
  assert.deepEqual(ids.filter((x, i) => ids.indexOf(x) !== i), []);
});
test('lines fit one breath and three lines of a phone text box', () => {
  for (const l of spoken) { assert.ok(words(l.en) <= 16, `${l.id}: ${words(l.en)} words`); assert.ok(l.en.length <= 95, `${l.id}: ${l.en.length} letters`); assert.ok([...l.ja].length <= 40, `${l.id}: ${[...l.ja].length} characters`); }
  for (const l of shouts) { assert.ok(words(l.en) <= 8, l.id); assert.ok([...l.ja].length <= 20, l.id); }
});
test('every stage direction names something that exists', () => {
  for (const d of stage) {
    const k = Object.keys(d); assert.equal(k.length, 1, JSON.stringify(d));
    assert.ok(DIRECTIONS[k[0]]?.(d[k[0]]), JSON.stringify(d));
  }
  for (const [id, s] of Object.entries(SCENES)) assert.ok(PLACES.has(s.bg) && MUSIC.has(s.music), id);
});
test('all 16 pictures are used', () => {
  const used = new Set(stage.map(d => d.cg).filter(Boolean));
  assert.equal(CGS.size, 16); assert.deepEqual([...CGS].filter(c => !used.has(c)), []);
});
test("every 'when' is valid, once, and in story order", () => {
  const order = when => {
    if (when === 'start') return 0; if (when === 'ending') return 999;
    if (when === 'join:sena') return 2.1; if (when === 'join:claire') return 8.1;
    const m = /^(before|after):(\d+)$/.exec(when); assert.ok(m && +m[2] >= 1 && +m[2] < STAGES.length, when);
    return +m[2] + (m[1] === 'after' ? .5 : 0);
  };
  const o = Object.values(SCENES).map(s => order(s.when));
  assert.deepEqual(o, [...new Set(o)].sort((a, b) => a - b));
  for (const w of ['start', 'before:1', 'join:sena', 'join:claire', 'ending', 'before:7', 'after:7', 'before:14', 'after:14', 'before:20', 'after:20', 'before:21']) assert.ok(Object.values(SCENES).some(s => s.when === w), w);
});
test('nobody speaks before they are met, and Shijima is not named before chapter 3', () => {
  const first = {}; Object.values(SCENES).forEach((s, i) => s.lines.forEach(l => { if (l.who) first[l.who] ??= s.when; }));
  assert.equal(first.sena, 'before:2'); assert.equal(first.claire, 'before:8'); assert.equal(first.shijima, 'before:21');
  for (const s of Object.values(SCENES)) { if (s.when === 'before:15') break; for (const l of s.lines) assert.doesNotMatch(`${l.ja}${l.en}`, /シジマ|Shijima/, l.id); }
});
test('shouts are complete', () => {
  for (const g of ['kotoha', 'sena', 'claire', 'shijima']) for (const k of ['hurt', 'win', 'lose', 'ready', 'cheer', 'transform']) assert.equal(BARKS[g][k].length, 2, `${g} ${k}`);
  for (const b of ['mannequin', 'tailor', 'primadonna', 'shijima']) { assert.equal(BOSS[b].taunt.length, 2, b); assert.equal(BOSS[b].restored.length, 1, b); }
  for (const l of shouts) assert.ok(l.ja && l.en, l.id);
});
