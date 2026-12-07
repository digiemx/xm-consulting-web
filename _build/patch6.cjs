const fs = require('fs'), A = 'D:/ㅤ/DIGIE/XM Consulting/Web 2026/sitio/';
const edit = (f, pairs) => {
  let s = fs.readFileSync(A + f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' no ' + a); s = s.split(a).join(b); }
  fs.writeFileSync(A + f, s);
};
edit('index.html', [['initial-scale=1, viewport-fit=cover"', 'initial-scale=1"']]);
edit('assets/js/main.js', [[
  "    location.href = `mailto:contacto@xmc.mx?subject=${encodeURIComponent('Consulta gratuita · ' + (f.get('institucion') || f.get('nombre')))}&body=${encodeURIComponent(body)}`;\n    msg.textContent = 'Gracias. Se abrirá tu correo para enviar la solicitud.';",
  "    try { location.href = `mailto:contacto@xmc.mx?subject=${encodeURIComponent('Consulta gratuita · ' + (f.get('institucion') || f.get('nombre')))}&body=${encodeURIComponent(body)}`; } catch (err) {}\n    msg.textContent = 'Gracias. Si tu correo no se abrió, escríbenos a contacto@xmc.mx o llama al 55 9346 5097.';"
]]);
// lista de archivos para publicar
const out = [];
const walk = (dir, rel) => { for (const n of fs.readdirSync(dir)) { const p = dir + '/' + n, r = rel ? rel + '/' + n : n; if (fs.statSync(p).isDirectory()) walk(p, r); else out.push(r); } };
walk(A.slice(0, -1), '');
const skip = new Set(['assets/img/logo.svg']);
const files = out.filter(r => !skip.has(r));
const m = files.filter(r => /\/m\//.test(r)), rest = files.filter(r => !/\/m\//.test(r));
const toJ = l => JSON.stringify(l.map(r => ({ as: r, path: A + r })));
fs.writeFileSync('D:/ㅤ/DIGIE/XM Consulting/Web 2026/_build/pub1.json', toJ(rest));
fs.writeFileSync('D:/ㅤ/DIGIE/XM Consulting/Web 2026/_build/pub2.json', toJ(m));
console.log(rest.length, m.length);
