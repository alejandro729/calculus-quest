let fl = {};

function abrirFlash() {
  fl = { on: false, score: 0, t: 45, i: 0 };
  const best = localStorage.getItem("cq_flash") || 0;
  extra(
    "<h2>⚡ Reto Relampago</h2>" +
    "<p>Verdadero o falso contra el reloj: 45 segundos. Acierto = +1 punto. Error = -3 segundos.</p>" +
    "<p class='medalla-nueva'>Tu mejor puntaje: " + best + "</p>" +
    "<div class='centro' style='margin-top:14px'>" +
    "<button class='btn verde' onclick='arrancarFlash()'>Empezar</button> " +
    "<button class='btn gris' onclick='iniciar()'>Mapa</button></div>"
  );
}

function arrancarFlash() {
  fl.preg = FLASH.slice().sort(function () { return Math.random() - 0.5; });
  fl.i = 0; fl.score = 0; fl.t = 45; fl.on = true;
  pintarRonda();
  fl.timer = setInterval(function () {
    fl.t--;
    const el = document.getElementById("fl-tiempo");
    if (el) el.textContent = fl.t + " s";
    if (fl.t <= 0) finFlash();
  }, 1000);
}

function pintarRonda() {
  if (fl.i >= fl.preg.length) { finFlash(); return; }
  const p = fl.preg[fl.i];
  extra(
    "<h2>⚡ <span id='fl-tiempo'>" + fl.t + " s</span> · Puntos: " + fl.score + "</h2>" +
    "<div class='tarjeta' style='margin-top:10px'>" +
    "<div class='texto-pregunta'>" + p[0] + "?</div>" +
    "<button class='btn verde' style='min-width:130px' onclick='respFlash(true)'>VERDADERO</button>" +
    "<button class='btn rojo' style='min-width:130px;background:linear-gradient(135deg,#d50000,#ff5252)' onclick='respFlash(false)'>FALSO</button>" +
    "</div>"
  );
}

function respFlash(v) {
  if (!fl.on) return;
  const p = fl.preg[fl.i];
  if (v === p[1]) fl.score++;
  else fl.t = Math.max(fl.t - 3, 0);
  fl.i++;
  pintarRonda();
}

function finFlash() {
  if (!fl.on) return;
  fl.on = false;
  clearInterval(fl.timer);
  let best = +(localStorage.getItem("cq_flash") || 0);
  if (fl.score > best) { best = fl.score; localStorage.setItem("cq_flash", best); }
  estado.xp += fl.score * 2;
  guardar();
  extra(
    "<h2>Tiempo! Puntaje: " + fl.score + "</h2>" +
    "<p class='medalla-nueva'>Mejor puntaje: " + best + " · XP ganada: +" + fl.score * 2 + "</p>" +
    "<button class='btn verde' onclick='arrancarFlash()'>Otra vez</button> " +
    "<button class='btn gris' onclick='iniciar()'>Mapa</button>"
  );
}
