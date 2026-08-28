window.LECCIONES[3] = {
  titulo: "Cálculo vectorial desde cero",
  paginas: [
    { t: "Que es un campo vectorial?", x: "Es asignar un VECTOR a cada punto del espacio, como el viento (cada punto tiene velocidad y direccion). Se escribe F=(P,Q,R).", e: "F=(x,y,z) aleja todo del origen; F=(-y,x) gira como un tornado" },
    { t: "Divergencia: escalar de fuentes", x: "div F = Px+Qy+Rz (sumas las parciales). Es un NUMERO. Si div>0 hay fuente (el campo se expande); div<0 sumidero (se contrae).", e: "F=(x,y,z) -> div F = 1+1+1 = 3 > 0, fuente" },
    { t: "Rotacional: vector de giros", x: "curl F mide cuanto GIRA el campo (determinante con i,j,k arriba). Si curl F=0 el campo es CONSERVATIVO: existe f con F=grad f y la integral de linea solo depende de los extremos.", e: "F=(y,x): curl = (0,0, Qx-Py)=(0,0,1-1)=0 -> conservativo, f=x*y" },
    { t: "Los 3 teoremas estrella", x: "GREEN: linea cerrada en el plano = doble integral. STOKES: linea cerrada = superficie del curl. GAUSS: flujo de superficie = triple integral de div. Son traducciones entre mundos.", e: "Mapa mental: Green=2D | Stokes=curva-sup | Gauss=sup-volumen" }
  ],
  prac: [
    { q: "div F es un...", ops: ["Escalar", "Vector", "Matriz", "Angulo"], ok: 0 },
    { q: "F=(y,x): su rotacional es...", ops: ["(0,0,0): conservativo", "(0,0,1)", "(1,-1,0)", "No existe"], ok: 0 },
    { q: "Un campo con div F > 0 tiene...", ops: ["Una fuente", "Un sumidero", "Cero giros", "Nada"], ok: 0 },
    { q: "GREEN conecta una linea cerrada con...", ops: ["Una integral doble", "Una triple", "Una superficie", "Una suma finita"], ok: 0 }
  ]
};
