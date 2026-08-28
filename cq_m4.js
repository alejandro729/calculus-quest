window.MUNDOS_B2 = [
{
  nombre: "Bosque Vectorial",
  icono: "🌀",
  jefe: "Ninfa Rotacional",
  teoria: [
    "\\(\\operatorname{div} F\\) es un escalar: mide fuentes (+) y sumideros (-)",
    "\\(\\operatorname{curl} F\\) es un vector: mide giros",
    "\\(F\\) conservativa si \\(\\operatorname{curl} F=0\\), entonces \\(F=\\nabla f\\)",
    "Campo conservativo: la línea solo depende de los extremos \\(f(B)-f(A)\\)",
    "GREEN: \\(\\oint P\\,dx+Q\\,dy=\\iint (Q_x-P_y)\\,dA\\)",
    "STOKES usa curl; GAUSS (divergencia) usa div en el triple"
  ],
  preguntas: [
    { q: "\\(\\operatorname{div} F\\) es un...", ops: ["Escalar", "Vector", "Matriz", "Ángulo"], ok: 0, x: "\\(\\operatorname{div} F=P_x+Q_y+R_z\\) suma parciales, da un NÚMERO. El rotacional sí es vector." },
    { q: "\\(F\\) es conservativa si...", ops: ["\\(\\operatorname{curl} F=0\\)", "\\(\\operatorname{div} F=0\\)", "\\(|F|=1\\)", "\\(F\\) es constante"], ok: 0, x: "En \\(\\mathbb{R}^3\\): \\(\\operatorname{curl} F=0\\) implica existe \\(f\\) con \\(F=\\nabla f\\)." },
    { q: "Línea de campo conservativo depende solo de...", ops: ["Los extremos", "El camino", "La longitud", "La curvatura"], ok: 0, x: "Si \\(F=\\nabla f\\), la integral de línea es \\(f(B)-f(A)\\): solo importan los extremos." },
    { q: "GREEN conecta una línea cerrada con...", ops: ["Una integral doble", "Una triple", "Una superficie cualquiera", "Una suma finita"], ok: 0, x: "Green: \\(\\oint P\\,dx+Q\\,dy=\\iint (Q_x-P_y)\\,dA\\). Es el teorema 2D." },
    { q: "\\(F=(y,x)\\) es conservativo porque su rotacional es...", ops: ["\\((0,0,0)\\)", "\\((0,0,1)\\)", "\\((1,0,0)\\)", "No existe"], ok: 0, x: "\\(\\operatorname{curl} F=(0,0,Q_x-P_y)=(0,0,1-1)=(0,0,0)\\) → existe \\(f=xy\\)." },
    { q: "Un campo con \\(\\operatorname{div} F=0\\) se llama...", ops: ["Solenoidal (incompresible)", "Conservativo", "Radial", "Lineal"], ok: 0, x: "\\(\\operatorname{div} F=0\\) → sin fuentes ni sumideros → campo solenoidal o incompresible." }
  ]
}
];