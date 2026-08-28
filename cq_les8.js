window.LECCIONES = window.LECCIONES || [];

window.LECCIONES[7] = {
  titulo: "Producto cruz paso a paso",
  paginas: [
    {
      t: "Que resultado da el cruz",
      x: "El producto cruz u x v solo existe en 3D y regresa un VECTOR (no un numero): es perpendicular a u y a v a la vez, y su direccion sigue la regla de la mano derecha. Su tamano es |u x v| = |u|*|v|*sen(t) con t el angulo entre ellos.",
      e: "u=(1,0,0) (eje x) y v=(0,1,0) (eje y): u x v = (0,0,1) (eje z, perpendicular a ambos)."
    },
    {
      t: "La formula con determinante paso a paso",
      x: "Ordena el determinante: fila 1 = i, j, k (los unitarios); fila 2 = componentes de u (u1,u2,u3); fila 3 = componentes de v (v1,v2,v3). Luego desarrolla: i*(u2*v3 - u3*v2) - j*(u1*v3 - u3*v1) + k*(u1*v2 - u2*v1).",
      e: "Con i,j,k: u x v = i*(u2v3-u3v2) - j*(u1v3-u3v1) + k*(u1v2-u2v1). Memoriza el patron: i con los 2 y 3, j ademas cambia de signo."
    },
    {
      t: "Ejemplo numerico completo",
      x: "u=(1,2,3), v=(4,5,6). Paso a paso: componente x = u2*v3 - u3*v2 = 2*6 - 3*5 = 12-15 = -3. Componente y = -(u1*v3 - u3*v1) = -(1*6 - 3*4) = -(6-12) = 6. Componente z = u1*v2 - u2*v1 = 1*5 - 2*4 = 5-8 = -3.",
      e: "Resultado: u x v = (-3, 6, -3). Revisa que es perpendicular: (1,2,3) punto (-3,6,-3) = -3+12-9 = 0. Correcto."
    },
    {
      t: "Propiedades y area",
      x: "i x j = k, j x k = i, k x i = j (ciclo); i x i = 0. u x v = -(v x u) (anti-conmutativo). Si u y v son PARALELOS el cruz da 0. |u x v| es el AREA del paralelogramo y (1/2)*|u x v| el area del TRIANGULO.",
      e: "u=(1,0,0), v=(0,1,0): |u x v| = |(0,0,1)| = 1 = area del cuadrado unitario."
    }
  ],
  prac: [
    { q: "i x j =", ops: ["k", "-k", "j", "0"], ok: 0 },
    { q: "(1,0,0) x (0,1,0) =", ops: ["(0,0,1)", "(0,0,-1)", "(1,1,0)", "(0,0,0)"], ok: 0 },
    { q: "El area del paralelogramo de u y v es...", ops: ["|u x v|", "u punto v", "|u|+|v|", "|u|*|v|"], ok: 0 },
    { q: "u x v es perpendicular a...", ops: ["u y v", "solo u", "solo v", "ninguno"], ok: 0 }
  ]
};