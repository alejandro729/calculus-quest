window.MUNDOS_C = [
{
  nombre: "Castillo del Dragón ∇",
  icono: "🐉",
  jefe: "Dragón Final (repaso total)",
  teoria: [
    "Repaso rápido de TODO antes del jefe final",
    "Vectores: u· v = ángulos, u× v = área y perpendicular",
    "Gradiente apunta al máximo crecimiento; D<0 punto silla",
    "Polares/cilíndricas llevan r; esféricas ρ²sin φ",
    "Conservativo: curl F=0, solo extremos, circulación 0"
  ],
  preguntas: [
    { q: "u=(2,-1,3), v=(1,1,1): u· v=", ops: ["4", "6", "0", "2"], ok: 0, x: "2(1)+(-1)(1)+3(1)=2-1+3=4." },
    { q: "∇(xyz)=", ops: ["(yz, xz, xy)", "(x,y,z)", "(yz,yz,xy)", "(xy,z,z)"], ok: 0, x: "Parcial en x: yz (y,z constantes); en y: xz; en z: xy." },
    { q: "Si D<0 en un punto crítico hay...", ops: ["Punto silla", "Máximo", "Mínimo", "Nada"], ok: 0, x: "D=f<sub>xx</sub>f<sub>yy</sub>-(f<sub>xy</sub>)²<0 → la superficie se curva distinto por dirección → silla." },
    { q: "Circulación en curva CERRADA de campo conservativo:", ops: ["0", "Positiva", "Máxima", "Indefinida"], ok: 0, x: "En curva cerrada los extremos coinciden: f(A)-f(A)=0." },
    { q: "En cilíndricas NUNCA olvidas...", ops: ["El factor r", "Elevar al cubo", "Cambiar z por x", "Integrar θ primero"], ok: 0, x: "dV=r dz dr dθ. La r es el mismo factor de polares; olvidarla invalida el volumen." },
    { q: "curl F de F=(yz, xz, xy):", ops: ["(0,0,0)", "(1,1,1)", "(y,x,z)", "(0,1,1)"], ok: 0, x: "curl F=(R<sub>y</sub>-Q<sub>z</sub>, P<sub>z</sub>-R<sub>x</sub>, Q<sub>x</sub>-P<sub>y</sub>)=(x-x, y-y, z-z)=0. Es ∇(xyz): campo conservativo." },
    { q: "Vector tangente r'(t) de la hélice r(t)=(cos  2t, sin  2t, t):", ops: ["(-2sin 2t, 2cos 2t, 1)", "(sin 2t,cos 2t,1)", "(-sin 2t,cos 2t,1)", "(-2cos 2t, 2sin 2t, 1)"], ok: 0, x: "Deriva componente a componente: x'=-2sin 2t, y'=2cos 2t, z'=1." },
    { q: "👑 JEFE FINAL: Orden correcto del curso:", ops: ["Vectores, derivadas, integrales, vectorial", "Integrales primero", "Vectorial primero", "Es aleatorio"], ok: 0, x: "Primero la herramienta (vectores), luego derivadas y gradiente, luego integrales multidimensionales y al final los teoremas que conectan todo." }
  ]
}
];