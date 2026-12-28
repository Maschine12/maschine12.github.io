import { KUBERNETES, aws, k8s, linea, marca } from './iconos.js';

export default {
  nombre: 'Clúster Kubernetes', icono: 'boxes',
  intro: 'La plataforma que monté en producción, en versión simplificada.',
  tamano: [1080, 590],
  /* clase, x, y, ancho, alto, título, texto menor, icono */
  zonas: [
    ['dc', 150, 22, 650, 552, 'Centro de datos: 3 servidores Proxmox', '', marca('proxmox')],
    ['k8s', 168, 72, 614, 392, 'Clúster k3s: 3 nodos de control y 3 workers', '', KUBERNETES],
    ['ns', 306, 122, 460, 160, '', 'namespace: aplicación'],
    ['san', 168, 480, 614, 78, 'SAN: volúmenes y respaldos', 'red de 25 Gb'],
    ['aws', 852, 72, 206, 250, 'Nube de AWS', '', aws('architecture-group/AWSCloudlogo')],
  ],
  /* x, y, icono, nombre, detalle (null: sin texto debajo), explicación */
  nodos: {
    usuarios: [70, 190, linea('usuarios'), 'Usuarios', 'HTTPS', 'Entran por una sola dirección. kube-vip mantiene la IP virtual del clúster en un nodo vivo.'],
    ing: [230, 190, k8s('ing'), 'Ingress', 'Traefik', 'Termina el HTTPS con certificados de cert-manager y envía cada dominio a su servicio.'],
    svc: [360, 190, k8s('svc'), 'Service', 'balanceo', 'Da una dirección estable y reparte las peticiones entre los pods que están sanos.'],
    pod: [500, 190, k8s('pod'), 'Pods', 'API en Go', 'Ejecutan la aplicación. Si uno falla su prueba de salud, sale del balanceo y Kubernetes lo reemplaza.'],
    sts: [690, 190, k8s('sts'), 'PostgreSQL', 'CloudNativePG', 'El operador administra el primario y sus réplicas. Si cae el primario, promueve una réplica.'],
    git: [70, 380, marca('git'), 'Git', 'manifiestos', 'El estado deseado está versionado. Un cambio en producción empieza con un commit.'],
    argo: [230, 380, marca('argo'), 'Argo CD', 'GitOps', 'Compara Git con el clúster y aplica la diferencia. Kyverno rechaza lo que no cumple las políticas.'],
    prom: [370, 380, marca('prometheus'), 'Prometheus', 'métricas', 'Lee /metrics de cada pod y guarda la serie en el tiempo.'],
    graf: [490, 380, marca('grafana'), 'Grafana', 'tableros', 'Muestra la memoria y las goroutines de cada instancia.'],
    cron: [605, 380, k8s('cronjob'), 'Respaldo', 'programado', 'Copia las bases cada 4 horas a la SAN y cada noche cifra una copia para enviarla fuera.'],
    pv: [705, 519, k8s('pv'), 'Almacenamiento SAN', null, 'La SAN guarda los volúmenes de las máquinas y los respaldos cercanos, para restaurar rápido.'],
    s3: [955, 200, aws('architecture-service/AmazonSimpleStorageService'), 'Amazon S3', 'copia cifrada', 'Guarda la copia nocturna fuera del edificio. Se cifra antes de subir: AWS solo recibe datos cifrados.'],
    tel: [955, 480, marca('telegram'), 'Telegram', 'alertas', 'Recibe un aviso si un respaldo falla.'],
  },
  /* trazo SVG de cada flecha */
  lineas: {
    a1: 'M104 190H194', a2: 'M264 190H326', a3: 'M394 190H466', a4: 'M534 190H656', a5: 'M705 262V490',
    d1: 'M104 380H196', d2: 'M230 346V305H490V262',
    m1: 'M370 346V325H515V262', m2: 'M456 380H404',
    r1: 'M675 262V380H639', r2: 'M605 452V519H674', r3: 'M639 398H815V200H917', r4: 'M639 412H835V480H917',
  },
  /* nombre, resumen, pasos [flecha, componente] */
  flujos: {
    peticion: ['Petición', 'Una persona abre el sistema y la respuesta sale de la base de datos.', [[null, 'usuarios'], ['a1', 'ing'], ['a2', 'svc'], ['a3', 'pod'], ['a4', 'sts'], ['a5', 'pv']]],
    despliegue: ['Despliegue', 'Un commit llega a producción sin entrar a los servidores.', [[null, 'git'], ['d1', 'argo'], ['d2', 'pod']]],
    monitoreo: ['Monitoreo', 'Las métricas muestran el problema antes de que lo reporte un usuario.', [[null, 'pod'], ['m1', 'prom'], ['m2', 'graf']]],
    respaldo: ['Respaldo', 'Dos copias en lugares distintos, y un aviso si algo falla.', [[null, 'sts'], ['r1', 'cron'], ['r2', 'pv'], ['r3', 's3'], ['r4', 'tel']]],
  },
};
