window.LECCIONES = window.LECCIONES || [];

window.LECCIONES[5] = {
  titulo: "Fusiones vectoriales: suma y combinacion lineal",
  paginas: [
    {
      t: "Sumar y restar vectores",
      x: "La suma se hace componente a componente: \\(u+v=(u_1+v_1,\\,u_2+v_2,\\,u_3+v_3)\\). La resta igual: \\(u-v=(u_1-v_1,\\,u_2-v_2,\\,u_3-v_3)\\). Funciona igual en 2D y 3D.",
      e: "\\(u=(1,2,3)\\), \\(v=(4,5,6)\\): \\(u+v=(1+4,\\,2+5,\\,3+6)=(5,7,9)\\). \\(u-v=(1-4,\\,2-5,\\,3-6)=(-3,-3,-3)\\)."
    },
    {
      t: "Multiplicar por un escalar (numero)",
      x: "Se multiplica toda la flecha: \\(k\\,u=(k\\,u_1,\\,k\\,u_2,\\,k\\,u_3)\\). Si \\(k>1\\) la alarga, si \\(0<k<1\\) la encoge, si \\(k<0\\) ademas le da la vuelta (direccion opuesta).",
      e: "\\(u=(1,-2,3)\\): \\(2u=(2,-4,6)\\) (doble de larga). \\(-3u=(-3,6,-9)\\) (gira al lado contrario)."
    },
    {
      t: "Combinacion lineal: fusionar vectores",
      x: "Una combinacion lineal es mezclar vectores con escalares: \\(a\\,u+b\\,v\\). Con dos vectores NO paralelos alcanzas cualquier punto del plano. Si forman una base, todo vector del plano se escribe de forma UNICA como \\(a\\,u+b\\,v\\).",
      e: "\\(2(1,0)+3(0,1)=(2,3)\\). Es decir, \\((2,3)=2e_1+3e_2\\) con \\(e_1=(1,0)\\), \\(e_2=(0,1)\\) (base estandar)."
    },
    {
      t: "Propiedades esenciales",
      x: "Conmutativa: \\(u+v=v+u\\). Asociativa: \\((u+v)+w=u+(v+w)\\). Neutro: \\(u+0=u\\). Distributiva: \\(k(u+v)=ku+kv\\) y \\((a+b)u=au+bu\\). Dominar esto es entender la fusion de vectores.",
      e: "\\((1,2)+(3,4)=(4,6)\\) y \\((3,4)+(1,2)=(4,6)\\): la suma conmuta."
    }
  ],
  prac: [
    { q: "\\((1,2)+(3,4)\\) es:", ops: ["\\((4,6)\\)", "\\((2,2)\\)", "\\((3,8)\\)", "\\((4,2)\\)"], ok: 0 },
    { q: "\\(3(-1,2,0)\\) es:", ops: ["\\((-3,6,0)\\)", "\\((3,-6,0)\\)", "\\((-3,2,0)\\)", "\\((-1,6,0)\\)"], ok: 0 },
    { q: "\\(u=(2,-1,3)\\), \\(v=(1,1,1)\\): \\(u+v=\\)", ops: ["\\((3,0,4)\\)", "\\((1,-2,2)\\)", "\\((3,2,4)\\)", "\\((2,-1,3)\\)"], ok: 0 },
    { q: "\\(2(1,1)+(-1)(2,2)=\\)", ops: ["\\((0,0)\\)", "\\((2,2)\\)", "\\((4,4)\\)", "\\((-2,-2)\\)"], ok: 0 }
  ]
};