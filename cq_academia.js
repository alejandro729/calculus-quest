function extra(html) {
  document.getElementById("extra-contenido").innerHTML =
    '<div class="tarjeta">' + html + "</div>";
  mostrar("p-extra");
  reMj("#extra-contenido");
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
  else {
    if (L.prac && L.prac.length)
      h += "<button class='btn' onclick='practicarLeccion()'>⚡ Practica</button> ";
    h += "<button class='btn verde' onclick='terminarLeccion()'>Terminar leccion (+25 XP)</button>";
  }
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

let cfgPrac = null;

function practicarLeccion() {
  const L = LECCIONES[cfgLes.li];
  const base = L.prac.map(function (pp) {
    let ops = pp.ops ? pp.ops.slice() : [pp.c].concat(pp.o);
    for (let i = ops.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = ops[i]; ops[i] = ops[j]; ops[j] = t;
    }
    const ok = pp.ok !== undefined ? ops.indexOf(pp.ops[pp.ok]) : ops.indexOf(pp.c);
    return { q: pp.q, x: pp.x, ops: ops, ok: ok };
  });
  cfgPrac = { pregs: base, idx: 0, score: 0 };
  pintarPrac();
}

function pintarPrac() {
  const P = cfgPrac;
  if (P.idx >= P.pregs.length) { finPrac(); return; }
  const p = P.pregs[P.idx];
  let h =
    "<h2>⚡ Practica: " + LECCIONES[cfgLes.li].titulo + "</h2>" +
    "<p class='pregunta-num'>EJERCICIO " + (P.idx + 1) + " / " + P.pregs.length + " · Aciertos: " + P.score + "</p>" +
    "<div class='texto-pregunta'>" + p.q + "</div>";
  p.ops.forEach(function (op, k) {
    h += "<button class='opcion' onclick='respPrac(" + k + ")'>" + op + "</button>";
  });
  h += "<div class='feedback' id='prac-feedback'></div>" +
    "<div class='explica' id='prac-explica'></div>" +
    "<div class='centro' style='margin-top:12px'>" +
    "<button class='btn' id='prac-siguiente' style='display:none' onclick='sigPrac()'>Siguiente ➜</button> " +
    "<button class='btn gris' onclick='pintarPagina()'>← Volver a la leccion</button></div>";
  extra(h);
  P.bloq = false;
  reMj("#extra-contenido");
}

function respPrac(k) {
  const P = cfgPrac;
  if (P.bloq) return;
  P.bloq = true;
  const p = P.pregs[P.idx];
  const btns = document.querySelectorAll("#extra-contenido .opcion");
  btns.forEach(function (b) { b.disabled = true; });
  btns[p.ok].classList.add("correcta");
  const fb = document.getElementById("prac-feedback");
  const exd = document.getElementById("prac-explica");
  if (k === p.ok) {
    btns[k].classList.add("correcta");
    fb.className = "feedback ok";
    fb.textContent = "Correcto!";
    P.score++;
    limpiarFallo(p.q);
  } else {
    btns[k].classList.add("incorrecta");
    fb.className = "feedback mal";
    fb.textContent = "Incorrecto. Lee la explicacion";
    anotarFallo(p.q);
  }
  if (exd && p.x) { exd.textContent = "🎯 " + p.x; exd.className = "explica ver"; }
  document.getElementById("prac-siguiente").style.display = "inline-block";
}

function sigPrac() {
  cfgPrac.idx++;
  pintarPrac();
}

function finPrac() {
  const P = cfgPrac;
  const total = P.pregs.length;
  const perfecto = P.score === total;
  let bono = 0;
  if (perfecto) {
    let hechas = [];
    try { hechas = JSON.parse(localStorage.getItem("cq_prac")) || []; } catch (e) { hechas = []; }
    if (!hechas.includes(cfgLes.li)) {
      hechas.push(cfgLes.li);
      localStorage.setItem("cq_prac", JSON.stringify(hechas));
      cargar();
      estado.xp += 10;
      guardar();
      bono = 10;
    }
  }
  extra(
    "<h2>⚡ Practica completada</h2>" +
    "<div class='resultado-grande' style='font-size:40px'>" + P.score + "/" + total + "</div>" +
    (perfecto
      ? "<p class='medalla-nueva'>Perfecto!" + (bono ? " +10 XP" : "") + "</p>"
      : "<p style='color:#b0bec5'>Repasa y repite los que fallaste para dominar la leccion</p>") +
    "<div class='centro' style='margin-top:14px'>" +
    "<button class='btn' onclick='practicarLeccion()'>Repetir practica</button> " +
    "<button class='btn gris' onclick='pintarPagina()'>Volver a la leccion</button> " +
    "<button class='btn verde' onclick='terminarLeccion()'>Terminar leccion (+25 XP)</button></div>"
  );
}
