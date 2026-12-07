# XM Consulting · Web 2026

Rediseño de xmc.mx (sitio estático).

- `sitio/` — sitio listo para publicar (HTML, CSS, JS, imágenes y secuencias en `assets/seq/*.txt`).
- `_build/` — generador: `node site.cjs` regenera `sitio/*.html` desde `home-src.html`, `articles.cjs` y `legal.json`.
  - `npm install` dentro de `_build/` antes de usar los scripts.
  - `key121.cjs` arma las secuencias del escudo y el visor a partir de los cuadros PNG (no incluidos en el repo por tamaño).

Vista previa: `node _build/serve.js` (puerto 8795).
