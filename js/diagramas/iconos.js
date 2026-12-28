/* Fuentes de iconos para los diagramas */
const K = 'https://cdn.jsdelivr.net/gh/kubernetes/community@fe52063599ddeecef8f13aaa405d5d382e87ba49/icons/svg/resources/unlabeled/';
const A = 'https://cdn.jsdelivr.net/npm/aws-icons@3.3.0/icons/';
export const k8s = n => ({ url: `${K}${n}.svg`, lado: 56 });
export const aws = n => ({ url: `${A}${n}.svg`, lado: 56 });
export const marca = slug => ({ slug, lado: 42 });
export const linea = nombre => ({ trazo: TRAZOS[nombre] });
export const KUBERNETES = { url: 'https://cdn.jsdelivr.net/gh/gilbarbara/logos@875d71c5a8e4aa90a33f8b3ea15b8945de9cc183/logos/kubernetes.svg' };

/* Trazos de Lucide (24 x 24) */
const TRAZOS = {
  usuarios: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  reloj: 'M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20',
  sincronizar: 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v5h-5M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M8 16H3v5',
  documento: 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8',
  visto: 'M20 6 9 17l-5-5',
  firma: 'M12 20h9M16.4 3.6a1.2 1.2 0 0 1 3 3L7.4 18.6a2 2 0 0 1-.9.5l-2.9.8.8-2.9a2 2 0 0 1 .5-.9z',
  numero: 'M4 9h16M4 15h16M10 3 8 21M16 3l-2 18',
  devolver: 'M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11',
  pantalla: 'M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M8 21h8M12 17v4',
};
