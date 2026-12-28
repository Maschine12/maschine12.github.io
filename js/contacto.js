/* Contacto: arma el mensaje según lo que elige quien visita */
export function iniciar() {
  const sec = document.getElementById('contacto'), form = sec?.querySelector('.ct-form');
  if (!form) return;
  const burbuja = sec.querySelector('.ct-burbuja'), wa = sec.querySelector('.ct-wa'), mail = sec.querySelector('.ct-mail');
  const urlWa = wa.href, urlMail = mail.href;
  function armar() {
    const d = new FormData(form), puesto = d.get('puesto'), modo = d.get('modalidad').toLowerCase();
    const texto = `Hola, Richard. Vi tu portafolio y tengo un puesto de ${puesto}, en modalidad ${modo === 'remoto' ? 'remota' : modo === 'híbrido' ? 'híbrida' : modo}. ¿Conversamos?`;
    burbuja.textContent = texto;
    wa.href = `${urlWa}?text=${encodeURIComponent(texto)}`;
    mail.href = `${urlMail}?subject=${encodeURIComponent('Puesto de ' + puesto)}&body=${encodeURIComponent(texto)}`;
  }
  form.addEventListener('change', armar);
  form.addEventListener('submit', e => e.preventDefault());
  armar();

  const copiar = sec.querySelector('.ct-copiar'), aviso = copiar.querySelector('b');
  copiar.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copiar.dataset.copiar); aviso.textContent = 'Copiado'; }
    catch { getSelection().selectAllChildren(copiar.querySelector('span')); aviso.textContent = 'Selecciona y copia'; }
    setTimeout(() => { aviso.textContent = ''; }, 2500);
  });
}
