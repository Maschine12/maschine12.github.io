// Secciones independientes: cada una recibe la config y devuelve HTML.
const cities = (routes) =>
  [...new Set(routes.flatMap((r) => [r.from, r.to]))].sort();
const money = (n) => `S/ ${Math.round(n)}`;
const dur = (h) => `${Math.floor(h)} h${h % 1 ? " 30 min" : ""}`;

export const header = ({ brand, nav }) => `
<header class="nav" data-nav>
  <a class="nav__brand" href="#top"><span class="mono">${brand.monogram}</span><span>${brand.name}</span></a>
  <nav class="nav__links">${nav.map(([t, h]) => `<a href="${h}">${t}</a>`).join("")}</nav>
  <a class="nav__cta" href="#top" data-focus-search>Comprar pasaje</a>
</header>`;

export const hero = ({ hero, routes }) => {
  const opts = cities(routes).map((c) => `<option>${c}</option>`).join("");
  return `
<section class="hero" id="top" style="--bg:url('${hero.image}')">
  <div class="hero__veil"></div>
  <div class="hero__copy">
    <p class="kicker reveal">${hero.kicker}</p>
    <h1 class="hero__title reveal">${hero.title}</h1>
    <p class="hero__text reveal">${hero.text}</p>
  </div>
  <form class="search reveal" data-search>
    <label><span>Origen</span><select name="from">${opts}</select></label>
    <button type="button" class="search__swap" data-swap aria-label="Invertir ruta">⇄</button>
    <label><span>Destino</span><select name="to">${opts}</select></label>
    <label><span>Fecha de viaje</span><input type="date" name="date"></label>
    <label class="search__pax"><span>Pasajeros</span><select name="pax">${[1, 2, 3, 4, 5].map((n) => `<option>${n}</option>`).join("")}</select></label>
    <button class="search__go" type="submit">Buscar pasajes</button>
  </form>
</section>`;
};

export const results = () => `
<section class="results" id="resultados" hidden>
  <div class="results__head">
    <div>
      <p class="label">Salidas disponibles</p>
      <h2 class="h2" data-results-title></h2>
    </div>
    <p class="results__date" data-results-date></p>
  </div>
  <div class="trips" data-trips></div>
  <div class="booking" data-booking hidden>
    <div class="booking__bus">
      <div class="bus__legend"><span class="s s--free"></span>Libre <span class="s s--taken"></span>Ocupado <span class="s s--mine"></span>Tu elección</div>
      <div class="bus">
        <div class="bus__front">Conductor</div>
        <div class="bus__seats" data-seats></div>
      </div>
    </div>
    <aside class="ticket">
      <p class="label">Tu pasaje</p>
      <dl data-ticket></dl>
      <label class="ticket__name"><span>Nombre del pasajero</span><input data-name placeholder="Como figura en tu DNI"></label>
      <button class="btn btn--amber" data-confirm disabled>Elige tu asiento</button>
      <p class="ticket__pay">Pago con Yape, Plin o tarjeta · Pasaje digital al instante</p>
    </aside>
  </div>
</section>`;

export const routesSection = ({ routes, services }) => `
<section class="routes" id="rutas">
  <div class="sec-head">
    <p class="label reveal">Rutas</p>
    <h2 class="h2 reveal">Hacia donde vayas,<br><em>salimos todos los días.</em></h2>
  </div>
  <div class="routes__grid">
    ${routes.map((r) => `
    <button class="route reveal" data-pick="${r.from}|${r.to}">
      <div class="route__img"><img src="${r.image}" alt="" loading="lazy"></div>
      <div class="route__meta">
        <h3>${r.from} <span>→</span> ${r.to}</h3>
        <p>${dur(r.hours)} · ${r.departures.length} salidas diarias</p>
        <b>desde ${money(r.base * services[0].factor)}</b>
      </div>
    </button>`).join("")}
  </div>
</section>`;

export const servicesSection = ({ services }) => `
<section class="services" id="servicios">
  <div class="sec-head sec-head--light">
    <p class="label reveal">Servicios</p>
    <h2 class="h2 reveal">Elige cómo quieres viajar.</h2>
  </div>
  <div class="services__grid">
    ${services.map((s, i) => `
    <article class="svc reveal">
      <span class="svc__n">0${i + 1}</span>
      <h3>${s.name}</h3>
      <p class="svc__seat">${s.seat}</p>
      <ul>${s.perks.map((p) => `<li>${p}</li>`).join("")}</ul>
    </article>`).join("")}
  </div>
</section>`;

export const comfort = ({ comfort }) => `
<section class="comfort">
  <div class="comfort__media reveal"><img src="${comfort.image}" alt="" loading="lazy"></div>
  <div class="comfort__copy">
    <p class="label reveal">${comfort.label}</p>
    <h2 class="h2 reveal">${comfort.title}</h2>
    <p class="body reveal">${comfort.text}</p>
    <dl class="stats reveal">${comfort.stats.map(([n, l]) => `<div><dt>${n}</dt><dd>${l}</dd></div>`).join("")}</dl>
  </div>
  <div class="comfort__night reveal"><img src="${comfort.night}" alt="" loading="lazy"></div>
</section>`;

export const terminals = ({ terminals }) => `
<section class="terminals" id="terminales">
  <div class="sec-head">
    <p class="label reveal">Terminales</p>
    <h2 class="h2 reveal">Dónde embarcar.</h2>
  </div>
  <ul class="term">${terminals.map(([c, a]) => `<li class="reveal"><b>${c}</b><span>${a}</span></li>`).join("")}</ul>
</section>`;

export const faq = ({ faq, contact }) => `
<section class="faq" id="ayuda">
  <div>
    <p class="label reveal">Ayuda</p>
    <h2 class="h2 reveal">Preguntas frecuentes.</h2>
    <p class="body reveal">¿Otra duda? Escríbenos al ${contact.phoneLabel}, te respondemos en minutos.</p>
  </div>
  <div class="faq__list">
    ${faq.map(([q, a]) => `<details class="reveal"><summary>${q}</summary><p>${a}</p></details>`).join("")}
  </div>
</section>`;

export const footer = ({ brand }) => `
<footer class="foot"><span class="mono">${brand.monogram}</span><p>${brand.name} · ${brand.tagline} · ${brand.since}</p></footer>`;

export const demoBar = ({ demo }) =>
  demo?.enabled ? `
<aside class="demo"><span>${demo.text}</span><span class="demo__sep">·</span><span>${demo.credit}</span>
<a href="https://wa.me/${demo.whatsapp}?text=${encodeURIComponent(demo.message)}" target="_blank" rel="noopener">${demo.cta}</a></aside>` : "";
