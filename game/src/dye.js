// The Dye Studio's colours, baked into a new picture of the dress. Skin, eyes and hair are in no region of a mask.
import { GIRLS, DRESSES, dress } from '../data/words.js'; import { S } from './save.js';
// name, hue (0 to 1), strength, lightness
export const SWATCH = [['桜', 'Cherry', .945, .95, 1.04], ['空', 'Sky', .56, .85, 1.03], ['若草', 'Meadow', .32, .72, 1], ['すみれ', 'Violet', .75, .85, .98], ['夕やけ', 'Sunset', .055, 1.05, 1.03], ['海', 'Deep sea', .6, 1.1, .74], ['ミルク', 'Milk', .1, .16, 1.14], ['ぶどう酒', 'Wine', .97, 1.1, .7], ['はちみつ', 'Honey', .12, 1, 1.05], ['夜', 'Midnight', .68, .75, .5], ['ひすい', 'Jade', .45, .85, .92], ['ライラック', 'Lilac', .8, .5, 1.08]];
export const TRIM = [['ゴールド', 'Gold'], ['シルバー', 'Silver'], ['ローズゴールド', 'Rose gold']];
export const rawImg = id => `assets/girls/${GIRLS[dress(id).girl]}-${id}.webp`; const cache = new Map();
const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
export const dyeKey = id => { const d = S.dyes[id]; return d && (d.m != null || d.a != null || d.t) ? `${id}/${d.m ?? ''}/${d.a ?? ''}/${d.t || 0}` : null; };
/** The picture to show for a dress, dyed if it has been (bake() must have run: until then, the original). */
export const girlImg = id => cache.get(dyeKey(id)) || rawImg(id);
export const swatchCss = i => { const [, , h, s, l] = SWATCH[i]; return `hsl(${h * 360} ${Math.min(90, 62 * s)}% ${Math.min(92, 58 * l + (s < .3 ? 24 : 0))}%)`; };
export const spellColour = id => { const d = S.dyes[id]; return d?.m != null ? swatchCss(d.m) : null; };
const rgb = (h, s, l) => { const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h * 12) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }; return [f(0), f(8), f(4)]; };
/** Recolour pixels in place. px, mk: RGBA arrays of the picture and the mask. */
export function recolour(px, mk, d) {
  const avg = [[0, 0], [0, 0]]; for (let i = 0; i < px.length; i += 16) { const r = mk[i] > 127 ? 0 : mk[i + 2] > 127 ? 1 : -1; if (r < 0 || px[i + 3] < 128) continue; const M = Math.max(px[i], px[i + 1], px[i + 2]), m = Math.min(px[i], px[i + 1], px[i + 2]); avg[r][0] += (M + m) / 510; avg[r][1]++; }
  const mean = avg.map(a => a[1] ? a[0] / a[1] : .5);
  for (let i = 0; i < px.length; i += 4) {
    const w = Math.max(mk[i], mk[i + 1], mk[i + 2]) / 255; if (w < .1 || !px[i + 3]) continue; const reg = mk[i] >= mk[i + 1] && mk[i] >= mk[i + 2] ? 'm' : mk[i + 2] >= mk[i + 1] ? 'a' : 't', c = d[reg]; if (c == null || reg === 't' && !c) continue;
    const r = px[i] / 255, g = px[i + 1] / 255, b = px[i + 2] / 255, M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, s = M === m ? 0 : (M - m) / (1 - Math.abs(2 * l - 1) + 1e-6); let o;
    if (reg === 't') { if (s < .12) continue; o = c === 1 ? rgb(.64, .12, Math.min(1, l * 1.08)) : rgb(.02, Math.min(.62, s * .75), Math.min(1, l * 1.03)); }
    else { const [, , h, st, li] = SWATCH[c], base = .56 * li + (st < .3 ? .22 : 0), q = mean[reg === 'm' ? 0 : 1], L = l < q ? base * Math.pow(l / q, .92) : base + (1 - base) * Math.pow((l - q) / (1 - q + 1e-6), 1.15); o = rgb(h, Math.min(.92, .58 * st * (.75 + .5 * Math.min(1, s))), Math.min(.985, L)); }
    px[i] = Math.round((r + (o[0] - r) * w) * 255); px[i + 1] = Math.round((g + (o[1] - g) * w) * 255); px[i + 2] = Math.round((b + (o[2] - b) * w) * 255);
  }
}
export async function bake(id) {
  const k = dyeKey(id), d = { ...S.dyes[id] }; if (!k) return rawImg(id); if (cache.has(k)) return cache.get(k);
  const raw = rawImg(id), [im, mk] = await Promise.all([load(raw), load(raw.replace('/girls/', '/masks/'))]), W = im.naturalWidth, H = im.naturalHeight, get = i => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0, W, H); return [c, g, g.getImageData(0, 0, W, H)]; };
  const [c, g, D] = get(im), M = get(mk)[2]; recolour(D.data, M.data, d); g.putImageData(D, 0, 0); const url = URL.createObjectURL(await new Promise(r => c.toBlob(r, 'image/webp', .92))); await load(url); cache.set(k, url); if (cache.size > 20) { const keep = new Set(DRESSES.map(x => dyeKey(x.id))); for (const [q, u] of cache) if (cache.size > 20 && !keep.has(q)) { cache.delete(q); URL.revokeObjectURL(u); } } return url;
}
export const bakeAll = ids => Promise.all(ids.map(id => bake(id).catch(() => { })));
