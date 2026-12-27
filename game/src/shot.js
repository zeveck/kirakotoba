// The picture sent with a bug report: the background, pictures and canvases on screen now, drawn where they are.
// Text and panels aren't drawn; the report's details cover them.
const shown = e => { for (let n = e; n && n !== document.body; n = n.parentElement) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < .05) return false; } return true; };
const z = e => { let m = 0; for (let n = e; n && n !== document.body; n = n.parentElement) m = Math.max(m, parseInt(getComputedStyle(n).zIndex) || 0); return m; };
export function grab() {
  const W = innerWidth, H = innerHeight, k = Math.min(1, 1280 / Math.max(W, H)), c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(H * k);
  const g = c.getContext('2d'); g.scale(k, k); g.fillStyle = '#2b1b45'; g.fillRect(0, 0, W, H);
  const put = (im, w, h, r, fit) => { if (!w || !h || !r.width || !r.height) return; const s = fit === 'cover' ? Math.max(r.width / w, r.height / h) : fit === 'contain' ? Math.min(r.width / w, r.height / h) : 0, dw = s ? w * s : r.width, dh = s ? h * s : r.height; g.save(); g.beginPath(); g.rect(r.left, r.top, r.width, r.height); g.clip(); try { g.drawImage(im, r.left + (r.width - dw) / 2, r.top + (r.height - dh) / 2, dw, dh); } catch { } g.restore(); };
  for (const e of document.querySelectorAll('body *')) { const m = /^url\("?([^")]+)"?\)$/.exec(getComputedStyle(e).backgroundImage), r = e.getBoundingClientRect(); if (!m || r.width < W * .5 || r.height < H * .4 || !shown(e)) continue; const im = new Image(); im.src = m[1]; if (im.complete) put(im, im.naturalWidth, im.naturalHeight, r, 'cover'); }
  const all = [...document.querySelectorAll('img,canvas')].filter(shown).map(e => [z(e), e]).sort((a, b) => a[0] - b[0]);
  for (const [, e] of all) put(e, e.naturalWidth || e.width, e.naturalHeight || e.height, e.getBoundingClientRect(), e.tagName === 'IMG' ? getComputedStyle(e).objectFit : '');
  return new Promise(r => c.toBlob(r, 'image/png'));
}
