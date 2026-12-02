// Cada sección es un módulo independiente: recibe la config y devuelve HTML.
// Para otro rubro (hotel, clínica, tienda) se reemplazan o reordenan módulos.

const wa = (num, text) =>
  `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
const money = (n) => `S/ ${n}`;

export const header = ({ brand, nav }) => `
<header class="nav" data-nav>
  <a class="nav__brand" href="#top" aria-label="${brand.name}">
    <span class="mono">${brand.monogram}</span><span class="nav__name">${brand.name}</span>
  </a>
  <nav class="nav__links">${nav.map(([t, h]) => `<a href="${h}">${t}</a>`).join("")}</nav>
  <a class="nav__cta" href="#reservas">Reservar</a>
</header>`;

export const hero = ({ hero, brand }) => `
<section class="hero" id="top" style="--bg:url('${hero.image}')">
  <div class="hero__veil"></div>
  <div class="hero__inner">
    <p class="kicker reveal">${hero.kicker}</p>
    <span class="hero__mono reveal">${brand.monogram}</span>
    <h1 class="hero__brand reveal">${brand.name}</h1>
    <p class="hero__tag reveal">${brand.tagline}</p>
    <h2 class="hero__title reveal">${hero.title.join("<br>")}</h2>
    <div class="hero__actions reveal">
      <a class="btn btn--light" href="${hero.cta[1]}">${hero.cta[0]}</a>
      <a class="link" href="${hero.secondary[1]}">${hero.secondary[0]}</a>
    </div>
  </div>
  <div class="hero__foot"><span>${brand.city}</span><span>${brand.since}</span></div>
</section>`;

export const about = ({ about }) => `
<section class="about" id="casa">
  <div class="about__media reveal">
    <img src="${about.image}" alt="" loading="lazy">
    <img class="about__detail" src="${about.detail}" alt="" loading="lazy">
  </div>
  <div class="about__copy">
    <p class="label reveal">${about.label}</p>
    <h2 class="h2 reveal">${about.title}</h2>
    ${about.text.map((p) => `<p class="body reveal">${p}</p>`).join("")}
    <dl class="stats reveal">
      ${about.stats.map(([n, l]) => `<div><dt>${n}</dt><dd>${l}</dd></div>`).join("")}
    </dl>
  </div>
</section>`;

export const signature = ({ signature }) => `
<section class="sig">
  <div class="sec-head">
    <p class="label reveal">${signature.label}</p>
    <h2 class="h2 reveal">${signature.title}</h2>
  </div>
  <div class="sig__grid">
    ${signature.items.map((d, i) => `
    <article class="dish reveal">
      <div class="dish__img"><img src="${d.image}" alt="${d.name}" loading="lazy"></div>
      <div class="dish__meta">
        <span class="dish__n">0${i + 1}</span>
        <h3>${d.name}</h3>
        <p>${d.note}</p>
        <span class="dish__price">${money(d.price)}</span>
      </div>
    </article>`).join("")}
  </div>
</section>`;

export const menu = ({ menu }) => `
<section class="menu" id="carta">
  <div class="sec-head sec-head--light">
    <p class="label reveal">${menu.label}</p>
    <h2 class="h2 reveal">${menu.title}</h2>
  </div>
  <div class="menu__cols">
    ${menu.sections.map((s) => `
    <div class="menu__col reveal">
      <h3 class="menu__cat">${s.name}</h3>
      <ul>
        ${s.items.map(([n, d, p]) => `
        <li><div class="menu__row"><span>${n}</span><i></i><b>${money(p)}</b></div><small>${d}</small></li>`).join("")}
      </ul>
    </div>`).join("")}
  </div>
</section>`;

export const quote = ({ quote }) => `
<section class="quote">
  <blockquote class="reveal">“${quote.text}”</blockquote>
  <cite class="reveal">— ${quote.author}</cite>
</section>`;

export const gallery = ({ gallery }) => `
<section class="gallery" id="galeria">
  ${gallery.map((src, i) => `<figure class="g g--${i} reveal"><img src="${src}" alt="" loading="lazy"></figure>`).join("")}
</section>`;

export const reserve = ({ reserve, contact }) => `
<section class="reserve" id="reservas" style="--bg:url('${reserve.image}')">
  <div class="reserve__veil"></div>
  <div class="reserve__card reveal">
    <p class="label">${reserve.label}</p>
    <h2 class="h2">${reserve.title}</h2>
    <p class="body">${reserve.text}</p>
    <a class="btn" href="${wa(contact.whatsapp, reserve.message)}" target="_blank" rel="noopener">Reservar por WhatsApp</a>
    <p class="reserve__phone">o llámanos al ${contact.phoneLabel}</p>
  </div>
</section>`;

export const visit = ({ contact, brand }) => `
<section class="visit">
  <div class="visit__info">
    <p class="label reveal">Visítanos</p>
    <h2 class="h2 reveal">${contact.address}</h2>
    <table class="hours reveal">
      ${contact.hours.map(([d, h]) => `<tr><td>${d}</td><td>${h}</td></tr>`).join("")}
    </table>
    <p class="body reveal">${contact.instagram}</p>
  </div>
  <iframe class="visit__map reveal" loading="lazy" title="Mapa de ${brand.name}"
    src="https://www.google.com/maps?q=${encodeURIComponent(contact.mapsQuery)}&output=embed"></iframe>
</section>`;

export const pitch = ({ pitch }) => pitch ? `
<section class="pitch" id="tu-web">
  <div class="pitch__head">
    <p class="label reveal">${pitch.label}</p>
    <h2 class="h2 reveal">${pitch.title}</h2>
  </div>
  <ol class="pitch__list">
    ${pitch.points.map(([t, d], i) => `<li class="reveal"><span>0${i + 1}</span><b>${t}</b><p>${d}</p></li>`).join("")}
  </ol>
  <div class="pitch__cta reveal">
    <a class="btn btn--gold" href="${wa(pitch.whatsapp, pitch.message)}" target="_blank" rel="noopener">${pitch.cta}</a>
    <p>${pitch.phoneLabel}<br><small>${pitch.credit}</small></p>
  </div>
</section>` : "";

export const footer = ({ brand }) => `
<footer class="foot">
  <span class="mono mono--sm">${brand.monogram}</span>
  <p>${brand.name} · ${brand.tagline} · ${brand.city}</p>
</footer>`;

export const demoBar = ({ demo }) =>
  demo?.enabled ? `
<aside class="demo">
  <span>${demo.text}</span><span class="demo__sep">·</span><span>${demo.credit}</span>
  <a href="${wa(demo.whatsapp, demo.message)}" target="_blank" rel="noopener">${demo.cta}</a>
</aside>` : "";
