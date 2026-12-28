import { h, boton, estado, decir, quieto } from './util.js';
import { P, s, acostado, bloque3d, proyectar } from '../diagramas/iso.js';
import { KUBERNETES } from '../diagramas/iconos.js';

const PASOS = [
  ['Antes', 'El sistema vive en una máquina virtual y la gente trabaja ahí.', 'vm', 0],
  ['Copia en vivo', 'Bases y documentos se copian al clúster mientras todos siguen trabajando.', 'vm', 92],
  ['Validación', 'Se comparan origen y destino. Si algo no cuadra, no hay corte.', 'vm', 98],
  ['Corte', 'Pausa breve: se copia solo lo último que cambió.', 'nadie', 100],
  ['En Kubernetes', 'Los usuarios entran al clúster. La máquina anterior queda lista por si hay que volver.', 'k8s', 100],
];
const VM = [130, 130], K8 = [530, 130], NIVELES = 6;

/** Torre de bloques: cada nivel es una parte de los datos */
const torre = ([x, y], clase) => Array.from({ length: NIVELES }, (_, n) => bloque3d('nivel ' + clase, x - 52, y - 52, 104, 104, 24 + n * 19, 15));

function escena() {
  const vm = torre(VM, 'n-vm'), k8 = torre(K8, 'n-k8');
  const ruta = proyectar(`M${VM[0] + 90} ${VM[1]}H${K8[0] - 90}`, 10).d;
  const cubos = s('g', { class: 'viaje' }, ...[0, 1, 2, 3].map(n => { const c = bloque3d('dato3d', -11, -11, 22, 22, 22, 22); if (!quieto) c.append(s('animateMotion', { path: ruta, dur: '2.4s', begin: `-${n * .6}s`, repeatCount: 'indefinite' })); return c; }));
  const rotulo = ([x, y], t) => acostado(x - 96, y + 112, 8, s('text', { x: 0, y: -10 }, t));
  const [ax, ay] = P(...VM), [bx, by] = P(...K8);
  const tapa = ([x, y], url, clase) => s('image', { class: clase, href: url, x: P(x, y)[0] - 27, y: P(x, y)[1] - 178, width: 54, height: 54 });
  const gente = s('g', { class: 'grupo' }, ...[-46, 0, 46].map(d => s('g', { transform: `translate(${d} ${d * .24})` },
    s('circle', { class: 'cabeza', cx: 0, cy: -34, r: 10 }), s('path', { class: 'cuerpo', d: 'M-15 0C-15 -28 15 -28 15 0Z' }))));
  const svg = s('svg', { class: 'esc-migra', viewBox: '-150 -80 760 412', role: 'img', 'aria-label': 'Los datos y los usuarios pasan de una máquina virtual a Kubernetes' },
    bloque3d('plat p-vm', VM[0] - 110, VM[1] - 95, 220, 215, 8, 20), bloque3d('plat p-k8', K8[0] - 110, K8[1] - 95, 220, 215, 8, 20),
    s('path', { class: 'puente', d: ruta }), rotulo(VM, 'Máquina virtual'), rotulo(K8, 'Kubernetes'), cubos, ...vm, ...k8,
    tapa(VM, 'https://cdn.simpleicons.org/proxmox', 'tapa'), tapa(K8, KUBERNETES.url, 'tapa tk'), gente);
  return { svg, vm, k8, cubos, gente, a: [ax - 92, ay + 118], b: [bx - 92, by + 118] };
}

export default function (raiz) {
  let i = 0;
  const est = estado(), e = escena(), pct = h('b', {}, '0 %'), pausa = h('span.pausa', {}, 'En pausa');
  const puntos = PASOS.map((p, n) => h('button.paso', { type: 'button', onclick: () => ir(n) }, h('i', {}, String(n + 1)), h('span', {}, p[0])));
  const atras = boton('Volver atrás', () => { ir(0); decir(est, 'Vuelta atrás: los usuarios regresan a la máquina virtual y se investiga con calma.', 'aviso'); }, '.sec');
  const sig = boton('Siguiente paso', () => ir(i === PASOS.length - 1 ? 0 : i + 1));

  function ir(n) {
    i = n;
    const [, texto, donde, p] = PASOS[n], llenos = Math.floor(p / 100 * NIVELES + .02);
    puntos.forEach((b, k) => { b.classList.toggle('on', k === n); b.classList.toggle('ok', k < n); b.setAttribute('aria-current', k === n ? 'step' : 'false'); });
    e.k8.forEach((c, k) => { c.style.transitionDelay = k * 110 + 'ms'; c.classList.toggle('vacio', k >= llenos); });
    e.vm.forEach(c => c.classList.toggle('reserva', donde === 'k8s'));
    e.cubos.classList.toggle('no', n !== 1 && n !== 3);
    const [x, y] = donde === 'k8s' ? e.b : e.a;
    e.gente.style.transform = `translate(${x}px,${y}px)`; e.gente.classList.toggle('media', donde === 'nadie');
    pausa.hidden = donde !== 'nadie'; pct.textContent = p + ' %';
    atras.disabled = n < 3;
    sig.textContent = n === PASOS.length - 1 ? 'Empezar de nuevo' : 'Siguiente paso';
    decir(est, texto, donde === 'nadie' ? 'aviso' : donde === 'k8s' ? 'bien' : '');
  }
  raiz.append(h('div.pasos', {}, puntos), h('div.migra', {}, e.svg, h('div.contador', {}, pct, h('small', {}, 'datos copiados'), pausa)), h('div.sact', {}, sig, atras), est);
  ir(0);
}
