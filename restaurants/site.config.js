// ─────────────────────────────────────────────────────────────
//  CONFIGURACIÓN DEL NEGOCIO
//  Para un cliente nuevo solo se edita este archivo:
//  marca, colores, fotos, carta, horarios y WhatsApp.
// ─────────────────────────────────────────────────────────────
const img = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export default {
  demo: {
    enabled: true,
    text: "Sitio de demostración · Negocio ficticio",
    credit: "Diseño y desarrollo: Richard Bruno",
    cta: "Quiero una web así",
    whatsapp: "51900279980",
    message: "Hola Richard, vi la web de demostración y quiero una para mi negocio",
  },

  brand: {
    name: "QORI",
    monogram: "Q",
    tagline: "Cocina de Altura",
    city: "Huamanga · Ayacucho",
    since: "Desde 2014",
  },

  theme: {
    ink: "#140b09",
    wine: "#4a1010",
    wineDeep: "#2a0807",
    cream: "#f2e8da",
    paper: "#faf5ee",
    gold: "#c6a26b",
    display: "'Cormorant Garamond', Georgia, serif",
    body: "'Manrope', system-ui, sans-serif",
  },

  contact: {
    whatsapp: "51900279980",
    phoneLabel: "900 279 980",
    address: "Centro histórico de Huamanga",
    mapsQuery: "Plaza de Armas Huamanga Ayacucho",
    instagram: "@qori.cocina",
    hours: [
      ["Martes — Sábado", "12:30 — 23:00"],
      ["Domingo", "12:30 — 17:00"],
      ["Lunes", "Cerrado"],
    ],
  },

  nav: [
    ["La casa", "#casa"],
    ["Carta", "#carta"],
    ["Galería", "#galeria"],
    ["Reservas", "#reservas"],
  ],

  hero: {
    image: img("photo-1469234496837-d0101f54be3e", 2200),
    kicker: "Restaurante · Bar de pisco",
    title: ["Sabores de los Andes,", "servidos con calma."],
    cta: ["Reservar mesa", "#reservas"],
    secondary: ["Ver la carta", "#carta"],
  },

  about: {
    label: "La casa",
    title: "Producto de altura, técnica de autor.",
    text: [
      "Trabajamos con agricultores de Huanta, Vilcashuamán y La Mar. Papas nativas, maíces de colores y ají panca que llegan cada mañana a nuestra cocina.",
      "Cada plato parte de una receta familiar y termina en una interpretación propia: menos adornos, más sabor.",
    ],
    image: img("photo-1663530761401-15eefb544889", 1400),
    detail: img("photo-1632913582499-381c7c798787", 900),
    stats: [
      ["12", "productores aliados"],
      ["38", "variedades de papa"],
      ["10", "años en Huamanga"],
    ],
  },

  signature: {
    label: "De la casa",
    title: "Platos de firma",
    items: [
      { name: "Trucha al rocoto", note: "Trucha de Huanta, hongos de pino y crema de rocoto", price: 46, image: img("photo-1593854989775-ae5e4d9e49e9", 1000) },
      { name: "Lomo al ají panca", note: "Puré de papa nativa y jugo de la casa", price: 54, image: img("photo-1695555438641-7ccdace35d78", 1000) },
      { name: "Mesa andina", note: "Para compartir: qapchi, causas, encurtidos y uchucuta", price: 68, image: img("photo-1746716447103-e1618bbd0669", 1000) },
    ],
  },

  menu: {
    label: "Carta",
    title: "Para compartir, o no.",
    sections: [
      { name: "Entradas", items: [
        ["Papa con qapchi", "Queso fresco, huacatay, papa nativa", 18],
        ["Tiradito de trucha", "Ají amarillo, choclo, cancha", 38],
        ["Causa de altura", "Trucha ahumada, huancaína", 32],
      ]},
      { name: "Fondos", items: [
        ["Puca picante", "Ají panca, maní tostado, chicharrón", 42],
        ["Lomo al ají panca", "Puré de papa nativa", 54],
        ["Cuy crocante", "Papa dorada, salsa de rocoto", 58],
      ]},
      { name: "Bar", items: [
        ["Pisco sour clásico", "Quebranta, limón, amargo de angostura", 24],
        ["Chicha morada de la casa", "Maíz morado, piña, canela", 12],
        ["Café de Ayacucho", "Filtrado, origen San Miguel", 10],
      ]},
    ],
  },

  quote: {
    text: "No cocinamos para impresionar. Cocinamos para que vuelvas.",
    author: "Chef de la casa",
  },

  gallery: [
    img("photo-1709548145082-04d0cde481d4", 1400),
    img("photo-1597188446702-9b16067ad718", 900),
    img("photo-1577219491135-ce391730fb2c", 900),
    img("photo-1743193143066-29d976eb6edd", 900),
    img("photo-1775513153018-0c7ac7899751", 900),
  ],

  // Cierre comercial: invita al dueño del negocio a escribir
  pitch: {
    label: "¿Tienes un restaurante, café o negocio?",
    title: "Tu negocio puede verse así.<br><em>Y recibir pedidos por WhatsApp.</em>",
    points: [
      ["Tu carta en línea", "Platos, precios y fotos que actualizas en minutos."],
      ["Reservas y pedidos", "Llegan directo a tu WhatsApp, sin comisiones."],
      ["Apareces en Google", "Ubicación en Google Maps y horarios siempre visibles."],
      ["Lista en días", "Con tu marca, tus fotos y tu dominio propio."],
    ],
    cta: "Escríbeme por WhatsApp",
    whatsapp: "51900279980",
    phoneLabel: "900 279 980",
    message: "Hola Richard, vi la web del restaurante y quiero una así para mi negocio",
    credit: "Richard Bruno · Ingeniero de Sistemas · Ayacucho, Apurímac, Ica y todo el Perú",
  },

  reserve: {
    label: "Reservas",
    title: "Tu mesa te espera.",
    text: "Reserva en un minuto por WhatsApp. Para grupos de más de 8 personas o eventos privados, escríbenos con anticipación.",
    image: img("photo-1770816307454-892c27fc625e", 2000),
    message: "Hola Richard, probé la reserva en tu web de demostración de restaurante y quiero una web así para mi negocio",
  },
};
