window.MUNDOS_C = [
{
  nombre: "Castillo del Dragón ∇",
  icono: "🐉",
  jefe: "Dragón Final (repaso total)",
  teoria: [
    "Repaso rápido de TODO antes del jefe final",
    "Vectores: \\(u\\cdot v\\) = ángulos, \\(u\\times v\\) = área y perpendicular",
    "Gradiente apunta al máximo crecimiento; \\(D<0\\) punto silla",
    "Polares/cilíndricas llevan \\(r\\); esféricas \\(\\rho^2\\sin\\phi\\)",
    "Conservativo: \\(\\operatorname{curl} F=0\\), solo extremos, circulación 0"
  ],
  preguntas: [
    { q: "\\(u=(2,-1,3)\\), \\(v=(1,1,1)\\): \\(u\\cdot v=\\)", ops: ["4", "6", "0", "2"], ok: 0, x: "\\(2(1)+(-1)(1)+3(1)=2-1+3=4\\)." },
    { q: "\\(\\nabla(xyz)=\\)", ops: ["\\((yz,\\,xz,\\,xy)\\)", "\\((x,y,z)\\)", "\\((yz,yz,xy)\\)", "\\((xy,z,z)\\)"], ok: 0, x: "Parcial en x: \\(yz\\) (y,z constantes); en y: \\(xz\\); en z: \\(xy\\)." },
    { q: "Si \\(D<0\\) en un punto crítico hay...", ops: ["Punto silla", "Máximo", "Mínimo", "Nada"], ok: 0, x: "\\(D=f_{xx}f_{yy}-(f_{xy})^2<0\\) → la superficie se curva distinto por dirección → silla." },
    { q: "Circulación en curva CERRADA de campo conservativo:", ops: ["0", "Positiva", "Máxima", "Indefinida"], ok: 0, x: "En curva cerrada los extremos coinciden: \\(f(A)-f(A)=0\\)." },
    { q: "En cilíndricas NUNCA olvidas...", ops: ["El factor \\(r\\)", "Elevar al cubo", "Cambiar \\(z\\) por \\(x\\)", "Integrar \\(\\theta\\) primero"], ok: 0, x: "\\(dV=r\\,dz\\,dr\\,d\\theta\\). La \\(r\\) es el mismo factor de polares; olvidarla invalida el volumen." },
    { q: "\\(\\operatorname{curl} F\\) de \\(F=(yz,\\,xz,\\,xy)\\):", ops: ["\\((0,0,0)\\)", "\\((1,1,1)\\)", "\\((y,x,z)\\)", "\\((0,1,1)\\)"], ok: 0, x: "\\(\\operatorname{curl} F=(R_y-Q_z,\\,P_z-R_x,\\,Q_x-P_y)=(x-x,\\,y-y,\\,z-z)=0\\). Es \\(\\nabla(xyz)\\): campo conservativo." },
    { q: "Vector tangente \\(r'(t)\\) de la hélice \\(r(t)=(\\cos 2t,\\,\\sin 2t,\\,t)\\):", ops: ["\\((-2\\sin2t,\\,2\\cos2t,\\,1)\\)", "\\((\\sin2t,\\cos2t,1)\\)", "\\((-\\sin2t,\\cos2t,1)\\)", "\\((-2\\cos2t,\\,2\\sin2t,\\,1)\\)"], ok: 0, x: "Deriva componente a componente: \\(x'=-2\\sin2t\\), \\(y'=2\\cos2t\\), \\(z'=1\\)." },
    { q: "👑 JEFE FINAL: Orden correcto del curso:", ops: ["Vectores, derivadas, integrales, vectorial", "Integrales primero", "Vectorial primero", "Es aleatorio"], ok: 0, x: "Primero la herramienta (vectores), luego derivadas y gradiente, luego integrales multidimensionales y al final los teoremas que conectan todo." }
  ]
}
];