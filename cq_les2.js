window.LECCIONES[1] = {
  titulo: "Derivadas parciales desde cero",
  paginas: [
    { t: "Congela una variable", x: "f(x,y) es una maquina con 2 entradas. Para derivar respecto a x, congelas y (la tratas como numero) y derivas normal. Se escribe ∂ f/∂ x.", e: "Paso a paso: f=x²y³, ∂ f/∂ x=2x· y³ (el y³ queda de factor)" },
    { t: "El gradiente apunta a la subida", x: "Junta las parciales en un vector: ∇ f=(f<sub>x</sub>,f<sub>y</sub>). Ese vector apunta hacia donde la funcion crece MAS RAPIDO y es perpendicular a las curvas de nivel.", e: "f=x²+y² → ∇ f=(2x,2y)" },
    { t: "Regla de la cadena", x: "Si x y y dependen de t, z cambia por DOS caminos. Suma un termino por camino: dz/dt=f<sub>x</sub>dx/dt+f<sub>y</sub>dy/dt.", e: "z=xy, x=t, y=t²: dz/dt=y(1)+x(2t)" },
    { t: "Optimizar (maximos y minimos)", x: "1) Iguala ∇ f=0 → puntos criticos. 2) Clasifica con D=f<sub>xx</sub>f<sub>yy</sub>-(f<sub>xy</sub>)²: D>0 y f<sub>xx</sub>>0 minimo; D>0 y f<sub>xx</sub><0 maximo; D<0 punto silla. Con restriccion usa Lagrange: ∇ f=Λ∇ g.", e: "f=x²+y²-4x: f<sub>x</sub>=2x-4=0, f<sub>y</sub>=2y=0 → minimo en (2,0)" }
  ],
  prac: [
    { q: "f=x²y³: ∂ f/∂ x=", ops: ["2xy³", "3x²y²", "2x", "x²y²"], ok: 0 },
    { q: "El gradiente de f=x²+y²-4x en (2,0) es...", ops: ["(0,0)", "(2,0)", "(4,0)", "(0,4)"], ok: 0 },
    { q: "Si D>0 y f<sub>xx</sub><0 en un punto critico hay...", ops: ["Maximo", "Minimo", "Punto silla", "Nada"], ok: 0 },
    { q: "Lagrange se resuelve con...", ops: ["∇ f=Λ∇ g y g=0", "∇ f=0", "g=Λ∇ f", "f<sub>x</sub>=f<sub>y</sub>"], ok: 0 }
  ]
};