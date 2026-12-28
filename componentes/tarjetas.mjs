/* Tarjeta de proyecto y tarjeta de caso */
import { leer, leerTexto } from '../herramientas/leer.mjs';
import { accesos, caja, etiquetas, filaLogos, icono, verMas } from './basicos.mjs';

export function tarjetaProyecto(p) {
  const sitio = p.sitio ? `<a class="visit" href="${p.sitio.url}" target="_blank" rel="noopener">${p.sitio.texto}${icono('arrow-up-right')}</a>` : '';
  return `<article class="pcard reveal t-${p.tema} a${p.ancho}" data-cat="${p.filtros.join(' ')}" id="${p.id}">
      <div class="cover">${leerTexto(`contenido/portadas/${p.id.slice(2)}.html`)}</div>
      <div class="pbody">
        <span class="badge">${p.etiqueta}</span>
        <h3>${caja(p.icono)}${p.titulo}</h3>
        <p>${p.resumen}</p>
        ${filaLogos(p.logos)}
        <div class="pact">${verMas('Ver detalles')}${sitio}</div>
      </div>
      <div class="more" hidden>${accesos(p)}${p.detalle.map(t => `<p>${t}</p>`).join('')}${etiquetas(p.tecnologias)}</div>
    </article>`;
}

const kpis = l => `<div class="kpis">${l.map(k => `<div><strong>${k.valor}</strong><span>${k.texto}</span></div>`).join('')}</div>`;
const GRAFICOS = {
  barras: g => `<div class="g-barras">${g.filas.map(f => `<div><span>${f.nombre}</span><div class="b-antes"><i></i><b>${f.antes}</b></div><div class="b-desp" style="--q:${f.queda}%"><i></i><b>${f.despues}</b></div></div>`).join('')}<p><i class="k-a"></i>Antes<i class="k-d"></i>Después</p></div>`,
  horas: g => `<div class="g-horas"><div>${Array.from({ length: g.total }, (_, i) => `<i${i >= g.corte[0] && i < g.corte[1] ? ` class="corte" style="--n:${i - g.corte[0]}"` : ''}></i>`).join('')}</div><p><i class="k-c"></i>Sin internet, recuperado al reconectar</p></div>`,
  entidades: g => `<div class="g-ent"><div>${Array.from({ length: g.total }, (_, i) => `<span style="--n:${i}">${icono('building-2')}${icono('check')}</span>`).join('')}</div><p>${g.texto}</p></div>`,
  sello: () => `<div class="g-sello"><div class="hoja"><i></i><i></i><i></i><i></i></div><span>Rechazada:<br>faltan firmas</span></div>`,
};

export function tarjetaCaso(c) {
  const hitos = [['malo', 'circle-alert', 'El problema', `<p>${c.problema}</p>`],
    ['', 'wrench', 'Lo que hice', `<ol>${c.solucion.map(t => `<li><span>${t}</span></li>`).join('')}</ol>`],
    ['bueno', 'circle-check', 'El resultado', Array.isArray(c.resultado) ? kpis(c.resultado) : `<p>${c.resultado}</p>`]];
  return `<article class="ccard reveal t-${c.tema} a${c.ancho}" id="${c.id}">
      <div class="chead">${caja(c.icono)}<span class="metric"><span data-count="${c.cifra.valor}">0</span>${c.cifra.sufijo ? ' ' + c.cifra.sufijo : ''}</span><span class="unit">${c.cifra.unidad}</span></div>
      <h3>${c.titulo}</h3>
      <p>${c.resumen}</p>
      <div class="grafico" aria-hidden="true">${GRAFICOS[c.grafico.tipo](c.grafico)}</div>
      <div class="cpie">${filaLogos(c.logos)}${verMas('Ver caso')}</div>
      <div class="more" hidden>${accesos(c)}
        ${hitos.map(([k, i, t, x], n) => `<section class="hito ${k}" style="--n:${n}"><span class="hi">${icono(i)}</span><h4>${t}</h4>${x}</section>`).join('')}
        ${c.mini ? `<div class="mini" data-mini="${c.mini}"></div>` : ''}
        ${c.figura ? `<figure class="cfig">${leerTexto(`contenido/figuras/${c.figura}.html`)}</figure>` : ''}
      </div>
    </article>`;
}
