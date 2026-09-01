window.MUNDOS_A = [
{
  nombre: "Reino de los Vectores",
  icono: "🧭",
  jefe: "Guardián del Plano",
  teoria: [
    "u· v = u<sub>1</sub>v<sub>1</sub>+u<sub>2</sub>v<sub>2</sub>+u<sub>3</sub>v<sub>3</sub> sirve para ángulos; si u· v=0 son perpendiculares",
    "u× v es un vector ⊥ a ambos; |u× v| = área del paralelogramo",
    "Ciclo del cruz: i× j=k, j× k=i, k× i=j; ojo: k× i=j",
    "Plano: n· (P-P<sub>0</sub>)=0 → Ax+By+Cz=D, con n normal",
    "Recta: r(t)=r<sub>0</sub>+t d"
  ],
  preguntas: [
    { q: "Si u· v=0 (y ninguno es cero), los vectores son...", ops: ["Perpendiculares", "Paralelos", "Iguales", "Unitarios"], ok: 0, x: "Con u· v = |u||v|cos θ. Si el punto da 0 y ambos son distintos de cero, cos θ=0 → θ=90°." },
    { q: "Calcula u· v con u=(1,2,3) y v=(-1,4,2)", ops: ["13", "11", "9", "15"], ok: 0, x: "Multiplica una a una y suma: 1(-1)+2(4)+3(2)=-1+8+6=13" },
    { q: "¿Cuánto mide |u| si u=(3,4,0)?", ops: ["5", "7", "12", "√13"], ok: 0, x: "El largo es la raíz de la suma de cuadrados: √9+16+0=√25=5" },
    { q: "En ℝ³: i× j = ?", ops: ["k", "j", "-k", "0"], ok: 0, x: "El ciclo del producto cruz: i× j=k, j× k=i, k× i=j." },
    { q: "El vector normal del plano x+2y+3z=6 es...", ops: ["(1,2,3)", "(6,6,6)", "(0,0,1)", "(x,y,z)"], ok: 0, x: "En Ax+By+Cz=D el normal es (A,B,C). Aquí (1,2,3)." },
    { q: "El área del paralelogramo formado por u y v es...", ops: ["|u× v|", "u· v", "|u||v|", "|u|+|v|"], ok: 0, x: "El área es la magnitud del cruz: |u× v| = |u||v|sin θ. La mitad es el área del triángulo." },
    { q: "Ángulo entre u=(1,0) y v=(0,1):", ops: ["90°", "45°", "180°", "0°"], ok: 0, x: "Punto = 1(0)+0(1)=0 y ninguno es nulo → perpendiculares → 90°." },
    { q: "Distancia entre A=(1,2,3) y B=(4,6,7):", ops: ["√41", "√33", "7", "√25"], ok: 0, x: "Vector AB=B-A=(3,4,4) y su magnitud da la distancia: √9+16+16=√41." },
    { q: "¿Qué operación devuelve un VECTOR y no un número?", ops: ["Producto cruz", "Producto punto", "u· v", "La magnitud"], ok: 0, x: "El punto devuelve un escalar. El cruz solo existe en ℝ³ y regresa un vector perpendicular a ambos." },
    { q: "Recta por P=(1,2,0) con dirección d=(1,1,2): parametrización", ops: ["r(t)=(1+t, 2+t, 2t)", "(1+t,2+t,0)", "(t,2t,2t)", "(1,2,2t)"], ok: 0, x: "La recta es r(t)=P+t d=(1,2,0)+t(1,1,2). Componente a componente: (1+t, 2+t, 2t)." },
    { q: "u=(1,0,0), v=(0,1,0): u× v=", ops: ["(0,0,1)", "(0,0,-1)", "(1,1,0)", "(0,0,0)"], ok: 0, x: "El ciclo del cruz: i× j=k=(0,0,1). Con determinante: (u<sub>2</sub>v<sub>3</sub>-u<sub>3</sub>v<sub>2</sub>, u<sub>3</sub>v<sub>1</sub>-u<sub>1</sub>v<sub>3</sub>, u<sub>1</sub>v<sub>2</sub>-u<sub>2</sub>v<sub>1</sub>)=(0,0,1)." },
    { q: "Si |u|=3, |v|=4 y el ángulo es 30°, u· v=", ops: ["6√3", "6", "12√3", "12"], ok: 0, x: "u· v=|u||v|cos θ=3·4·cos 30°=12·√3/2=6√3." },
    { q: "👑 JEFE: ¿Ecuación del plano por (1,0,0), (0,1,0) y (0,0,1)?", ops: ["x+y+z=1", "x+y+z=0", "x-y+z=1", "xy+yz=1"], ok: 0, x: "Con u=(-1,1,0) y v=(-1,0,1), el cruz da n=(1,1,1). Con P<sub>0</sub>=(1,0,0): x+y+z=1." }
  ]
},
{
  nombre: "Montañas de Derivadas",
  icono: "⛰️",
  jefe: "Hechicero ∂/∂x",
  teoria: [
    "∂ f/∂ x: deriva respecto a x tratando y como constante",
    "∇ f=(f<sub>x</sub>,f<sub>y</sub>) apunta al máximo crecimiento",
    "Cadena: dz/dt=f<sub>x</sub>dx/dt+f<sub>y</sub>dy/dt (un término por camino)",
    "Derivada direccional: D<sub>u</sub> f=∇ f· u (¡u unitario!)",
    "Test: D=f<sub>xx</sub>f<sub>yy</sub>-(f<sub>xy</sub>)² : D>0 máx/mín, D<0 silla",
    "Lagrange: resolver ∇ f=Λ∇ g junto con g=0"
  ],
  preguntas: [
    { q: "f(x,y)=x²y³ → ∂ f/∂ x=", ops: ["2xy³", "3x²y²", "2x", "x²y²"], ok: 0, x: "Deriva respecto a x tratando a y como constante: la derivada de x² es 2x y el y³ queda de factor → 2xy³." },
    { q: "...y su ∂ f/∂ y=", ops: ["3x²y²", "2xy³", "6xy²", "x²y"], ok: 0, x: "Ahora y es la variable: derivada de y³ es 3y² y el x² queda de factor → 3x²y²." },
    { q: "El gradiente ∇ f apunta hacia el...", ops: ["Máximo crecimiento de f", "Mínimo", "Origen", "Eje x"], ok: 0, x: "El gradiente ∇ f=(f<sub>x</sub>,f<sub>y</sub>) apunta donde f crece más rápido y es perpendicular a las curvas de nivel." },
    { q: "Para D<sub>u</sub> f=∇ f· u, el vector u debe ser...", ops: ["Unitario", "Cualquiera", "Paralelo a ∇ f", "Nulo"], ok: 0, x: "La fórmula exige dirección unitaria. Si no lo es, normaliza: u=u/|u|." },
    { q: "Si D=f<sub>xx</sub>f<sub>yy</sub>-(f<sub>xy</sub>)²<0 en un punto crítico, hay...", ops: ["Punto silla", "Máximo", "Mínimo", "Nada"], ok: 0, x: "El discriminante D<0 significa que la función se curva distinto en cada dirección → punto silla." },
    { q: "Multiplicadores de Lagrange: se resuelve...", ops: ["∇ f=Λ∇ g y g=0", "∇ f=0", "g=Λ∇ f", "f<sub>x</sub>=f<sub>y</sub>"], ok: 0, x: "Sistema de ∇ f=Λ∇ g MÁS la restricción g=0. Las incógnitas son (x,y,Λ)." },
    { q: "Regla de la cadena dz/dt con z=f(x(t),y(t)) tiene...", ops: ["Un término por variable intermedia", "Solo f<sub>x</sub>", "Solo dx/dt", "Dos lambdas"], ok: 0, x: "Cada variable intermedia aporta un término: f<sub>x</sub>dx/dt+f<sub>y</sub>dy/dt. Con 2 variables → 2 términos." },
    { q: "∇e<sup>x+y</sup>=", ops: ["(e<sup>x+y</sup>, e<sup>x+y</sup>)", "(1,1)", "(e<sup>x</sup>,e<sup>y</sup>)", "(0,0)"], ok: 0, x: "La parcial en x es e<sup>x+y</sup>· 1 y en y e<sup>x+y</sup>· 1 → gradiente (e<sup>x+y</sup>,e<sup>x+y</sup>)." },
    { q: "El plano tangente a z=f(x,y) en (x<sub>0</sub>,y<sub>0</sub>) linealiza con...", ops: ["z-z<sub>0</sub>=f<sub>x</sub>(x-x<sub>0</sub>)+f<sub>y</sub>(y-y<sub>0</sub>)", "f<sub>x</sub> f<sub>y</sub>", "x+y", "Solo z"], ok: 0, x: "El plano tangente: z-z<sub>0</sub>=f<sub>x</sub>(x-x<sub>0</sub>)+f<sub>y</sub>(y-y<sub>0</sub>). Es la fórmula de linealización y aproximación." },
    { q: "∇(x²y) en el punto (2,1) es...", ops: ["(4,4)", "(2,2)", "(4,1)", "(2,4)"], ok: 0, x: "f<sub>x</sub>=2xy→2(2)(1)=4 y f<sub>y</sub>=x²→(2)²=4. Gradiente (4,4)." },
    { q: "Derivada direccional de f=x²+y² en (1,1) hacia u=(1,0):", ops: ["2", "1", "0", "√2"], ok: 0, x: "∇ f=(2x,2y)→(2,2) y u=(1,0) ya es unitario: (2,2)·(1,0)=2." },
    { q: "Cadena: z=x²y con x=t, y=t² → dz/dt en t=1:", ops: ["4", "2", "6", "8"], ok: 0, x: "f<sub>x</sub>=2xy, f<sub>y</sub>=x², dx/dt=1, dy/dt=2t. En t=1: x=1, y=1 → 2(1)(1)·1+(1)²·2=2+2=4." },
    { q: "👑 JEFE: Punto crítico de f=x²+y²-4x:", ops: ["(2,0)", "(0,2)", "(0,0)", "(4,0)"], ok: 0, x: "Iguala el gradiente a 0: f<sub>x</sub>=2x-4=0 → x=2; f<sub>y</sub>=2y=0 → y=0. Punto (2,0) con D>0 y f<sub>xx</sub>>0: mínimo." }
  ]
}
];