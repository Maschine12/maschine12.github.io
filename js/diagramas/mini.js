/* Maquetas pequeñas para el panel de detalle */
import { dibujar } from './motor.js';
import { linea, marca } from './iconos.js';
import { h } from '../simulaciones/util.js';

const MINIS = {
  marcaciones: {
    nombre: 'Cómo se recuperan las marcaciones', tono: 'verde',
    inicio: 'Toca una pieza. La línea roja es la sede que perdió internet.',
    zonas: [['dc', 0, -130, 160, 460, 'Sedes', ''], ['k8s', 240, -10, 370, 280, 'Servidor', '']],
    nodos: {
      a: [80, 70, linea('reloj'), 'Reloj, sede A', 'en línea', 'Envía cada marcación al momento.'],
      b: [80, 240, linea('reloj'), 'Reloj, sede B', 'sin internet', 'Guarda las marcaciones en su memoria hasta que vuelve la conexión.'],
      go: [330, 140, marca('go'), 'Servidor Go', 'solape de 72 h', 'Recuerda la última lectura de cada reloj. Al reconectar pide su historial con DATA QUERY ATTLOG.'],
      pg: [520, 140, marca('postgresql'), 'PostgreSQL', 'sin duplicados', 'La inserción es idempotente: si una marcación llega dos veces, se guarda una.'],
    },
    lineas: { l1: 'M116 70H200V125H292', l2: ['M116 240H200V158H292', 'corte'], l3: 'M368 140H482' },
  },
  resolucion: {
    nombre: 'Estados de una resolución', tono: 'azul',
    inicio: 'Toca una pieza. La línea roja es el camino que ahora bloquea el servidor.',
    zonas: [['k8s', 0, -110, 640, 270, 'Camino permitido', ''], ['dc', 0, 190, 200, 240, 'Devuelta', '']],
    nodos: {
      bo: [70, 80, linea('documento'), 'Borrador', 'documento', 'Se genera el documento y todavía se puede corregir.'],
      vb: [230, 80, linea('visto'), 'Vistos buenos', 'y anexos', 'Cada área responsable da su V°B°, también en los anexos.'],
      fi: [390, 80, linea('firma'), 'Firma', 'principal', 'Firma el responsable principal.'],
      nu: [555, 80, linea('numero'), 'Numeración', 'final', 'Solo se numera si están todos los V°B°. El servidor lo comprueba.'],
      de: [90, 350, linea('devolver'), 'Devuelta', 'sin firmas', 'Vuelve a borrador. Recalcular su estado ya no puede revivirla.'],
    },
    lineas: { l1: 'M106 80H194', l2: 'M266 80H354', l3: 'M426 80H518', l4: ['M126 350H555V120', 'corte'] },
  },
};

export function crearMini(caja) {
  const d = MINIS[caja.dataset.mini];
  if (!d) return;
  const texto = h('p', { role: 'status' }, d.inicio), { svg, nodos } = dibujar(d);
  for (const [k, g] of Object.entries(nodos)) {
    const ver = () => { Object.values(nodos).forEach(x => x.classList.toggle('act', x === g)); texto.replaceChildren(h('b', {}, d.nodos[k][3] + '. '), d.nodos[k][5]); };
    g.addEventListener('click', ver);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ver(); } });
  }
  caja.classList.add('dg', 'tono-' + d.tono);
  caja.append(h('h4', {}, d.nombre), h('div.lienzo', {}, svg), texto);
}
