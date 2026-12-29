/** Everything to read is in English. `tiles` is the language of the puzzle words, and of every voice. */
export const set = { lang: 'en', tiles: 'en', aid: true };
export const lang = () => set.lang, tileLang = () => set.tiles || 'en';
const T = {
  pause: ['ポーズ', 'Pause'], board: ['ことばの盤', 'Word board'], weak: ['弱点', 'Weak to'], g0: ['ハート', 'Heart'], g1: ['スター', 'Star'], g2: ['フラワー', 'Flower'], g3: ['ムーン', 'Moon'], medley: ['メドレー', 'Medley'],
  guard: ['ガード', 'Guard'], wounded: ['ほつれ中', 'Wounded'], transform: ['変身！', 'Transform!'], glamour: ['グラマー', 'Glamour'], dazzling: ['きらめき', 'Dazzling'], blocked: ['届かない', 'No effect'],
  tag_close: ['傷をとじる', 'closes the wound'], tag_brace: ['受け止める', 'braces'], tag_guard: ['ガード', 'guard'], tag_heal: ['回復', 'heals'], tag_break: ['ためを崩す', 'cracks the charge'], tag_shield: ['盾を割る', 'breaks the shield'],
  m_hit: ['攻撃', 'Hit'], m_charge: ['ため攻撃', 'Charge'], m_heavy: ['大ぶり', 'Heavy hit'], m_wound: ['ほつれ', 'Wound'], m_hush: ['しずけさ', 'Hush'], m_tangle: ['からまり', 'Tangle'], m_hole: ['虫くい', 'Moth holes'], m_shield: ['こだまの盾', 'Echo shield'], m_spill: ['色こぼし', 'Spill'],
  a_charge: [n => `弱点で崩す ${n}/2`, n => `Crack it: ${n}/2`], a_heavy: ['直前にフラワー', 'Flower just before'], a_wound: ['ハートでとじる', 'Any Heart word'],
  crack: [n => n < 2 ? 'ためにひびが入った！' : 'ためが崩れる！', n => n < 2 ? 'The charge cracks!' : 'The charge is breaking!'], broken: ['ため攻撃を止めた！ 次は1.5倍！', 'Charge broken! Next spell ×1.5!'], allcolours: ['いまなら、どの色もつながる！', 'Now every colour joins together!'],
};
const F = { mothling: ['モスリン', 'Mothling'], 'snip-crow': ['チョキガラス', 'Snip Crow'], 'muffler-snake': ['マフラーヘビ', 'Muffler Snake'], 'zipper-imp': ['ジッパーこぞう', 'Zipper Imp'], 'static-cat': ['せいでんニャンコ', 'Static Cat'], 'musicbox-knight': ['オルゴール騎士', 'Music-box Knight'], 'chandelier-moth': ['シャンデリア蛾', 'Chandelier Moth'], 'lace-ghost': ['レースのおばけ', 'Lace Ghost'], 'boss-mannequin': ['マダム・マネキン', 'Madame Mannequin'], 'boss-tailor': ['後悔の仕立て屋', 'The Tailor of Regrets'], 'boss-primadonna': ['歌を忘れたプリマドンナ', 'The Prima Donna Who Forgot'], 'shijima-boss': ['静寂の女王 シジマ', 'Shijima, the Quiet Queen'] };
export const t = (k, ...a) => { const v = T[k]?.[lang() === 'ja' ? 0 : 1] ?? k; return typeof v === 'function' ? v(...a) : v; };
export const foeName = f => F[f][lang() === 'ja' ? 0 : 1];
