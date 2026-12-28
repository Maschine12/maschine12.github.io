/* Arma index.html con contenido/ + componentes/ y versiona CSS y JS.
   Uso: node herramientas/construir.mjs */
import { createHash } from 'node:crypto';
import { readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { leer, leerTexto, raiz } from './leer.mjs';
import * as s from '../componentes/secciones.mjs';

const c = n => leer(`contenido/${n}.json`);
const perfil = c('perfil'), proyectos = c('proyectos'), casos = c('casos'), sims = c('simulaciones');

// Revisa los datos antes de escribir, para no publicar enlaces rotos
const errores = [], ids = new Set(), idsSim = new Set(sims.map(x => x.id)), filtros = new Set(proyectos.filtros.map(f => f.id));
const modulos = readdirSync(new URL('js/', raiz), { recursive: true }).map(f => 'js/' + f.replaceAll('\\', '/')).filter(f => f.endsWith('.js') && f !== 'js/main.js').sort();
for (const x of [...proyectos.lista, ...casos.lista]) {
  if (ids.has(x.id)) errores.push(`id repetido: ${x.id}`);
  ids.add(x.id);
  if (x.simulacion && !idsSim.has(x.simulacion)) errores.push(`${x.id}: no existe la simulación ${x.simulacion}`);
  if (x.diagrama && !modulos.includes(`js/diagramas/${x.diagrama}.js`)) errores.push(`${x.id}: no existe el diagrama ${x.diagrama}`);
  (x.filtros || []).filter(f => !filtros.has(f)).forEach(f => errores.push(`${x.id}: filtro desconocido ${f}`));
}
if (errores.length) { console.error(errores.join('\n')); process.exit(1); }

const TRES = 'https://cdn.jsdelivr.net/npm/three@0.170.0/';
const version = r => `${r}?v=${createHash('sha256').update(leerTexto(r)).digest('hex').slice(0, 8)}`;
const estilos = ['base', 'portada', 'componentes', 'proyectos', 'simulaciones', 'arquitecturas', 'codigo', 'infraestructura', 'sala', 'casos', 'pruebalo', 'tabla', 'panel', 'contacto'].map(n => `<link rel="stylesheet" href="${version(`css/${n}.css`)}">`);
const mapa = JSON.stringify({ imports: { three: TRES + 'build/three.module.min.js', 'three/addons/': TRES + 'examples/jsm/', ...Object.fromEntries(modulos.map(m => ['./' + m, './' + version(m)])) } });

const html = `<!doctype html>
<!-- Generado con herramientas/construir.mjs. Edita contenido/ o componentes/, no este archivo. -->
<html lang="es-419">
<head>
${leerTexto('contenido/cabecera.html')}
${estilos.join('\n')}
<script type="importmap">${mapa}</script>
</head>
<body>

${s.portada(perfil)}
${s.cinta(perfil.cinta)}
${s.sala}

<main>

${[s.proyectos(proyectos), s.arquitectura(), s.simulaciones(sims), s.casos(casos), s.stack(c('stack')), s.contacto(perfil.contacto)].join('\n\n')}

</main>

${s.panel}
<footer>${perfil.pie}</footer>
<script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js"></script>
<script type="module" src="${version('js/main.js')}"></script>
</body>
</html>
`;
writeFileSync(fileURLToPath(new URL('index.html', raiz)), html);
console.log(`Listo: ${proyectos.lista.length} proyectos, ${casos.lista.length} casos, ${modulos.length} módulos`);
