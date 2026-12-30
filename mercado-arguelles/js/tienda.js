/* Lo común a la portada y a la página de productos: tarjetas, ficha, datos del negocio y vale. */
(() => {
  const { esc, cup, usd, soloDigitos, plural, enOferta, conPrecio, precio, porBulto, enUsd, descuento } = MA;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  let cat = window.CATALOGO;
  const borrador = new URLSearchParams(location.search).has('borrador');
  if (borrador) {
    try { cat = JSON.parse(localStorage.getItem(MA.CLAVE_BORRADOR)) || cat; } catch (e) { /* se queda el publicado */ }
    document.body.insertAdjacentHTML('afterbegin', '<p class="cinta-borrador">Vista previa del borrador. Los clientes todavía no ven estos cambios. <a href="panel.html">Volver al panel</a></p>');
    $$('a[href^="index.html"], a[href^="productos.html"]').forEach(a => { const [r, h] = a.getAttribute('href').split('#'); a.href = r + '?borrador' + (h ? '#' + h : ''); });
  }
  const { negocio } = cat, tasa = Number(negocio.tasas.USD) || 1;
  const visibles = cat.productos.filter(p => p.estado !== 'oculto');
  const porId = new Map(visibles.map(p => [p.id, p]));

  /* ── Precio de estante ── */
  function etiqueta(p) {
    if (!conPrecio(p)) return `<div class="tag tag-consulta"><span class="tag-precio">Precio a consultar</span></div>`;
    const u = p.modo === 'unidad', n = p.porBulto || 1;
    const segunda = u ? `${esc(p.bulto)} de ${n}: <b>${cup(porBulto(p))}</b>`
      : n > 1 ? `${n} ${esc(plural(p.unidad, n))}, sale a ${cup(precio(p) / n)}`
      : p.min > 1 ? `mínimo ${p.min} ${esc(plural(p.bulto, p.min))}` : '';
    const dto = descuento(p);
    return `<div class="tag"><p class="tag-precio">${dto ? `<s>${MA.miles(p.antes)}</s> ` : ''}<b>${MA.miles(precio(p))}</b> <span>CUP / ${esc(u ? p.unidad : p.bulto)}</span></p>
      <p class="tag-info">${segunda || '&nbsp;'}</p><p class="tag-usd">≈ ${usd(enUsd(p, tasa))} por ${esc(p.bulto)}</p></div>`;
  }
  const foto = (src, alt, extra = '') => `<img src="${esc(src)}" alt="${esc(alt)}" width="640" height="640" loading="lazy" decoding="async" ${extra}>`;
  const accion = p => p.estado === 'agotado' ? `<button class="btn-mas" type="button" disabled>Agotado</button>`
    : `<button class="btn-mas" type="button" data-sumar="${esc(p.id)}">${conPrecio(p) ? 'Añadir' : 'Preguntar'}<span class="oculto"> ${esc(p.nombre)}</span></button>`;
  function tarjeta(p) {
    const dto = descuento(p);
    return `<article class="prod${p.estado === 'agotado' ? ' agotado' : ''}" data-id="${esc(p.id)}">
      <button class="prod-foto" type="button" data-ver="${esc(p.id)}" aria-label="Ver ${esc(p.nombre)}">${foto(p.img?.[0] || '', '')}${p.img?.[1] ? foto(p.img[1], '', 'class="otra"') : ''}
        ${enOferta(p) ? `<span class="sello">${dto ? '−' + dto + ' %' : 'Oferta'}</span>` : ''}</button>
      <div class="prod-txt"><h3>${esc(p.nombre)}</h3><p>${esc(p.detalle)}</p></div>
      ${etiqueta(p)}
      ${accion(p)}</article>`;
  }

  const cats = cat.categorias.filter(c => visibles.some(p => p.cat === c.id));
  const ofertas = visibles.filter(p => enOferta(p) && p.estado === 'disponible');
  if ($('#ofertas')) {
    $('#ofertas').hidden = !ofertas.length;
    $('#ofertas-lista').innerHTML = ofertas.slice(0, 6).map(tarjeta).join('');
  }
  if (!ofertas.length) $$('a[href$="#ofertas"]').forEach(a => a.hidden = true);

  /* ── Destacados: uno de cada categoría, por turnos, sin repetir las ofertas ── */
  if ($('#dest-pista')) {
    const filas = cats.map(c => visibles.filter(p => p.cat === c.id && p.estado === 'disponible' && !ofertas.includes(p))), mezcla = [];
    for (let i = 0; mezcla.length < 10 && filas.some(f => f[i]); i++) filas.forEach(f => f[i] && mezcla.length < 10 && mezcla.push(f[i]));
    $('#dest-pista').innerHTML = mezcla.map(tarjeta).join('');
    $('#destacados').hidden = !mezcla.length;
    $('#dest-cats').innerHTML = cats.map(c => `<a href="productos.html?${borrador ? 'borrador&' : ''}cat=${encodeURIComponent(c.id)}">${esc(c.nombre)}</a>`).join('');
  }

  document.addEventListener('error', e => { if (e.target.matches?.('.prod-foto img, .ficha img')) e.target.classList.add('rota'); }, true);

  /* ── Datos del negocio ── */
  const tel = negocio.telefonos.map(t => ({ ver: t, wa: soloDigitos(t) }));
  const enlaceWa = (n, texto) => `https://wa.me/${n}${texto ? '?text=' + encodeURIComponent(texto) : ''}`;
  $$('[data-wa]').forEach(a => { a.href = enlaceWa(tel[0].wa, 'Hola, MERCADO ARGÜELLES. Quisiera hacer una consulta.'); a.target = '_blank'; a.rel = 'noopener'; });
  $('#sel-tel').innerHTML = tel.map(t => `<option value="${t.wa}">${esc(t.ver)}</option>`).join('');
  $('#sel-local').innerHTML = negocio.locales.map(l => `<option>${esc(l.nombre)}</option>`).join('');
  if ($('#tasas')) $('#tasas').innerHTML = `<div class="pizarra-t"><dt>Tasa del día</dt><dd>${esc(cat.actualizado.split('-').reverse().join('/'))}</dd></div>` + Object.entries(negocio.tasas).filter(([, v]) => v).map(([k, v]) => `<div><dt>${esc(MA.nombreTasa(k))}</dt><dd>${MA.miles(v)}</dd></div>`).join('');

  $('#pie-direccion').textContent = negocio.locales[0]?.direccion || '';
  const tasaDe = k => Number(negocio.tasas[k]) || 0, fecha = cat.actualizado.split('-').reverse().join('/');
  const otras = c => [['EUR', ' EUR'], ['Zelle', ' por Zelle']].filter(([k]) => tasaDe(k)).map(([k, s]) => (c / tasaDe(k)).toFixed(2).replace('.', ',') + s);

  const hora = h => { const e = Math.floor(h), m = Math.round((h - e) * 60); return `${e % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''} ${e < 12 ? 'a. m.' : 'p. m.'}`; };
  const H = negocio.horario;
  if ($('#locales-lista')) {
    const horas = `<dl class="horas"><div><dt>Lunes a sábado</dt><dd>${hora(H.semana[0])} a ${hora(H.semana[1])}</dd></div><div><dt>Domingo</dt><dd>${hora(H.domingo[0])} a ${hora(H.domingo[1])}</dd></div></dl>`;
    $('#locales-lista').innerHTML = negocio.locales.map(l => `<article class="local"><h3>${esc(l.nombre)}</h3><p>${esc(l.direccion)}</p>${horas}${MA.enlaceMapa(l.mapa) ? `<a class="btn btn-verde" href="${esc(l.mapa)}" target="_blank" rel="noopener">Abrir en Google Maps<span class="oculto">: ${esc(l.nombre)}</span></a>` : ''}</article>`).join('');
    $('#aviso-local').textContent = negocio.aviso || '';
    $('#telefonos').innerHTML = tel.map(t => `<li><strong>${esc(t.ver)}</strong><span><a class="btn btn-borde" href="tel:+${t.wa}">Llamar<span class="oculto"> al ${esc(t.ver)}</span></a><a class="btn btn-wa" href="${enlaceWa(t.wa, 'Hola, MERCADO ARGÜELLES. Quisiera hacer una consulta.')}" target="_blank" rel="noopener">WhatsApp<span class="oculto"> al ${esc(t.ver)}</span></a></span></li>`).join('');
  }
  function estado() {
    if (!$('#estado')) return;
    const f = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Havana', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    const h = Number(f.hour) + Number(f.minute) / 60, dom = f.weekday === 'Sun', [a, c] = dom ? H.domingo : H.semana, ab = h >= a && h < c;
    const prox = h < a ? a : (f.weekday === 'Sat' ? H.domingo[0] : H.semana[0]);
    $('#estado').textContent = ab ? `Abierto ahora, hasta las ${hora(c)}` : `Cerrado ahora. Abrimos ${h < a ? 'hoy' : 'mañana'} a las ${hora(prox)}`;
    $('#estado').classList.toggle('abierto', ab);
  }
  estado(); setInterval(estado, 60000);

  /* ── Vale (carrito) ── */
  const CLAVE = 'ma_vale'; let vale = {};
  try { vale = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { vale = {}; }
  for (const id of Object.keys(vale)) { const p = porId.get(id); if (!p || p.estado === 'agotado' || !(vale[id] > 0)) delete vale[id]; else vale[id] = Math.max(vale[id], p.min || 1); }
  const lineas = () => Object.entries(vale).map(([id, n]) => ({ p: porId.get(id), n }));
  const suma = () => lineas().reduce((t, { p, n }) => conPrecio(p) ? { c: t.c + porBulto(p) * n, u: t.u + enUsd(p, tasa) * n, q: t.q } : { ...t, q: t.q + 1 }, { c: 0, u: 0, q: 0 });
  const queEs = (p, n) => `${n} ${plural(p.bulto, n)}${(p.porBulto || 1) > 1 ? ` de ${p.porBulto}` : ''}`;
  function guardar() { if (!borrador) try { localStorage.setItem(CLAVE, JSON.stringify(vale)); } catch (e) { /* sin almacenamiento */ } pintar(); }
  function pintar() {
    const l = lineas(), t = suma();
    $$('[data-cuenta]').forEach(e => e.textContent = l.length);
    $$('[data-total]').forEach(e => e.textContent = t.c ? cup(t.c) : 'A consultar');
    $('.vale-flotante').hidden = !l.length;
    $('#vale-datos').hidden = !l.length;
    $('#vale-lineas').innerHTML = l.length ? `<ul class="lineas">${l.map(({ p, n }) => `<li>
      <div><strong>${esc(p.nombre)}</strong><span>${esc(queEs(p, n))}${p.min > 1 ? `, mínimo ${p.min}` : ''}</span></div>
      <div class="cant"><button type="button" data-menos="${esc(p.id)}" aria-label="Quitar uno de ${esc(p.nombre)}">−</button><output>${n}</output><button type="button" data-mas="${esc(p.id)}" aria-label="Sumar uno de ${esc(p.nombre)}">+</button></div>
      <b>${conPrecio(p) ? cup(porBulto(p) * n) : 'A consultar'}</b></li>`).join('')}</ul>`
      : '<p class="vale-vacio">Todavía no has añadido nada. Cierra el vale, mira los productos y toca «Añadir».</p>';
    const dom = $('#form-vale').entrega.value === 'domicilio';
    $('#totales').innerHTML = `<div><dt>Productos</dt><dd>${cup(t.c)}</dd></div>${t.q ? `<div><dt>Por consultar</dt><dd>${t.q} ${plural('producto', t.q)}</dd></div>` : ''}
      <div><dt>Mensajería</dt><dd>${dom ? 'Según el lugar' : 'No aplica'}</dd></div>
      <div class="gran"><dt>Total${dom ? ' sin mensajería' : ''}</dt><dd>${cup(t.c)}<small>${t.c ? [`≈ ${usd(t.u)}`, ...otras(t.c).map(x => `≈ ${x}`)].join('<br>') : ''}</small></dd></div>
      ${t.c ? `<div><dt class="oculto">Tasa</dt><dd class="nota">Precio aproximado, con la tasa del ${esc(fecha)}. Te confirmamos el final por WhatsApp.</dd></div>` : ''}`;
  }
  const decir = t => { $('#aviso-vivo').textContent = ''; requestAnimationFrame(() => $('#aviso-vivo').textContent = t); };
  const abrir = d => { if (!d.open) { d.showModal(); document.documentElement.classList.add('quieto'); window.dispatchEvent(new Event('ma:pausa')); } };
  $$('dialog').forEach(d => {
    d.addEventListener('close', () => { if (!$('dialog[open]')) { document.documentElement.classList.remove('quieto'); window.dispatchEvent(new Event('ma:sigue')); } });
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
  });
  function sumar(id) {
    const p = porId.get(id), nuevo = !vale[id];
    vale[id] = nuevo ? (p.min || 1) : vale[id] + 1; guardar();
    decir(`${p.nombre}: ${queEs(p, vale[id])} en tu vale`);
    $$(`[data-sumar="${CSS.escape(id)}"]`).forEach(b => { b.classList.add('hecho'); b.firstChild.textContent = `En el vale: ${vale[id]}`; clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove('hecho'); b.firstChild.textContent = conPrecio(p) ? 'Añadir' : 'Preguntar'; }, 1800); });
  }
  function ficha(id) {
    const p = porId.get(id);
    $('#ficha-in').innerHTML = `<button type="button" class="cerrar" data-cerrar aria-label="Cerrar">×</button>
      <div class="ficha-fotos">${(p.img || []).map((s, i) => foto(s, i ? `${p.nombre}, otra vista` : p.nombre)).join('')}</div>
      <div class="ficha-txt"><h2 id="t-ficha">${esc(p.nombre)}</h2><p>${esc(p.detalle)}</p>${etiqueta(p)}
      ${p.min > 1 ? `<p class="nota">Compra mínima: ${p.min} ${esc(plural(p.bulto, p.min))}.</p>` : ''}${p.ref ? '<p class="nota">Foto de referencia. La marca y la presentación pueden variar.</p>' : ''}
      ${p.adultos ? '<p class="nota">Solo para mayores de 18 años.</p>' : ''}${accion(p)}</div>`;
    abrir($('#ficha'));
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.sumar) sumar(d.sumar);
    else if (d.ver) ficha(d.ver);
    else if (d.mas) { vale[d.mas]++; guardar(); $(`[data-mas="${CSS.escape(d.mas)}"]`)?.focus(); }
    else if (d.menos) { const p = porId.get(d.menos); if (vale[d.menos] > (p.min || 1)) vale[d.menos]--; else delete vale[d.menos]; guardar(); ($(`[data-menos="${CSS.escape(d.menos)}"]`) || $('#t-vale')).focus(); }
    else if ('abrirVale' in d) { pintar(); abrir($('#vale')); }
    else if ('cerrar' in d) b.closest('dialog').close();
  });

  const F = $('#form-vale');
  F.addEventListener('change', e => {
    if (e.target.name !== 'entrega') return;
    const dom = F.entrega.value === 'domicilio';
    $('#campos-domicilio').hidden = !dom; $('#campos-recoger').hidden = dom; pintar();
  });
  F.addEventListener('submit', e => {
    e.preventDefault();
    const dom = F.entrega.value === 'domicilio', v = k => F[k].value.trim(), err = $('#vale-error');
    err.textContent = '';
    if (dom && !v('direccion')) { err.textContent = 'Escribe la dirección para poder calcular la mensajería.'; F.direccion.focus(); return; }
    if (!v('nombre')) { err.textContent = 'Escribe tu nombre para saber de quién es el pedido.'; F.nombre.focus(); return; }
    const t = suma();
    const bloques = [
      ['*Pedido para MERCADO ARGÜELLES*', `Nombre: ${v('nombre')}`],
      lineas().map(({ p, n }) => `• ${queEs(p, n)}: ${p.nombre} | ${conPrecio(p) ? cup(porBulto(p) * n) : 'precio a consultar'}`),
      [`*Total de productos: ${cup(t.c)}*`, t.c && `Equivale a ≈ ${[usd(t.u), ...otras(t.c)].join(' | ')}`, t.c && `Tasa del ${fecha}: ${Object.entries(negocio.tasas).filter(([, v]) => v).map(([k, v]) => `${MA.nombreTasa(k)} ${v}`).join(', ')}`, t.q && `Productos por consultar: ${t.q}`],
      dom ? [`Entrega a domicilio: ${v('direccion')}`, v('referencia') && `Referencia: ${v('referencia')}`, 'Por favor, díganme el costo de la mensajería.'] : [`Recojo en: ${v('local')}`],
      [v('nota') && `Nota: ${v('nota')}`]
    ];
    const texto = bloques.map(b => b.filter(Boolean).join('\n')).filter(Boolean).join('\n\n').replace(/\u00a0/g, ' ');
    const url = enlaceWa(v('telefono'), texto);
    window.open(url, '_blank', 'noopener');
  });
  pintar();
  Object.assign(MA, { cats, visibles, porId, tarjeta, sumar, ficha });

  /* La foto se levanta del estante y sigue al ratón. Solo con ratón y con movimiento permitido. */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let en = null;
    const suelta = () => { if (en) { en.style.transform = ''; en = null; } };
    document.addEventListener('pointermove', e => {
      const f = e.target.closest?.('.prod')?.querySelector('.prod-foto') || null;
      if (f !== en) suelta();
      if (!f || f.closest('.agotado')) return;
      en = f; const r = f.parentElement.getBoundingClientRect(), x = lim((e.clientX - r.left) / r.width - .5), y = lim((e.clientY - r.top) / f.offsetHeight - .5);
      f.style.transform = `perspective(800px) translateY(-8px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg)`;
    }, { passive: true });
    const lim = v => Math.max(-.5, Math.min(.5, v));
    document.documentElement.addEventListener('pointerleave', suelta);
  }

  /* La cabecera se aparta al bajar y vuelve al subir */
  let ult = scrollY;
  addEventListener('scroll', () => { const y = scrollY, d = y - ult; if (Math.abs(d) < 6) return; ult = y; document.body.classList.toggle('sube', d > 0 && y > 240); }, { passive: true });
  $('#site-header').addEventListener('focusin', () => document.body.classList.remove('sube'));
})();
