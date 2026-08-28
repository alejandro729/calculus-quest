window.LECCIONES[1] = {
  titulo: "Derivadas parciales desde cero",
  paginas: [
    { t: "Congela una variable", x: "\\(f(x,y)\\) es una maquina con 2 entradas. Para derivar respecto a \\(x\\), congelas \\(y\\) (la tratas como numero) y derivas normal. Se escribe \\(\\frac{\\partial f}{\\partial x}\\).", e: "Paso a paso: \\(f=x^2y^3\\), \\(\\frac{\\partial f}{\\partial x}=2x\\cdot y^3\\) (el \\(y^3\\) queda de factor)" },
    { t: "El gradiente apunta a la subida", x: "Junta las parciales en un vector: \\(\\nabla f=(f_x,f_y)\\). Ese vector apunta hacia donde la funcion crece MAS RAPIDO y es perpendicular a las curvas de nivel.", e: "\\(f=x^2+y^2\\) → \\(\\nabla f=(2x,2y)\\)" },
    { t: "Regla de la cadena", x: "Si \\(x\\) y \\(y\\) dependen de \\(t\\), \\(z\\) cambia por DOS caminos. Suma un termino por camino: \\(\\frac{dz}{dt}=f_x\\frac{dx}{dt}+f_y\\frac{dy}{dt}\\).", e: "\\(z=xy\\), \\(x=t\\), \\(y=t^2\\): \\(\\frac{dz}{dt}=y(1)+x(2t)\\)" },
    { t: "Optimizar (maximos y minimos)", x: "1) Iguala \\(\\nabla f=0\\) → puntos criticos. 2) Clasifica con \\(D=f_{xx}f_{yy}-(f_{xy})^2\\): \\(D>0\\) y \\(f_{xx}>0\\) minimo; \\(D>0\\) y \\(f_{xx}<0\\) maximo; \\(D<0\\) punto silla. Con restriccion usa Lagrange: \\(\\nabla f=\\lambda\\nabla g\\).", e: "\\(f=x^2+y^2-4x\\): \\(f_x=2x-4=0\\), \\(f_y=2y=0\\) → minimo en \\((2,0)\\)" }
  ],
  prac: [
    { q: "\\(f=x^2y^3\\): \\(\\frac{\\partial f}{\\partial x}=\\)", ops: ["\\(2xy^3\\)", "\\(3x^2y^2\\)", "\\(2x\\)", "\\(x^2y^2\\)"], ok: 0 },
    { q: "El gradiente de \\(f=x^2+y^2-4x\\) en \\((2,0)\\) es...", ops: ["\\((0,0)\\)", "\\((2,0)\\)", "\\((4,0)\\)", "\\((0,4)\\)"], ok: 0 },
    { q: "Si \\(D>0\\) y \\(f_{xx}<0\\) en un punto critico hay...", ops: ["Maximo", "Minimo", "Punto silla", "Nada"], ok: 0 },
    { q: "Lagrange se resuelve con...", ops: ["\\(\\nabla f=\\lambda\\nabla g\\) y \\(g=0\\)", "\\(\\nabla f=0\\)", "\\(g=\\lambda\\nabla f\\)", "\\(f_x=f_y\\)"], ok: 0 }
  ]
};