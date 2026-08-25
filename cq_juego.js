const MUNDOS = [
  ...(window.MUNDOS_A || []),
  ...(window.MUNDOS_B || []),
  ...(window.MUNDOS_B2 || []),
  ...(window.MUNDOS_C || [])
];

let estado = null;
let cfg = null;

function cargar() {
  try { estado = JSON.parse(localStorage.getItem("cq")); } catch (e) { estado = null; }
  if (!estado || !Array.isArray(estado.hechos)) estado = { xp: 0, rachaMax: 0, hechos: [] };
}

function guardar() {
  localStorage.setItem("cq", JSON.stringify(estado));
}

function mostrar(id) {
  document.querySelectorAll(".pantalla").forEach(p => p.classList.remove("activa"));
  document.getElementById(id).classList.add("activa");
}

function iniciar() {
  cargar();
  const s = document.getElementById("saludo-guardado");
  s.textContent = estado.xp ? ("Progreso guardado: " + estado.xp + " XP") : "";
  pintarMapa();
  mostrar("p-mapa");
}

function borrarProgreso() {
  if (confirm("Borrar todo el progreso?")) {
    estado = { xp: 0, rachaMax: 0, hechos: [] };
    guardar();
    iniciar();
  }
}

function pintarMapa() {
  document.getElementById("hud-xp").textContent = estado.xp;
  document.getElementById("hud-medallas").textContent = estado.hechos.length + "/" + MUNDOS.length;
  document.getElementById("hud-racha").textContent = estado.rachaMax;
  const c = document.getElementById("lista-mundos");
  c.innerHTML = "";
  MUNDOS.forEach((m, i) => {
    const hecho = estado.hechos.includes(i);
    const bloqueado = i > 0 && !estado.hechos.includes(i - 1);
    const d = document.createElement("div");
    d.className = "mundo" + (bloqueado ? " bloqueado" : "");
    d.innerHTML =
      '<span class="insignia">' + (hecho ? "🏅" : "") + "</span>" +
      '<div class="icono">' + (bloqueado ? "🔒" : m.icono) + "</div>" +
      "<h3>" + m.nombre + "</h3><p>" +
      (bloqueado ? "Completa el reino anterior" : "Jefe: " + m.jefe) + "</p>";
    if (!bloqueado) d.onclick = function () { abrirPergamino(i); };
    c.appendChild(d);
  });
}
