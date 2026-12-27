// Words, dresses, Heart Words and accessories. One row a dress: the same numbers in both languages.
export const GIRLS = ['kotoha', 'sena', 'claire', 'shijima'];
const w = (ja, en) => ({ ja: ja.split('·'), en: en.split('·') });
export const BASE = [w('す·き', 'LOVE·THIS'), w('ほ·し', 'STAR·LIGHT'), w('は·な', 'SUN·FLOWER'), w('つ·き', 'MOON·BEAM')];
const d = (id, girl, tag, price, fx, name, three, four) => ({ id, girl, tag, price, fx, name, words: [three, four] });
export const DRESSES = [
  d('rose', 0, 'elegant', 0, 'gauge', ['ローズファンファーレ', 'Rose Fanfare'], w('え·が·お', 'BIG·BRIGHT·SMILE'), w('と·き·め·き', 'HEART·SKIPS·A·BEAT')),
  d('strawberry', 0, 'cute', 200, 'regen', ['いちごパレード', 'Strawberry Parade'], w('い·ち·ご', 'SWEET·BERRY·KISS'), w('あ·ま·あ·ま', 'SWEET·AS·CAN·BE')),
  d('letter', 0, 'dreamy', 350, 'heal2', ['ラブレター', 'Love Letter'], w('て·が·み', 'WRITE·ME·SOON'), w('だ·い·す·き', 'I·REALLY·LOVE·THIS')),
  d('swan', 0, 'cool', 500, 'free', ['白鳥の戴冠', 'Swan Coronation'], w('つ·ば·さ', 'SPREAD·YOUR·WINGS'), w('は·ば·た·け', 'LET·YOUR·HEART·FLY')),
  d('concerto', 1, 'elegant', 0, 'encore', ['真夜中コンチェルト', 'Midnight Concerto'], w('ひ·か·り', 'LIGHT·THE·SKY'), w('き·ら·き·ら', 'SHINE·BRIGHT·ALL·NIGHT')),
  d('comet', 1, 'cool', 200, 'weak', ['彗星の騎士', 'Comet Cavalier'], w('と·ど·け', 'REACH·FOR·IT'), w('ほ·し·ぞ·ら', 'RIDE·THE·STAR·LIGHT')),
  d('thunder', 1, 'cute', 350, 'all', ['サンダーアイドル', 'Thunder Idol'], w('う·た·え', 'SING·IT·LOUD'), w('び·り·び·り', 'ZIP·ZAP·ZIP·ZAP')),
  d('clockwork', 1, 'dreamy', 500, 'slow', ['時計じかけの銀河', 'Clockwork Galaxy'], w('ぎ·ん·が', 'SHINE·MILKY·WAY'), w('ほ·し·く·ず', 'DANCE·IN·STAR·LIGHT')),
  d('teaparty', 2, 'elegant', 0, 'guard2', ['お庭のお茶会', 'Garden Tea Party'], w('さ·く·ら', 'SPRING·IS·HERE'), w('は·な·た·ば', 'BIG·BRIGHT·SUN·FLOWER')),
  d('greenhouse', 2, 'cool', 200, 'grow', ['温室の女王', 'Greenhouse Queen'], w('わ·か·ば', 'GROW·LITTLE·LEAF'), w('は·な·び·ら', 'SHINE·LITTLE·SUN·FLOWER')),
  d('honeybee', 2, 'cute', 350, 'sting', ['みつばちワルツ', 'Honeybee Waltz'], w('ひ·ら·り', 'DANCE·WITH·ME'), w('ぶ·ん·ぶ·ん', 'BUZZ·BUZZ·BUSY·BEE')),
  d('autumn', 2, 'dreamy', 500, 'pearls', ['秋のオペラ', 'Autumn Opera'], w('も·み·じ', 'RED·MAPLE·LEAF'), w('は·な·み·ち', 'WALK·TALL·SUN·FLOWER')),
  d('sovereign', 3, 'elegant', 0, 'cancel', ['静寂の女王', 'Silent Sovereign'], w('し·ず·か', 'HUSH·HUSH·NOW'), w('つ·き·か·げ', 'SHINE·SILVER·MOON·BEAM')),
  d('homecoming', 3, 'dreamy', 0, 'visit', ['おかえり', 'Homecoming'], w('よ·ぞ·ら', 'CLEAR·NIGHT·SKY'), w('た·だ·い·ま', "I'M·HOME·AT·LAST")),
];
export const dress = id => DRESSES.find(x => x.id === id);
export const STARTERS = ['rose', 'concerto', 'teaparty', 'sovereign'];
export const HEARTS = [
  { id: 'ohayou', fx: 'free', ...w('お·は·よ·う', 'GOOD·MORNING·TO·YOU') },
  { id: 'gomenne', fx: 'heal', ...w('ご·め·ん·ね', "I'M·SORRY·MY·FRIEND") },
  { id: 'arigatou', fx: 'gauge', ...w('あ·り·が·と·う', 'THANK·YOU·SO·VERY·MUCH') },
  { id: 'okaeri', fx: 'all', ...w('お·か·え·り', 'WELCOME·HOME·MY·DEAR') },
];
export const ACCESSORIES = ['rosette', 'bellchoker', 'earring', 'petalfan', 'starbuckle', 'quill', 'moonring', 'lozenge', 'tinybell', 'metronome', 'gloves', 'parasol', 'pearlbrooch', 'spool', 'slippers', 'operaglasses', 'thimble', 'lantern'];
// Pairs too close in sound to hush.
export const CLOSE = ['か', 'が', 'き', 'ぎ', 'く', 'ぐ', 'た', 'だ', 'と', 'ど', 'は', 'ば', 'ひ', 'び', 'ZIP', 'ZAP', 'BUZZ', 'BUSY'];

/** The words a party knows. dresses: one id a girl. extra: borrowed words [{dress, i}]. */
export function loadout(dresses, lang, extra = [], upgrades = {}) {
  const out = [];
  for (const id of dresses) {
    const D = dress(id);
    out.push({ id: 'base' + D.girl, g: D.girl, p: BASE[D.girl][lang], dress: null, up: 0 });
    D.words.forEach((x, i) => out.push({ id: id + i, g: D.girl, p: x[lang], dress: id, sig: i === 1, up: upgrades[id] || 0 }));
  }
  for (const e of extra) {
    const D = dress(e.dress), id = e.dress + e.i;
    if (!out.some(x => x.id === id)) out.push({ id, g: D.girl, p: D.words[e.i][lang], dress: e.dress, sig: e.i === 1, moment: !!e.moment, up: 0 });
  }
  return out;
}
export const heartWord = (id, lang) => { const h = HEARTS.find(x => x.id === id); return { id, g: 9, p: h[lang], heart: h.fx, up: 0 }; };
