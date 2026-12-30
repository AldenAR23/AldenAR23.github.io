/* Portada: arco giratorio de los más vendidos, carrusel de destacados y pasos de compra.
   Sin librerías. El movimiento usa transform, opacity y clip-path. */
(() => {
  const { esc, cup, miles, conPrecio, precio, porBulto, porId, sumar, ficha } = MA;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');
  const lim = (v, a, b) => Math.min(b, Math.max(a, v)), mez = (a, b, t) => a + (b - a) * t, mod = (n, m) => ((n % m) + m) % m;
  const estilo = getComputedStyle(document.documentElement);
  const SALIDA = estilo.getPropertyValue('--sale').trim() || 'ease-out';

  /* ── Banner: arco de productos ── */
  const TODOS = [
    { id: 'cerveza-cristal-lata', nombre: 'Cerveza Cristal', fondo: '#ffd53d', tinta: '#14250f' },
    { id: 'agua-1500ml', nombre: 'Agua mineral', fondo: '#2c7a1e', tinta: '#ffffff' },
    { id: 'huevos', nombre: 'Huevos', fondo: '#b8291b', tinta: '#ffffff' },
    { id: 'aceite-abrilsem', nombre: 'Aceite', fondo: '#1c5512', tinta: '#ffffff' },
    { id: 'ketchup-kurtz', nombre: 'Kétchup', fondo: '#f0d999', tinta: '#14250f' }
  ];
  const hero = $('#hero'), arco = $('#arco');
  const P = TODOS.filter(x => { const vivo = porId.has(x.id); if (!vivo) arco.querySelector(`[data-pieza="${x.id}"]`)?.remove(); return vivo; });
  if (P.length) banner(); else hero.classList.add('sin-arco');

  function banner() {
    const N = P.length, piezas = P.map(x => arco.querySelector(`[data-pieza="${x.id}"]`));
    /* Casillas del arco en unidades de diseño, medidas desde el centro */
    const CASILLAS = [{ x: 0, y: 0, e: 1, z: 0, r: 0 }, { x: 330, y: 34, e: .7, z: 5, r: 18 }, { x: 590, y: 86, e: .56, z: 10, r: 30 }, { x: 800, y: 150, e: .46, z: 14, r: 38 }];
    let pos = 0, meta = 0, giro = null, cuadro = 0, u = 1, sx = 1;
    const tope = Math.max(0, N / 2);

    function colocar() {
      piezas.forEach((el, i) => {
        let k = mod(i - pos + N / 2, N) - N / 2;
        const a = Math.abs(k), s = Math.sign(k), n = Math.min(Math.floor(a), 2), t = Math.min(a, 3) - n;
        const A = CASILLAS[n], B = CASILLAS[n + 1], v = c => mez(A[c], B[c], t);
        el.style.transform = `translate3d(${s * v('x') * u * sx}px,${v('y') * u}px,0) perspective(900px) rotate(${s * v('z')}deg) rotateY(${-s * v('r')}deg) scale(${v('e')})`;
        el.style.opacity = N > 2 ? lim((tope - a) / .4, 0, 1) : 1;
        el.style.zIndex = 10 - Math.round(a * 2);
      });
    }
    function paso(ahora) {
      cuadro = 0;
      if (giro) {
        const t = lim((ahora - giro.t0) / giro.ms, 0, 1), e = 1 - Math.pow(1 - t, 4);
        pos = mez(giro.de, giro.a, e);
        if (t >= 1) { pos = meta = mod(giro.a, N); giro = null; }
      }
      colocar();
      if (giro) pedir();
    }
    const pedir = () => { if (!cuadro) cuadro = requestAnimationFrame(paso); };

    /* El color del producto crece en círculo desde detrás del arco */
    const manto = $('#manto'); let pinta = null;
    function colorear(x, ya) {
      if (pinta) { pinta.onfinish = null; pinta.cancel(); pinta = null; hero.style.backgroundColor = manto.style.backgroundColor; }
      hero.style.setProperty('--tinta', x.tinta); hero.dataset.claro = x.tinta === '#ffffff' ? 'no' : 'si';
      const fin = () => { hero.style.backgroundColor = x.fondo; manto.style.visibility = 'hidden'; pinta = null; };
      if (ya || calmo.matches) return fin();
      const cy = arco.offsetTop + arco.offsetHeight / 2, cx = hero.clientWidth / 2, R = Math.hypot(cx, Math.max(cy, hero.clientHeight - cy));
      manto.style.backgroundColor = x.fondo; manto.style.visibility = 'visible';
      pinta = manto.animate([{ clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(${R}px at ${cx}px ${cy}px)` }], { duration: 620, easing: SALIDA });
      pinta.onfinish = fin;
    }
    /* El nombre cambia letra a letra */
    const titulo = $('#h-titulo'), lector = $('#h-lector');
    function rotular(txt, dir, ya) {
      const viejas = [...titulo.children]; viejas.slice(0, -1).forEach(e => e.remove());
      const vieja = viejas.at(-1), nueva = document.createElement('span'); nueva.className = 'renglon';
      nueva.innerHTML = txt.split(' ').map(w => `<span class="palabra">${[...w].map(c => `<span>${esc(c)}</span>`).join('')}</span>`).join(' ');
      titulo.append(nueva);
      if (ya || calmo.matches || !vieja) { vieja?.remove(); return; }
      vieja.classList.add('fuera');
      const l = n => [...n.querySelectorAll('.palabra>span')];
      l(vieja).forEach(c => c.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${-70 * dir}%)`, opacity: 0 }], { duration: 200, easing: SALIDA, fill: 'forwards' }));
      setTimeout(() => vieja.remove(), 210);
      l(nueva).forEach((c, i) => c.animate([{ transform: `translateY(${100 * dir}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, delay: 60 + 90 * Math.sqrt(i), easing: SALIDA, fill: 'backwards' }));
    }
    const cuenta = $('#h-cuenta'), puntos = $('#h-puntos'), precioEl = $('#h-precio'), sumarBtn = $('#h-sumar');
    puntos.innerHTML = P.map((x, i) => `<button type="button" data-ir-a="${i}" aria-label="${esc(x.nombre)}"><span></span></button>`).join('');
    let activo = -1;
    function activar(i, dir, ya) {
      if (i === activo) return; activo = i;
      const x = P[i], p = porId.get(x.id), hay = p.estado !== 'agotado';
      colorear(x, ya); rotular(x.nombre, dir, ya);
      cuenta.textContent = String(i + 1).padStart(2, '0');
      precioEl.innerHTML = !hay ? '<b>Agotado por ahora</b>' : !conPrecio(p) ? '<b>Precio a consultar</b>'
        : `<b>${miles(precio(p))} CUP</b> por ${esc(p.modo === 'unidad' ? p.unidad : p.bulto)}${p.modo === 'unidad' ? `<span>${esc(p.bulto)} de ${p.porBulto}: ${cup(porBulto(p))}</span>` : (p.porBulto > 1 ? `<span>trae ${p.porBulto} unidades</span>` : p.min > 1 ? `<span>mínimo ${p.min}</span>` : '')}`;
      if (precioEl.scrollWidth > precioEl.clientWidth) precioEl.querySelector('span')?.remove();
      if (!ya && !calmo.matches) [cuenta, precioEl].forEach(e => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease' }));
      sumarBtn.disabled = !hay; sumarBtn.textContent = hay ? 'Añadir al vale' : 'Agotado';
      piezas.forEach((el, n) => { el.setAttribute('aria-label', n === i ? `Ver ${p.nombre}` : `Mostrar ${P[n].nombre}`); el.classList.toggle('centro', n === i); });
      [...puntos.children].forEach((b, n) => n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    }
    function ir(a, ms) {
      const dir = a >= pos ? 1 : -1; meta = a;
      activar(mod(Math.round(a), N), dir);
      if (calmo.matches) { pos = meta = mod(a, N); giro = null; colocar(); return; }
      giro = { de: pos, a, t0: performance.now(), ms: ms || 700 + Math.max(0, Math.abs(a - pos) - 1) * 140 }; pedir();
    }
    const cerca = i => { let d = mod(i - mod(meta, N), N); if (d > N / 2) d -= N; return meta + d; };
    const mover = (a, ms) => { tocado(); ir(a, ms); lector.textContent = P[mod(Math.round(a), N)].nombre; };

    /* Cambio automático: se detiene al tocar, al salir de pantalla y con el botón de pausa */
    let auto = !calmo.matches && N > 1, reloj = 0, aVista = true, encima = false;
    const boton = $('#h-auto');
    let espera = 500; /* el primer cambio llega enseguida (o al acabar el giro de entrada); los demás, cada 2,8 s */
    const seguir = () => { clearTimeout(reloj); if (auto && aVista && !encima && !document.hidden && !$('dialog[open]')) reloj = setTimeout(() => { espera = 2800; ir(Math.round(meta) + 1); seguir(); }, espera); };
    const rotuloAuto = () => { hero.classList.toggle('quieto', !auto); boton.classList.toggle('parado', !auto); boton.setAttribute('aria-label', auto ? 'Pausar el cambio automático' : 'Activar el cambio automático'); };
    function tocado() { clearTimeout(reloj); espera = 2800; if (auto) reloj = setTimeout(seguir, 1500); }
    boton.addEventListener('click', () => { auto = !auto; rotuloAuto(); seguir(); });
    rotuloAuto(); $('.h-mando').hidden = N < 2;
    new IntersectionObserver(([e]) => { aVista = e.isIntersecting; hero.classList.toggle('dormido', !aVista); seguir(); }, { threshold: .35 }).observe(hero);
    document.addEventListener('visibilitychange', seguir);
    /* Mientras se baja por la página el banner no cambia, para no quitarle fluidez al desplazamiento */
    addEventListener('scroll', () => { if (aVista) tocado(); }, { passive: true });
    ['ma:pausa', 'ma:sigue'].forEach(v => addEventListener(v, seguir));
    const panel = $('.h-info');
    panel.addEventListener('focusin', () => { encima = true; seguir(); }); panel.addEventListener('focusout', () => { encima = false; seguir(); });
    arco.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) { encima = true; seguir(); } }); arco.addEventListener('focusout', () => { encima = false; seguir(); });

    /* Arrastre: el arco sigue el dedo y termina en el producto más cercano */
    let dedo = null, movido = false;
    arco.addEventListener('pointerdown', e => { if (e.button || dedo) return; movido = false; dedo = { id: e.pointerId, x0: e.clientX, p0: pos, x: e.clientX, t: performance.now(), v: 0 }; clearTimeout(reloj); });
    addEventListener('pointermove', e => {
      if (!dedo || e.pointerId !== dedo.id) return;
      if (!movido && Math.abs(e.clientX - dedo.x0) > 7) { movido = true; giro = null; dedo.p0 = pos; dedo.x0 = e.clientX; try { arco.setPointerCapture(e.pointerId); } catch (_) { /* puntero ya suelto */ } arco.classList.add('agarrado'); }
      if (!movido) return;
      const ancho = 330 * u * sx, t = performance.now();
      pos = dedo.p0 - (e.clientX - dedo.x0) / ancho;
      dedo.v = mez(dedo.v, -(e.clientX - dedo.x) / ancho / Math.max(1, t - dedo.t), .4); dedo.x = e.clientX; dedo.t = t; pedir();
    });
    const soltar = e => {
      if (!dedo || e.pointerId !== dedo.id) return; const d = dedo; dedo = null; arco.classList.remove('agarrado');
      if (!movido) { tocado(); return; }
      if (performance.now() - d.t > 80) d.v = 0;
      mover(Math.round(pos + lim(d.v * 220, -1.4, 1.4)), 520);
    };
    addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
    piezas.forEach((el, i) => el.addEventListener('click', e => { if (movido && e.detail) { movido = false; return; } if (i === activo) ficha(P[i].id); else mover(cerca(i)); }));
    puntos.addEventListener('click', e => { const b = e.target.closest('button'); if (b) mover(cerca(Number(b.dataset.irA))); });
    $('#h-sig').addEventListener('click', () => mover(Math.round(meta) + 1)); $('#h-ant').addEventListener('click', () => mover(Math.round(meta) - 1));

    /* Al añadir, el producto vuela hasta el vale */
    sumarBtn.addEventListener('click', () => {
      sumar(P[activo].id); tocado();
      if (calmo.matches) return;
      const o = piezas[activo].querySelector('img'), r = o.getBoundingClientRect();
      const d = [...$$('#site-header .btn-vale'), ...$$('.vale-flotante')].map(b => [b, b.getBoundingClientRect()]).find(([, q]) => q.width && q.bottom > 0 && q.top < innerHeight);
      if (!d || !r.height) return;
      const c = o.cloneNode(); c.className = 'vuelo'; c.alt = ''; c.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; document.body.append(c);
      const dx = d[1].left + d[1].width / 2 - r.left - r.width / 2, dy = d[1].top + d[1].height / 2 - r.top - r.height / 2;
      c.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * .55}px,${dy * .55 - 50}px) scale(.45) rotate(-8deg)`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.1) rotate(-16deg)`, opacity: .2 }], { duration: 560, easing: estilo.getPropertyValue('--mueve').trim() || 'ease-in-out' }).onfinish = () => c.remove();
    });

    function medir() {
      const w = arco.clientWidth, h = arco.clientHeight; if (!w) return;
      u = Math.min(w / 1300, h / 430); sx = w < 760 ? lim(w / (760 * u), .62, 1) : 1; if (w < 760) u = h / 430;
      colocar();
    }
    new ResizeObserver(medir).observe(arco); medir();
    activar(0, 1, true); hero.classList.add('listo');

    /* Entrada: el arco gira hasta el primer producto si la foto ya está. Con red lenta no se espera. */
    const primera = piezas[0].querySelector('img');
    if (!calmo.matches && primera.complete && primera.naturalWidth && scrollY < 80) { espera = 1500; pos = -1.5; colocar(); giro = { de: -1.5, a: 0, t0: performance.now() + 60, ms: 1300 }; pedir(); }
    seguir();
  }

  /* ── Carrusel de destacados ── */
  const pista = $('#dest-pista');
  if (pista) {
    const ant = $('#dest-ant'), sig = $('#dest-sig');
    const ajustar = () => { ant.disabled = pista.scrollLeft < 8; sig.disabled = pista.scrollLeft > pista.scrollWidth - pista.clientWidth - 8; };
    const correr = d => pista.scrollBy({ left: d * Math.max(pista.firstElementChild?.offsetWidth || 260, pista.clientWidth * .75), behavior: calmo.matches ? 'auto' : 'smooth' });
    ant.addEventListener('click', () => correr(-1)); sig.addEventListener('click', () => correr(1));
    pista.addEventListener('scroll', ajustar, { passive: true }); new ResizeObserver(ajustar).observe(pista);
  }

  /* ── Cómo comprar: el vale gira media vuelta en cada paso ── */
  const como = $('#comprar');
  if (como && !calmo.matches && CSS.supports('position', 'sticky')) {
    como.classList.add('fijo');
    const pasos = $$('#comprar .paso'), papel = $('#papel'), caras = $$('#papel .cara'), escenas = $$('#escenas>*').map(e => e.innerHTML), nums = $$('#c-num, .c-num-lado'), guia = $$('#c-guia button');
    let act = -1, pend = 0;
    const poner = i => {
      if (i === act) return; const primero = act < 0; act = i;
      caras[i % 2].innerHTML = escenas[i];
      papel.style.transform = `rotateY(${i * 180}deg)`;
      pasos.forEach((p, n) => p.classList.toggle('va', n === i));
      guia.forEach((b, n) => n === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
      nums.forEach(n => { n.textContent = i + 1; if (!primero) n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease' }); });
    };
    const leer = () => { pend = 0; const r = como.getBoundingClientRect(), t = r.height - innerHeight; if (r.top > innerHeight || r.bottom < 0) return; poner(lim(Math.floor(-r.top / t * 4), 0, 3)); };
    addEventListener('scroll', () => { if (!pend) pend = requestAnimationFrame(leer); }, { passive: true });
    guia.forEach((b, i) => b.addEventListener('click', () => { const t = como.offsetHeight - innerHeight; scrollTo({ top: como.offsetTop + t * (i + .5) / 4, behavior: 'smooth' }); }));
    poner(0); leer();
  }

  /* ── Los títulos suben al entrar en pantalla ── */
  if (!calmo.matches && 'IntersectionObserver' in window) {
    const ver = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); ver.unobserve(e.target); } }), { threshold: .3 });
    $$('.sube-t').forEach(t => { if (t.getBoundingClientRect().top > innerHeight) { t.classList.add('espera'); ver.observe(t); } });
  }
})();
