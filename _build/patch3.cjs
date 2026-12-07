const fs = require('fs'), A = 'D:/ㅤ/DIGIE/XM Consulting/Web 2026/sitio/assets/';
let s = fs.readFileSync(A + 'js/main.js', 'utf8');
const rep = (a, b) => { if (!s.includes(a)) throw new Error('no ' + a); s = s.replace(a, b); };
rep("  ScrollTrigger.config({ ignoreMobileResize: true });",
    "  ScrollTrigger.config({ ignoreMobileResize: true });\n  ScrollTrigger.clearScrollMemory('manual');");
rep("  addEventListener('load', () => { buildJourney(); ScrollTrigger.refresh(); }, { once: true });",
    "  addEventListener('load', () => {\n    if (!location.hash) { if (window.lenis) lenis.scrollTo(0, { immediate: true }); else scrollTo(0, 0); }\n    buildJourney(); ScrollTrigger.refresh();\n  }, { once: true });");
fs.writeFileSync(A + 'js/main.js', s);
let c = fs.readFileSync(A + 'css/styles.css', 'utf8');
const crep = (a, b) => { if (!c.includes(a)) throw new Error('no ' + a); c = c.replace(a, b); };
crep('.scan li{position:relative;', '.scan li{display:flex;align-items:center;line-height:1.25;position:relative;');
fs.writeFileSync(A + 'css/styles.css', c);
console.log('ok');
