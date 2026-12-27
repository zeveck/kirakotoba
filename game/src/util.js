export const $ = (q, e = document) => e.querySelector(q);
export function el(tag, props = {}, ...kids) { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) k === 'class' ? e.className = v : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : k in e && k !== 'style' ? e[k] = v : e.setAttribute(k, v); e.append(...kids.flat(Infinity).filter(x => x != null && x !== false)); return e; }
export const sleep = ms => new Promise(r => setTimeout(r, ms));
