window.LECCIONES = window.LECCIONES || [];

window.LECCIONES[6] = {
  titulo: "Regla del paralelogramo",
  paginas: [
    {
      t: "La regla con un dibujo mental",
      x: "Para sumar \\(u+v\\) geométricamente: 1) coloca ambos vectores saliendo del MISMO origen, 2) los dos son los lados de un paralelogramo, 3) la DIAGONAL que sale del origen es la suma \\(u+v\\). Es la forma visual de entender que sumar es fusionar las dos flechas.",
      e: "\\(u=(2,1)\\) y \\(v=(1,3)\\): salen del mismo punto, la diagonal va a \\((2+1,\\,1+3)=(3,4)\\)."
    },
    {
      t: "Metodo cabeza con cola (poligono)",
      x: "Alternativa: 1) dibuja \\(u\\), 2) dibuja \\(v\\) empezando en la PUNTA de \\(u\\), 3) el vector que une el inicio de \\(u\\) con la punta de \\(v\\) es \\(u+v\\). Sirve para sumar 3 o mas vectores: encadena y al final une inicio con punta final.",
      e: "Sumar \\((2,0)+(0,3)+(1,1)\\): encadenados llegan a \\((3,4)\\)."
    },
    {
      t: "La otra diagonal: u - v",
      x: "En el MISMO paralelogramo, la OTRA diagonal (une la punta de \\(v\\) con la punta de \\(u\\)) es \\(u-v\\). Para restar graficamente tambien puedes sumar \\(u+(-v)\\): el negativo de \\(v\\) gira la flecha a \\(180^\\circ\\).",
      e: "\\(u=(3,4)\\), \\(v=(1,1)\\): la diagonal restante da \\((3-1,\\,4-1)=(2,3)=u-v\\)."
    },
    {
      t: "Cuadra con el algebra",
      x: "Truco de examen: el dibujo NUNCA debe contradecir al algebra. \\((2,1)+(1,3)\\) por paralelogramo llega a \\((3,4)\\), y \\((2+1,\\,1+3)\\) tambien da \\((3,4)\\). Si el dibujo te da otra cosa, revisa el dibujo.",
      e: "\\((1,0)+(0,1)\\) llega a \\((1,1)\\); en componentes \\((1+0,\\,0+1)=(1,1)\\). Coinciden."
    }
  ],
  prac: [
    { q: "\\(u=(2,1)\\), \\(v=(1,3)\\): \\(u+v\\) por el paralelogramo llega a...", ops: ["\\((3,4)\\)", "\\((1,-2)\\)", "\\((2,3)\\)", "\\((4,3)\\)"], ok: 0 },
    { q: "La diagonal principal del paralelogramo de \\(u\\) y \\(v\\) es...", ops: ["\\(u+v\\)", "\\(u-v\\)", "\\(uv\\)", "\\(|u|+|v|\\)"], ok: 0 },
    { q: "En el paralelogramo, la otra diagonal es...", ops: ["\\(u-v\\)", "\\(u+v\\)", "\\(v-u\\)", "\\(2(u+v)\\)"], ok: 0 },
    { q: "Metodo cabeza con cola de \\((2,0)\\), \\((0,3)\\), \\((1,1)\\):", ops: ["\\((3,4)\\)", "\\((2,3)\\)", "\\((1,1)\\)", "\\((6,4)\\)"], ok: 0 }
  ]
};