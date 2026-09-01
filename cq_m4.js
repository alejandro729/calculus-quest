window.MUNDOS_B2 = [
{
  nombre: "Bosque Vectorial",
  icono: "🌀",
  jefe: "Ninfa Rotacional",
  teoria: [
    "div F es un escalar: mide fuentes (+) y sumideros (-)",
    "curl F es un vector: mide giros",
    "F conservativa si curl F=0, entonces F=∇ f",
    "Campo conservativo: la línea solo depende de los extremos f(B)-f(A)",
    "GREEN: ∮ P dx+Q dy=∬ (Q<sub>x</sub>-P<sub>y</sub>) dA",
    "STOKES usa curl; GAUSS (divergencia) usa div en el triple"
  ],
  preguntas: [
    { q: "div F es un...", ops: ["Escalar", "Vector", "Matriz", "Ángulo"], ok: 0, x: "div F=P<sub>x</sub>+Q<sub>y</sub>+R<sub>z</sub> suma parciales, da un NÚMERO. El rotacional sí es vector." },
    { q: "F es conservativa si...", ops: ["curl F=0", "div F=0", "|F|=1", "F es constante"], ok: 0, x: "En ℝ³: curl F=0 implica existe f con F=∇ f." },
    { q: "Línea de campo conservativo depende solo de...", ops: ["Los extremos", "El camino", "La longitud", "La curvatura"], ok: 0, x: "Si F=∇ f, la integral de línea es f(B)-f(A): solo importan los extremos." },
    { q: "GREEN conecta una línea cerrada con...", ops: ["Una integral doble", "Una triple", "Una superficie cualquiera", "Una suma finita"], ok: 0, x: "Green: ∮ P dx+Q dy=∬ (Q<sub>x</sub>-P<sub>y</sub>) dA. Es el teorema 2D." },
    { q: "F=(y,x) es conservativo porque su rotacional es...", ops: ["(0,0,0)", "(0,0,1)", "(1,0,0)", "No existe"], ok: 0, x: "curl F=(0,0,Q<sub>x</sub>-P<sub>y</sub>)=(0,0,1-1)=(0,0,0) → existe f=xy." },
    { q: "Parametrización del círculo de radio 2 en el plano (centrado en el origen):", ops: ["r(t)=(2cos  t, 2sin  t)", "(4cos  t, 4sin  t)", "(2t, 2t)", "(cos  t, sin  t)"], ok: 0, x: "Círculo x²+y²=4: x=2cos  t, y=2sin  t con 0≤ t≤ 2π. Radio r<sub>0</sub> ⇒ (r<sub>0</sub>cos  t, r<sub>0</sub>sin  t)." },
    { q: "Trabajo ∫<sub>C</sub> F· dr con F=(1,0) y C: el eje x de x=0 a x=3:", ops: ["3", "0", "1", "9"], ok: 0, x: "dr=(dx,0), así F· dr=1 dx → ∫<sub>0</sub>³ 1 dx=3." },
    { q: "div F con F=(x,y,z):", ops: ["3", "0", "1", "(1,1,1)"], ok: 0, x: "div F=P<sub>x</sub>+Q<sub>y</sub>+R<sub>z</sub>=1+1+1=3. Es un escalar que mide cuánto se expande el campo." },
    { q: "GREEN: ∮<sub>C</sub> x dy con C el borde del cuadrado [0,1]×[0,1]:", ops: ["1", "0", "1/2", "2"], ok: 0, x: "Aquí Q=x, P=0: Green ∮ P dx+Q dy=∬(Q<sub>x</sub>-P<sub>y</sub>) dA=∬ 1 dA = área del cuadrado = 1." },
    { q: "Un campo con div F=0 se llama...", ops: ["Solenoidal (incompresible)", "Conservativo", "Radial", "Lineal"], ok: 0, x: "div F=0 → sin fuentes ni sumideros → campo solenoidal o incompresible." }
  ]
}
];