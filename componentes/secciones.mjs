/* Cada sección recibe su contenido y devuelve HTML */
import { botones, esc, icono, logo, seccion } from './basicos.mjs';
import { tabla } from './tabla.mjs';
import { tarjetaCaso, tarjetaProyecto } from './tarjetas.mjs';

const MENU = [['proyectos', 'Proyectos'], ['arquitectura', 'Arquitectura'], ['simulaciones', 'Pruébalo'], ['casos', 'Casos'], ['stack', 'Stack'], ['contacto', 'Contacto']];

export const portada = p => `<header class="hero">
  <div class="hero-panel">
    <nav class="nav">
      <span class="logo">RB.</span>
      <div class="links">${MENU.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</div>
    </nav>
    <div class="hero-text">
      <p class="kicker">${p.rotulo}</p>
      <h1><small>${p.nombre}</small> ${p.apellidos}</h1>
      <p class="frase">${p.frase}</p>
      ${botones(p.botones)}
    </div>
    <div class="cubo" id="cubo" role="img" aria-label="Cubo con los logos de las tecnologías que uso">${p.flotantes.map(f => `<span class="flota" style="left:${f.x}%;top:${f.y}%;--g:${f.giro}deg;--d:-${f.retraso}s"><img src="https://cdn.simpleicons.org/${f.logo}" alt="" width="40" height="40"></span>`).join('')}</div>
    <div class="hero-lado">
      <div class="destacado">
        <p class="rot">${p.destacado.rotulo}</p>
        <a class="dest-t" href="${p.destacado.enlace}">${p.destacado.titulo}${icono('arrow-up-right')}</a>
        <p>${p.destacado.texto}</p>
      </div>
      <a class="dest-cifra" href="${p.destacado.cifra.enlace}"><strong>${p.destacado.cifra.valor}</strong><span>${p.destacado.cifra.texto}</span></a>
    </div>
  </div>
  <div class="hero-pie">
    <p class="lead">${p.presentacion}</p>
    <div class="quien"><img src="${p.foto.url}" alt="${p.foto.alt}" width="64" height="64"><div><p class="role">${p.especialidad}</p>
    <p class="status"><span class="dot"></span>${p.estado}</p></div></div>
  </div>
</header>`;

export const sala = `<section id="sala" class="sala" aria-labelledby="sala-t">
  <div class="sala-lienzo" aria-hidden="true"></div>
  <div class="sala-texto"><h2 id="sala-t">Dentro del clúster</h2><p>Apaga un servidor y mira cómo sus servicios saltan a los otros. Así funciona el que monté en producción.</p></div>
  <div class="sala-panel"><div class="sala-botones" role="group" aria-label="Servidores"></div><p class="sala-estado" role="status">Toca un servidor para apagarlo o encenderlo.</p></div>
</section>`;

export const cinta = lista => {
  const fila = lista.map(n => `<span>${logo(n, 26)}${n}</span>`).join('');
  return `<div class="marquee" aria-label="Tecnologías"><div class="track">${fila}${fila}</div></div>`;
};

export const proyectos = d => seccion('proyectos', 'Proyectos', `<div class="filters reveal" role="tablist" aria-label="Filtrar proyectos">${d.filtros.map((f, i) => `<button${i ? '' : ' class="on"'} data-f="${f.id}">${f.nombre}</button>`).join('')}</div>
  <div class="pgrid">
    ${d.lista.map(tarjetaProyecto).join('\n    ')}
  </div>
  <p class="note">${d.nota}</p>`);

export const arquitectura = () => seccion('arquitectura', 'Arquitectura', `<div class="infra" id="diagramas"></div>
  <p class="note">Iconos: Kubernetes, AWS Architecture Icons y Simple Icons. Las marcas pertenecen a sus dueños.</p>`);

export const simulaciones = lista => seccion('simulaciones', 'Pruébalo tú', `<div class="simbox">
    <div class="simtabs" role="tablist" aria-label="Simulaciones">${lista.map(s => `<button type="button" role="tab" id="st-${s.id}" data-sim="${s.id}" aria-selected="false" aria-controls="sim-lienzo">${icono(s.icono)}${s.nombre}</button>`).join('')}</div>
    <div class="simcuerpo">
      <div class="simcab"><h3 class="sim-t">Llena la memoria y arréglala</h3><p class="sim-d">Problemas reales que resolví, convertidos en simulaciones que puedes manejar.</p><div class="logos sim-logos"></div><a class="sim-caso" href="#c-leak">Ver el caso real</a></div>
      <div id="sim-lienzo" class="sim-lienzo" role="tabpanel"></div>
    </div>
  </div>`);

export const casos = d => seccion('casos', 'Casos reales', `<div class="cgrid">
    ${d.lista.map(tarjetaCaso).join('\n    ')}
  </div>
  <div class="mini-cases">${d.breves.map(b => `<div class="reveal"><h4>${icono(b.icono)}${b.titulo}</h4><p>${b.texto}</p></div>`).join('')}</div>
  <p class="note">${d.nota}</p>`);

export const stack = grupos => seccion('stack', 'Stack', tabla(grupos));

const opciones = (nombre, rotulo, lista) => `<fieldset><legend>${rotulo}</legend>${lista.map((t, i) => `<label><input type="radio" name="${nombre}" value="${esc(t)}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>`;

export const contacto = c => `<section id="contacto" class="contacto" aria-labelledby="contacto-t">
  <div class="ct-panel">
    <div class="ct-texto">
      <h2 id="contacto-t">${c.titulo}</h2>
      <p>${c.texto}</p>
      <form class="ct-form">${opciones('puesto', 'Busco a alguien para', c.puestos)}${opciones('modalidad', 'El trabajo es', c.modalidades)}</form>
    </div>
    <div class="ct-chat">
      <p class="ct-rot">Tu mensaje queda así</p>
      <p class="ct-burbuja" aria-live="polite">Hola, Richard. Vi tu portafolio y me gustaría conversar.</p>
      <div class="ct-enviar">
        <a class="ct-wa" href="https://wa.me/${c.whatsapp}" target="_blank" rel="noopener">${icono('message-circle')}WhatsApp</a>
        <a class="ct-mail" href="mailto:${c.correo}">${icono('mail')}Correo</a>
      </div>
      <button type="button" class="ct-copiar" data-copiar="${c.correo}"><span>${c.correo}</span>${icono('copy')}<b role="status"></b></button>
      <p class="ct-tel">${c.telefono}</p>
    </div>
  </div>
  <div class="ct-enlaces">${c.enlaces.map(e => `<a href="${e.url}"${e.descarga ? ' download' : ' target="_blank" rel="noopener"'}>${icono(e.icono)}<span>${e.texto}</span>${icono(e.descarga ? 'download' : 'arrow-up-right')}</a>`).join('')}</div>
</section>`;

export const panel = `<div class="scrim" hidden></div>
<aside id="drawer" class="drawer" aria-hidden="true" aria-labelledby="dw-title"><button class="dw-close" type="button" aria-label="Cerrar">${icono('x')}</button><div class="dw-body"></div></aside>`;
