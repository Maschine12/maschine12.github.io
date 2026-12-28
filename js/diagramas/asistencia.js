import { linea, marca } from './iconos.js';

export default {
  nombre: 'Asistencia multisede', icono: 'fingerprint',
  intro: 'SISCORE: relojes biométricos y teletrabajo en un solo sistema. Es la base de mi tesis.',
  tamano: [1080, 440],
  zonas: [
    ['dc', 20, 22, 230, 396, 'Sedes y campo', ''],
    ['k8s', 300, 22, 480, 396, 'Servidor de asistencia', ''],
  ],
  nodos: {
    reloj: [135, 140, linea('reloj'), 'Reloj ZKTeco', 'huella o rostro', 'Guarda cada marcación en su memoria. Si la sede se queda sin internet, sigue registrando.'],
    app: [135, 320, marca('flutter'), 'App móvil', 'foto y GPS', 'Quien hace teletrabajo marca con foto y ubicación desde la app en Flutter.'],
    adms: [390, 140, marca('go'), 'Receptor', 'iClock / ADMS', 'Habla el protocolo de los relojes: recibe marcaciones y les entrega órdenes pendientes.'],
    sinc: [540, 140, linea('sincronizar'), 'Sincronizador', 'solape de 72 h', 'Recuerda la última lectura de cada reloj. Al reconectar pide su historial y descarta lo repetido.'],
    pg: [695, 140, marca('postgresql'), 'PostgreSQL', 'sin duplicados', 'Guarda cada marcación una sola vez, aunque llegue repetida.'],
    api: [390, 320, marca('go'), 'API', 'REST + JWT', 'Valida la ubicación, la foto y los permisos antes de aceptar una marcación.'],
    sso: [540, 320, marca('openid'), 'Acceso único', 'Zitadel', 'Confirma la identidad con la cuenta institucional.'],
    web: [695, 320, marca('nextdotjs'), 'Panel web', 'Next.js', 'Muestra asistencia, papeletas y reportes según el rol de cada persona.'],
    rrhh: [930, 320, linea('usuarios'), 'RR. HH.', 'reportes', 'Consulta todas las sedes desde un solo lugar, sin corregir faltas a mano.'],
  },
  lineas: {
    a1: 'M172 140H354', a2: 'M424 140H502', a3: 'M578 140H657', a4: 'M540 104V80H135V102',
    t1: 'M172 320H354', t2: 'M424 320H502', t3: 'M390 284V236H680V212',
    w1: 'M890 320H733', w2: 'M710 284V212',
  },
  flujos: {
    marcacion: ['Marcación', '', [[null, 'reloj'], ['a1', 'adms'], ['a2', 'sinc'], ['a3', 'pg']]],
    reconexion: ['Sede sin internet', '', [[null, 'sinc'], ['a4', 'reloj'], ['a1', 'adms'], ['a3', 'pg']]],
    teletrabajo: ['Teletrabajo', '', [[null, 'app'], ['t1', 'api'], ['t2', 'sso'], ['t3', 'pg']]],
    reporte: ['Reporte', '', [[null, 'rrhh'], ['w1', 'web'], ['w2', 'pg']]],
  },
};
