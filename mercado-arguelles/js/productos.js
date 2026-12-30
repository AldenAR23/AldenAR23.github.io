/* Página de productos: categorías, buscador, filtros y orden. Lo elegido queda en la dirección para poder compartirlo. */
(() => {
  const { esc, cats, visibles, tarjeta, porBulto, conPrecio, enOferta, plural } = MA;
  const $ = s => document.querySelector(s), F = $('#filtros'), chips = $('#categorias'), lista = $('#lista');
  const url = new URLSearchParams(location.search);
  const norma = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const TRAMOS = { a: [0, 10000], b: [10000, 25000], c: [25000, Infinity] };
  let cat = cats.some(c => c.id === url.get('cat')) ? url.get('cat') : '';
  F.q.value = url.get('q') || ''; F.oferta.checked = url.has('oferta'); F.hay.checked = url.has('hay');
  for (const k of ['precio', 'orden']) if ([...F[k].options].some(o => o.value === url.get(k))) F[k].value = url.get(k);

  const cuantos = c => visibles.filter(p => !c || p.cat === c).length;
  chips.innerHTML = [{ id: '', nombre: 'Todo' }, ...cats].map(c => `<button type="button" data-cat="${esc(c.id)}">${esc(c.nombre)} <span>${cuantos(c.id)}</span></button>`).join('');
  const nombreCat = Object.fromEntries(cats.map(c => [c.id, c.nombre]));

  function pintar(centrar) {
    const q = norma(F.q.value.trim()).split(/\s+/).filter(Boolean), tramo = TRAMOS[F.precio.value], orden = F.orden.value;
    const l = visibles.filter(p => {
      if (cat && p.cat !== cat) return false;
      if (F.oferta.checked && !enOferta(p)) return false;
      if (F.hay.checked && p.estado !== 'disponible') return false;
      if (tramo && !(conPrecio(p) && porBulto(p) >= tramo[0] && porBulto(p) < tramo[1])) return false;
      const t = norma(p.nombre + ' ' + p.detalle + ' ' + nombreCat[p.cat]); return q.every(w => t.includes(w));
    });
    /* Lo que no tiene precio va siempre al final */
    const porPrecio = s => (a, b) => conPrecio(a) !== conPrecio(b) ? (conPrecio(a) ? -1 : 1) : s * (porBulto(a) - porBulto(b)) || 0;
    if (orden === 'menor') l.sort(porPrecio(1));
    if (orden === 'mayor') l.sort(porPrecio(-1));
    if (orden === 'nombre') l.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    const estante = x => `<div class="estante">${x.map(tarjeta).join('')}</div>`;
    /* Con un orden elegido y todas las categorías a la vez se muestra una sola lista */
    lista.innerHTML = orden && !cat ? (l.length ? `<section class="pasillo" aria-label="Todos los productos"><div class="wrap">${estante(l)}</div></section>` : '')
      : cats.map(c => ({ c, x: l.filter(p => p.cat === c.id) })).filter(o => o.x.length).map(({ c, x }) => `<section class="pasillo" aria-labelledby="h-${esc(c.id)}"><div class="wrap">
      <div class="letrero"><span class="num" aria-hidden="true">${cats.indexOf(c) + 1}</span><div><h2 id="h-${esc(c.id)}">${esc(c.nombre)}</h2><p>${esc(c.nota)}</p></div></div>
      ${estante(x)}</div></section>`).join('');
    const puestos = [F.oferta.checked, F.hay.checked, F.precio.value, orden].filter(Boolean).length;
    $('#cuantos').textContent = `${l.length} ${plural('producto', l.length)}`;
    $('#limpiar').hidden = !(puestos || cat || q.length);
    $('#ver-filtros span').textContent = puestos ? ` (${puestos})` : '';
    $('#vacio').hidden = l.length > 0;
    for (const b of chips.children) { const si = b.dataset.cat === cat; b.setAttribute('aria-pressed', si); if (si && centrar) chips.scrollTo({ left: b.offsetLeft - 48 }); }
    const n = new URLSearchParams(); if (url.has('borrador')) n.set('borrador', '');
    if (cat) n.set('cat', cat);
    if (F.q.value.trim()) n.set('q', F.q.value.trim());
    if (F.oferta.checked) n.set('oferta', '1');
    if (F.hay.checked) n.set('hay', '1');
    for (const k of ['precio', 'orden']) if (F[k].value) n.set(k, F[k].value);
    try { history.replaceState(null, '', location.pathname + (String(n) ? '?' + n : '')); } catch (e) { /* abierto como archivo */ }
  }
  /* Al cambiar un filtro desde abajo se vuelve al inicio de la lista */
  const arriba = () => { const y = $('#productos').offsetTop; if (scrollY > y) scrollTo({ top: y, behavior: 'instant' }); };
  chips.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cat = b.dataset.cat; pintar(true); arriba(); });
  F.addEventListener('input', () => { pintar(); arriba(); });
  F.addEventListener('submit', e => { e.preventDefault(); document.activeElement?.blur(); });
  const limpiar = () => { F.q.value = F.precio.value = F.orden.value = cat = ''; F.oferta.checked = F.hay.checked = false; pintar(true); arriba(); chips.firstElementChild.focus({ preventScroll: true }); };
  $('#limpiar').addEventListener('click', limpiar); $('#vacio button').addEventListener('click', limpiar);
  $('#ver-filtros').addEventListener('click', e => { const ab = F.classList.toggle('abierto'); e.currentTarget.setAttribute('aria-expanded', ab); });
  if (!visibles.length) { $('#vacio p').textContent = 'Estamos actualizando el catálogo. Escríbenos por WhatsApp y te decimos qué hay.'; $('#vacio button').hidden = true; }
  pintar(true);
})();
