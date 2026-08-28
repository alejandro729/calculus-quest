let pra = null;

function abrirPractica() {
  let h =
    "<h2>🎯 Practica libre</h2>" +
    "<p>Entrena sin vidas ni jefe, a tu ritmo. Elige un reino o el examen completo. Las que falles se guardan para el repaso de fallos.</p>" +
    "<div style='margin-top:12px'>";
  MUNDOS.forEach(function (m, i) {
    h += "<button class='opcion' style='margin-top:8px' onclick='empezarPractica(" + i + ")'>" + m.icono + " " + m.nombre + "</button>";
  });
  h += "<button class='opcion' style='margin-top:8px' onclick='empezarPractica(-1)'>🎓 Examen completo (todos los temas)</button>";
  h += "<div class='centro' style='margin-top:12px'><button class='btn gris' onclick='iniciar()'>Mapa</button></div></div>";
  extra(h);
}

function empezarPractica(idx) {
  let fuente;
  if (idx === -1) {
    fuente = TODAS_PREGUNTAS();
  } else {
    fuente = MUNDOS[idx].preguntas;
  }
  const copia = fuente.slice().sort(function () { return Math.random() - 0.5; });
  const total = Math.min(10, copia.length);
  const base = copia.slice(0, total).map(function (pp) {
    let ops = pp.ops ? pp.ops.slice() : [pp.c].concat(pp.o);
    for (let i = ops.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = ops[i]; ops[i] = ops[j]; ops[j] = t;
    }
    const ok = pp.ok !== undefined ? ops.indexOf(pp.ops[pp.ok]) : ops.indexOf(pp.c);
    return { q: pp.q, x: pp.x, ops: ops, ok: ok };
  });
  pra = { pregs: base, idx: 0, score: 0, fallos: [] };
  pintarPractica();
}

function pintarPractica() {
  const P = pra;
  if (P.idx >= P.pregs.length) { finPractica(); return; }
  const p = P.pregs[P.idx];
  let h =
    "<h2>🎯 Practica libre</h2>" +
    "<p class='pregunta-num'>EJERCICIO " + (P.idx + 1) + "/" + P.pregs.length + " · Aciertos: " + P.score + "</p>" +
    "<div class='texto-pregunta'>" + p.q + "</div>";
  p.ops.forEach(function (op, k) {
    h += "<button class='opcion' onclick='respPractica(" + k + ")'>" + op + "</button>";
  });
  h += "<div class='feedback' id='pra-feedback'></div>" +
    "<div class='explica' id='pra-explica'></div>" +
    "<div class='centro' style='margin-top:12px'>" +
    "<button class='btn' id='pra-siguiente' style='display:none' onclick='sigPractica()'>Siguiente ➜</button> " +
    "<button class='btn gris' onclick='iniciar()'>Mapa</button></div>";
  extra(h);
  P.bloq = false;
  reMj("#extra-contenido");
}

function respPractica(k) {
  const P = pra;
  if (P.bloq) return;
  P.bloq = true;
  const p = P.pregs[P.idx];
  const btns = document.querySelectorAll("#extra-contenido .opcion");
  btns.forEach(function (b) { b.disabled = true; });
  btns[p.ok].classList.add("correcta");
  const fb = document.getElementById("pra-feedback");
  const exd = document.getElementById("pra-explica");
  if (k === p.ok) {
    btns[k].classList.add("correcta");
    fb.className = "feedback ok";
    fb.textContent = "Correcto!";
    P.score++;
    limpiarFallo(p.q);
  } else {
    btns[k].classList.add("incorrecta");
    P.fallos.push(p.q);
    anotarFallo(p.q);
    fb.className = "feedback mal";
    fb.textContent = "Incorrecto. Lee la explicacion";
  }
  if (exd && p.x) { exd.textContent = "🎯 " + p.x; exd.className = "explica ver"; }
  document.getElementById("pra-siguiente").style.display = "inline-block";
  reMj("#extra-contenido");
}

function sigPractica() {
  pra.idx++;
  pintarPractica();
}

function finPractica() {
  const P = pra;
  const xp = P.score * 5;
  cargar(); estado.xp += xp; guardar();
  let h =
    "<h2>🎯 Practica terminada</h2>" +
    "<div class='resultado-grande' style='font-size:40px'>" + P.score + "/" + P.pregs.length + "</div>" +
    "<p class='centro'>XP ganada: <b>+" + xp + "</b></p>" +
    (P.fallos.length
      ? "<p class='centro progreso-linea'>" + P.fallos.length + " pregunta(s) se guardaron en tus fallos para repasarlas</p>"
      : "<p class='medalla-nueva'>Sin fallos: perfecto!</p>") +
    "<div class='centro' style='margin-top:14px'>" +
    (P.fallos.length ? "<button class='btn' onclick='repracticarFallos()'>Repetir solo fallos</button> " : "") +
    "<button class='btn verde' onclick='abrirPractica()'>Otra practica</button> " +
    "<button class='btn gris' onclick='iniciar()'>Mapa</button></div>";
  extra(h);
}

function repracticarFallos() {
  const pool = TODAS_PREGUNTAS();
  const base = [];
  pra.fallos.forEach(function (q) {
    const orig = pool.filter(function (p) { return p.q === q; })[0];
    if (!orig) return;
    let ops = orig.ops ? orig.ops.slice() : [orig.c].concat(orig.o);
    for (let i = ops.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = ops[i]; ops[i] = ops[j]; ops[j] = t;
    }
    const ok = orig.ok !== undefined ? ops.indexOf(orig.ops[orig.ok]) : ops.indexOf(orig.c);
    base.push({ q: orig.q, x: orig.x, ops: ops, ok: ok });
  });
  pra = { pregs: base, idx: 0, score: 0, fallos: [] };
  if (!base.length) { abrirPractica(); return; }
  pintarPractica();
}