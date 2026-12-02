// Flujo de compra: buscar ruta → elegir salida → elegir asiento → reservar.
// En la versión real esto se conecta a la base de datos y a la pasarela de pago.

const $ = (s, el = document) => el.querySelector(s);
const money = (n) => `S/ ${Math.round(n)}`;

// Asientos ocupados "simulados" pero estables para cada salida
function takenSeats(key, total) {
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const taken = new Set();
  // entre 25% y 70% del bus ocupado
  const n = Math.round(total * (0.25 + (h % 45) / 100));
  for (let i = 0; taken.size < n && i < total * 20; i++) {
    h = (Math.imul(h, 1103515245) + 12345) >>> 0;
    taken.add(1 + ((h >>> 8) % total));
  }
  return taken;
}

const addHours = (time, h) => {
  const [hh, mm] = time.split(":").map(Number);
  const t = hh * 60 + mm + Math.round(h * 60);
  const d = Math.floor(t / 1440);
  const r = t % 1440;
  return `${String(Math.floor(r / 60)).padStart(2, "0")}:${String(r % 60).padStart(2, "0")}${d ? ` <small>+${d}</small>` : ""}`;
};

export function initBooking(config) {
  const form = $("[data-search]");
  const section = $("#resultados");
  const trips = $("[data-trips]");
  const booking = $("[data-booking]");
  const seatsEl = $("[data-seats]");
  const ticket = $("[data-ticket]");
  const confirm = $("[data-confirm]");
  const nameInput = $("[data-name]");
  const state = { route: null, reversed: false, date: "", pax: 1, trip: null, service: null, seats: new Set() };

  const tomorrow = new Date(Date.now() + 864e5);
  form.date.value = tomorrow.toISOString().slice(0, 10);
  form.date.min = new Date().toISOString().slice(0, 10);
  form.from.value = "Ayacucho";
  form.to.value = "Lima";

  $("[data-swap]").onclick = () => ([form.from.value, form.to.value] = [form.to.value, form.from.value]);
  document.querySelectorAll("[data-focus-search]").forEach((a) =>
    a.addEventListener("click", () => setTimeout(() => form.from.focus(), 400)));

  document.querySelectorAll("[data-pick]").forEach((b) =>
    b.addEventListener("click", () => {
      const [f, t] = b.dataset.pick.split("|");
      form.from.value = f; form.to.value = t;
      form.requestSubmit();
    }));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form.from.value, t = form.to.value;
    const route = config.routes.find((r) => (r.from === f && r.to === t) || (r.from === t && r.to === f));
    state.route = route; state.reversed = route && route.from !== f;
    state.date = form.date.value; state.pax = +form.pax.value;
    section.hidden = false; booking.hidden = true;
    $("[data-results-title]").innerHTML = `${f} <em>→</em> ${t}`;
    const d = new Date(state.date + "T12:00");
    $("[data-results-date]").textContent = d.toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" });
    renderTrips();
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  function renderTrips() {
    const r = state.route;
    if (!r) {
      trips.innerHTML = `<p class="trips__none">Por ahora no tenemos salidas directas en esta ruta. Escríbenos y te ayudamos a armar tu viaje.</p>`;
      return;
    }
    trips.innerHTML = r.departures.flatMap((time) =>
      config.services.map((s) => {
        const key = `${r.from}${r.to}${state.date}${time}${s.id}`;
        const free = (s.id === "vip" ? 12 : 40) - takenSeats(key, s.id === "vip" ? 12 : 40).size;
        return `
        <div class="trip">
          <div class="trip__time"><b>${time}</b><span>${addHours(time, r.hours)}</span></div>
          <div class="trip__svc"><b>${s.name}</b><span>${s.seat}</span></div>
          <div class="trip__left ${free < 6 ? "is-low" : ""}">${free} asientos libres</div>
          <div class="trip__price">${money(r.base * s.factor)}</div>
          <button class="btn btn--line" data-trip="${time}|${s.id}">Elegir asiento</button>
        </div>`;
      })).join("");
    trips.querySelectorAll("[data-trip]").forEach((b) => b.addEventListener("click", () => {
      trips.querySelectorAll(".trip").forEach((t) => t.classList.remove("is-active"));
      b.closest(".trip").classList.add("is-active");
      const [time, sid] = b.dataset.trip.split("|");
      state.trip = time; state.service = config.services.find((s) => s.id === sid); state.seats.clear();
      renderSeats(); booking.hidden = false;
      booking.scrollIntoView({ behavior: "smooth", block: "center" });
    }));
  }

  function renderSeats() {
    const vip = state.service.id === "vip";
    const total = vip ? 12 : 40;
    const r = state.route;
    const taken = takenSeats(`${r.from}${r.to}${state.date}${state.trip}${state.service.id}`, total);
    seatsEl.className = `bus__seats ${vip ? "is-vip" : ""}`;
    let html = "";
    for (let n = 1; n <= total; n++) {
      const cls = taken.has(n) ? "seat is-taken" : "seat";
      html += `<button class="${cls}" data-seat="${n}" ${taken.has(n) ? "disabled" : ""}>${n}</button>`;
    }
    seatsEl.innerHTML = html;
    seatsEl.querySelectorAll(".seat:not(.is-taken)").forEach((b) => b.addEventListener("click", () => {
      const n = +b.dataset.seat;
      if (state.seats.has(n)) state.seats.delete(n);
      else if (state.seats.size < state.pax) state.seats.add(n);
      else { const first = [...state.seats][0]; state.seats.delete(first); seatsEl.querySelector(`[data-seat="${first}"]`).classList.remove("is-mine"); state.seats.add(n); }
      b.classList.toggle("is-mine", state.seats.has(n));
      renderTicket();
    }));
    renderTicket();
  }

  function renderTicket() {
    const r = state.route, s = state.service;
    const [f, t] = state.reversed ? [r.to, r.from] : [r.from, r.to];
    const price = r.base * s.factor;
    const seats = [...state.seats].sort((a, b) => a - b);
    ticket.innerHTML = `
      <div><dt>Ruta</dt><dd>${f} → ${t}</dd></div>
      <div><dt>Salida</dt><dd>${state.date.split("-").reverse().join("/")} · ${state.trip}</dd></div>
      <div><dt>Servicio</dt><dd>${s.name}</dd></div>
      <div><dt>Asientos</dt><dd>${seats.length ? seats.join(", ") : `Elige ${state.pax}`}</dd></div>
      <div class="ticket__total"><dt>Total</dt><dd>${money(price * state.pax)}</dd></div>`;
    const ready = seats.length === state.pax;
    confirm.disabled = !ready;
    confirm.textContent = ready ? "Reservar y pagar" : `Elige ${state.pax - seats.length} asiento${state.pax - seats.length > 1 ? "s" : ""}`;
    confirm.onclick = () => {
      const msg = `Hola, quiero reservar:\n${f} → ${t}\n${state.date.split("-").reverse().join("/")} · ${state.trip} · ${s.name}\nAsientos: ${seats.join(", ")}\nPasajero: ${nameInput.value || "—"}\nTotal: ${money(price * state.pax)}\n[reserva desde la web de demostración]`;
      window.open(`https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    };
  }
}
