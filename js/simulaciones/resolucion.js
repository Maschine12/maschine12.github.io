import { h, boton, estado, decir, interruptor } from './util.js';

const PASOS = ['Borrador', 'Con V°B°', 'Numerada', 'Notificada'];
const AREAS = ['Asesoría Jurídica', 'Presupuesto', 'Administración'];

export default function (raiz) {
  let reglas = true, numerada = false, hojas = 0;
  const est = estado(), firmas = new Set();
  const pasos = PASOS.map((p, i) => h('div.paso', {}, h('i', {}, String(i + 1)), h('span', {}, p)));
  const vb = AREAS.map(a => h('button.vb', { type: 'button', onclick: () => firmar(a) }, a));
  const num = h('b.numero', {}, 'Sin número'), hoja = h('span', {}, 'Hojas de notificación: 0');
  const sellos = AREAS.map(a => h('span.sello', {}, h('b', {}, 'V°B°'), a)), malo = h('span.sello-mal', {}, 'Sin firmas');
  const papel = h('div.papel', {}, h('small', {}, 'Resolución'), num, h('div.lin'), h('div.lin'), h('div.lin'), h('div.lin.corta'), h('div.sellos', {}, sellos), malo, hoja);
  const faltan = () => { const n = AREAS.length - firmas.size; return n === 1 ? 'Falta 1 V°B°.' : `Faltan ${n} V°B°.`; };
  const completa = () => firmas.size === AREAS.length;

  function pintar() {
    const i = hojas ? 3 : numerada ? 2 : completa() ? 1 : 0;
    pasos.forEach((p, k) => { p.classList.toggle('on', k === i); p.classList.toggle('ok', k < i); });
    vb.forEach((b, k) => { const si = firmas.has(AREAS[k]); b.classList.toggle('ok', si); b.setAttribute('aria-pressed', si); sellos[k].classList.toggle('si', si); });
    malo.classList.toggle('si', numerada && !completa()); num.classList.toggle('si', numerada);
    num.textContent = numerada ? 'N.° 001-2026' : 'Sin número';
    papel.classList.toggle('mala', (numerada && !completa()) || hojas > 1);
    hoja.textContent = 'Hojas de notificación: ' + hojas;
  }
  function firmar(a) {
    if (numerada) return decir(est, 'Ya está numerada: los V°B° no se pueden cambiar.', 'mal');
    firmas.has(a) ? firmas.delete(a) : firmas.add(a); pintar();
    decir(est, completa() ? 'Los tres V°B° están completos. Ya se puede numerar.' : faltan(), completa() ? 'bien' : '');
  }
  function numerar() {
    if (numerada) return decir(est, 'Ya tiene número. No se numera dos veces.', 'aviso');
    if (reglas && !completa()) return decir(est, 'Rechazado por el servidor. ' + faltan(), 'mal');
    numerada = true; pintar();
    decir(est, completa() ? 'Numerada con todas sus firmas.' : 'Se numeró sin las firmas. Este era el error real.', completa() ? 'bien' : 'mal');
  }
  function notificar() {
    if (!numerada) return decir(est, 'Primero hay que numerarla.', 'mal');
    if (reglas && hojas) return decir(est, 'Ya existe una hoja de notificación: se reutiliza la misma.', 'bien');
    hojas++; pintar();
    decir(est, hojas > 1 ? `Hoja duplicada: van ${hojas}. Prueba lo mismo con las reglas activas.` : 'Notificada. Vuelve a pulsar «Notificar», como un doble clic.', hojas > 1 ? 'mal' : 'bien');
  }
  function reiniciar() { firmas.clear(); numerada = false; hojas = 0; pintar(); }
  raiz.append(
    h('div.pasos', {}, pasos),
    h('div.res', {}, papel, h('div.vbs', {}, h('b', {}, 'Vistos buenos'), vb)),
    h('div.sact', {}, boton('Numerar', numerar), boton('Notificar', notificar), boton('Reiniciar', () => { reiniciar(); decir(est, 'Documento nuevo.'); }, '.sec'),
      interruptor('Reglas en el servidor', true, v => { reglas = v; reiniciar(); decir(est, v ? 'Reglas activas: intenta numerar sin firmas.' : 'Reglas apagadas: ahora numera sin firmas y notifica dos veces.', v ? 'bien' : 'aviso'); })), est);
  pintar(); decir(est, 'Intenta numerar sin los vistos buenos.');
}
