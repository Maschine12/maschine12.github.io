/* Logos con color de marca, legibles en modo claro y oscuro */
var light = matchMedia('(prefers-color-scheme: light)');
var D = {astro:'DEDEDE',longhorn:'C97BAF',etcd:'5FB0E5',postgresql:'6B8FF0',pandas:'8C7BE0',sqlite:'4FA3D9',express:'DEDEDE',dotnet:'A07BE0',django:'44B78B',openjdk:'E76F00',css:'A97BDB',php:'8F93D6',nextdotjs:'DEDEDE',rust:'DEDEDE',apachekafka:'DEDEDE',jsonwebtokens:'DEDEDE',wireguard:'E05A5F',mariadb:'C49A6C',flutter:'54C5F8',mysql:'5D9CD6',githubactions:'4C9EFF',k3s:'FFC61C',mapbox:'DEDEDE',linux:'FCC624',openid:'F78C40'};
var L = {nextdotjs:'171717',pandas:'150458',express:'171717',openjdk:'B35A00',rust:'171717',apachekafka:'171717',jsonwebtokens:'171717',react:'087EA4',linux:'171717',k3s:'171717',tailwindcss:'0E7490',mapbox:'171717'};
export function urlLogo(slug) {
  var c = (light.matches ? L : D)[slug];
  return 'https://cdn.simpleicons.org/' + slug + (c ? '/' + c : '');
}
export function recolor() {
  document.querySelectorAll('img[data-slug]').forEach(function (i) { i.src = urlLogo(i.dataset.slug); });
  document.querySelectorAll('.lienzo image[data-slug]').forEach(function (i) { i.setAttribute('href', urlLogo(i.dataset.slug)); });
}

export function colorearLogos() { recolor(); light.addEventListener('change', recolor); }
export function iconos() { try { window.lucide.createIcons(); } catch (e) {} }

/** Imagen con el logo de una tecnología, en el color del tema actual */
export function logo(slug, nombre) {
  var i = document.createElement('img');
  i.dataset.slug = slug; i.alt = nombre || ''; i.width = i.height = 20;
  if (nombre) i.title = nombre;
  i.onerror = function () { i.remove(); };
  i.src = urlLogo(slug);
  return i;
}
