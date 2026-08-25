let mem = {};

function abrirMemoria() {
  const cartas = [];
  MEMPAIRS.forEach(function (par, k) {
    cartas.push({ t: par[0], id: k });
    cartas.push({ t: par[1], id: k });
  });
  cartas.sort(function () { return Math.random() - 0.5; });
  mem = { cartas: cartas, abiertas: [], ok: 0, movs: 0, bloq: false };
  pintarMemoria();
}

function pintarMemoria() {
  let h =
    "<h2>🧩 Memoria de Formulas</h2>" +
    "<p class='chip'>Movimientos: " + mem.movs + " · Parejas: " + mem.ok + "/" + MEMPAIRS.length + "</p>" +
    "<div style='display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:12px'>";
  mem.cartas.forEach(function (c, i) {
    const ver = c.rev || c.hecha;
    let st = "";
    if (c.hecha) st = ";border-color:#00e676;background:rgba(0,200,83,.22)";
    else if (c.rev) st = ";border-color:#448aff;background:rgba(68,138,255,.15)";
    h += "<button class='opcion' style='text-align:center;min-height:64px;font-size:14px" + st +
      "' onclick='voltear(" + i + ")'>" + (ver ? c.t : "?") + "</button>";
  });
  h += "</div><div class='centro' style='margin-top:12px'>" +
    "<button class='btn gris' onclick='iniciar()'>Mapa</button></div>";
  extra(h);
}

function voltear(i) {
  if (mem.bloq) return;
  const c = mem.cartas[i];
  if (c.hecha || c.rev) return;
  c.rev = true;
  mem.abiertas.push(i);
  if (mem.abiertas.length === 2) {
    mem.movs++;
    const a = mem.cartas[mem.abiertas[0]];
    const b = mem.cartas[mem.abiertas[1]];
    if (a.id === b.id && a !== b) {
      a.hecha = b.hecha = true;
      a.rev = b.rev = false;
      mem.ok++;
      mem.abiertas = [];
      if (mem.ok === MEMPAIRS.length) ganarMemoria();
    }
  }
  pintarMemoria();
  if (mem.abiertas.length === 2) {
    mem.bloq = true;
    setTimeout(function () {
      mem.cartas.forEach(function (cc) { cc.rev = false; });
      mem.abiertas = [];
      mem.bloq = false;
      pintarMemoria();
    }, 800);
  }
}

function ganarMemoria() {
  estado.xp += 30;
  guardar();
  setTimeout(function () {
    extra(
      "<h2>🎉 Completado en " + mem.movs + " movimientos!</h2>" +
      "<p class='medalla-nueva'>+30 XP</p>" +
      "<button class='btn verde' onclick='abrirMemoria()'>Jugar otra vez</button> " +
      "<button class='btn gris' onclick='iniciar()'>Mapa</button>"
    );
  }, 400);
}
