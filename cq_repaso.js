let rep = null;

function TODAS_PREGUNTAS() {
  const arr = [];
  MUNDOS.forEach(function (m) {
    m.preguntas.forEach(function (p) { arr.push(p); });
  });
  return arr;
}

function abrirRepaso() {
  const fallos = cargarFallos();
  if (!fallos.length) {
    extra(
      "<h2>🔄 Repaso de fallos</h2>" +
      "<p style='color:#b0bec5'>Aun no tienes preguntas falladas. Cuando falles en batallas, examen, practica libre o practica de academia, apareceran aqui para repasarlas hasta dominarlas.</p>" +
      "<div class='centro' style='margin-top:14px'><button class='btn gris' onclick='iniciar()'>Mapa</button></div>"
    );
    return;
  }
  const pool = TODAS_PREGUNTAS();
  const pregs = [];
  fallos.forEach(function (q) {
    const orig = pool.filter(function (p) { return p.q === q; })[0];
    if (!orig) return;
    let ops = orig.ops ? orig.ops.slice() : [orig.c].concat(orig.o);
    for (let i = ops.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = ops[i]; ops[i] = ops[j]; ops[j] = t;
    }
    const ok = orig.ok !== undefined ? ops.indexOf(orig.ops[orig.ok]) : ops.indexOf(orig.c);
    pregs.push({ q: orig.q, x: orig.x, ops: ops, ok: ok });
  });
  pregs.sort(function () { return Math.random() - 0.5; });
  rep = { pregs: pregs, idx: 0, score: 0 };
  pintarRepaso();
}

function pintarRepaso() {
  const R = rep;
  const restantes = cargarFallos().length;
  if (restantes === 0 || R.idx >= R.pregs.length) { finRepaso(); return; }
  const p = R.pregs[R.idx];
  let h =
    "<h2>🔄 Repaso de fallos</h2>" +
    "<div class='hud' style='margin-top:10px'>" +
    "<span class='chip pregunta-num'>FALLO " + (R.idx + 1) + "/" + R.pregs.length + "</span>" +
    "<span class='chip'>🚩 Quedan: " + restantes + "</span>" +
    "<span class='chip'>✅ " + R.score + "</span></div>" +
    "<div class='texto-pregunta'>" + p.q + "</div>";
  p.ops.forEach(function (op, k) {
    h += "<button class='opcion' onclick='respRepaso(" + k + ")'>" + op + "</button>";
  });
  h += "<div class='feedback' id='rep-feedback'></div>" +
    "<div class='explica' id='rep-explica'></div>" +
    "<div class='centro' style='margin-top:12px'>" +
    "<button class='btn' id='rep-siguiente' style='display:none' onclick='sigRepaso()'>Siguiente ➜</button> " +
    "<button class='btn gris' onclick='iniciar()'>Mapa</button></div>";
  extra(h);
  R.bloq = false;
  reMj("#extra-contenido");
}

function respRepaso(k) {
  const R = rep;
  if (R.bloq) return;
  R.bloq = true;
  const p = R.pregs[R.idx];
  const btns = document.querySelectorAll("#extra-contenido .opcion");
  btns.forEach(function (b) { b.disabled = true; });
  btns[p.ok].classList.add("correcta");
  const fb = document.getElementById("rep-feedback");
  const exd = document.getElementById("rep-explica");
  if (k === p.ok) {
    btns[k].classList.add("correcta");
    fb.className = "feedback ok";
    fb.textContent = "Correcto! Dominado.";
    limpiarFallo(p.q);
    R.score++;
  } else {
    btns[k].classList.add("incorrecta");
    fb.className = "feedback mal";
    fb.textContent = "Aun no. Revisa la explicacion y repitela.";
  }
  if (exd && p.x) { exd.textContent = "🎯 " + p.x; exd.className = "explica ver"; }
  document.getElementById("rep-siguiente").style.display = "inline-block";
  reMj("#extra-contenido");
}

function sigRepaso() {
  rep.idx++;
  pintarRepaso();
}

function finRepaso() {
  const R = rep;
  const restantes = cargarFallos().length;
  const xp = R.score * 5;
  cargar(); estado.xp += xp; guardar();
  let h =
    "<h2>🔄 Repaso terminado</h2>" +
    (restantes === 0
      ? "<p class='medalla-nueva'>🏆 Dominaste todos tus fallos!</p>"
      : "<p style='color:#b0bec5'>Aun quedan " + restantes + " fallo(s) pendientes. Sigue hasta dominarlos.</p>") +
    "<p class='centro'>XP ganada: <b>+" + xp + "</b></p>" +
    (restantes
      ? "<div class='centro' style='margin-top:10px'><button class='btn' onclick='abrirRepaso()'>Seguir repasando</button></div>"
      : "") +
    "<div class='centro' style='margin-top:10px'><button class='btn verde' onclick='iniciar()'>Mapa</button></div>";
  extra(h);
}