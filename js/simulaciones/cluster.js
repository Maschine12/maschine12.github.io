import { h, mover, espera, boton, estado, decir } from './util.js';
import { terminal } from '../codigo.js';
import { logo } from '../marca.js';

const TIPOS = ['app', 'app', 'db', 'app', 'mon', 'app'];
const LOGOS = { app: 'go', db: 'postgresql', mon: 'prometheus' };
const pod = t => h('i.pod.' + t, {}, logo(LOGOS[t]));

export default function (raiz) {
  const est = estado();
  const pods = [], srv = [1, 2, 3].map(n => {
    const vip = h('span.vip', { hidden: n !== 1 }, 'IP virtual');
    const zona = h('div.pods');
    const btn = boton('Apagar', () => alternar(n - 1));
    const caja = h('div.srv', {}, h('div.srv-h', {}, h('b', {}, logo('proxmox', 'Proxmox VE'), `Servidor ${n}`), vip), h('span.nodo', {}, logo('k3s', 'k3s'), 'control + worker'), zona, btn);
    TIPOS.forEach(t => { const p = pod(t); p.casa = n - 1; pods.push(p); zona.append(p); });
    return { on: true, vip, zona, btn, caja };
  });
  const vivos = () => srv.filter(s => s.on);
  const quorum = () => vivos().length >= 2;
  let turno = 0;
  const term = terminal('Terminal');

  const repartir = lista => mover(pods, () => lista.forEach(p => {
    const d = vivos().sort((a, b) => a.zona.children.length - b.zona.children.length)[0];
    d.zona.append(p); p.casa = srv.indexOf(d); p.classList.remove('caido');
  }));

  function pintar() {
    srv.forEach(s => {
      s.caja.classList.toggle('off', !s.on);
      s.btn.textContent = s.on ? 'Apagar' : 'Encender';
    });
    const lider = quorum() ? (srv.find(s => s.on && !s.vip.hidden) || vivos()[0]) : null;
    srv.forEach(s => { s.vip.hidden = s !== lider; });
    pods.forEach(p => p.classList.toggle('caido', !srv[p.casa].on));
    consola(lider);
    equilibrar.disabled = !quorum() || pods.some(p => !srv[p.casa].on);
  }

  function consola(lider) {
    const out = [['cmd', '$ kubectl get nodes']];
    if (!lider) out.push(['mal', vivos().length ? 'Error from server: etcdserver: request timed out' : 'Unable to connect to the server']);
    else {
      out.push(['tenue', 'NAME        STATUS     ROLES']);
      ['control', 'worker'].forEach(r => srv.forEach((s, i) => out.push([s.on ? 'bien' : 'mal',
        `${r}-${i + 1}`.padEnd(12) + (s.on ? 'Ready' : 'NotReady').padEnd(11) + (r === 'control' ? 'control-plane,etcd' : '<none>')])));
      const mal = pods.filter(p => !srv[p.casa].on).length;
      out.push(['', ''], ['cmd', '$ kubectl get pods --no-headers | awk \'{print $3}\' | sort | uniq -c']);
      out.push(['bien', `  ${String(pods.length - mal).padStart(2)} Running`]);
      if (mal) out.push(['aviso', `  ${String(mal).padStart(2)} Terminating`]);
    }
    term.escribir(out);
  }

  async function alternar(i) {
    const mio = ++turno;
    srv[i].on = !srv[i].on;
    pintar();
    if (!quorum()) {
      return decir(est, vivos().length
        ? 'Queda 1 de 3 nodos de control: sin mayoría no se reubica nada. Lo que ya corría en ese servidor sigue corriendo. Enciende otro.'
        : 'Los tres servidores están apagados: no hay servicio. Enciende dos para recuperar la mayoría.', 'mal');
    }
    const caidos = pods.filter(p => !srv[p.casa].on);
    if (!caidos.length) {
      return decir(est, 'Servidor de vuelta. Kubernetes no regresa la carga por su cuenta: usa «Repartir carga».', 'bien');
    }
    decir(est, 'Servidor sin respuesta. Kubernetes detecta los servicios caídos…', 'aviso');
    await espera(1100);
    if (mio !== turno) return;
    repartir(caidos); pintar();
    decir(est, `${caidos.length} servicios reubicados. La IP virtual responde desde un servidor vivo y los usuarios siguen entrando.`, 'bien');
  }

  const equilibrar = boton('Repartir carga', () => {
    turno++;
    const meta = pods.length / vivos().length, sobran = [];
    vivos().forEach(s => sobran.push(...[...s.zona.children].slice(Math.ceil(meta))));
    repartir(sobran); pintar();
    decir(est, sobran.length ? 'Carga repartida entre los servidores encendidos.' : 'La carga ya estaba pareja.', 'bien');
  }, '.sec');

  raiz.append(
    h('div.srvs', {}, srv.map(s => s.caja)),
    h('div.san', {}, 'Almacenamiento compartido (SAN)'),
    h('div.ley', {}, h('span', {}, pod('app'), 'Aplicación en Go'), h('span', {}, pod('db'), 'PostgreSQL'), h('span', {}, pod('mon'), 'Prometheus')),
    h('div.sact', {}, equilibrar), est, term.nodo);
  pintar();
  decir(est, 'Todo en marcha. Apaga un servidor y mira a dónde van sus servicios.');
}
