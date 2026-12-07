const fs = require('fs'), A = 'D:/ㅤ/DIGIE/XM Consulting/Web 2026/sitio/';
const edit = (f, pairs) => {
  let s = fs.readFileSync(A + f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' no ' + a); s = s.split(a).join(b); }
  fs.writeFileSync(A + f, s);
};
edit('assets/js/main.js', [["const fit = () => $('.ftr__word')", "const fit = () => $$('.ftr__word')"]]);
edit('index.html', [
  ['<link rel="preload" as="image" href="assets/seq/capitan/d/000.webp" media="(min-width: 761px)">\n', ''],
  ['<link rel="preload" as="image" href="assets/seq/capitan/m/000.webp" media="(max-width: 760px)">\n', ''],
]);
edit('assets/css/styles.css', [
  ['.giant--a{top:9svh;background:linear-gradient(180deg,#fff 30%,rgba(255,255,255,.55));-webkit-background-clip:text;background-clip:text;color:transparent}',
   '.giant--a{top:9svh}\n.giant--a span{background:linear-gradient(180deg,#fff 30%,rgba(255,255,255,.55));-webkit-background-clip:text;background-clip:text;color:transparent}'],
  ['.giant--b{top:calc(9svh + min(12.4vw,20svh));color:transparent;-webkit-text-stroke:1.5px rgba(0,179,165,.85)}',
   '.giant--b{top:calc(9svh + min(12.4vw,20svh))}\n.giant--b span{color:transparent;-webkit-text-stroke:1.5px rgba(0,179,165,.85)}'],
]);
console.log('ok');
