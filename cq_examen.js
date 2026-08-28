let ex = null;

function abrirExamen() {
  const mejor = +(localStorage.getItem("cq_examen") || 0);
  extra(
    "<h2>📝 Examen simulado</h2>" +
    "<p>10 preguntas al azar de todo el temario. 30 segundos por pregunta y sin vidas.</p>" +
    "<p class='medalla-nueva'>Tu mejor nota: " + mejor + "/10</p>" +
    "<div class='centro' style='margin-top:14px'>" +
    "<button class='btn verde' onclick='arrancarExamen()'>Comenzar examen</button> " +
    "<button class='btn gris' onclick='iniciar()'>Mapa</button></div>"
  );
}

function construirPregEx(p) {
  let ops = p.ops ? p.ops.slice() : [p.c].concat(p.o);
  for (let i = ops.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = ops[i]; ops[i] = ops[j]; ops[j] = t;
  }
  const ok = p.ok !== undefined ? ops.indexOf(p.ops[p.ok]) : ops.indexOf(p.c);
  return { q: p.q, x: p.x, ops: ops, ok: ok };
}

function arrancarExamen() {
  if (ex && ex.timer) clearInterval(ex.timer);
  const porReino = MUNDOS.map(function (m) {
    return m.preguntas.slice().sort(function () { return Math.random() - 0.5; });
  });
  const unaPorReino = porReino.map(function (arr) { return arr[0]; });
  const resto = [].concat.apply([], porReino.map(function (arr) { return arr.slice(1); }));
  const restoMezclado = resto.sort(function () { return Math.random() - 0.5; });
  const todas = unaPorReino.concat(restoMezclado).slice(0, 10);
  ex = {
    idx: 0, score: 0, t: 30, bloq: false,
    pregs: todas.slice().sort(function () { return Math.random() - 0.5; }).map(construirPregEx)
  };
  pintarPreguntaEx();
}

function pintarPreguntaEx() {
  if (ex.idx >= ex.pregs.length) { finExamen(); return; }
  const p = ex.pregs[ex.idx];
  ex.t = 30; ex.bloq = false;
  let h =
    "<h2>📝 Examen simulado</h2>" +
    "<div class='hud' style='margin-top:10px'>" +
    "<span class='chip pregunta-num'>PREGUNTA " + (ex.idx + 1) + "/" + ex.pregs.length + "</span>" +
    "<span class='chip'>⏱ <b id='ex-tiempo'>30</b> s</span>" +
    "<span class='chip'>✅ <b>" + ex.score + "</b></span></div>" +
    "<div class='texto-pregunta'>" + p.q + "</div>";
  p.ops.forEach(function (op, k) {
    h += "<button class='opcion' onclick='respEx(" + k + ")'>" + op + "</button>";
  });
  h += "<div class='feedback' id='ex-feedback'></div>" +
    "<div class='explica' id='ex-explica'></div>" +
    "<div class='centro' style='margin-top:12px'>" +
    "<button class='btn' id='ex-siguiente' style='display:none' onclick='sigEx()'>Siguiente ➜</button></div>";
  extra(h);
  reMj("#extra-contenido");
  ex.timer = setInterval(function () {
    ex.t--;
    const el = document.getElementById("ex-tiempo");
    if (el) {
      el.textContent = ex.t;
      if (ex.t <= 5) el.style.color = "#ff5252";
    }
    if (ex.t <= 0) respEx(-1);
  }, 1000);
}

function respEx(k) {
  if (!ex || ex.bloq) return;
  ex.bloq = true;
  clearInterval(ex.timer);
  const p = ex.pregs[ex.idx];
  const btns = document.querySelectorAll("#extra-contenido .opcion");
  btns.forEach(function (b) { b.disabled = true; });
  btns[p.ok].classList.add("correcta");
  const fb = document.getElementById("ex-feedback");
  const exd = document.getElementById("ex-explica");
  if (k === -1) {
    fb.className = "feedback mal";
    fb.textContent = "⏰ Se acabo el tiempo";
    anotarFallo(p.q);
  } else if (k === p.ok) {
    btns[k].classList.add("correcta");
    fb.className = "feedback ok";
    fb.textContent = "Correcto!";
    ex.score++;
    limpiarFallo(p.q);
  } else {
    btns[k].classList.add("incorrecta");
    fb.className = "feedback mal";
    fb.textContent = "Incorrecto. Lei la explicacion";
    anotarFallo(p.q);
  }
  if (exd && p.x) { exd.textContent = "🎯 " + p.x; exd.className = "explica ver"; }
  document.getElementById("ex-siguiente").style.display = "inline-block";
}

function sigEx() {
  ex.idx++;
  pintarPreguntaEx();
}

function finExamen() {
  clearInterval(ex.timer);
  const n = ex.pregs.length;
  const s = ex.score;
  let mejor = +(localStorage.getItem("cq_examen") || 0);
  const record = s > mejor;
  if (record) { mejor = s; localStorage.setItem("cq_examen", mejor); }
  const xp = s * 10;
  cargar();
  estado.xp += xp;
  guardar();
  const letra = s === n ? "A+" : s >= 9 ? "A" : s >= 8 ? "B" : s >= 6 ? "C" : s >= 5 ? "D" : "F";
  extra(
    "<h2>📝 Resultado</h2>" +
    "<div class='resultado-grande'>" + s + "/" + n + "</div>" +
    "<p class='centro' style='color:#b0bec5'>Calificacion: <b style='color:#ffe57f'>" + letra + "</b> · XP ganada: <b>+" + xp + "</b></p>" +
    (record
      ? "<p class='medalla-nueva'>🏅 Nuevo record!</p>"
      : "<p class='centro progreso-linea'>Mejor nota: " + mejor + "/" + n + "</p>") +
    "<div class='centro' style='margin-top:14px'>" +
    "<button class='btn verde' onclick='arrancarExamen()'>Otro examen</button> " +
    "<button class='btn gris' onclick='iniciar()'>Mapa</button></div>"
  );
}