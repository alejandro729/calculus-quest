window.LECCIONES = window.LECCIONES || [];

window.LECCIONES[7] = {
  titulo: "Producto cruz paso a paso",
  paginas: [
    {
      t: "Que resultado da el cruz",
      x: "El producto cruz u× v solo existe en 3D y regresa un VECTOR (no un numero): es perpendicular a u y a v a la vez, y su direccion sigue la regla de la mano derecha. Su tamano: |u× v|=|u||v|sin θ con θ el angulo entre ellos.",
      e: "u=(1,0,0) (eje x) y v=(0,1,0) (eje y): u× v=(0,0,1) (eje z, perpendicular a ambos)."
    },
    {
      t: "La formula con determinante paso a paso",
      x: "Ordena el determinante: fila 1 = i,j,k (unitarios); fila 2 = componentes de u (u<sub>1</sub>,u<sub>2</sub>,u<sub>3</sub>); fila 3 = componentes de v (v<sub>1</sub>,v<sub>2</sub>,v<sub>3</sub>). Desarrollo: u× v=i(u<sub>2</sub>v<sub>3</sub>-u<sub>3</sub>v<sub>2</sub>)-j(u<sub>1</sub>v<sub>3</sub>-u<sub>3</sub>v<sub>1</sub>)+k(u<sub>1</sub>v<sub>2</sub>-u<sub>2</sub>v<sub>1</sub>).",
      e: "Memoriza el patron: la i usa los subindices 2 y 3, y la j ademas cambia de signo."
    },
    {
      t: "Ejemplo numerico completo",
      x: "Con u=(1,2,3), v=(4,5,6): componente en x: u<sub>2</sub>v<sub>3</sub>-u<sub>3</sub>v<sub>2</sub>=2(6)-3(5)=12-15=-3. En y: -(u<sub>1</sub>v<sub>3</sub>-u<sub>3</sub>v<sub>1</sub>)=-(1(6)-3(4))=-(6-12)=6. En z: u<sub>1</sub>v<sub>2</sub>-u<sub>2</sub>v<sub>1</sub>=1(5)-2(4)=5-8=-3.",
      e: "Resultado: u× v=(-3,6,-3). Verifica perpendicularidad: (1,2,3)·(-3,6,-3)=-3+12-9=0. Correcto."
    },
    {
      t: "Propiedades y area",
      x: "Ciclo: i× j=k, j× k=i, k× i=j; i× i=0. Anti-conmutativa: u× v=-(v× u). Si u y v son PARALELOS el cruz da 0. |u× v| es el AREA del paralelogramo y 1/2|u× v| la del triangulo.",
      e: "u=(1,0,0), v=(0,1,0): |u× v|=|(0,0,1)|=1 = area del cuadrado unitario."
    }
  ],
  prac: [
    { q: "i× j=", ops: ["k", "-k", "j", "0"], ok: 0 },
    { q: "(1,0,0)×(0,1,0)=", ops: ["(0,0,1)", "(0,0,-1)", "(1,1,0)", "(0,0,0)"], ok: 0 },
    { q: "El area del paralelogramo de u y v es...", ops: ["|u× v|", "u· v", "|u|+|v|", "|u||v|"], ok: 0 },
    { q: "u× v es perpendicular a...", ops: ["u y v", "solo u", "solo v", "ninguno"], ok: 0 }
  ]
};