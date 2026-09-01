window.LECCIONES = window.LECCIONES || [];

window.LECCIONES[0] = {
  titulo: "Vectores en el espacio",
  paginas: [
    {
      t: "Que es un vector?",
      x: "Un vector es una flecha con dos datos: DIRECCION y MAGNITUD (largo). En 2D se escribe v=(x,y) y en 3D v=(x,y,z). Las componentes dicen cuantas unidades avanza en cada eje. Dos clases: VECTOR LIBRE (vale igual si lo mueves) y VECTOR DE POSICION (anclado al origen).",
      e: "Paso a paso: v=(3,4,0) avanza 3 en x, 4 en y, 0 en z. Su largo: |v|=√3²+4²+0²=√25=5"
    },
    {
      t: "Vector entre dos puntos del espacio",
      x: "El vector que va del punto A al punto B se calcula restando componente a componente: →AB=B-A=(b<sub>1</sub>-a<sub>1</sub>, b<sub>2</sub>-a<sub>2</sub>, b<sub>3</sub>-a<sub>3</sub>). Paso a paso: 1) escribe B y luego A, 2) resta cada componente, 3) la MAGNITUD del resultado es la distancia entre los puntos: |→AB|=√(b<sub>1</sub>-a<sub>1</sub>)²+(b<sub>2</sub>-a<sub>2</sub>)²+(b<sub>3</sub>-a<sub>3</sub>)².",
      e: "A=(1,2,0), B=(4,6,3): →AB=(3,4,3). Distancia =√9+16+9=√34."
    },
    {
      t: "Magnitud, direccion y vector unitario",
      x: "La magnitud es |v|=√v<sub>x</sub>²+v<sub>y</sub>²+v<sub>z</sub>². El vector UNITARIO u=v/|v| conserva la direccion pero mide exactamente 1, y es el que se usa para hablar SOLO de direccion. Para el angulo: cos θ=u· v/|u||v|.",
      e: "v=(3,4,0) con |v|=5: u=(3/5, 4/5, 0). Verifica: |u|=√9/25+16/25=√25/25=1."
    },
    {
      t: "Producto punto paso a paso",
      x: "Fórmula: u· v=u<sub>1</sub>v<sub>1</sub>+u<sub>2</sub>v<sub>2</sub>+u<sub>3</sub>v<sub>3</sub> (da un NUMERO, no un vector). Pasos: 1) multiplica componente a componente, 2) suma los resultados. Si el resultado es 0 y ninguno es nulo, los vectores son PERPENDICULARES (hacen 90°).",
      e: "u=(1,2,3), v=(-1,4,2): 1(-1)+2(4)+3(2)=-1+8+6=13. Como no es 0, no son perpendiculares."
    }
  ],
  prac: [
    { q: "u=(3,4,0), v=(0,1,0): u· v=", ops: ["4", "5", "12", "0"], ok: 0 },
    { q: "El vector →AB con A=(2,1,0) y B=(5,5,4) es:", ops: ["(3,4,4)", "(7,6,4)", "(3,5,4)", "(-3,4,4)"], ok: 0 },
    { q: "Si u· v=0 (ninguno nulo), los vectores son...", ops: ["Perpendiculares", "Paralelos", "Iguales", "Unitarios"], ok: 0 },
    { q: "El vector unitario de v=(3,4,0) es:", ops: ["(3/5,4/5,0)", "(3,4,0)", "(1,1,1)", "(0.3,0.4,0)"], ok: 0 }
  ]
};