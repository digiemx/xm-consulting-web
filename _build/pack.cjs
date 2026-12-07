// Empaca cada secuencia (carpeta de webp) en un JSON: { n, f: [base64...] } -> assets/seq/<nombre>-<d|m>.json
const fs = require('fs'), S = 'D:/ㅤ/DIGIE/XM Consulting/Web 2026/sitio/assets/seq/';
for (const name of ['capitan', 'escudo', 'visor', 'vuela']) for (const dir of ['d', 'm']) {
  const files = fs.readdirSync(S + name + '/' + dir).filter(f => f.endsWith('.webp')).sort();
  const f = files.map(x => fs.readFileSync(S + name + '/' + dir + '/' + x).toString('base64'));
  fs.writeFileSync(S + name + '-' + dir + '.json', JSON.stringify({ n: f.length, f }));
  fs.copyFileSync(S + name + '/' + dir + '/' + files[0], S + name + '-' + dir + '-0.webp');
  console.log(name, dir, f.length, (fs.statSync(S + name + '-' + dir + '.json').size / 1e6).toFixed(2) + ' MB');
}
