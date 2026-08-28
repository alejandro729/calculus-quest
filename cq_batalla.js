function abrirPergamino(i) {
  cfg = { mi: i, idx: 0, hp: 3, ganadas: 0, racha: 0 };
  const m = MUNDOS[i];
  document.getElementById("pergamino-titulo").textContent = m.icono + " " + m.nombre;
  document.getElementById("pergamino-contenido").innerHTML =
    m.teoria.map(x => "<li>" + x + "</li>").join("");
  mostrar("p-pergamino");
}

function empezarBatalla() {
  const m = MUNDOS[cfg.mi];
  cfg.pregs = m.preguntas.map(p => {
    let ops;
    if (p.ops) { ops = p.ops.slice(); }
    else { ops = [p.c].concat(p.o); }
    for (let i = ops.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = ops[i]; ops[i] = ops[j]; ops[j] = t;
    }
    const ok = p.ok !== undefined ? ops.indexOf(p.ops[p.ok]) : ops.indexOf(p.c);
    return { q: p.q, ops: ops, ok: ok, x: p.x };
  });
  pintarPregunta();
  mostrar("p-batalla");
}

function pintarPregunta() {
  const p = cfg.pregs[cfg.idx];
  document.getElementById("hud-hp").textContent =
    "❤".repeat(cfg.hp) + "🖤".repeat(3 - cfg.hp);
  document.getElementById("bat-xp").textContent = "+" + cfg.ganadas * 10 + " XP";
  document.getElementById("bat-racha").textContent = "🔥 x" + cfg.racha;
  document.getElementById("preg-progreso").textContent =
    "PREGUNTA " + (cfg.idx + 1) + " / " + cfg.pregs.length;
  document.getElementById("preg-texto").textContent = p.q;
  document.getElementById("feedback").className = "feedback";
  const c = document.getElementById("opciones");
  c.innerHTML = "";
  p.ops.forEach((op, k) => {
    const b = document.createElement("button");
    b.className = "opcion";
    b.textContent = op;
    b.onclick = function () { responder(k); };
    c.appendChild(b);
  });
  document.getElementById("btn-siguiente").style.display = "none";
  reMj("#p-batalla");
}
