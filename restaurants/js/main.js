import config from "../site.config.js";
import * as S from "./sections.js";

// Orden de la página: se reordena o recorta según el rubro del cliente.
const LAYOUT = ["header", "hero", "about", "signature", "menu", "quote", "gallery", "reserve", "visit", "pitch", "footer", "demoBar"];

function applyTheme(t) {
  const r = document.documentElement.style;
  Object.entries(t).forEach(([k, v]) => r.setProperty(`--${k}`, v));
}

function render() {
  applyTheme(config.theme);
  document.title = `${config.brand.name} · ${config.brand.tagline}`;
  document.getElementById("app").innerHTML = LAYOUT.map((k) => S[k](config)).join("");
}

function interactions() {
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  const nav = document.querySelector("[data-nav]");
  const onScroll = () => nav.classList.toggle("nav--solid", scrollY > 60);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

render();
interactions();
