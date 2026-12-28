import { h, boton, estado, decir } from './util.js';
import { logo } from '../marca.js';

const PASOS = [
  ['Antes', 'El sistema vive en una máquina virtual y la gente trabaja ahí.', 'vm', 0],
  ['Copia en vivo', 'Bases y documentos se copian al clúster mientras todos siguen trabajando.', 'vm', 92],
  ['Validación', 'Se comparan origen y destino. Si algo no cuadra, no hay corte.', 'vm', 98],
  ['Corte', 'Pausa breve: se copia solo lo último que cambió.', 'nadie', 100],
  ['En Kubernetes', 'Los usuarios entran al clúster. La máquina anterior queda lista por si hay que volver.', 'k8s', 100],
];

export default function (raiz) {
  let i = 0;
  const est = estado();
  const pct = h('b', {}, '0 %'), barra = h('i');
  const gente = () => h('span.gente', { role: 'img', 'aria-label': 'Usuarios trabajando' }, [1, 2, 3].map(() => h('i', { 'data-lucide': 'circle-user-round' })));
  let gv = gente(), gk = gente(); const pausa = h('span.pausa', {}, 'En pausa');
  const vm = h('div.lado', {}, h('b', {}, logo('proxmox'), 'Máquina virtual'), gv);
  const k8s = h('div.lado', {}, h('b', {}, logo('kubernetes'), 'Kubernetes'), gk);
  const puntos = PASOS.map((p, n) => h('button.paso', { type: 'button', onclick: () => ir(n) }, h('i', {}, String(n + 1)), h('span', {}, p[0])));
  const atras = boton('Volver atrás', () => { ir(0); decir(est, 'Vuelta atrás: los usuarios regresan a la máquina virtual y se investiga con calma.', 'aviso'); }, '.sec');
  const sig = boton('Siguiente paso', () => ir(i === PASOS.length - 1 ? 0 : i + 1));

  function ir(n) {
    i = n;
    const [, texto, donde, p] = PASOS[n];
    puntos.forEach((b, k) => { b.classList.toggle('on', k === n); b.classList.toggle('ok', k < n); b.setAttribute('aria-current', k === n ? 'step' : 'false'); });
    vm.classList.toggle('act', donde === 'vm'); k8s.classList.toggle('act', donde === 'k8s');
    gv.classList.toggle('media', donde === 'nadie'); gv.classList.toggle('no', donde === 'k8s'); gk.classList.toggle('no', donde !== 'k8s');
    pausa.hidden = donde !== 'nadie';
    barra.style.width = p + '%'; pct.textContent = p + ' %';
    atras.disabled = n < 3;
    sig.textContent = n === PASOS.length - 1 ? 'Empezar de nuevo' : 'Siguiente paso';
    decir(est, texto, donde === 'nadie' ? 'aviso' : donde === 'k8s' ? 'bien' : '');
  }

  raiz.append(
    h('div.pasos', {}, puntos),
    h('div.lados', {}, vm, h('div.cinta', {}, pct, h('div.barra', {}, barra), h('small', {}, 'datos copiados'), pausa), k8s),
    h('div.sact', {}, sig, atras), est);
  ir(0);
}
