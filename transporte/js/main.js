import config from "../site.config.js";
import * as S from "./sections.js";
import { initBooking } from "./booking.js";

// Orden de la página: se reordena o recorta según la empresa.
const LAYOUT = ["header", "hero", "results", "routesSection", "servicesSection", "comfort", "terminals", "faq", "footer", "demoBar"];

const r = document.documentElement.style;
Object.entries(config.theme).forEach(([k, v]) => r.setProperty(`--${k}`, v));
document.title = `${config.brand.name} · ${config.brand.tagline}`;
document.getElementById("app").innerHTML = LAYOUT.map((k) => S[k](config)).join("");

initBooking(config);

const io = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
const nav = document.querySelector("[data-nav]");
const onScroll = () => nav.classList.toggle("nav--solid", scrollY > 60);
addEventListener("scroll", onScroll, { passive: true });
onScroll();
