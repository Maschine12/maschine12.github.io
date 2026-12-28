/* Panel lateral: detalle de un proyecto o de un caso */
import { recolor, iconos } from './marca.js';
import { recorrido, detener } from './arquitecturas/index.js';
import { crearMini } from './diagramas/mini.js';
import { h, quieto } from './simulaciones/util.js';

const lucide = n => h('i', { 'data-lucide': n });

export function iniciarPanel() {
  const dw = document.getElementById('drawer'), scrim = document.querySelector('.scrim');
  if (!dw) return;
  const cuerpo = dw.querySelector('.dw-body'), tarjetas = [...document.querySelectorAll('.pcard, .ccard')];
  let origen = null;

  function cabecera(card) {
    const tema = [...card.classList].find(c => c.startsWith('t-')), cab = h('header.dw-cab.' + tema);
    const hermanas = tarjetas.filter(t => t.parentNode === card.parentNode), i = hermanas.indexOf(card);
    const ir = (paso, nombre, icono) => h('button', { type: 'button', 'aria-label': nombre, onclick: () => abrir(hermanas[(i + paso + hermanas.length) % hermanas.length]) }, lucide(icono));
    cab.append(h('div.dw-nav', {}, ir(-1, 'Anterior', 'arrow-left'), ir(1, 'Siguiente', 'arrow-right'), h('span', {}, `${i + 1} de ${hermanas.length}`)));
    const cifra = card.querySelector('.metric');
    if (cifra) {
      const n = +cifra.firstElementChild.dataset.count;
      cab.append(h('p.dw-cifra', {}, h('strong', {}, (n < 0 ? '−' : '') + Math.abs(n) + cifra.lastChild.textContent.replace(/^\d+$/, '')), h('span', {}, card.querySelector('.unit').textContent)));
    } else cab.append(h('p.dw-eti', {}, card.querySelector('.badge').textContent));
    const resumen = card.querySelector('.pbody>p') || card.querySelector(':scope>p');
    cab.append(h('h3', { id: 'dw-title' }, card.querySelector('h3').textContent), h('p.dw-res', {}, resumen.textContent));
    const vis = card.querySelector('.cover, .grafico').cloneNode(true);
    cab.append(h('div.dw-vis', { 'aria-hidden': 'true' }, vis));
    return cab;
  }

  function abrir(card) {
    if (!dw.classList.contains('open')) origen = document.activeElement;
    detener();
    const datos = h('div.dw-datos'); datos.innerHTML = card.querySelector('.more').innerHTML;
    const acciones = h('div.dw-acc'), accesos = datos.querySelector('.accesos'), sitio = card.querySelector('.visit');
    if (accesos) { acciones.append(...accesos.children); accesos.remove(); }
    if (sitio) acciones.append(h('a.probar.sec', { href: sitio.href, target: '_blank', rel: 'noopener' }, 'Ver sitio', lucide('arrow-up-right')));
    const rec = recorrido(card.id), tec = datos.querySelector('.tech');
    if (rec) { if (tec) tec.before(rec); else datos.append(rec); }
    if (tec) tec.before(h('h4.dw-sub', {}, 'Tecnologías'));
    cuerpo.replaceChildren(cabecera(card), datos, ...(acciones.children.length ? [acciones] : []));
    datos.querySelectorAll('[data-mini]').forEach(crearMini);
    iconos(); recolor();
    if (quieto) cuerpo.querySelectorAll('svg').forEach(s => s.pauseAnimations?.());
    scrim.hidden = false; dw.scrollTop = 0; dw.classList.remove('in');
    dw.classList.add('open'); dw.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
    requestAnimationFrame(() => requestAnimationFrame(() => dw.classList.add('in')));
    dw.querySelector('.dw-close').focus();
    history.replaceState(null, '', '#' + card.id);
  }
  function cerrar() {
    detener(); dw.classList.remove('open', 'in'); dw.setAttribute('aria-hidden', 'true'); scrim.hidden = true;
    document.body.classList.remove('lock'); origen?.focus();
    history.replaceState(null, '', location.pathname);
  }
  const abierto = () => dw.classList.contains('open');
  const segunHash = () => { const c = document.getElementById(location.hash.slice(1)); if (c?.matches('.pcard, .ccard')) abrir(c); };

  tarjetas.forEach(c => {
    c.querySelector('.more-btn').addEventListener('click', () => abrir(c));
    c.addEventListener('click', e => { if (!e.target.closest('a, button') && !String(getSelection())) abrir(c); });
  });
  dw.querySelector('.dw-close').addEventListener('click', cerrar);
  scrim.addEventListener('click', cerrar);
  document.addEventListener('cerrar-panel', () => { if (abierto()) cerrar(); });
  document.addEventListener('keydown', e => {
    if (!abierto()) return;
    if (e.key === 'Escape') return cerrar();
    if (e.key !== 'Tab') return; // el foco se queda dentro del panel
    const f = [...dw.querySelectorAll('button, a[href], [tabindex="0"]')].filter(x => x.getClientRects().length && !x.closest('[inert]'));
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  });
  addEventListener('hashchange', segunHash);
  segunHash();
}
