
// sin huérfanas: une las dos últimas palabras de textos corridos y subtítulos
(() => {
  const sel = 'p, li, figcaption, dd, dt, h3, h4, .sv__t';
  document.querySelectorAll(sel).forEach(el => {
    if (el.closest('.marq, .giant, .crumbs, .hdr, nav')) return;
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n, last = null;
    while ((n = tw.nextNode())) if (n.textContent.trim()) last = n;
    if (!last || last.parentElement.closest('a.btn, .mono')) return;
    const full = last.textContent, t = full.replace(/\s+$/, '');
    const i = t.lastIndexOf(' ');
    if (i < 1) return;
    const tail = t.slice(i + 1), prev = t.slice(0, i).split(' ').pop();
    if ((prev + tail).length > 22) return;
    last.textContent = t.slice(0, i) + ' ' + tail + full.slice(t.length);
    if (el.scrollWidth > el.clientWidth + 1) last.textContent = full;
  });
})();
