// The 21 story stages. hit, heavy and charge are shares of the party's HP.
const b = (n, lvl, casts, moves, hit, heavy, charge, weak, foes, o = {}) => ({ kind: 'battle', n, lvl, casts, moves: moves.split(' ').filter(Boolean), hit, heavy, charge, weak, foes: foes.split(' '), ...o });
export const STAGES = [null,
  b(1, 1, 3, '', 0, 0, 0, [0], 'mothling', { first: true, bg: 'atelier', music: 'battle1' }),
  b(2, 1, 7, 'hit', .18, 0, 0, [1], 'mothling', { tag: 'elegant', openMedley: true, bg: 'bellstreet', music: 'battle1' }),
  b(2, 2, 8, 'charge hit', .2, 0, .45, [0], 'snip-crow', { tag: 'cute', script: 'transform', bg: 'bellstreet', music: 'battle1' }),
  { kind: 'letter', n: 2, lvl: 2, board: 's4', reader: 0, bg: 'bellstreet', reward: 'rosette' },
  b(2, 3, 9, 'wound hit', .25, 0, 0, [1], 'mothling mothling', { tag: 'cool', bg: 'bellstreet', music: 'battle1' }),
  { kind: 'show', n: 2, lvl: 3, target: 130, tag: 'cute', bg: 'runway', reward: 'bellchoker' },
  b(2, 4, 14, 'wound charge hush charge hit', .3, 0, .5, [1], 'boss-mannequin', { tag: 'elegant', boss: true, heart: 'ohayou', bg: 'bellstreet', music: 'boss' }),
  b(3, 5, 9, 'heavy hit', .25, .55, 0, [2], 'muffler-snake', { tag: 'dreamy', bg: 'garden', music: 'battle2' }),
  { kind: 'echo', n: 3, lvl: 5, rounds: [1, 1, 1, 2, 2, 2], bg: 'garden', reward: 'earring' },
  b(3, 6, 9, 'charge tangle hit', .3, 0, .6, [0], 'zipper-imp', { tag: 'cute', bg: 'garden', music: 'battle2' }),
  { kind: 'letter', n: 3, lvl: 6, board: 's11', reader: 2, bg: 'garden', reward: 'petalfan' },
  b(3, 7, 11, 'heavy shield charge', .3, .55, .6, [1, 2], 'snip-crow zipper-imp', { tag: 'cool', bg: 'garden', music: 'battle2' }),
  { kind: 'show', n: 3, lvl: 7, target: 180, tag: 'dreamy', bg: 'runway', reward: 'starbuckle' },
  b(3, 8, 16, 'heavy wound charge shield tangle', .3, .6, .65, [2], 'boss-tailor', { tag: 'cute', boss: true, heart: 'gomenne', bg: 'garden', music: 'boss' }),
  b(3, 9, 10, 'charge spill hit', .35, 0, .65, [0], 'static-cat', { tag: 'cool', bg: 'opera', music: 'battle3' }),
  { kind: 'letter', n: 3, lvl: 9, board: 's16', reader: 1, bg: 'opera', reward: 'quill' },
  b(3, 10, 11, 'heavy charge wound', .3, .55, .6, [1], 'musicbox-knight', { tag: 'elegant', bg: 'opera', music: 'battle3' }),
  { kind: 'echo', n: 3, lvl: 10, rounds: [2, 2, 2, 2, 2, 3, 3, 3], bg: 'opera', reward: 'moonring' },
  b(3, 11, 11, 'heavy hole wound', .3, .6, 0, [1], 'chandelier-moth', { tag: 'dreamy', bg: 'opera', music: 'battle3' }),
  b(3, 11, 18, 'charge heavy hush wound shield hit spill', .3, .6, .65, [0], 'boss-primadonna', { tag: 'elegant', boss: true, heart: 'arigatou', bg: 'opera', music: 'boss' }),
  b(3, 12, 20, 'heavy charge wound hush hit shield', .25, .55, .6, [1], 'shijima-boss', { tag: 'dreamy', boss: true, phases: true, heart: 'okaeri', bg: 'throne', music: 'shijima' }),
];
export const EXP = [0, 0, 60, 110, 160, 220, 270, 320, 370, 430, 480, 530, 620, 680, 760, 850];
export const expFor = s => !s ? 0 : s.boss ? 60 : s.kind === 'battle' ? 30 : 20;
export const sparklesFor = s => s.phases ? 200 : s.boss ? 150 : s.first ? 60 : s.kind === 'battle' ? 70 : 60;
export const levelAt = exp => { let l = 1; while (l < 15 && exp >= EXP[l + 1]) l++; return l; };
