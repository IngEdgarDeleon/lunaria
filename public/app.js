// app.js — Lógica de Lunaria: registros, predicción del ciclo y calendario.
const API = "/api/periodos";
const $ = (s) => document.querySelector(s);

let periodos = [];
let resumen = null;
let calYear, calMonth; // mes visible en el calendario

// ---------- Utilidades de fecha ----------
const MS_DIA = 86400000;
const parseFecha = (str) => new Date(str + "T00:00:00");
const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDias = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };
const diffDias = (a, b) => Math.round((b - a) / MS_DIA);
function hoyFecha() { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }

// ---------- Servidor ----------
async function cargar() {
  try {
    const res = await fetch(API);
    if (!res.ok) throw new Error("No se pudieron cargar los datos");
    periodos = await res.json();
    calcularResumen();
    render();
  } catch (err) {
    console.error(err);
    $("#hero-next").textContent = "No se pudo conectar con el servidor. Intenta recargar la página.";
  }
}
async function crear(datos) {
  const res = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) });
  if (res.ok) await cargar();
  else alert((await res.json()).error || "No se pudo guardar");
}
async function borrar(id) {
  if (!confirm("¿Deseas eliminar este registro?")) return;
  const res = await fetch(`${API}/${id}`, { method: "DELETE" });
  if (res.ok) await cargar();
  else alert("No se pudo eliminar el registro");
}

// ---------- Cálculo del ciclo ----------
function calcularResumen() {
  if (periodos.length === 0) { resumen = null; return; }

  // ordenar ascendente por fecha
  const orden = [...periodos].sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio));
  const inicios = orden.map((p) => parseFecha(p.fecha_inicio));

  // ciclo promedio (distancia entre inicios consecutivos, filtrando valores atípicos)
  const ciclos = [];
  for (let i = 1; i < inicios.length; i++) {
    const d = diffDias(inicios[i - 1], inicios[i]);
    if (d >= 15 && d <= 60) ciclos.push(d);
  }
  const cicloProm = ciclos.length ? Math.round(ciclos.reduce((a, b) => a + b, 0) / ciclos.length) : 28;
  const durProm = Math.round(orden.reduce((a, p) => a + (p.duracion || 5), 0) / orden.length) || 5;

  const ultimoInicio = inicios[inicios.length - 1];
  const hoy = hoyFecha();

  // próximo periodo: avanzar en ciclos hasta caer en el futuro (o el más cercano)
  let proximo = addDias(ultimoInicio, cicloProm);
  while (proximo < hoy) proximo = addDias(proximo, cicloProm);

  const ovulacion = addDias(proximo, -14);
  const fertilIni = addDias(ovulacion, -5);
  const fertilFin = addDias(ovulacion, 1);

  const diasDesdeUltimo = diffDias(ultimoInicio, hoy);
  const diaCiclo = diasDesdeUltimo < 0 ? 1 : (diasDesdeUltimo % cicloProm) + 1;

  resumen = {
    orden, cicloProm, durProm, ultimoInicio, proximo, ovulacion, fertilIni, fertilFin,
    diaCiclo, diasParaProximo: diffDias(hoy, proximo),
  };
}

// Devuelve el tipo de un día dado ('periodo' | 'ovul' | 'pred' | 'fertil' | null)
function tipoDia(d) {
  if (!resumen) return null;
  // periodos registrados
  for (const p of resumen.orden) {
    const ini = parseFecha(p.fecha_inicio);
    const fin = addDias(ini, (p.duracion || 5) - 1);
    if (d >= ini && d <= fin) return "periodo";
  }
  // ovulación
  if (fmt(d) === fmt(resumen.ovulacion)) return "ovul";
  // próximo periodo estimado
  const predFin = addDias(resumen.proximo, resumen.durProm - 1);
  if (d >= resumen.proximo && d <= predFin) return "pred";
  // ventana fértil
  if (d >= resumen.fertilIni && d <= resumen.fertilFin) return "fertil";
  return null;
}

