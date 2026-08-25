function finNivel() {
  const m = MUNDOS[cfg.mi];
  const gano = cfg.hp > 0;
  const nueva = gano && !estado.hechos.includes(cfg.mi);
  if (gano) {
    estado.xp += cfg.ganadas * 10;
    if (nueva) estado.hechos.push(cfg.mi);
    guardar();
  }
  document.getElementById("fin-icono").textContent = gano ? "🏆" : "💀";
  document.getElementById("fin-titulo").textContent =
    gano ? "Venciste a " + m.jefe + "!" : "Derrota...";
  document.getElementById("fin-detalle").textContent =
    gano ? ("XP ganada: +" + cfg.ganadas * 10) : "Reintenta para la medalla!";
  const med = document.getElementById("fin-medalla");
  med.style.display = nueva ? "block" : "none";
  med.textContent = "🏅 Medalla: " + m.nombre;
  document.getElementById("btn-fin-1").textContent = gano ? "Continuar" : "Reintentar";
  window._reintenta = !gano;
  if (gano && estado.hechos.length === MUNDOS.length) {
    document.getElementById("xp-final").textContent = estado.xp;
    setTimeout(function () { mostrar("p-victoria"); }, 800);
  } else {
    mostrar("p-fin");
  }
}

function accionFin1() {
  if (window._reintenta) empezarBatalla();
  else { pintarMapa(); mostrar("p-mapa"); }
}
