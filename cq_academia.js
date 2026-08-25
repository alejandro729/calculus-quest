function extra(html) {
  document.getElementById("extra-contenido").innerHTML =
    '<div class="tarjeta">' + html + "</div>";
  mostrar("p-extra");
}

function cargarLes() {
  try { return JSON.parse(localStorage.getItem("cq_les")) || []; }
  catch (e) { return []; }
}

function abrirAcademia() {
  cargar();
  const hechas = cargarLes();
  let h = "<h2>📚 Academia: aprende desde cero</h2>" +
    "<p class='progreso-linea'>Lee las paginas de cada leccion y gana +25 XP al terminarla</p>";
  window.LECCIONES.forEach((L, i) => {
    const done = hechas.includes(i);
    h += "<button class='opcion' style='margin-top:10px' onclick='verLeccion(" + i + ")'>" +
      (done ? "✅ " : "📖 ") + L.titulo + "</button>";
  });
  h += "<div class='centro' style='margin-top:14px'>" +
    "<button class='btn gris' onclick='iniciar()'>Mapa</button></div>";
  extra(h);
}

let cfgLes = null;

function verLeccion(i) {
  cfgLes = { li: i, pg: 0 };
  pintarPagina();
}

function pintarPagina() {
  const L = LECCIONES[cfgLes.li];
  const P = L.paginas[cfgLes.pg];
  let h = "<h2>" + L.titulo + "</h2>" +
    "<p class='pregunta-num'>PAGINA " + (cfgLes.pg + 1) + " / " + L.paginas.length + "</p>" +
    "<h3 style='color:#ffe57f;margin:12px 0'>" + P.t + "</h3>" +
    "<p style='line-height:1.6;font-size:16px'>" + P.x + "</p>" +
    "<p style='margin-top:14px;padding:12px;background:rgba(0,229,255,.08);" +
    "border-radius:10px;border:1px solid rgba(0,229,255,.3)'>" + P.e + "</p>" +
    "<div class='centro' style='margin-top:16px'>";
  if (cfgLes.pg > 0)
    h += "<button class='btn gris' onclick='pagAnt()'>&lt; Anterior</button> ";
  if (cfgLes.pg < L.paginas.length - 1)
    h += "<button class='btn verde' onclick='pagSig()'>Siguiente &gt;</button>";
  else
    h += "<button class='btn verde' onclick='terminarLeccion()'>Termine la leccion</button>";
  extra(h + "</div>");
}

function pagSig() { cfgLes.pg++; pintarPagina(); }
function pagAnt() { cfgLes.pg--; pintarPagina(); }

function terminarLeccion() {
  let h = cargarLes();
  if (!h.includes(cfgLes.li)) h.push(cfgLes.li);
  localStorage.setItem("cq_les", JSON.stringify(h));
  estado.xp += 25;
  guardar();
  abrirAcademia();
}
