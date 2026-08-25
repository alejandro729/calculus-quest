function responder(k) {
  const p = cfg.pregs[cfg.idx];
  const btns = [...document.querySelectorAll("#opciones .opcion")];
  btns.forEach(b => b.disabled = true);
  const fb = document.getElementById("feedback");
  if (k === p.ok) {
    btns[k].classList.add("correcta");
    fb.className = "feedback ok";
    fb.textContent = "Correcto! +10 XP";
    cfg.ganadas++; cfg.racha++;
    if (cfg.racha > estado.rachaMax) estado.rachaMax = cfg.racha;
  } else {
    btns[k].classList.add("incorrecta");
    btns[p.ok].classList.add("correcta");
    fb.className = "feedback mal";
    fb.textContent = "Casi! La correcta esta resaltada";
    cfg.hp--; cfg.racha = 0;
  }
  guardar();
  document.getElementById("bat-xp").textContent = "+" + cfg.ganadas * 10 + " XP";
  document.getElementById("bat-racha").textContent = "🔥 x" + cfg.racha;
  document.getElementById("btn-siguiente").style.display = "inline-block";
}

function siguiente() {
  cfg.idx++;
  if (cfg.idx >= cfg.pregs.length || cfg.hp <= 0) finNivel();
  else pintarPregunta();
}
