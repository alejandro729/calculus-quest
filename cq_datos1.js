window.MUNDOS_A = [
{
  nombre: "Reino de los Vectores",
  icono: "🧭",
  jefe: "Guardián del Plano",
  teoria: [
    "\\(u\\cdot v = u_1v_1+u_2v_2+u_3v_3\\) sirve para ángulos; si \\(u\\cdot v=0\\) son perpendiculares",
    "\\(u\\times v\\) es un vector \\(\\perp\\) a ambos; \\(|u\\times v|\\) = área del paralelogramo",
    "Ciclo del cruz: \\(i\\times j=k\\), \\(j\\times k=i\\), \\(k\\times i=j\\); ojo: \\(k\\times i=j\\)",
    "Plano: \\(n\\cdot (P-P_0)=0\\) → \\(Ax+By+Cz=D\\), con \\(n\\) normal",
    "Recta: \\(r(t)=r_0+t\\,d\\)"
  ],
  preguntas: [
    { q: "Si \\(u\\cdot v=0\\) (y ninguno es cero), los vectores son...", ops: ["Perpendiculares", "Paralelos", "Iguales", "Unitarios"], ok: 0, x: "Con \\(u\\cdot v = |u||v|\\cos\\theta\\). Si el punto da 0 y ambos son distintos de cero, \\(\\cos\\theta=0\\) → \\(\\theta=90^\\circ\\)." },
    { q: "Calcula \\(u\\cdot v\\) con \\(u=(1,2,3)\\) y \\(v=(-1,4,2)\\)", ops: ["13", "11", "9", "15"], ok: 0, x: "Multiplica una a una y suma: \\(1(-1)+2(4)+3(2)=-1+8+6=13\\)" },
    { q: "¿Cuánto mide \\(|u|\\) si \\(u=(3,4,0)\\)?", ops: ["5", "7", "12", "\\(\\sqrt{13}\\)"], ok: 0, x: "El largo es la raíz de la suma de cuadrados: \\(\\sqrt{9+16+0}=\\sqrt{25}=5\\)" },
    { q: "En \\(\\mathbb{R}^3\\): \\(i\\times j = \\)?", ops: ["\\(k\\)", "\\(j\\)", "\\(-k\\)", "0"], ok: 0, x: "El ciclo del producto cruz: \\(i\\times j=k\\), \\(j\\times k=i\\), \\(k\\times i=j\\)." },
    { q: "El vector normal del plano \\(x+2y+3z=6\\) es...", ops: ["\\((1,2,3)\\)", "\\((6,6,6)\\)", "\\((0,0,1)\\)", "\\((x,y,z)\\)"], ok: 0, x: "En \\(Ax+By+Cz=D\\) el normal es \\((A,B,C)\\). Aquí \\((1,2,3)\\)." },
    { q: "El área del paralelogramo formado por \\(u\\) y \\(v\\) es...", ops: ["\\(|u\\times v|\\)", "\\(u\\cdot v\\)", "\\(|u||v|\\)", "\\(|u|+|v|\\)"], ok: 0, x: "El área es la magnitud del cruz: \\(|u\\times v| = |u||v|\\sin\\theta\\). La mitad es el área del triángulo." },
    { q: "Ángulo entre \\(u=(1,0)\\) y \\(v=(0,1)\\):", ops: ["\\(90^\\circ\\)", "\\(45^\\circ\\)", "\\(180^\\circ\\)", "\\(0^\\circ\\)"], ok: 0, x: "Punto = \\(1(0)+0(1)=0\\) y ninguno es nulo → perpendiculares → \\(90^\\circ\\)." },
    { q: "Distancia entre \\(A=(1,2,3)\\) y \\(B=(4,6,7)\\):", ops: ["\\(\\sqrt{41}\\)", "\\(\\sqrt{33}\\)", "7", "\\(\\sqrt{25}\\)"], ok: 0, x: "Vector \\(AB=B-A=(3,4,4)\\) y su magnitud da la distancia: \\(\\sqrt{9+16+16}=\\sqrt{41}\\)." },
    { q: "¿Qué operación devuelve un VECTOR y no un número?", ops: ["Producto cruz", "Producto punto", "\\(u\\cdot v\\)", "La magnitud"], ok: 0, x: "El punto devuelve un escalar. El cruz solo existe en \(\\mathbb{R}^3\\) y regresa un vector perpendicular a ambos." },
    { q: "Recta por \\(P=(1,2,0)\\) con dirección \\(d=(1,1,2)\\): parametrización", ops: ["\\(r(t)=(1+t,\\,2+t,\\,2t)\\)", "\\((1+t,2+t,0)\\)", "\\((t,2t,2t)\\)", "\\((1,2,2t)\\)"], ok: 0, x: "La recta es \\(r(t)=P+t\\,d=(1,2,0)+t(1,1,2)\\). Componente a componente: \\((1+t,\\,2+t,\\,2t)\\)." },
    { q: "\\(u=(1,0,0)\\), \\(v=(0,1,0)\\): \\(u\\times v=\\)", ops: ["\\((0,0,1)\\)", "\\((0,0,-1)\\)", "\\((1,1,0)\\)", "\\((0,0,0)\\)"], ok: 0, x: "El ciclo del cruz: \\(i\\times j=k=(0,0,1)\\). Con determinante: \\((u_2v_3-u_3v_2,\\,u_3v_1-u_1v_3,\\,u_1v_2-u_2v_1)=(0,0,1)\\)." },
    { q: "Si \\(|u|=3\\), \\(|v|=4\\) y el ángulo es \\(30^\\circ\\), \\(u\\cdot v=\\)", ops: ["\\(6\\sqrt{3}\\)", "6", "\\(12\\sqrt{3}\\)", "12"], ok: 0, x: "\\(u\\cdot v=|u||v|\\cos\\theta=3\\cdot4\\cdot\\cos30^\\circ=12\\cdot\\frac{\\sqrt{3}}{2}=6\\sqrt{3}\\)." },
    { q: "👑 JEFE: ¿Ecuación del plano por \\((1,0,0)\\), \\((0,1,0)\\) y \\((0,0,1)\\)?", ops: ["\\(x+y+z=1\\)", "\\(x+y+z=0\\)", "\\(x-y+z=1\\)", "\\(xy+yz=1\\)"], ok: 0, x: "Con \\(u=(-1,1,0)\\) y \\(v=(-1,0,1)\\), el cruz da \\(n=(1,1,1)\\). Con \\(P_0=(1,0,0)\\): \\(x+y+z=1\\)." }
  ]
},
{
  nombre: "Montañas de Derivadas",
  icono: "⛰️",
  jefe: "Hechicero ∂/∂x",
  teoria: [
    "\\(\\frac{\\partial f}{\\partial x}\\): deriva respecto a x tratando y como constante",
    "\\(\\nabla f=(f_x,f_y)\\) apunta al máximo crecimiento",
    "Cadena: \\(\\frac{dz}{dt}=f_x\\frac{dx}{dt}+f_y\\frac{dy}{dt}\\) (un término por camino)",
    "Derivada direccional: \\(D_u f=\\nabla f\\cdot \\hat{u}\\) (¡\\(\\hat{u}\\) unitario!)",
    "Test: \\(D=f_{xx}f_{yy}-(f_{xy})^2\\) : \\(D>0\\) máx/mín, \\(D<0\\) silla",
    "Lagrange: resolver \\(\\nabla f=\\lambda\\nabla g\\) junto con \\(g=0\\)"
  ],
  preguntas: [
    { q: "\\(f(x,y)=x^2y^3\\) → \\(\\frac{\\partial f}{\\partial x}=\\)", ops: ["\\(2xy^3\\)", "\\(3x^2y^2\\)", "\\(2x\\)", "\\(x^2y^2\\)"], ok: 0, x: "Deriva respecto a x tratando a y como constante: la derivada de \\(x^2\\) es \\(2x\\) y el \\(y^3\\) queda de factor → \\(2xy^3\\)." },
    { q: "...y su \\(\\frac{\\partial f}{\\partial y}=\\)", ops: ["\\(3x^2y^2\\)", "\\(2xy^3\\)", "\\(6xy^2\\)", "\\(x^2y\\)"], ok: 0, x: "Ahora y es la variable: derivada de \\(y^3\\) es \\(3y^2\\) y el \\(x^2\\) queda de factor → \\(3x^2y^2\\)." },
    { q: "El gradiente \\(\\nabla f\\) apunta hacia el...", ops: ["Máximo crecimiento de \\(f\\)", "Mínimo", "Origen", "Eje x"], ok: 0, x: "El gradiente \\(\\nabla f=(f_x,f_y)\\) apunta donde \\(f\\) crece más rápido y es perpendicular a las curvas de nivel." },
    { q: "Para \\(D_u f=\\nabla f\\cdot u\\), el vector \\(u\\) debe ser...", ops: ["Unitario", "Cualquiera", "Paralelo a \\(\\nabla f\\)", "Nulo"], ok: 0, x: "La fórmula exige dirección unitaria. Si no lo es, normaliza: \\(\\hat{u}=u/|u|\\)." },
    { q: "Si \\(D=f_{xx}f_{yy}-(f_{xy})^2<0\\) en un punto crítico, hay...", ops: ["Punto silla", "Máximo", "Mínimo", "Nada"], ok: 0, x: "El discriminante \\(D<0\\) significa que la función se curva distinto en cada dirección → punto silla." },
    { q: "Multiplicadores de Lagrange: se resuelve...", ops: ["\\(\\nabla f=\\lambda\\nabla g\\) y \\(g=0\\)", "\\(\\nabla f=0\\)", "\\(g=\\lambda\\nabla f\\)", "\\(f_x=f_y\\)"], ok: 0, x: "Sistema de \\(\\nabla f=\\lambda\\nabla g\\) MÁS la restricción \\(g=0\\). Las incógnitas son \\((x,y,\\lambda)\\)." },
    { q: "Regla de la cadena \\(\\frac{dz}{dt}\\) con \\(z=f(x(t),y(t))\\) tiene...", ops: ["Un término por variable intermedia", "Solo \\(f_x\\)", "Solo \\(dx/dt\\)", "Dos lambdas"], ok: 0, x: "Cada variable intermedia aporta un término: \\(f_x\\frac{dx}{dt}+f_y\\frac{dy}{dt}\\). Con 2 variables → 2 términos." },
    { q: "\\(\\nabla\\left(e^{x+y}\\right)=\\)", ops: ["\\((e^{x+y},\\,e^{x+y})\\)", "\\((1,1)\\)", "\\((e^x,e^y)\\)", "\\((0,0)\\)"], ok: 0, x: "La parcial en x es \\(e^{x+y}\\cdot 1\\) y en y \\(e^{x+y}\\cdot 1\\) → gradiente \\((e^{x+y},e^{x+y})\\)." },
    { q: "El plano tangente a \\(z=f(x,y)\\) en \\((x_0,y_0)\\) linealiza con...", ops: ["\\(z-z_0=f_x(x-x_0)+f_y(y-y_0)\\)", "\\(f_x f_y\\)", "\\(x+y\\)", "Solo \\(z\\)"], ok: 0, x: "El plano tangente: \\(z-z_0=f_x(x-x_0)+f_y(y-y_0)\\). Es la fórmula de linealización y aproximación." },
    { q: "\\(\\nabla(x^2y)\\) en el punto \\((2,1)\\) es...", ops: ["\\((4,4)\\)", "\\((2,2)\\)", "\\((4,1)\\)", "\\((2,4)\\)"], ok: 0, x: "\\(f_x=2xy\\to2(2)(1)=4\\) y \\(f_y=x^2\\to(2)^2=4\\). Gradiente \\((4,4)\\)." },
    { q: "Derivada direccional de \\(f=x^2+y^2\\) en \\((1,1)\\) hacia \\(u=(1,0)\\):", ops: ["2", "1", "0", "\\(\\sqrt{2}\\)"], ok: 0, x: "\\(\\nabla f=(2x,2y)\\to(2,2)\\) y \\(u=(1,0)\\) ya es unitario: \\((2,2)\\cdot(1,0)=2\\)." },
    { q: "Cadena: \\(z=x^2y\\) con \\(x=t\\), \\(y=t^2\\) → \\(\\frac{dz}{dt}\\) en \\(t=1\\):", ops: ["4", "2", "6", "8"], ok: 0, x: "\\(f_x=2xy\\), \\(f_y=x^2\\), \\(\\frac{dx}{dt}=1\\), \\(\\frac{dy}{dt}=2t\\). En \\(t=1\\): \\(x=1,\\,y=1\\) → \\(2(1)(1)\\cdot1+(1)^2\\cdot2=2+2=4\\)." },
    { q: "👑 JEFE: Punto crítico de \\(f=x^2+y^2-4x\\):", ops: ["\\((2,0)\\)", "\\((0,2)\\)", "\\((0,0)\\)", "\\((4,0)\\)"], ok: 0, x: "Iguala el gradiente a 0: \\(f_x=2x-4=0\\) → \\(x=2\\); \\(f_y=2y=0\\) → \\(y=0\\). Punto \\((2,0)\\) con \\(D>0\\) y \\(f_{xx}>0\\): mínimo." }
  ]
}
];