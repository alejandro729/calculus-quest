function responder(k) {
  const p = cfg.pregs[cfg.idx];
  const btns = [...document.querySelectorAll("#opciones .opcion")];
  btns.forEach(b => b.disabled = true);
  const fb = document.getElementById("feedback");
  const ex = document.getElementById("explica");
  if (k === p.ok) {
    btns[k].classList.add("correcta");
    fb.className = "feedback ok";
    fb.textContent = "Correcto! +10 XP";
    limpiarFallo(p.q);
    cfg.ganadas++; cfg.racha++;
    if (cfg.racha > estado.rachaMax) estado.rachaMax = cfg.racha;
  } else {
    btns[k].classList.add("incorrecta");
    btns[p.ok].classList.add("correcta");
    fb.className = "feedback mal";
    fb.textContent = "Casi! Revisa la explicacion y vuelve a intentar";
    anotarFallo(p.q);
    cfg.hp--; cfg.racha = 0;
  }
  if (ex && p.x) {
    ex.textContent = "🎯 " + p.x;
    ex.className = "explica ver";
  }
  guardar();
  document.getElementById("bat-xp").textContent = "+" + cfg.ganadas * 10 + " XP";
  document.getElementById("bat-racha").textContent = "🔥 x" + cfg.racha;
  document.getElementById("btn-siguiente").style.display = "inline-block";
  reMj("#p-batalla");
}

function siguiente() {
  cfg.idx++;
  if (cfg.idx >= cfg.pregs.length || cfg.hp <= 0) finNivel();
  else pintarPregunta();
}