function nombreFase() {
  if (!resumen) return "Registra tu periodo";
  const hoy = hoyFecha();
  const t = tipoDia(hoy);
  if (t === "periodo") return "Menstruación 🩸";
  if (t === "ovul") return "Ovulación 🌸";
  if (t === "fertil") return "Días fértiles 🌱";
  return hoy < resumen.fertilIni ? "Fase folicular ✨" : "Fase lútea 🌙";
}

// ---------- Render ----------
function render() {
  renderHero();
  renderStats();
  renderCalendario();
  renderHistorial();
}

function renderHero() {
  if (!resumen) {
    $("#ring-day").textContent = "—";
    $("#phase-badge").textContent = "Registra tu periodo";
    $("#hero-next").textContent = "Marca la fecha en que inició tu último periodo para calcular tus predicciones.";
    return;
  }
  $("#ring-day").textContent = resumen.diaCiclo;
  $("#phase-badge").textContent = nombreFase();
  const f = resumen.proximo.toLocaleDateString("es-DO", { day: "numeric", month: "long" });
  const dias = resumen.diasParaProximo;
  $("#hero-next").innerHTML = dias === 0
    ? "Tu periodo podría comenzar <b>hoy</b>."
    : `Tu próximo periodo es el <b>${f}</b> (en <b>${dias}</b> día${dias === 1 ? "" : "s"}).`;
}

function renderStats() {
  $("#stat-next").textContent = resumen ? resumen.diasParaProximo : "—";
  $("#stat-cycle").textContent = resumen ? resumen.cicloProm : "—";
  $("#stat-dur").textContent = resumen ? resumen.durProm : "—";
}

function renderCalendario() {
  const grid = $("#cal-grid");
  grid.innerHTML = "";
  const primero = new Date(calYear, calMonth, 1);
  $("#cal-titulo").textContent = primero.toLocaleDateString("es-DO", { month: "long", year: "numeric" });

  const offset = (primero.getDay() + 6) % 7; // lunes = 0
  const dias = new Date(calYear, calMonth + 1, 0).getDate();
  const hoy = hoyFecha();

  for (let i = 0; i < offset; i++) {
    const c = document.createElement("div");
    c.className = "cal-celda vacia";
    grid.appendChild(c);
  }
  for (let d = 1; d <= dias; d++) {
    const fecha = new Date(calYear, calMonth, d);
    const c = document.createElement("div");
    c.className = "cal-celda";
    const t = tipoDia(fecha);
    if (t) c.classList.add(t);
    if (fmt(fecha) === fmt(hoy)) c.classList.add("hoy");
    c.textContent = d;
    grid.appendChild(c);
  }
}

function renderHistorial() {
  const cont = $("#historial");
  cont.innerHTML = "";
  $("#vacio").hidden = periodos.length !== 0;

  for (const p of periodos) {
    const fecha = parseFecha(p.fecha_inicio).toLocaleDateString("es-DO", { day: "numeric", month: "long", year: "numeric" });
    const el = document.createElement("div");
    el.className = "reg";
    el.innerHTML = `
      <span class="reg-icono">🩸</span>
      <div class="reg-info">
        <div class="reg-fecha"></div>
        <div class="reg-meta">Duración: ${p.duracion} día${p.duracion === 1 ? "" : "s"}</div>
      </div>
      <button class="reg-borrar" aria-label="Eliminar">🗑️</button>`;
    el.querySelector(".reg-fecha").textContent = fecha;
    el.querySelector(".reg-borrar").addEventListener("click", () => borrar(p.id));
    cont.appendChild(el);
  }
}

// ---------- Eventos ----------
$("#form-periodo").addEventListener("submit", (e) => {
  e.preventDefault();
  const fecha_inicio = $("#fecha_inicio").value;
  const duracion = Number($("#duracion").value) || 5;
  if (!fecha_inicio) return;
  crear({ fecha_inicio, duracion });
  e.target.reset();
  $("#duracion").value = 5;
});

$("#prev-mes").addEventListener("click", () => {
  calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; }
  renderCalendario();
});
$("#next-mes").addEventListener("click", () => {
  calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; }
  renderCalendario();
});

// ---------- Inicio ----------
const ahora = new Date();
calYear = ahora.getFullYear();
calMonth = ahora.getMonth();
$("#fecha_inicio").value = fmt(hoyFecha());
cargar();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/service-worker.js"));
}
