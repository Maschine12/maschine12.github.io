import { TECNICO } from './codigo.js';
import { bloque } from '../codigo.js';
import { logo, iconos } from '../marca.js';
import { h } from './util.js';

/* Cada simulación es un archivo aparte y se descarga solo cuando se abre. */
const INFO = {
  cluster: ['El clúster desde la terminal', 'Apaga servidores y lee lo que vería quien administra Kubernetes. Aquí va acelerado: en un corte real toma unos minutos.', 'p-cluster'],
  migracion: ['Muda un sistema con un corte de minutos', 'Así pasaron 9 entidades al clúster, copiando en vivo y pausando solo al final: de 2 a 8 minutos.', 'c-migracion'],
  fuga: ['Llena la memoria y arréglala', 'El error que llevó un servidor Go a 2,3 GB. La curva es una simulación; en producción el promedio bajó de 236 a 44 MB.', 'c-leak'],
  marcaciones: ['Corta el internet de una sede', 'El reloj guarda las marcaciones y el servidor las recupera sin duplicarlas.', 'c-marc'],
  resolucion: ['Intenta numerar sin firmas', 'Las reglas legales viven en el servidor, no en los botones.', 'c-res'],
};

export function iniciar() {
  const sec = document.getElementById('simulaciones');
  if (!sec) return;
  const tabs = [...sec.querySelectorAll('[data-sim]')], lienzo = sec.querySelector('.sim-lienzo');
  const tit = sec.querySelector('.sim-t'), txt = sec.querySelector('.sim-d'), caso = sec.querySelector('.sim-caso'), logos = sec.querySelector('.sim-logos');
  const hechas = {}; let actual = null, enPantalla = false;

  async function abrir(id, foco) {
    if (!INFO[id]) return;
    actual = id;
    tabs.forEach(t => { const on = t.dataset.sim === id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on) { lienzo.setAttribute('aria-labelledby', t.id); if (foco) t.focus(); } });
    [tit.textContent, txt.textContent] = INFO[id]; caso.href = '#' + INFO[id][2];
    sec.querySelector('.simbox').dataset.tono = id;
    const tec = TECNICO[id];
    logos.replaceChildren(...tec.logos.map(([s, n]) => h('span.lg', { 'data-tip': n }, logo(s, n))));
    if (!hechas[id]) {
      const caja = hechas[id] = document.createElement('div');
      caja.className = 'sim sim-' + id; lienzo.append(caja);
      try { (await import(`./${id}.js`)).default(caja, () => enPantalla && actual === id && !document.hidden);
        caja.append(h('details.tec', {}, h('summary', {}, 'Ver el detalle técnico'), h('p', {}, tec.idea), bloque(...tec.codigo), h('small', {}, 'Ejemplo simplificado; no es el código de producción.')));
        iconos(); }
      catch (e) { caja.remove(); delete hechas[id]; if (actual === id) txt.textContent = 'No se pudo cargar esta simulación. Revisa tu conexión y vuelve a elegirla.'; return; }
    }
    Object.entries(hechas).forEach(([k, c]) => { c.hidden = k !== actual; });
  }

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => abrir(t.dataset.sim));
    t.addEventListener('keydown', e => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (d) { e.preventDefault(); abrir(tabs[(i + d + tabs.length) % tabs.length].dataset.sim, true); }
    });
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-probar]');
    if (!b) return;
    document.dispatchEvent(new Event('cerrar-panel'));
    abrir(b.dataset.probar); sec.scrollIntoView();
  });
  new IntersectionObserver(([e]) => { enPantalla = e.isIntersecting; if (enPantalla && !actual) abrir('fuga'); }, { rootMargin: '200px' }).observe(sec);
}
