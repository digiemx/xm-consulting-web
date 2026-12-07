// v17: variantes 800 px de fotos, recompresión de originales pesados y mapa de medidas para width/height
const s = require('sharp'), fs = require('fs'), path = require('path');
const IMG = path.join(__dirname, '../sitio/assets/img'), BK = path.join(__dirname, 'gen/fotos-orig');
(async () => {
  const F = path.join(IMG, 'fotos');
  for (const f of fs.readdirSync(F).filter(x => x.endsWith('.webp') && !/-800\.webp$/.test(x))) {
    const p = path.join(F, f), st = fs.statSync(p).size;
    if (st > 200000) {
      if (!fs.existsSync(path.join(BK, f))) fs.copyFileSync(p, path.join(BK, f));
      const o = await s(path.join(BK, f)).webp({ quality: 72, effort: 6 }).toBuffer();
      if (o.length < st) { fs.writeFileSync(p, o); console.log('recomprimida', f, Math.round(st / 1024), '->', Math.round(o.length / 1024), 'KB'); }
    }
    const m = await s(p).metadata();
    if (m.width > 900) await s(p).resize({ width: 800 }).webp({ quality: 74, effort: 6 }).toFile(p.replace('.webp', '-800.webp'));
  }
  // logo: versión ligera para el encabezado (se muestra a ~250 px)
  await s(path.join(IMG, 'logo-xm-blanco.png')).resize({ width: 520 }).png({ compressionLevel: 9, palette: true }).toFile(path.join(IMG, 'logo-xm-blanco-520.png'));
  const dims = {};
  const walk = d => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.(webp|png|jpg|svg)$/.test(f)) dims['assets/img/' + path.relative(IMG, p).split(path.sep).join('/')] = p; } };
  walk(IMG);
  for (const [k, p] of Object.entries(dims)) {
    if (p.endsWith('.svg')) { const t = fs.readFileSync(p, 'utf8'); const vb = t.match(/viewBox="[\d.\s-]*?\s([\d.]+)\s+([\d.]+)"/); dims[k] = vb ? [Math.round(+vb[1]), Math.round(+vb[2])] : null; }
    else { const m = await s(p).metadata(); dims[k] = [m.width, m.height]; }
  }
  fs.writeFileSync(path.join(__dirname, 'gen/imgdims.json'), JSON.stringify(dims));
  console.log('medidas', Object.keys(dims).length);
})();
