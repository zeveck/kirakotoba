// Sound: one limiter, music that crossfades into its own loop, effects, and voices cut from packs.
export const audio = { ctx: null, log: [], music: null, opts: { music: .7, sfx: .8, voice: 1, muted: false } };
const buf = new Map(), wait = new Map(); let master, mus, sfx, voc, duckG, current = null, lastVoice = null, packs = {};
const note = (n, w) => { audio.log.push([n, w]); if (audio.log.length > 300) audio.log.shift(); };
export function unlock() {
  if (!audio.ctx) {
    const C = audio.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    master = new DynamicsCompressorNode(C, { threshold: -3, knee: 0, ratio: 20, attack: .001, release: .1 });
    master.connect(new GainNode(C, { gain: .82 })).connect(C.destination);
    [mus, sfx, voc] = [0, 0, 0].map(() => new GainNode(C)); duckG = new GainNode(C); mus.connect(duckG).connect(master); sfx.connect(master); voc.connect(master); levels();
    if (audio.want) music(audio.want);
  }
  if (audio.ctx.state !== 'running') audio.ctx.resume();
}
export function levels() { if (!mus) return; const o = audio.opts, m = o.muted ? 0 : 1; mus.gain.value = o.music * .55 * m; sfx.gain.value = o.sfx * .8 * m; voc.gain.value = o.voice * 1.1 * m; }
export async function load(url) {
  if (buf.has(url)) return buf.get(url);
  if (!wait.has(url)) wait.set(url, (async () => { const C = audio.ctx || (audio.off ||= new OfflineAudioContext(1, 1, 44100)); const r = await fetch(url); if (!r.ok) throw Error(url); const b = await C.decodeAudioData(await r.arrayBuffer()); buf.set(url, b); return b; })().finally(() => wait.delete(url)));
  return wait.get(url);
}
const S = n => `assets/audio/sfx/${n}.mp3`;
export const preload = names => Promise.allSettled(names.map(n => load(S(n))));
export function play(name, { rate = 1, gain = 1, at = 0, loop = false } = {}) {
  if (!audio.ctx) return note(name, 'locked'); if (audio.opts.muted) return note(name, 'muted');
  const b = buf.get(S(name)); if (!b) { const T = performance.now(); load(S(name)).then(() => performance.now() - T < 200 && !loop && play(name, { rate, gain, at }), () => {}); return note(name, 'missed'); }
  const s = new AudioBufferSourceNode(audio.ctx, { buffer: b, playbackRate: rate, loop }), g = new GainNode(audio.ctx, { gain }); s.connect(g).connect(sfx); s.start(audio.ctx.currentTime + at); note(name, 'played');
  return { stop: () => { g.gain.setTargetAtTime(0, audio.ctx.currentTime, .1); s.stop(audio.ctx.currentTime + .5); } };
}
let recent = [];
export async function music(name) {
  audio.want = name; if (!audio.ctx || current?.name === name) return;
  const old = current, me = current = { name, live: true }; const C = audio.ctx;
  if (old) { old.live = false; old.g?.gain.setTargetAtTime(0, C.currentTime, .4); const o = old; setTimeout(() => o.src?.forEach(s => { try { s.stop(); } catch {} }), 2000); }
  if (!name) return;
  let b; try { b = await load(`assets/audio/music/${name}.mp3`); } catch { return note(name, 'missed'); }
  recent = [name, ...recent.filter(x => x !== name)].slice(0, 2); for (const u of buf.keys()) if (u.includes('/music/') && !recent.some(x => u.endsWith(`/${x}.mp3`))) buf.delete(u);
  if (!me.live) return; me.g = new GainNode(C); me.g.connect(mus); me.src = []; note(name, 'played');
  const X = 1.5, go = t => { if (!me.live) return; const s = new AudioBufferSourceNode(C, { buffer: b }), g = new GainNode(C, { gain: 0 }); s.connect(g).connect(me.g); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + (me.src.length ? X : .3)); g.gain.setValueAtTime(1, t + b.duration - X); g.gain.linearRampToValueAtTime(0, t + b.duration); s.start(t); me.src.push(s); if (me.src.length > 2) me.src.shift(); const next = t + b.duration - X; const tick = () => { if (!me.live) return; if (C.currentTime > next - 2) go(next); else setTimeout(tick, 500); }; tick(); };
  go(C.currentTime + .05);
}
/** Voice packs: one mp3 with an index {key: [start, length]}. */
export async function pack(name) { if (packs[name]) return; if (name.startsWith('story-')) for (const k in packs) if (k.startsWith('story-')) { delete packs[k]; buf.delete(`assets/audio/voice/${k}.mp3`); } const r = await fetch(`assets/audio/voice/${name}.json`); if (!r.ok) throw Error(name); const ix = await r.json(); await load(`assets/audio/voice/${name}.mp3`); packs[name] = ix; }
export function say(packName, key, { gain = 1, cut = false, at = 0, whisper = false } = {}) {
  const id = packName + ':' + key; if (!audio.ctx) return note(id, 'locked'), 0; if (audio.opts.muted) return note(id, 'muted'), 0;
  const ix = packs[packName]?.[key]; if (!ix) return note(id, 'missed'), 0;
  const C = audio.ctx, t = C.currentTime + at;
  if (cut && lastVoice) { lastVoice.g.gain.cancelScheduledValues(t); lastVoice.g.gain.setTargetAtTime(0, t, .013); }
  const s = new AudioBufferSourceNode(C, { buffer: buf.get(`assets/audio/voice/${packName}.mp3`), playbackRate: key.startsWith('w:') ? .98 + Math.random() * .04 : 1 }), g = new GainNode(C, { gain: whisper ? gain * .8 : gain });
  if (whisper) { const f = new BiquadFilterNode(C, { type: 'highpass', frequency: 500 }), d = new DelayNode(C, { delayTime: .19 }), fb = new GainNode(C, { gain: .32 }); s.connect(f).connect(g); f.connect(d).connect(fb).connect(d); fb.connect(g); g.connect(voc); } else s.connect(g).connect(voc);
  s.start(t, ix[0], ix[1]); lastVoice = { s, g }; note(id, 'played');
  duckG.gain.cancelScheduledValues(t); duckG.gain.setTargetAtTime(.4, t, .03); duckG.gain.setTargetAtTime(1, t + ix[1], .25);
  return ix[1];
}
/** One tile's part, in this girl's voice, or in the voice of whoever has recorded it. */
export function sayPart(girl, lang, p, o) { const k = 'p:' + p, has = g => packs[`${g}-${lang}`]?.[k]; return say(`${has(girl) ? girl : ['kotoha', 'sena', 'claire', 'shijima'].find(has) || girl}-${lang}`, k, o); }
/** Stop the voice that's speaking. */
export function hush() { if (!lastVoice || !audio.ctx) return; const t = audio.ctx.currentTime, v = lastVoice; lastVoice = null; v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, t, .02); try { v.s.stop(t + .15); } catch { } duckG.gain.setTargetAtTime(1, t, .2); }
