window.MUNDOS_A = [
{
  nombre: "Reino de los Vectores",
  icono: "🧭",
  jefe: "Guardián del Plano",
  teoria: [
    "u·v = u₁v₁+u₂v₂+u₃v₃ → sirve para ángulos; si u·v = 0 son perpendiculares",
    "u×v es un vector ⊥ a ambos; |u×v| = área del paralelogramo",
    "i×j = k, j×k = i, k×i = k... ¡cuidado!: k×i = j",
    "Plano: n·(P−P₀)=0 → Ax+By+Cz=D, con n vector normal",
    "Recta: r(t) = r₀ + t·d"
  ],
  preguntas: [
    { q: "Si u·v = 0 (y ninguno es cero), los vectores son...", ops: ["Perpendiculares", "Paralelos", "Iguales", "Unitarios"], ok: 0 },
    { q: "Calcula u·v con u=(1,2,3) y v=(−1,4,2)", ops: ["13", "11", "9", "15"], ok: 0 },
    { q: "¿Cuánto mide |u| si u=(3,4,0)?", ops: ["5", "7", "12", "√13"], ok: 0 },
    { q: "En R³: i × j = ?", ops: ["k", "j", "−k", "0"], ok: 0 },
    { q: "El vector normal del plano x + 2y + 3z = 6 es...", ops: ["(1,2,3)", "(6,6,6)", "(0,0,1)", "(x,y,z)"], ok: 0 },
    { q: "El área del paralelogramo formado por u y v es...", ops: ["|u×v|", "u·v", "|u||v|", "|u|+|v|"], ok: 0 },
    { q: "Ángulo entre u=(1,0) y v=(0,1):", ops: ["90°", "45°", "180°", "0°"], ok: 0 },
    { q: "👑 JEFE: ¿Ecuación del plano por (1,0,0), (0,1,0) y (0,0,1)?", ops: ["x+y+z=1", "x+y+z=0", "x−y+z=1", "xy+yz=1"], ok: 0 }
  ]
},
{
  nombre: "Montañas de Derivadas",
  icono: "⛰️",
  jefe: "Hechicero ∂/∂x",
  teoria: [
    "∂f/∂x: deriva respecto a x tratando y como constante",
    "∇f = (∂f/∂x, ∂f/∂y) apunta al máximo crecimiento",
    "Cadena: dz/dt = fₓ·dx/dt + f_y·dy/dt (un término por camino)",
    "Derivada direccional: D_u f = ∇f · û (¡û unitario!)",
    "D = fxx·fyy − (fxy)² : D>0 máx/mín, D<0 silla",
    "Lagrange: resolver ∇f = λ∇g junto con g = 0"
  ],
  preguntas: [
    { q: "f(x,y) = x²y³ → ∂f/∂x =", ops: ["2xy³", "3x²y²", "2x", "x²y²"], ok: 0 },
    { q: "...y su ∂f/∂y =", ops: ["3x²y²", "2xy³", "6xy²", "x²y"], ok: 0 },
    { q: "El gradiente ∇f apunta hacia el...", ops: ["Máximo crecimiento de f", "Mínimo", "Origen", "Eje x"], ok: 0 },
    { q: "Para D_u f = ∇f·u, el vector u debe ser...", ops: ["Unitario", "Cualquiera", "Paralelo a ∇f", "Nulo"], ok: 0 },
    { q: "Si D = fxx·fyy −(fxy)² < 0 en un punto crítico, hay...", ops: ["Punto silla", "Máximo", "Mínimo", "Nada"], ok: 0 },
    { q: "Multiplicadores de Lagrange: se resuelve...", ops: ["∇f = λ∇g y g=0", "∇f = 0", "g = λ∇f", "fx = fy"], ok: 0 },
    { q: "Regla de la cadena dz/dt con z=f(x(t),y(t)) tiene...", ops: ["Un término por cada variable intermedia", "Solo fx", "Solo dx/dt", "Dos lambdas"], ok: 0 },
    { q: "👑 JEFE: Punto crítico de f = x²+y²−4x:", ops: ["(2,0)", "(0,2)", "(0,0)", "(4,0)"], ok: 0 }
  ]
}
];
