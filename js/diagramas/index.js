/* Para agregar un diagrama: crea su archivo de datos y súmalo a esta lista */
import cluster from './cluster.js';
import asistencia from './asistencia.js';
import acceso from './acceso.js';
import { crearDiagrama } from './motor.js';
import { h } from '../simulaciones/util.js';
import { iconos } from '../marca.js';

const DIAGRAMAS = { cluster, asistencia, acceso };

export function iniciar() {
  const raiz = document.getElementById('diagramas');
  if (!raiz) return;
  const hechos = {};
  const tabs = Object.entries(DIAGRAMAS).map(([id, d]) => h('button', { type: 'button', role: 'tab', id: 'dt-' + id, 'aria-controls': 'dg-' + id, onclick: () => abrir(id) }, h('i', { 'data-lucide': d.icono }), d.nombre));
  const barra = h('div.simtabs', { role: 'tablist', 'aria-label': 'Diagramas' }, tabs), cuerpo = h('div.dg-cuerpo');

  function abrir(id, foco) {
    if (!DIAGRAMAS[id]) return;
    if (!hechos[id]) {
      const caja = h('div', { id: 'dg-' + id, role: 'tabpanel', 'aria-labelledby': 'dt-' + id });
      cuerpo.append(caja); hechos[id] = { caja, ...crearDiagrama(caja, DIAGRAMAS[id], id) };
    }
    Object.entries(hechos).forEach(([k, x]) => { x.caja.hidden = k !== id; if (k !== id) x.parar(); });
    tabs.forEach(t => { const on = t.id === 'dt-' + id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && foco) t.focus(); });
  }
  barra.addEventListener('keydown', e => {
    const v = { ArrowRight: 1, ArrowLeft: -1 }[e.key], i = tabs.indexOf(document.activeElement);
    if (v && i >= 0) { e.preventDefault(); abrir(tabs[(i + v + tabs.length) % tabs.length].id.slice(3), true); }
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-diagrama]');
    if (!b) return;
    document.dispatchEvent(new Event('cerrar-panel'));
    abrir(b.dataset.diagrama); document.getElementById('arquitectura').scrollIntoView();
  });
  raiz.append(barra, cuerpo); abrir('cluster'); iconos();
}
