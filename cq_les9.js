window.LECCIONES = window.LECCIONES || [];

window.LECCIONES[8] = {
  titulo: "Parametrizacion: curvas con t",
  paginas: [
    {
      t: "Que es parametrizar?",
      x: "Parametrizar es describir una curva con una variable extra, casi siempre t (el PARAMETRO). Cada valor de t regresa un PUNTO de la curva con su formula: r(t) = (x(t), y(t), z(t)). Es como dar la 'receta' para recorrer la curva.",
      e: "r(t) = (t, t^2) da la parabola y = x^2: con t=0 es (0,0), t=1 es (1,1), t=2 es (2,4)."
    },
    {
      t: "Recta parametrizada paso a paso",
      x: "Formula: r(t) = r0 + t*d, donde r0 es un punto de la recta y d la DIRECCION (un vector paralelo a la recta). Escribelas suelte: x = x0 + t*d1, y = y0 + t*d2, z = z0 + t*d3. Pasos: 1) elige r0, 2) elige d, 3) desarma por componentes.",
      e: "Recta por (1,2,0) con d=(3,4,3): x=1+3t, y=2+4t, z=0+3t. En t=1: (4,6,3)."
    },
    {
      t: "Segmento entre dos puntos",
      x: "Para parametrizar el segmento de A a B usa r(t) = A + t*(B-A) con t entre 0 y 1. En t=0 estas en A, en t=1 en B. La direccion d = B-A y la longitud del segmento es |d|.",
      e: "A=(1,2,0), B=(4,6,3): d=B-A=(3,4,3). r(t)=(1+3t, 2+4t, 3t). En t=0.5: (2.5, 4, 1.5), justo a la mitad."
    },
    {
      t: "Circulos, elipses y planos",
      x: "Circulo: r(t) = (R*cos(t), R*sen(t)) con t de 0 a 2*pi. Elipse: r(t) = (a*cos(t), b*sen(t)). Un PLANO necesita DOS parametros: r(s,t) = r0 + s*u + t*v con u y v no paralelos.",
      e: "Circulo de radio 2: r(t) = (2*cos(t), 2*sen(t)). Plano XY: r(s,t) = (s, t, 0) recorre todo el plano."
    }
  ],
  prac: [
    { q: "Recta r(t)=(1,2,0)+t*(3,4,3): en t=1 da...", ops: ["(4,6,3)", "(3,4,3)", "(1,2,0)", "(2,3,1)"], ok: 0 },
    { q: "Segmento r(t)=A+t*(B-A) con t en [0,1]: en t=0 estas en...", ops: ["A", "B", "La mitad", "Ninguno"], ok: 0 },
    { q: "El parametrizado de un circulo de radio R es...", ops: ["(R cos t, R sen t)", "(t, R)", "(R t, R t)", "(cos t, sen t)"], ok: 0 },
    { q: "Un plano parametrizado necesita...", ops: ["2 parametros", "1 parametro", "3 parametros", "0 parametros"], ok: 0 }
  ]
};