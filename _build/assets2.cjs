// Logo oficial de xmc.mx (versión para fondo oscuro), poses del Capitán y logos de alianzas
const sharp = require('sharp'), fs = require('fs');
const SP = 'C:/Users/gabox/AppData/Local/Temp/claude/d9ec3481ae131c83/a8e87839-736c-4895-bad4-a18db31baa96/scratchpad/xmweb_src/';
const O = 'D:/ㅤ/DIGIE/XM Consulting/Web 2026/sitio/assets/img/';
const P1 = 'D:/ㅤ/DIGIE/XM Consulting/XM_Consulting_ClaudeCode/XM_Consulting_ClaudeCode/02_personajes/capitan_xm/poses_sin_fondo/';
const P2 = 'D:/ㅤ/DIGIE/XM Consulting/Capitan XM - poses 2026/';
(async () => {
  // 1) logo: el azul marino casi negro pasa a blanco; teal y gris se quedan
  for (const [src, out] of [['xm-consulting-logo-horizontal.png', 'logo-xm'], ['xm-consulting-logo-vertical-copia.png', 'logo-xm-v']]) {
    const { data, info } = await sharp(SP + src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const mx = Math.max(r, g, b);
      // peso "marino": 1 si es casi negro, 0 si ya es claro (gris/teal)
      const w = Math.max(0, Math.min(1, (110 - mx) / 70));
      data[i] = r + (255 - r) * w; data[i + 1] = g + (255 - g) * w; data[i + 2] = b + (255 - b) * w;
    }
    await sharp(data, { raw: info }).png({ compressionLevel: 9 }).toFile(O + out + '-blanco.png');
    fs.copyFileSync(SP + src, O + out + '-color.png');
    console.log(out, info.width, info.height);
  }
  // 2) poses
  const poses = { senala: P1 + 'capitan_senala.png', brazos: P1 + 'capitan_brazos.png', saluda: P1 + 'capitan_saluda.png', pulgar: P1 + 'capitan_pulgar.png', piensa: P1 + 'capitan_piensa.png',
    lupa: P2 + 'capitan_lupa.png', alerta: P2 + 'capitan_alerta.png', sello: P2 + 'capitan_sello.png', sentado: P2 + 'capitan_sentado.png' };
  for (const [k, f] of Object.entries(poses)) {
    const t = sharp(f).trim({ threshold: 1 }).resize({ height: 900, withoutEnlargement: true }).webp({ quality: 86, alphaQuality: 90 });
    const r = await t.toFile(O + 'poses/' + k + '.webp'); console.log(k, r.width, r.height, (r.size / 1024).toFixed(0) + 'KB');
  }
  // 3) alianzas
  for (const [k, n] of [['anife', 5], ['asonoc', 6], ['gmc360', 7]]) {
    const r = await sharp(SP + 'imgs/al' + n + '.jpg').trim({ threshold: 12 }).resize({ height: 220, withoutEnlargement: true }).webp({ quality: 90 }).toFile(O + 'alianzas/' + k + '.webp');
    console.log(k, r.width, r.height);
  }
})();
