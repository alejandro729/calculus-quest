window.LECCIONES = window.LECCIONES || [];

window.LECCIONES[7] = {
  titulo: "Producto cruz paso a paso",
  paginas: [
    {
      t: "Que resultado da el cruz",
      x: "El producto cruz \\(u\\times v\\) solo existe en 3D y regresa un VECTOR (no un numero): es perpendicular a \\(u\\) y a \\(v\\) a la vez, y su direccion sigue la regla de la mano derecha. Su tamano: \\(|u\\times v|=|u||v|\\sin\\theta\\) con \\(\\theta\\) el angulo entre ellos.",
      e: "\\(u=(1,0,0)\\) (eje \\(x\\)) y \\(v=(0,1,0)\\) (eje \\(y\\)): \\(u\\times v=(0,0,1)\\) (eje \\(z\\), perpendicular a ambos)."
    },
    {
      t: "La formula con determinante paso a paso",
      x: "Ordena el determinante: fila 1 = \\(i,j,k\\) (unitarios); fila 2 = componentes de \\(u\\) \\((u_1,u_2,u_3)\\); fila 3 = componentes de \\(v\\) \\((v_1,v_2,v_3)\\). Desarrollo: \\(u\\times v=i(u_2v_3-u_3v_2)-j(u_1v_3-u_3v_1)+k(u_1v_2-u_2v_1)\\).",
      e: "Memoriza el patron: la \\(i\\) usa los subindices 2 y 3, y la \\(j\\) ademas cambia de signo."
    },
    {
      t: "Ejemplo numerico completo",
      x: "Con \\(u=(1,2,3)\\), \\(v=(4,5,6)\\): componente en \\(x\\): \\(u_2v_3-u_3v_2=2(6)-3(5)=12-15=-3\\). En \\(y\\): \\(-(u_1v_3-u_3v_1)=-(1(6)-3(4))=-(6-12)=6\\). En \\(z\\): \\(u_1v_2-u_2v_1=1(5)-2(4)=5-8=-3\\).",
      e: "Resultado: \\(u\\times v=(-3,6,-3)\\). Verifica perpendicularidad: \\((1,2,3)\\cdot(-3,6,-3)=-3+12-9=0\\). Correcto."
    },
    {
      t: "Propiedades y area",
      x: "Ciclo: \\(i\\times j=k\\), \\(j\\times k=i\\), \\(k\\times i=j\\); \\(i\\times i=0\\). Anti-conmutativa: \\(u\\times v=-(v\\times u)\\). Si \\(u\\) y \\(v\\) son PARALELOS el cruz da \\(0\\). \\(|u\\times v|\\) es el AREA del paralelogramo y \\(\\tfrac12|u\\times v|\\) la del triangulo.",
      e: "\\(u=(1,0,0)\\), \\(v=(0,1,0)\\): \\(|u\\times v|=|(0,0,1)|=1\\) = area del cuadrado unitario."
    }
  ],
  prac: [
    { q: "\\(i\\times j=\\)", ops: ["\\(k\\)", "\\(-k\\)", "\\(j\\)", "0"], ok: 0 },
    { q: "\\((1,0,0)\\times(0,1,0)=\\)", ops: ["\\((0,0,1)\\)", "\\((0,0,-1)\\)", "\\((1,1,0)\\)", "\\((0,0,0)\\)"], ok: 0 },
    { q: "El area del paralelogramo de \\(u\\) y \\(v\\) es...", ops: ["\\(|u\\times v|\\)", "\\(u\\cdot v\\)", "\\(|u|+|v|\\)", "\\(|u||v|\\)"], ok: 0 },
    { q: "\\(u\\times v\\) es perpendicular a...", ops: ["\\(u\\) y \\(v\\)", "solo \\(u\\)", "solo \\(v\\)", "ninguno"], ok: 0 }
  ]
};