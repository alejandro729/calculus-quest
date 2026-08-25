window.LECCIONES[1] = {
  titulo: "Derivadas parciales desde cero",
  paginas: [
    { t: "Congela una variable", x: "f(x,y) es una maquina con 2 entradas. Para derivar respecto a x, congelas y (la tratas como numero) y derivas normal. Se escribe df/dx con 'ronda' (parcial).", e: "f=x^2*y^3 -> parcial respecto a x = 2x*y^3" },
    { t: "El gradiente apunta a la subida", x: "Junta las parciales en un vector: grad f = (fx, fy). Ese vector apunta hacia donde la funcion crece MAS RAPIDO. Es perpendicular a las curvas de nivel.", e: "f=x^2+y^2 -> grad f = (2x, 2y)" },
    { t: "Regla de la cadena", x: "Si x y y dependen de t, z cambia por DOS caminos. Suma un termino por camino: dz/dt = fx*dx/dt + fy*dy/dt.", e: "z=x*y, x=t, y=t^2: dz/dt = y*1 + x*(2t)" },
    { t: "Optimizar (maximos y minimos)", x: "1) Iguala grad f = 0 -> puntos criticos. 2) Clasifica con D=fxx*fyy-(fxy)^2: D>0 y fxx>0 minimo; D>0 y fxx<0 maximo; D<0 punto silla. Con restriccion usa Lagrange: grad f = lambda * grad g.", e: "f=x^2+y^2-4x: fx=2x-4=0, fy=2y=0 -> minimo en (2,0)" }
  ]
};
