import { h, mover, espera, estado, decir, interruptor } from './util.js';

export default function (raiz) {
  let red = true, min = 7 * 60 + 52, n = 0, repetidas = 0, ocupado = false;
  const est = estado(), reloj = h('div.fichas'), hora = h('strong', {}, '07:52'), led = h('span.led'), servidor = h('div.fichas'), rep = h('b', {}, '0');
  const cable = h('div.cable', {}, h('span', {}, 'Internet'));
  const vistas = new Set(), recientes = [];
  const pendientes = () => [...reloj.children];

  function recibir(f) {
    if (vistas.has(f.dataset.id)) { repetidas++; rep.textContent = repetidas; return; }
    vistas.add(f.dataset.id); recientes.push(f);
    mover([f], () => servidor.prepend(f));
    while (servidor.children.length > 8) servidor.lastChild.remove();
  }
  async function marcar() {
    min += 1 + Math.floor(Math.random() * 4); n++;
    const f = h('span.ficha', {}, hora.textContent = `${String(Math.floor(min / 60) % 24).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`);
    f.dataset.id = n; reloj.append(f);
    if (!red) return decir(est, `${pendientes().length} en espera dentro del reloj. Nada se pierde: vuelve a conectar la sede.`, 'aviso');
    await espera(350);
    if (!red || ocupado || f.parentNode !== reloj) return;
    recibir(f); decir(est, 'La marcación llegó al servidor.', 'bien');
  }
  async function cambiar(v) {
    red = v; cable.classList.toggle('cortado', !v); led.classList.toggle('mal', !v);
    if (!v) return decir(est, 'Sede sin internet. Sigue marcando: el reloj guarda todo.', 'mal');
    if (ocupado) return;
    ocupado = true;
    const cola = pendientes(), solape = recientes.slice(-2);
    decir(est, 'Conexión de vuelta. El servidor pide el historial de las últimas 72 horas…', 'aviso');
    await espera(900);
    solape.forEach(recibir);
    let llegaron = 0;
    for (const f of cola) { if (!red) break; recibir(f); llegaron++; await espera(180); }
    ocupado = false;
    if (!red) return;
    pendientes().forEach(recibir);
    decir(est, `Recuperadas ${llegaron} marcaciones. ${solape.length} llegaron repetidas y se ignoraron. Perdidas: 0.`, 'bien');
  }
  raiz.append(
    h('div.lados', {}, h('div.reloj', {}, h('div.rel-p', {}, h('span.rel-t', {}, led, 'Sede'), hora, h('button.huella', { type: 'button', onclick: marcar, 'aria-label': 'Marcar asistencia con la huella' }, h('i', { 'data-lucide': 'fingerprint' })), h('small', {}, 'Pon tu huella')), h('div.cola', {}, h('b', {}, 'En el reloj'), reloj)), cable, h('div.lado.act.srv-m', {}, h('b', {}, 'Servidor'), servidor)),
    h('div.sact', {}, interruptor('Sede con internet', true, cambiar), h('span.cuenta', {}, 'Repetidas ignoradas: ', rep)), est);
  decir(est, 'Toca la huella un par de veces, corta el internet, sigue marcando y vuelve a conectar.');
}
