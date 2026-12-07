const fs = require('fs'), A = 'D:/ㅤ/DIGIE/XM Consulting/Web 2026/sitio/';
const edit = (f, pairs) => {
  let s = fs.readFileSync(A + f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' no ' + a); s = s.split(a).join(b); }
  fs.writeFileSync(A + f, s);
};
edit('assets/js/main.js', [[
  "const fit = () => $$('.ftr__word').forEach(el => { el.style.fontSize = ''; const w = el.clientWidth, sw = el.scrollWidth; if (sw > w) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * w / sw * .98) + 'px'; });",
  `const fit = () => {
    $$('.ftr__word').forEach(el => { el.style.fontSize = ''; const w = el.clientWidth, sw = el.scrollWidth; if (sw > w) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * w / sw * .98) + 'px'; });
    // las dos palabras del hero comparten tamaño: el de la más ancha cabe en el 94% del ancho
    const g = $$('.giant'); g.forEach(p => p.style.fontSize = '');
    const k = Math.min(1, ...g.map(p => p.clientWidth * .94 / p.firstElementChild.offsetWidth));
    if (k < 1) g.forEach(p => p.style.fontSize = (parseFloat(getComputedStyle(p).fontSize) * k) + 'px');
  };`]]);
console.log('ok');
