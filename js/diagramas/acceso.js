import { linea, marca } from './iconos.js';

export default {
  nombre: 'Acceso único', icono: 'key-round',
  intro: 'Un inicio de sesión para todos los sistemas, con avisos en tiempo real entre ellos.',
  tamano: [1080, 420],
  zonas: [['k8s', 170, 22, 640, 376, 'Plataforma institucional', '']],
  nodos: {
    persona: [70, 210, linea('usuarios'), 'Trabajador', 'una cuenta', 'Entra una vez y abre los sistemas que le corresponden.'],
    portal: [250, 210, marca('astro'), 'Intranet', 'portal', 'Reúne los sistemas y envía a la persona a identificarse.'],
    zitadel: [470, 125, marca('openid'), 'Zitadel', 'OIDC + PKCE', 'Comprueba la identidad y emite un token firmado. Los sistemas nunca ven la contraseña.'],
    sistemas: [470, 300, marca('go'), 'Sistemas', 'JWT + RBAC', 'Verifican la firma del token y aplican los permisos de esa persona.'],
    kafka: [710, 300, marca('apachekafka'), 'Kafka', 'SASL/SCRAM', 'Reparte el evento a los demás sistemas. Cada servicio solo accede a sus temas.'],
    sse: [710, 125, marca('go'), 'Canal SSE', 'tiempo real', 'Mantiene una conexión abierta para avisar al navegador al instante.'],
    navegador: [940, 125, linea('pantalla'), 'Navegador', 'sesión al día', 'Actualiza la sesión sin que la persona recargue la página.'],
  },
  lineas: {
    p1: 'M106 210H214', p2: 'M250 174V125H434', p3: 'M470 198V264',
    k1: 'M506 300H674', k2: 'M710 264V198', k3: 'M746 125H902',
  },
  flujos: {
    ingreso: ['Iniciar sesión', '', [[null, 'persona'], ['p1', 'portal'], ['p2', 'zitadel'], ['p3', 'sistemas']]],
    cambio: ['Cambiar de cuenta', '', [[null, 'sistemas'], ['k1', 'kafka'], ['k2', 'sse'], ['k3', 'navegador']]],
  },
};
