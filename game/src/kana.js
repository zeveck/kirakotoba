// Help with Japanese puzzle words: how a tile sounds, and what a word means.
import { BASE, DRESSES, HEARTS } from '../data/words.js'; import { set, tileLang } from './i18n.js';
const ROWS = { '': 'あいうえお', k: 'かきくけこ', g: 'がぎぐげご', s: 'さ すせそ', z: 'ざ ずぜぞ', t: 'た  てと', d: 'だ  でど', n: 'なにぬねの', h: 'はひ へほ', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ', m: 'まみむめも', r: 'らりるれろ' };
const ROMA = { し: 'shi', じ: 'ji', ち: 'chi', ぢ: 'ji', つ: 'tsu', づ: 'zu', ふ: 'fu', や: 'ya', ゆ: 'yu', よ: 'yo', わ: 'wa', を: 'o', ん: 'n' };
for (const [c, r] of Object.entries(ROWS)) [...r].forEach((k, i) => { if (k !== ' ') ROMA[k] = c + 'aiueo'[i]; });
export const romaji = s => [...s].map(c => ROMA[c] || '').join('');
const plain = p => p.map((x, i) => { const s = x[0] + x.slice(1).toLowerCase(); return i && !/^I('M)?$/.test(x) ? s.toLowerCase() : x === "I'M" ? "I'm" : s; }).join(' ');
const MEANS = new Map([...BASE, ...DRESSES.flatMap(d => d.words), ...HEARTS].map(w => [w.ja.join(''), plain(w.en)]));
/** What a Japanese word means; nothing for an English one. */
export const means = s => MEANS.get(s) || '';
/** A word as a caption: きらきら (kirakira): Shine bright all night. */
export const glossed = s => means(s) ? `${s} (${romaji(s)}): ${means(s)}` : tileLang() === 'ja' && romaji(s) ? `${s} (${romaji(s)})` : s;
export const aid = () => tileLang() === 'ja' && set.aid !== false;
