const fs = require('fs'), A = 'D:/ㅤ/DIGIE/XM Consulting/Web 2026/sitio/assets/';
let s = fs.readFileSync(A + 'js/main.js', 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('no ' + a); s = s.replace(a, b); };
rep("      .to('.glow', { scale: 1.25, duration: .45 }, 0);",
    "      .to('.glow', { scale: 1.25, duration: .45 }, 0)\n      .fromTo('.hero__foot', { opacity: 1 }, { opacity: 0, y: m ? -60 : -30, duration: m ? .14 : .3, immediateRender: false }, m ? .04 : .08);");
rep("{ scale: .58, y: -H * .1, opacity: .45,", "{ scale: .62, y: -H * .08, opacity: .8,");
rep("{ y: m ? -H * .1 : 0 }", "{ y: m ? -H * .08 : 0 }");
fs.writeFileSync(A + 'js/main.js', s);
let c = fs.readFileSync(A + 'css/styles.css', 'utf8');
const crep = (a, b) => { if (!c.includes(a)) throw new Error('no ' + a); c = c.replace(a, b); };
crep('.hero{position:relative;z-index:1;', '.hero{position:relative;z-index:auto;');
crep('.hero__bg{position:absolute;inset:0}', '.hero__bg{position:absolute;inset:0;z-index:0}');
crep('white-space:nowrap;pointer-events:none}\n.giant span', 'white-space:nowrap;pointer-events:none;z-index:1}\n.giant span');
crep('.stage__cap{height:58svh;bottom:auto;top:15svh}', '.stage__cap{height:50svh;bottom:auto;top:13svh}');
fs.writeFileSync(A + 'css/styles.css', c);
console.log('ok');
