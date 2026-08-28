window.LECCIONES = window.LECCIONES || [];

window.LECCIONES[0] = {
  titulo: "Vectores en el espacio",
  paginas: [
    {
      t: "Que es un vector?",
      x: "Un vector es una flecha con dos datos: DIRECCION y MAGNITUD (largo). En 2D se escribe v=(x,y) y en 3D v=(x,y,z). Las componentes dicen cuantas unidades avanza en cada eje. Dos clases: VECTOR LIBRE (vale igual si lo mueves) y VECTOR DE POSICION (anclado al origen).",
      e: "v=(3,4,0) avanza 3 en x, 4 en y y 0 en z. Su largo |v| = raiz(3^2+4^2+0^2) = raiz(25) = 5."
    },
    {
      t: "Vector entre dos puntos del espacio",
      x: "El vector que va del punto A al punto B se calcula restando componente a componente: AB = B - A = (b1-a1, b2-a2, b3-a3). Paso a paso: 1) escribe B y luego A, 2) resta cada componente, 3) la MAGNITUD del resultado es la distancia entre los puntos.",
      e: "A=(1,2,0), B=(4,6,3): AB = (4-1, 6-2, 3-0) = (3,4,3). Distancia = |AB| = raiz(9+16+9) = raiz(34)."
    },
    {
      t: "Magnitud, direccion y vector unitario",
      x: "La magnitud es |v| = raiz(vx^2+vy^2+vz^2). El vector UNITARIO u = v / |v| conserva la direccion pero mide exactamente 1. Formula del angulo: cos(t) = u punto v / (|u|*|v|).",
      e: "v=(3,4,0) con |v|=5 da u = (3/5, 4/5, 0). Verifica: |u| = raiz(9/25+16/25+0) = raiz(25/25) = 1."
    },
    {
      t: "Producto punto paso a paso",
      x: "u punto v = u1*v1 + u2*v2 + u3*v3 (da un NUMERO, no un vector). Pasos: 1) multiplica componente a componente, 2) suma los resultados. Si el resultado es 0, los dos vectores son PERPENDICULARES.",
      e: "u=(1,2,3), v=(-1,4,2): 1*(-1) + 2*4 + 3*2 = -1 + 8 + 6 = 13. Como no es 0, no son perpendiculares."
    }
  ],
  prac: [
    { q: "u=(3,4,0), v=(0,1,0): u punto v =", ops: ["4", "5", "12", "0"], ok: 0 },
    { q: "El vector AB con A=(2,1,0) y B=(5,5,4) es:", ops: ["(3,4,4)", "(7,6,4)", "(3,5,4)", "(-3,4,4)"], ok: 0 },
    { q: "Si u punto v = 0 (ninguno nulo), los vectores son...", ops: ["Perpendiculares", "Paralelos", "Iguales", "Unitarios"], ok: 0 },
    { q: "El vector unitario de v=(3,4,0) es:", ops: ["(3/5,4/5,0)", "(3,4,0)", "(1,1,1)", "(0.3,0.4,0)"], ok: 0 }
  ]
};