/* Funciones compartidas por la tienda y el panel. */
window.MA = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const miles = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  const cup = n => miles(n) + '\u00a0CUP';
  const usd = n => n.toFixed(2).replace('.', ',') + '\u00a0USD';
  const soloDigitos = t => String(t).replace(/\D/g, '');
  const plural = (p, n) => {
    if (n === 1) return p;
    if (/[aeiouáéíóú]$/.test(p)) return p + 's';
    if (/ón$/.test(p)) return p.slice(0, -2) + 'ones';
    return p + 'es';
  };
  const hoyCuba = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Havana' }).format(new Date());
  const enOferta = p => !!p.oferta && (!p.hasta || p.hasta >= hoyCuba());
  const conPrecio = p => p.estado !== 'consultar' && Number(p.precio) > 0;
  /* Una oferta vencida vuelve sola a su precio anterior. */
  const precio = p => (p.oferta && !enOferta(p) && Number(p.antes) > 0) ? Number(p.antes) : Number(p.precio);
  const porBulto = p => p.modo === 'unidad' ? precio(p) * (p.porBulto || 1) : precio(p);
  const enUsd = (p, tasa) => p.usd && precio(p) === Number(p.precio) ? p.usd * (p.modo === 'unidad' ? (p.porBulto || 1) : 1) : porBulto(p) / tasa;
  const descuento = p => enOferta(p) && Number(p.antes) > Number(p.precio) ? Math.round((1 - p.precio / p.antes) * 100) : 0;
  const nombreTasa = k => k === 'Zelle' ? k : k + '/CUP';
  const enlaceMapa = u => /^https:\/\/\S+$/.test(u || '') ? u : '';
  return { nombreTasa, enlaceMapa, esc, miles, cup, usd, soloDigitos, plural, hoyCuba, enOferta, conPrecio, precio, porBulto, enUsd, descuento, CLAVE_BORRADOR: 'ma_borrador' };
})();
