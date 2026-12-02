// ─────────────────────────────────────────────────────────────
//  CONFIGURACIÓN DE LA EMPRESA DE TRANSPORTE
//  Para un cliente nuevo: marca, colores, rutas, horarios,
//  tipos de servicio y WhatsApp. El resto se arma solo.
// ─────────────────────────────────────────────────────────────
const img = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export default {
  demo: {
    enabled: true,
    text: "Sitio de demostración · Empresa ficticia",
    credit: "Diseño y desarrollo: Richard Bruno",
    cta: "Quiero un sistema así",
    whatsapp: "51900279980",
    message: "Hola Richard, vi la demo de venta de pasajes y quiero un sistema así para mi empresa",
  },

  brand: {
    name: "ALTIPLANO",
    monogram: "A",
    tagline: "Viajes interprovinciales",
    since: "Desde 2009",
  },

  theme: {
    night: "#0b1624",
    navy: "#12233a",
    line: "#22364f",
    paper: "#f6f3ee",
    ink: "#0b1624",
    amber: "#f0a33a",
    mist: "#9fb0c4",
    display: "'Instrument Serif', Georgia, serif",
    body: "'Inter', system-ui, sans-serif",
  },

  contact: {
    whatsapp: "51900279980",
    phoneLabel: "900 279 980",
  },

  nav: [
    ["Rutas", "#rutas"],
    ["Servicios", "#servicios"],
    ["Terminales", "#terminales"],
    ["Ayuda", "#ayuda"],
  ],

  hero: {
    image: img("photo-1615977537948-607de7eb759e", 2400),
    kicker: "Ayacucho · Lima · Ica · Cusco · Apurímac",
    title: "Viaja por los Andes,<br><em>sin hacer cola.</em>",
    text: "Elige tu asiento, paga con Yape o tarjeta y recibe tu pasaje en el celular.",
  },

  // Tipos de servicio: multiplicador sobre la tarifa base de la ruta
  services: [
    { id: "eco", name: "Económico", seat: "Asiento reclinable 140°", factor: 1, perks: ["Baño a bordo", "Equipaje 20 kg"] },
    { id: "eje", name: "Ejecutivo", seat: "Semicama 160°", factor: 1.35, perks: ["Snack y bebida", "Pantalla individual", "Equipaje 25 kg"] },
    { id: "vip", name: "VIP Cama", seat: "Cama 180° · 1er piso", factor: 1.8, perks: ["Cena y desayuno", "Manta y almohada", "Cargador USB", "Equipaje 30 kg"] },
  ],

  // Rutas (se venden en ambos sentidos). base = tarifa económica en soles
  routes: [
    { from: "Ayacucho", to: "Lima", hours: 9, base: 70, departures: ["08:00", "19:30", "21:00", "22:30"], image: img("photo-1648862141926-bd1b7467672f", 1000) },
    { from: "Ayacucho", to: "Ica", hours: 7, base: 55, departures: ["09:00", "20:00", "22:00"], image: img("photo-1785810065232-ad3cb649547c", 1000) },
    { from: "Ayacucho", to: "Huancayo", hours: 6, base: 45, departures: ["07:30", "13:00", "21:30"], image: img("photo-1774284617436-51576f96833c", 1000) },
    { from: "Ayacucho", to: "Andahuaylas", hours: 5, base: 40, departures: ["06:30", "12:00", "20:30"], image: img("photo-1568507790497-847e2dbaccc8", 1000) },
    { from: "Ayacucho", to: "Cusco", hours: 14, base: 95, departures: ["18:00", "20:00"], image: img("photo-1738437275559-61e89ac5e344", 1000) },
    { from: "Abancay", to: "Cusco", hours: 4.5, base: 35, departures: ["06:00", "10:00", "14:00", "19:00"], image: img("photo-1774284590552-598a2d613768", 1000) },
  ],

  comfort: {
    label: "A bordo",
    title: "Duerme en el camino. Llega descansado.",
    text: "Buses de dos pisos con asientos cama, conductores que se relevan cada cuatro horas y monitoreo GPS durante todo el viaje.",
    image: img("photo-1759473434576-bcf2b4c01916", 1600),
    night: img("photo-1637749878212-a9da196039e0", 1200),
    stats: [["34", "salidas diarias"], ["7", "ciudades"], ["GPS", "en toda la flota"]],
  },

  terminals: [
    ["Ayacucho", "Terminal Terrestre de Huamanga · andén 6"],
    ["Lima", "Javier Prado Este · counter 14"],
    ["Ica", "Terminal de Ica · counter 3"],
    ["Huancayo", "Terminal Los Andes · andén 2"],
    ["Andahuaylas", "Av. Perú · oficina principal"],
    ["Abancay", "Terminal Terrestre de Abancay · counter 5"],
    ["Cusco", "Terminal Terrestre de Cusco · counter 21"],
  ],

  faq: [
    ["¿Con cuánta anticipación debo llegar?", "Te recomendamos llegar 45 minutos antes de la salida para el registro de equipaje."],
    ["¿Puedo cambiar la fecha de mi pasaje?", "Sí, sin costo hasta 24 horas antes del viaje, desde tu pasaje digital o por WhatsApp."],
    ["¿Viajan menores de edad?", "Desde los 3 años pagan pasaje. Menores sin sus padres necesitan permiso notarial."],
    ["¿Qué medios de pago aceptan?", "Yape, Plin, tarjetas de débito y crédito, y efectivo en counter."],
  ],
};
