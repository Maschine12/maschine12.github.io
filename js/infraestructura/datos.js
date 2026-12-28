/* Iconos oficiales: Kubernetes (kubernetes/community) y AWS Architecture Icons */
const K = 'https://cdn.jsdelivr.net/gh/kubernetes/community@fe52063599ddeecef8f13aaa405d5d382e87ba49/icons/svg/';
const S = 'https://cdn.simpleicons.org/';
const AWS = 'https://cdn.jsdelivr.net/npm/aws-icons@3.3.0/icons/';
export const ICONO = {
  k8s: 'https://cdn.jsdelivr.net/gh/gilbarbara/logos@875d71c5a8e4aa90a33f8b3ea15b8945de9cc183/logos/kubernetes.svg',
  proxmox: S + 'proxmox',
  aws: AWS + 'architecture-group/AWSCloudlogo.svg',
};
const k = n => `${K}resources/unlabeled/${n}.svg`;

/* id: [x, y, icono, nombre, detalle, explicación] */
export const NODOS = {
  usuarios: [70, 190, null, 'Usuarios', 'HTTPS', 'Entran por una sola dirección. kube-vip mantiene la IP virtual del clúster en un nodo vivo.'],
  ing: [230, 190, k('ing'), 'Ingress', 'Traefik', 'Termina el HTTPS con certificados de cert-manager y envía cada dominio a su servicio.'],
  svc: [360, 190, k('svc'), 'Service', 'balanceo', 'Da una dirección estable y reparte las peticiones entre los pods que están sanos.'],
  pod: [500, 190, k('pod'), 'Pods', 'API en Go', 'Ejecutan la aplicación. Si uno falla su prueba de salud, sale del balanceo y Kubernetes lo reemplaza.'],
  sts: [690, 190, k('sts'), 'PostgreSQL', 'CloudNativePG', 'El operador administra el primario y sus réplicas. Si cae el primario, promueve una réplica.'],
  git: [70, 380, S + 'git', 'Git', 'manifiestos', 'El estado deseado está versionado. Un cambio en producción empieza con un commit.'],
  argo: [230, 380, S + 'argo', 'Argo CD', 'GitOps', 'Compara Git con el clúster y aplica la diferencia. Kyverno rechaza lo que no cumple las políticas.'],
  prom: [370, 380, S + 'prometheus', 'Prometheus', 'métricas', 'Lee /metrics de cada pod y guarda la serie en el tiempo.'],
  graf: [490, 380, S + 'grafana', 'Grafana', 'tableros', 'Muestra la memoria y las goroutines de cada instancia.'],
  cron: [605, 380, k('cronjob'), 'Respaldo', 'programado', 'Copia las bases cada 4 horas a la SAN y cada noche cifra una copia para enviarla fuera.'],
  pv: [705, 519, k('pv'), '', '', 'La SAN guarda los volúmenes de las máquinas y los respaldos cercanos, para restaurar rápido.'],
  s3: [955, 200, AWS + 'architecture-service/AmazonSimpleStorageService.svg', 'Amazon S3', 'copia cifrada', 'Guarda la copia nocturna fuera del edificio. Se cifra antes de subir: AWS solo recibe datos cifrados.'],
  tel: [955, 480, S + 'telegram', 'Telegram', 'alertas', 'Recibe un aviso si un respaldo falla.'],
};

/* id: [trazo SVG, desde, hasta] */
export const LINEAS = {
  a1: 'M104 190H194', a2: 'M264 190H326', a3: 'M394 190H466', a4: 'M534 190H656', a5: 'M705 262V490',
  d1: 'M104 380H196', d2: 'M230 346V305H490V262',
  m1: 'M370 346V325H515V262', m2: 'M456 380H404',
  r1: 'M675 262V380H639', r2: 'M605 452V519H674', r3: 'M639 398H815V200H917', r4: 'M639 412H835V480H917',
};

/* nombre: [título, resumen, [[línea, componente], ...]] */
export const FLUJOS = {
  peticion: ['Petición', 'Una persona abre el sistema y la respuesta sale de la base de datos.', [[null, 'usuarios'], ['a1', 'ing'], ['a2', 'svc'], ['a3', 'pod'], ['a4', 'sts'], ['a5', 'pv']]],
  despliegue: ['Despliegue', 'Un commit llega a producción sin entrar a los servidores.', [[null, 'git'], ['d1', 'argo'], ['d2', 'pod']]],
  monitoreo: ['Monitoreo', 'Las métricas muestran el problema antes de que lo reporte un usuario.', [[null, 'pod'], ['m1', 'prom'], ['m2', 'graf']]],
  respaldo: ['Respaldo', 'Dos copias en lugares distintos, y un aviso si algo falla.', [[null, 'sts'], ['r1', 'cron'], ['r2', 'pv'], ['r3', 's3'], ['r4', 'tel']]],
};
