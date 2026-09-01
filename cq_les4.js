window.LECCIONES[3] = {
  titulo: "Cálculo vectorial desde cero",
  paginas: [
    { t: "Que es un campo vectorial?", x: "Es asignar un VECTOR a cada punto del espacio, como el viento (cada punto tiene velocidad y direccion). Se escribe F=(P,Q,R).", e: "F=(x,y,z) aleja todo del origen; F=(-y,x) gira como un tornado" },
    { t: "Divergencia: escalar de fuentes", x: "div F=P<sub>x</sub>+Q<sub>y</sub>+R<sub>z</sub> (sumas las parciales). Es un NUMERO. Si div F>0 hay fuente (el campo se expande); <0 sumidero.", e: "F=(x,y,z) → div F=1+1+1=3>0, fuente" },
    { t: "Rotacional: vector de giros", x: "curl F mide cuanto GIRA el campo (determinante con i,j,k arriba). Si curl F=0 el campo es CONSERVATIVO: existe f con F=∇ f y la integral de linea solo depende de los extremos.", e: "F=(y,x): curl F=(0,0,Q<sub>x</sub>-P<sub>y</sub>)=(0,0,1-1)=0 → conservativo, f=xy" },
    { t: "Los 3 teoremas estrella", x: "GREEN: linea cerrada en el plano = doble integral: ∮ P dx+Q dy=∬(Q<sub>x</sub>-P<sub>y</sub>) dA. STOKES: linea cerrada = superficie del curl. GAUSS: flujo de superficie = triple de div.", e: "Mapa mental: Green = 2D | Stokes = curva-superficie | Gauss = superficie-volumen" }
  ],
  prac: [
    { q: "div F es un...", ops: ["Escalar", "Vector", "Matriz", "Angulo"], ok: 0 },
    { q: "F=(y,x): su rotacional es...", ops: ["(0,0,0): conservativo", "(0,0,1)", "(1,-1,0)", "No existe"], ok: 0 },
    { q: "Un campo con div F>0 tiene...", ops: ["Una fuente", "Un sumidero", "Cero giros", "Nada"], ok: 0 },
    { q: "GREEN conecta una linea cerrada con...", ops: ["Una integral doble", "Una triple", "Una superficie", "Una suma finita"], ok: 0 }
  ]
};